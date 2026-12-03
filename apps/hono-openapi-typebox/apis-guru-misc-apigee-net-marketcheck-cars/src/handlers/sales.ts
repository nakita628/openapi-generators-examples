import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorSchema, SalesSchema } from '../components'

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

export const salesHandler = new Hono().get(
  '/sales/car',
  describeRoute({
    description:
      'Get a sales count for city, state or national level by make, model, year, trim or taxonomy vin',
    operationId: 'getSalesCount',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(SalesSchema)) } },
        description: 'Sales count for given parameters',
      },
      default: {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        description: 'Error',
      },
    },
    summary: 'Get sales count by make, model, year, trim or taxonomy vin',
    tags: ['Cars Market API'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        api_key: Type.Optional(Type.String()),
        car_type: Type.Optional(
          Type.Union([Type.Literal('new'), Type.Literal('used')], { default: 'used' }),
        ),
        make: Type.Optional(Type.String()),
        mm: Type.Optional(Type.String()),
        ymm: Type.Optional(Type.String()),
        ymmt: Type.Optional(Type.String()),
        taxonomy_vin: Type.Optional(Type.String()),
        state: Type.Optional(Type.String()),
        city_state: Type.Optional(Type.String()),
        vin: Type.Optional(Type.String()),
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
