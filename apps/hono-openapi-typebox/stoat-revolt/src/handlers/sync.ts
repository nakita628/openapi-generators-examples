import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorSchema, OptionsFetchSettingsSchema, ChannelUnreadSchema } from '../components'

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

export const syncHandler = new Hono()
  .post(
    '/sync/settings/fetch',
    describeRoute({
      tags: ['Sync'],
      summary: 'Fetch Settings',
      description:
        'Fetch settings from server filtered by keys.\n\nThis will return an object with the requested keys, each value is a tuple of `(timestamp, value)`, the value is the previously uploaded data.',
      operationId: 'get_settings_fetch',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(
                    Type.String(),
                    Type.Array(Type.Integer(), { minItems: 2, maxItems: 2 }),
                  ),
                ),
              ),
            },
          },
        },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('json', toStandardSchemaV1(OptionsFetchSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sync/settings/set',
    describeRoute({
      tags: ['Sync'],
      summary: 'Set Settings',
      description: 'Upload data to save to settings.',
      operationId: 'set_settings_set',
      responses: {
        '204': { description: 'Success' },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          timestamp: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Record(Type.String(), Type.String()))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sync/unreads',
    describeRoute({
      tags: ['Sync'],
      summary: 'Fetch Unreads',
      description: 'Fetch information about unread state on channels.',
      operationId: 'get_unreads_unreads',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ChannelUnreadSchema))),
            },
          },
        },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
