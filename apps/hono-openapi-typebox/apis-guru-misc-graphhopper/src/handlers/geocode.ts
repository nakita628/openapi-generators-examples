import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { GHErrorSchema, GeocodingResponseSchema } from '../components'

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

export const geocodeHandler = new Hono().get(
  '/geocode',
  describeRoute({
    description:
      '\n### Introduction\n\n![Geocoding Example](./img/geocoding-example.png)\n\n_Geocoding_ describes the process of transforming an textual address representation to a coordinate (`latitude,longitude`).\nFor example the conversion from `Berlin` to `52.5170365,13.3888599`.\n\n_Reverse geocoding_ converts a coordinate to a textual address representation or place name. Find out more about Geocoding itself on [Wikipedia](http://en.wikipedia.org/wiki/Geocoding).\n',
    operationId: 'getGeocode',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(GeocodingResponseSchema)) },
        },
        description: 'An array found locations',
        headers: {
          'X-RateLimit-Credits': {
            description:
              'The credit costs for this request. Note it could be a decimal and even negative number, e.g. when an async request failed.',
            schema: { type: 'integer' },
          },
          'X-RateLimit-Limit': {
            description: 'Your current daily credit limit.',
            schema: { type: 'integer' },
          },
          'X-RateLimit-Remaining': {
            description: 'Your remaining credits until the reset.',
            schema: { type: 'integer' },
          },
          'X-RateLimit-Reset': {
            description:
              'The number of seconds that you have to wait before a reset of the credit count is done.',
            schema: { type: 'integer' },
          },
        },
      },
      default: {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(GHErrorSchema)) } },
        description: 'Unexpected error',
      },
    },
    summary: 'Geocoding Endpoint',
    tags: ['Geocoding API'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        q: Type.Optional(Type.String()),
        locale: Type.Optional(Type.String({ default: 'en' })),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        reverse: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        debug: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        point: Type.Optional(Type.String()),
        provider: Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
