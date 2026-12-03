import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/ld+json': { schema: resolver(OfficeSchema) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', z.object({ cwsuId: NWSCenterWeatherServiceUnitIdSchema })),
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
              schema: resolver(CenterWeatherAdvisoryCollectionGeoJsonSchema),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', z.object({ cwsuId: NWSCenterWeatherServiceUnitIdSchema })),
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
            'application/geo+json': { schema: resolver(CenterWeatherAdvisoryGeoJsonSchema) },
            'application/vnd.noaa.uswx+xml': { schema: {} },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      z.object({
        cwsuId: NWSCenterWeatherServiceUnitIdSchema,
        date: DateSchema,
        sequence: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(100),
        ),
      }),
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
          content: { 'application/geo+json': { schema: resolver(SigmetCollectionGeoJsonSchema) } },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'query',
      z.object({
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        date: DateSchema.exactOptional(),
        atsu: ATSUIdentifierSchema.exactOptional(),
        sequence: SigmetSequenceNumberSchema.exactOptional(),
      }),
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
          content: { 'application/geo+json': { schema: resolver(SigmetCollectionGeoJsonSchema) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', z.object({ atsu: ATSUIdentifierSchema })),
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
          content: { 'application/geo+json': { schema: resolver(SigmetCollectionGeoJsonSchema) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', z.object({ atsu: ATSUIdentifierSchema, date: DateSchema })),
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
            'application/geo+json': { schema: resolver(SigmetGeoJsonSchema) },
            'application/vnd.noaa.uswx+xml': { schema: {} },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      z.object({ atsu: ATSUIdentifierSchema, date: DateSchema, time: TimeSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
