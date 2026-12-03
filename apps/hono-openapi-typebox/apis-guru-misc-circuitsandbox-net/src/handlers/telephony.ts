import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ConversationItemSchema, V2DistributedClientInfoSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const telephonyHandler = new Hono()
  .get(
    '/telephony/deviceInfos',
    describeRoute({
      description: 'Get the device infos of the requesting user\nOauthScopes: READ_USER_PROFILE',
      operationId: 'v2GetDeviceInfos',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(toStandardSchemaV1(Type.Array(V2DistributedClientInfoSchema))),
            },
          },
          description: 'Device infos successfully retrieved',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'READ_USER_PROFILE'] }],
      summary: 'Get devices infos',
      tags: ['Telephony'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/telephony/telephonyConversationId',
    describeRoute({
      description:
        'Get telephony conversation id for requesting client\nOauthScopes: READ_CONVERSATIONS',
      operationId: 'v2GetTelephonyConversationId',
      responses: {
        '200': { description: 'Telephony conversation id successfully retrieved' },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'READ_CONVERSATIONS'] }],
      summary: 'Get telephony conversation id',
      tags: ['Telephony'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/telephony/:telephonyConversationId/journal',
    describeRoute({
      description: 'Get telephony journal\nOauthScopes: READ_CONVERSATIONS',
      operationId: 'getJournalEntries',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ConversationItemSchema))),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(ConversationItemSchema))),
            },
          },
          description: 'Journal successfully retrieved',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'READ_CONVERSATIONS'] }],
      summary: 'Get journal',
      tags: ['Telephony'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ telephonyConversationId: Type.String({ maxLength: 2048 }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          timestamp: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({
                      pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                      default: '0',
                    }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 9223372036854776000,
                () => 'must be <= 9223372036854776000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          numberOfEntries: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({
                      pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                      default: '25',
                    }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          direction: Type.Optional(
            Type.Union([Type.Literal('AFTER'), Type.Literal('BEFORE'), Type.Literal('BOTH')], {
              default: 'AFTER',
            }),
          ),
          journalFilter: Type.Optional(
            Type.Union(
              [
                Type.Literal('ALL'),
                Type.Literal('MISSED'),
                Type.Literal('DIALED'),
                Type.Literal('RECEIVED'),
                Type.Literal('DIVERTED'),
                Type.Literal('VOICEMAILS'),
                Type.Literal('UNHERAD_VOICEMAILS'),
              ],
              { default: 'ALL' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
