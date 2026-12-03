import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  GetFlightOffersQuerySchema,
  _500Response,
  _400SearchResponse,
  GETAirOffersReplyResponse,
  ReturnAirOffersResponse,
} from '../components'

export const shoppingHandler = new Hono()
  .get(
    '/shopping/flight-offers',
    describeRoute({
      description: '',
      operationId: 'getFlightOffers',
      responses: {
        '200': GETAirOffersReplyResponse,
        '400': _400SearchResponse,
        default: _500Response,
      },
      summary: 'Return list of Flight Offers based on searching criteria.',
      tags: ['Shopping'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          originLocationCode: Schema.String.check(Schema.isPattern(/[A-Z]{3}/)),
          destinationLocationCode: Schema.String.check(Schema.isPattern(/[A-Z]{3}/)),
          departureDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          returnDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          adults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(9))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          children: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(9),
              ),
          ),
          infants: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(9),
              ),
          ),
          travelClass: Schema.optionalKey(
            Schema.Literals(['ECONOMY', 'PREMIUM_ECONOMY', 'BUSINESS', 'FIRST']),
          ),
          includedAirlineCodes: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/[0-9A-Z]{2}/)),
          ),
          excludedAirlineCodes: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/[0-9A-Z]{2}/)),
          ),
          nonStop: Schema.String.check(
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
          currencyCode: Schema.optionalKey(Schema.String.check(Schema.isPattern(/[A-Z]{3}/))),
          maxPrice: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          max: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(250))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shopping/flight-offers',
    describeRoute({
      description: '',
      operationId: 'searchFlightOffers',
      responses: {
        '200': ReturnAirOffersResponse,
        '400': _400SearchResponse,
        default: _500Response,
      },
      summary: 'Return list of Flight Offers based on posted searching criteria.',
      tags: ['Shopping'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-http-method-override': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('GET')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GetFlightOffersQuerySchema)),
    (c) => { throw new Error('Not implemented') },
  )
