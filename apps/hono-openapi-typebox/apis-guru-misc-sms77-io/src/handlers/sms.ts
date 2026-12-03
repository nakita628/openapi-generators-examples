import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const smsHandler = new Hono().post(
  '/sms',
  describeRoute({
    operationId: 'Sms',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  balance: Type.Optional(Type.Number()),
                  debug: Type.Optional(Type.String()),
                  messages: Type.Optional(
                    Type.Array(
                      Type.Object({
                        encoding: Type.Optional(Type.String()),
                        error: Type.Optional(Type.String()),
                        error_text: Type.Optional(Type.String()),
                        id: Type.Optional(Type.String()),
                        messages: Type.Optional(Type.Array(Type.String())),
                        parts: Type.Optional(Type.Integer()),
                        price: Type.Optional(Type.Integer()),
                        recipient: Type.Optional(Type.String()),
                        sender: Type.Optional(Type.String()),
                        success: Type.Optional(Type.Boolean()),
                        text: Type.Optional(Type.String()),
                      }),
                    ),
                  ),
                  sms_type: Type.Optional(
                    Type.Union([Type.Literal('economy'), Type.Literal('direct')]),
                  ),
                  success: Type.Optional(Type.String()),
                  total_price: Type.Optional(Type.Number()),
                }),
              ),
            ),
          },
          'text/plain': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  balance: Type.Optional(Type.Number()),
                  debug: Type.Optional(Type.String()),
                  messages: Type.Optional(
                    Type.Array(
                      Type.Object({
                        encoding: Type.Optional(Type.String()),
                        error: Type.Optional(Type.String()),
                        error_text: Type.Optional(Type.String()),
                        id: Type.Optional(Type.String()),
                        messages: Type.Optional(Type.Array(Type.String())),
                        parts: Type.Optional(Type.Integer()),
                        price: Type.Optional(Type.Integer()),
                        recipient: Type.Optional(Type.String()),
                        sender: Type.Optional(Type.String()),
                        success: Type.Optional(Type.Boolean()),
                        text: Type.Optional(Type.String()),
                      }),
                    ),
                  ),
                  sms_type: Type.Optional(
                    Type.Union([Type.Literal('economy'), Type.Literal('direct')]),
                  ),
                  success: Type.Optional(Type.String()),
                  total_price: Type.Optional(Type.Number()),
                }),
              ),
            ),
          },
        },
        description: 'OK',
      },
    },
    tags: ['sms'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        text: Type.String(),
        to: Type.String(),
        from: Type.Optional(Type.String()),
        foreign_id: Type.Optional(Type.String({ pattern: '^[A-Z|a-z|0-9|.|\\-|_|@]+' })),
        label: Type.Optional(Type.String({ pattern: '^[A-Z|a-z|0-9|.|\\-|_|@]+' })),
        udh: Type.Optional(Type.String()),
        delay: Type.Optional(Type.String()),
        debug: Type.Optional(Type.Union([Type.Literal(1), Type.Literal(0)], { default: 0 })),
        no_reload: Type.Optional(Type.Union([Type.Literal(1), Type.Literal(0)], { default: 0 })),
        unicode: Type.Optional(Type.Union([Type.Literal(1), Type.Literal(0)], { default: 0 })),
        flash: Type.Optional(Type.Union([Type.Literal(1), Type.Literal(0)], { default: 0 })),
        utf8: Type.Optional(Type.Union([Type.Literal(1), Type.Literal(0)], { default: 0 })),
        details: Type.Optional(Type.Union([Type.Literal(1), Type.Literal(0)], { default: 0 })),
        return_msg_id: Type.Optional(
          Type.Union([Type.Literal(1), Type.Literal(0)], { default: 0 }),
        ),
        json: Type.Optional(Type.Union([Type.Literal(1), Type.Literal(0)], { default: 0 })),
        performance_tracking: Type.Optional(
          Type.Union([Type.Literal(1), Type.Literal(0)], { default: 0 }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
