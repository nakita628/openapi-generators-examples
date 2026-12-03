import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { HTTPValidationErrorSchema, ModelYearDistRespSchema } from '../components'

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

export const modelYearDistHandler = new Hono().get(
  '/modelYearDist',
  describeRoute({
    description:
      'Market share of used vehicles over the last 45 days by model and year. All values are relative to vehicles of the same model.\nFor example: a percentOfMarket value of 25, year of 2017, and modelName of Camry means that 25% of used Camrys on the market \nin the given region over the last 45 days were from the 2017 model year.',
    operationId: 'getModelUsedDist_modelYearDist_get',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ModelYearDistRespSchema)) },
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
    summary: 'Used market share of model year by model',
    tags: ['Sales Data', 'Starter Plan Or Greater'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        jwt: Type.String(),
        modelName: Type.String(),
        brandName: Type.String(),
        regionName: Type.Optional(Type.String({ default: 'REGION_STATE_CA' })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
