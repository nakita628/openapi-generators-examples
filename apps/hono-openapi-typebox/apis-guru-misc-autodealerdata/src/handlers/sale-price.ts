import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { BasicModelStatsRespSchema, HTTPValidationErrorSchema } from '../components'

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

export const salePriceHandler = new Hono().get(
  '/salePrice',
  describeRoute({
    description:
      'Average, median, standard deviation, and population variance of the sale price of new vehicles over the last 15 days for a given brand and region.\n\nThe available brand and region names can be retrieved from their respective endpoints.',
    operationId: 'getAvgSalePrice_salePrice_get',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(BasicModelStatsRespSchema)) },
        },
        description: 'Successful Response',
      },
      '422': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
        },
        description: 'Validation Error',
      },
    },
    summary: 'Stats on sale price of new vehicles',
    tags: ['Pricing Data', 'Starter Plan Or Greater'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        jwt: Type.String(),
        brandName: Type.String(),
        regionName: Type.Optional(Type.String({ default: 'REGION_STATE_CA' })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
