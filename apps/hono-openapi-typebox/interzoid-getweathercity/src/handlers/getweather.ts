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

export const getweatherHandler = new Hono().get(
  '/getweather',
  describeRoute({
    description: 'Use city and state to retrieve current US weather information.',
    operationId: 'getweather',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  City: Type.Optional(Type.String()),
                  Code: Type.Optional(Type.String()),
                  Credits: Type.Optional(Type.String()),
                  RelativeHumidity: Type.Optional(Type.String()),
                  State: Type.Optional(Type.String()),
                  TempC: Type.Optional(Type.String()),
                  TempF: Type.Optional(Type.String()),
                  VisibilityMiles: Type.Optional(Type.String()),
                  Weather: Type.Optional(Type.String()),
                  WindDir: Type.Optional(Type.String()),
                  WindMPH: Type.Optional(Type.String()),
                }),
              ),
            ),
          },
        },
        description: 'Current weather information for a US city',
      },
      '400': { description: 'bad request - insufficient parameters' },
      '402': { description: 'credits exhausted' },
      '403': { description: 'invalid license API key' },
      '404': { description: 'city/state not found' },
      '405': { description: 'method not allowed' },
      '500': { description: 'internal server error' },
    },
    summary: 'Gets current weather information for a US city and state',
    tags: ['Weather by City and State'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({ license: Type.String(), city: Type.String(), state: Type.String() }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
