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

export const customerUpdateJsonHandler = new Hono().put(
  '/customer.update.json',
  describeRoute({
    description: 'Update information of customer in store.',
    operationId: 'CustomerUpdate',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  result: Type.Optional(Type.Object({ updated: Type.Optional(Type.String()) })),
                  return_code: Type.Optional(Type.Integer()),
                  return_message: Type.Optional(Type.String()),
                }),
              ),
            ),
          },
        },
        description: 'successful operation',
      },
    },
    security: [{ api_key: [], store_key: [] }],
    tags: ['customer'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        id: Type.String(),
        group_id: Type.Optional(Type.String()),
        group_ids: Type.Optional(Type.String()),
        first_name: Type.Optional(Type.String()),
        last_name: Type.Optional(Type.String()),
        news_letter_subscription: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        tags: Type.Optional(Type.String()),
        'address_book_id_{x}': Type.Optional(Type.String()),
        'address_book_first_name_{x}': Type.Optional(Type.String()),
        'address_book_last_name_{x}': Type.Optional(Type.String()),
        'address_book_company_{x}': Type.Optional(Type.String()),
        'address_book_phone_{x}': Type.Optional(Type.String()),
        'address_book_address1_{x}': Type.Optional(Type.String()),
        'address_book_address2_{x}': Type.Optional(Type.String()),
        'address_book_city_{x}': Type.Optional(Type.String()),
        'address_book_country_{x}': Type.Optional(Type.String()),
        'address_book_state_{x}': Type.Optional(Type.String()),
        'address_book_postcode_{x}': Type.Optional(Type.String()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
