import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
            'application/ld+json': { schema: resolver(toStandardSchemaV1(OfficeSchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ cwsuId: NWSCenterWeatherServiceUnitIdSchema })),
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
              schema: resolver(toStandardSchemaV1(CenterWeatherAdvisoryCollectionGeoJsonSchema)),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ cwsuId: NWSCenterWeatherServiceUnitIdSchema })),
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
              schema: resolver(toStandardSchemaV1(CenterWeatherAdvisoryGeoJsonSchema)),
            },
            'application/vnd.noaa.uswx+xml': { schema: {} },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          cwsuId: NWSCenterWeatherServiceUnitIdSchema,
          date: DateSchema,
          sequence: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 100,
              () => 'must be >= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(SigmetCollectionGeoJsonSchema)),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start: Type.Optional(Type.String({ format: 'date-time' })),
          end: Type.Optional(Type.String({ format: 'date-time' })),
          date: Type.Optional(DateSchema),
          atsu: Type.Optional(ATSUIdentifierSchema),
          sequence: Type.Optional(SigmetSequenceNumberSchema),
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
              schema: resolver(toStandardSchemaV1(SigmetCollectionGeoJsonSchema)),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ atsu: ATSUIdentifierSchema }))),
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
              schema: resolver(toStandardSchemaV1(SigmetCollectionGeoJsonSchema)),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ atsu: ATSUIdentifierSchema, date: DateSchema })),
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
            'application/geo+json': { schema: resolver(toStandardSchemaV1(SigmetGeoJsonSchema)) },
            'application/vnd.noaa.uswx+xml': { schema: {} },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ atsu: ATSUIdentifierSchema, date: DateSchema, time: TimeSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
