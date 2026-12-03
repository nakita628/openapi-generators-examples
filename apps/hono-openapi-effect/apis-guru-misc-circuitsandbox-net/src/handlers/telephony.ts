import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { ConversationItemSchema, V2DistributedClientInfoSchema } from '../components'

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
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(V2DistributedClientInfoSchema)),
              ),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ConversationItemSchema))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ConversationItemSchema))),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          telephonyConversationId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timestamp: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(9223372036854776000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          numberOfEntries: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          direction: Schema.Literals(['AFTER', 'BEFORE', 'BOTH']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('AFTER')),
          ),
          journalFilter: Schema.Literals([
            'ALL',
            'MISSED',
            'DIALED',
            'RECEIVED',
            'DIVERTED',
            'VOICEMAILS',
            'UNHERAD_VOICEMAILS',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('ALL'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
