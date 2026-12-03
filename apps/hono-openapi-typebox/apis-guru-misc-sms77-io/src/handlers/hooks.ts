import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const hooksHandler = new Hono()
  .get(
    '/hooks',
    describeRoute({
      operationId: 'HooksGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    hooks: Type.Optional(
                      Type.Array(
                        Type.Object({
                          created: Type.Optional(Type.String()),
                          event_type: Type.Optional(Type.String()),
                          id: Type.Optional(Type.String()),
                          request_method: Type.Optional(Type.String()),
                          target_url: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      tags: ['hooks'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ action: Type.Literal('read') }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hooks',
    describeRoute({
      operationId: 'HooksPOST',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(Type.Integer()),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
            },
          },
          description: 'Hook subscribed',
        },
      },
      tags: ['hooks'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          action: Type.Union([Type.Literal('subscribe'), Type.Literal('unsubscribe')]),
          id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          target_url: Type.Optional(Type.String()),
          event_type: Type.Optional(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('sms_mo'),
              Type.Literal('dlr'),
              Type.Literal('voice_status'),
            ]),
          ),
          request_method: Type.Optional(
            Type.Union([Type.Literal('POST'), Type.Literal('JSON'), Type.Literal('GET')], {
              default: 'POST',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
