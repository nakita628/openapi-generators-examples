import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { APIErrorSchema, GeocodeReverseResponseSchema } from '../components'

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
            schema: resolver(Schema.toStandardSchemaV1(GeocodeReverseResponseSchema)),
          },
        },
        description: '',
        headers: {},
      },
      '400': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIErrorSchema)) },
        },
        description: 'Your API request has been rejected. Check error code for details',
      },
      '403': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIErrorSchema)) },
        },
        description: 'You have failed to authenticate',
      },
      '500': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIErrorSchema)) },
        },
        description: 'We messed up, sorry! Your request has caused a fatal exception',
      },
      default: {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIErrorSchema)) },
        },
        description: 'We messed up, sorry! Your request has caused an error',
      },
    },
    summary: 'Geocode Reverse',
    tags: ['Geolocation'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        latitude: Schema.String,
        longitude: Schema.String,
        'language-code': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('en'))),
        zoom: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('address'))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
