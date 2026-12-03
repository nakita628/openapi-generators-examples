import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorSchema, PopularCarsSchema } from '../components'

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

export const popularHandler = new Hono().get(
  '/popular/cars',
  describeRoute({
    description: 'Get make model wise top 50 popular cars on national, state, city level',
    operationId: 'getPopularCars',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(PopularCarsSchema)) },
        },
        description: 'List of most popular top 50 cars',
      },
      default: {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        description: 'Error',
      },
    },
    summary: 'Get make model wise top 50 popular cars on national, state, city level',
    tags: ['Cars Market API'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        api_key: Type.Optional(Type.String()),
        state: Type.Optional(Type.String()),
        city_state: Type.Optional(Type.String()),
        car_type: Type.Union([Type.Literal('new'), Type.Literal('used')]),
        country: Type.Optional(
          Type.Union(
            [Type.Literal('us'), Type.Literal('ca'), Type.Literal('US'), Type.Literal('CA')],
            { default: 'us' },
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
