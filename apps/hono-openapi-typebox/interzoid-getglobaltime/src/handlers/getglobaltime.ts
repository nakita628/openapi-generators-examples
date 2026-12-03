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

export const getglobaltimeHandler = new Hono().get(
  '/getglobaltime',
  describeRoute({
    description:
      'Gets the current time for a global locale (city, state, region, or country such as Chicago, London, Paris, Seoul, Spain, Buenos Aires, Hawaii, Moscow, Tokyo, Hanoi, etc.)',
    operationId: 'getglobaltime',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  ClockTime: Type.Optional(Type.String()),
                  Code: Type.Optional(Type.String()),
                  Credits: Type.Optional(Type.String()),
                  CurrentDate: Type.Optional(Type.String()),
                  CurrentTime: Type.Optional(Type.String()),
                  Day: Type.Optional(Type.String()),
                  Hour: Type.Optional(Type.String()),
                  Locale: Type.Optional(Type.String()),
                  Minute: Type.Optional(Type.String()),
                  Month: Type.Optional(Type.String()),
                  MonthNumber: Type.Optional(Type.String()),
                  Second: Type.Optional(Type.String()),
                  TimeStamp: Type.Optional(Type.String()),
                  Weekday: Type.Optional(Type.String()),
                  Year: Type.Optional(Type.String()),
                  Zone: Type.Optional(Type.String()),
                }),
              ),
            ),
          },
        },
        description: 'Current global time in many forms and related information',
      },
      '400': { description: 'bad request - insufficient parameters' },
      '402': { description: 'credits exhausted' },
      '403': { description: 'invalid license API key' },
      '404': { description: 'locale not found' },
      '405': { description: 'method not allowed' },
      '500': { description: 'internal server error' },
    },
    summary: 'Gets the current time for a global locale',
    tags: ['Current Global Time'],
  }),
  validator(
    'query',
    toStandardSchemaV1(Type.Object({ license: Type.String(), locale: Type.String() })),
  ),
  (c) => { throw new Error('Not implemented') },
)
