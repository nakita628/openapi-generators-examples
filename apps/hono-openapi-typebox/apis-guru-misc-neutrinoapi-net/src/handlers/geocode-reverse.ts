import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { APIErrorSchema, GeocodeReverseResponseSchema } from '../components'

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

export const geocodeReverseHandler = new Hono().get(
  '/geocode-reverse',
  describeRoute({
    deprecated: false,
    description:
      'Convert a geographic coordinate (latitude and longitude) into a real world address',
    operationId: 'GeocodeReverse',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(GeocodeReverseResponseSchema)),
          },
        },
        description: '',
        headers: {},
      },
      '400': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
        description: 'Your API request has been rejected. Check error code for details',
      },
      '403': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
        description: 'You have failed to authenticate',
      },
      '500': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
        description: 'We messed up, sorry! Your request has caused a fatal exception',
      },
      default: {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
        description: 'We messed up, sorry! Your request has caused an error',
      },
    },
    summary: 'Geocode Reverse',
    tags: ['Geolocation'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        latitude: Type.String(),
        longitude: Type.String(),
        'language-code': Type.Optional(Type.String({ default: 'en' })),
        zoom: Type.Optional(Type.String({ default: 'address' })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
