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

export const getzipcodeinfoHandler = new Hono().get(
  '/getzipcodeinfo',
  describeRoute({
    description:
      'For a given zip code, detailed information is returned, including city, state, latitude, longitude, area size, and various population demographics, including income, age, and presence of farming data.',
    operationId: 'getzipcodeinfo',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  AreaSquareMiles: Type.Optional(Type.String()),
                  City: Type.Optional(Type.String()),
                  Code: Type.Optional(Type.String()),
                  Credits: Type.Optional(Type.String()),
                  ElderlyHouseholdPercent: Type.Optional(Type.String()),
                  FarmerHouseholdPercent: Type.Optional(Type.String()),
                  IncomePercent100k: Type.Optional(Type.String()),
                  IncomePercent200k: Type.Optional(Type.String()),
                  IncomePercent50k: Type.Optional(Type.String()),
                  Latitude: Type.Optional(Type.String()),
                  Longitude: Type.Optional(Type.String()),
                  MarriedHouseholdPercent: Type.Optional(Type.String()),
                  Population: Type.Optional(Type.String()),
                  State: Type.Optional(Type.String()),
                  ZipCode: Type.Optional(Type.String()),
                }),
              ),
            ),
          },
        },
        description: 'Zip code detailed code information',
      },
      '400': { description: 'bad request - insufficient parameters' },
      '402': { description: 'credits exhausted' },
      '403': { description: 'invalid license API key' },
      '404': { description: 'zip code not found' },
      '405': { description: 'method not allowed' },
      '500': { description: 'internal server error' },
    },
    summary: 'Gets detailed zip code information',
    tags: ['Detailed Zip Code Information'],
  }),
  validator(
    'query',
    toStandardSchemaV1(Type.Object({ license: Type.String(), zip: Type.String() })),
  ),
  (c) => { throw new Error('Not implemented') },
)
