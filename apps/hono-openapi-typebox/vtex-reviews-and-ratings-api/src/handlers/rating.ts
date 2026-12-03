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

export const ratingHandler = new Hono().get(
  '/rating/:productId',
  describeRoute({
    deprecated: false,
    description: 'Retrieves the rating of a specific product.',
    operationId: 'GetProductRating',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    average: Type.Optional(
                      Type.Number({
                        description: 'Avarage rating of the product.',
                        examples: [3.86],
                      }),
                    ),
                    totalCount: Type.Optional(
                      Type.Number({
                        description: 'Total amount of ranting of the product.',
                        examples: [7],
                      }),
                    ),
                  },
                  { description: '', examples: [{ average: 3.86, totalCount: 7 }] },
                ),
              ),
            ),
          },
        },
        description: 'OK',
      },
    },
    summary: 'Get Product Rating',
    tags: ['Rating'],
  }),
  validator(
    'param',
    toStandardSchemaV1(Type.Object({ productId: Type.String({ examples: ['1'] }) })),
  ),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
