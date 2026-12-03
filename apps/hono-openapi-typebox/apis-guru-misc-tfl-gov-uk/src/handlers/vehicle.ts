import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { TflApiPresentationEntitiesPredictionSchema } from '../components'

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

export const vehicleHandler = new Hono().get(
  '/Vehicle/:ids/Arrivals',
  describeRoute({
    deprecated: false,
    operationId: 'Vehicle_Get',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesPredictionSchema)),
            ),
          },
          'application/xml': {
            schema: resolver(
              toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesPredictionSchema)),
            ),
          },
          'text/json': {
            schema: resolver(
              toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesPredictionSchema)),
            ),
          },
          'text/xml': {
            schema: resolver(
              toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesPredictionSchema)),
            ),
          },
        },
        description: 'OK',
      },
    },
    summary: "Gets the predictions for a given list of vehicle Id's.",
    tags: ['Vehicle'],
  }),
  validator('param', toStandardSchemaV1(Type.Object({ ids: Type.Array(Type.String()) }))),
  (c) => { throw new Error('Not implemented') },
)
