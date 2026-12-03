import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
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

export const priceguideHandler = new Hono().get(
  '/priceguide/:id/transactions/summary',
  describeRoute({
    description: 'Get a summary of transactions for a given price guide',
    responses: { default: { description: 'Unexpected error' } },
    summary: 'Get a summary of transactions for a given price guide',
    tags: ['priceguide'],
  }),
  validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        number_of_months: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '3' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        condition: Type.Optional(Type.String({ default: 'used' })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
