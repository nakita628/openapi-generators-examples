import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { HTTPValidationErrorSchema, HistoryRespSchema } from '../components'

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

export const vehicleHistoryHandler = new Hono().get(
  '/vehicleHistory',
  describeRoute({
    description:
      "Premium. Provides a simple report detailing a vechicle's sales history at dealerships. Data includes the name of the dealership, dates it was for sale,\nprice, new/used condition, mileage, dealership state, and dealership zip code. Data availability goes back to early 2016. \n\nIf your use case involves checking if a vehicle has appeared on the open market on or after a given date see \nthe /vehicleSeen endpoint.",
    operationId: 'getHistory2_vehicleHistory_get',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(HistoryRespSchema)) },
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
    summary: 'Premium. Simple Vehicle History Report',
    tags: ['Vehicle Data', 'Premium', 'Starter Plan Or Greater'],
  }),
  validator('query', toStandardSchemaV1(Type.Object({ jwt: Type.String(), vin: Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
