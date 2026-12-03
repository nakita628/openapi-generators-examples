import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { APIErrorSchema, GeocodeAddressResponseSchema } from '../components'

export const geocodeAddressHandler = new Hono().get(
  '/geocode-address',
  describeRoute({
    deprecated: false,
    description: 'Geocode an address, partial address or just the name of a place',
    operationId: 'GeocodeAddress',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GeocodeAddressResponseSchema)),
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
    summary: 'Geocode Address',
    tags: ['Geolocation'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        address: Schema.optionalKey(Schema.String),
        'house-number': Schema.optionalKey(Schema.String),
        street: Schema.optionalKey(Schema.String),
        city: Schema.optionalKey(Schema.String),
        county: Schema.optionalKey(Schema.String),
        state: Schema.optionalKey(Schema.String),
        'postal-code': Schema.optionalKey(Schema.String),
        'country-code': Schema.optionalKey(Schema.String),
        'language-code': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('en'))),
        'fuzzy-search': Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
