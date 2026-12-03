import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ErrorSchema,
  LocateSchema,
  Error400Response,
  Error401Response,
  Error403Response,
  Error405Response,
  Error413Response,
  Error414Response,
  Error415Response,
  Error500Response,
  Error503Response,
  SuccessLocateResponse,
} from '../components'

export const locateHandler = new Hono().post(
  '/locate',
  describeRoute({
    description:
      'Request WGS-84 compliant geocoordinates for a location based on 2G/3G/4G cell and/or WLAN measurements.',
    operationId: 'postLocate',
    responses: {
      '200': SuccessLocateResponse,
      '400': Error400Response,
      '401': Error401Response,
      '403': Error403Response,
      '404': {
        content: {
          'application/json': {
            example: {
              action: 'Try with new measurements',
              cause: 'Position cannot be found for given measurements',
              code: 'E606404',
              correlationId: '4199533b-6290-41db-8d79-edf4f4019a74',
              status: 404,
              title: 'Position not found',
            },
            schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
          },
        },
        description:
          'The values provided in the request cannot produce any content for the response. The location of the WLANs and cells in the request is unknown or the locations of the radio measurements are so widely scattered that the location cannot be determined. Make sure that the network measurements are correct and consistent. Try allowing fallbacks `area` or `any` for cell positioning and `singleWifi` for WLAN positioning.\n',
        headers: {
          'X-Correlation-ID': { $ref: '#/components/headers/CorrelationID' },
          'X-Request-ID': { $ref: '#/components/headers/RequestID' },
        },
      },
      '405': Error405Response,
      '413': Error413Response,
      '414': Error414Response,
      '415': Error415Response,
      '500': Error500Response,
      '503': Error503Response,
    },
    summary: 'Location query',
    tags: ['Location'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        confidence: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(50), Schema.isLessThanOrEqualTo(99))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(68))),
        fallback: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.Literals(['any', 'area', 'singleWifi']))),
          ),
        ),
        desired: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.Literal('altitude'))),
          ),
        ),
        required: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.Literal('altitude'))),
          ),
        ),
      }),
    ),
  ),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'content-encoding': Schema.optionalKey(Schema.Literal('gzip')),
        'x-request-id': Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(LocateSchema)),
  (c) => { throw new Error('Not implemented') },
)
