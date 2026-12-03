import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  ATSUIdentifierSchema,
  CenterWeatherAdvisoryCollectionGeoJsonSchema,
  CenterWeatherAdvisoryGeoJsonSchema,
  DateSchema,
  NWSCenterWeatherServiceUnitIdSchema,
  OfficeSchema,
  SigmetCollectionGeoJsonSchema,
  SigmetGeoJsonSchema,
  SigmetSequenceNumberSchema,
  TimeSchema,
  ErrorResponse,
} from '../components'

export const aviationHandler = new Hono()
  .get(
    '/aviation/cwsus/:cwsuId',
    describeRoute({
      description: 'Returns metadata about a Center Weather Service Unit',
      operationId: 'cwsu',
      responses: {
        '200': {
          description: 'success',
          content: {
            'application/ld+json': { schema: resolver(Schema.toStandardSchemaV1(OfficeSchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ cwsuId: NWSCenterWeatherServiceUnitIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/aviation/cwsus/:cwsuId/cwas',
    describeRoute({
      description: 'Returns a list of Center Weather Advisories from a CWSU',
      operationId: 'cwas',
      responses: {
        '200': {
          description: 'success',
          content: {
            'application/geo+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(CenterWeatherAdvisoryCollectionGeoJsonSchema),
              ),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ cwsuId: NWSCenterWeatherServiceUnitIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/aviation/cwsus/:cwsuId/cwas/:date/:sequence',
    describeRoute({
      description: 'Returns a list of Center Weather Advisories from a CWSU',
      operationId: 'cwa',
      responses: {
        '200': {
          description: 'success',
          content: {
            'application/geo+json': {
              schema: resolver(Schema.toStandardSchemaV1(CenterWeatherAdvisoryGeoJsonSchema)),
            },
            'application/vnd.noaa.uswx+xml': { schema: {} },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cwsuId: NWSCenterWeatherServiceUnitIdSchema,
          date: DateSchema,
          sequence: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(100)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/aviation/sigmets',
    describeRoute({
      description: 'Returns a list of SIGMET/AIRMETs',
      operationId: 'sigmetQuery',
      responses: {
        '200': {
          description: 'success',
          content: {
            'application/geo+json': {
              schema: resolver(Schema.toStandardSchemaV1(SigmetCollectionGeoJsonSchema)),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          date: Schema.optionalKey(DateSchema),
          atsu: Schema.optionalKey(ATSUIdentifierSchema),
          sequence: Schema.optionalKey(SigmetSequenceNumberSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/aviation/sigmets/:atsu',
    describeRoute({
      description: 'Returns a list of SIGMET/AIRMETs for the specified ATSU',
      operationId: 'sigmetsByATSU',
      responses: {
        '200': {
          description: 'success',
          content: {
            'application/geo+json': {
              schema: resolver(Schema.toStandardSchemaV1(SigmetCollectionGeoJsonSchema)),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ atsu: ATSUIdentifierSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/aviation/sigmets/:atsu/:date',
    describeRoute({
      description: 'Returns a list of SIGMET/AIRMETs for the specified ATSU for the specified date',
      operationId: 'sigmetsByATSUByDate',
      responses: {
        '200': {
          description: 'success',
          content: {
            'application/geo+json': {
              schema: resolver(Schema.toStandardSchemaV1(SigmetCollectionGeoJsonSchema)),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ atsu: ATSUIdentifierSchema, date: DateSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/aviation/sigmets/:atsu/:date/:time',
    describeRoute({
      description: 'Returns a specific SIGMET/AIRMET',
      operationId: 'sigmet',
      responses: {
        '200': {
          description: 'success',
          content: {
            'application/geo+json': {
              schema: resolver(Schema.toStandardSchemaV1(SigmetGeoJsonSchema)),
            },
            'application/vnd.noaa.uswx+xml': { schema: {} },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ atsu: ATSUIdentifierSchema, date: DateSchema, time: TimeSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
