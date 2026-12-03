import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { PointGeoJsonSchema, PointJsonLdSchema, ErrorResponse } from '../components'

export const pointsHandler = new Hono()
  .get(
    '/points/:latitude,:longitude',
    describeRoute({
      description: 'Returns metadata about a given latitude/longitude point',
      operationId: 'point',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
            'X-Request-Id': { $ref: '#/components/headers/RequestId' },
            'X-Server-Id': { $ref: '#/components/headers/ServerId' },
          },
          content: {
            'application/geo+json': { schema: resolver(PointGeoJsonSchema) },
            'application/ld+json': { schema: resolver(PointJsonLdSchema) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      v.object({
        latitude: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: -90, maximum: 90, multipleOf: 0.0001 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-90),
          v.maxValue(90),
          v.multipleOf(0.0001),
        ),
        longitude: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: -180, maximum: 180, multipleOf: 0.0001 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-180),
          v.maxValue(180),
          v.multipleOf(0.0001),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/points/:latitude,:longitude/radio',
    describeRoute({
      description: 'Returns NOAA Weather Radio broadcast script for a latitude/longitude point',
      externalDocs: { url: 'https://www.w3.org/TR/speech-synthesis/' },
      operationId: 'point_radio',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
            'X-Request-Id': { $ref: '#/components/headers/RequestId' },
            'X-Server-Id': { $ref: '#/components/headers/ServerId' },
          },
          content: { 'application/ssml+xml': { schema: {} } },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      v.object({
        latitude: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: -90, maximum: 90, multipleOf: 0.0001 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-90),
          v.maxValue(90),
          v.multipleOf(0.0001),
        ),
        longitude: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: -180, maximum: 180, multipleOf: 0.0001 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-180),
          v.maxValue(180),
          v.multipleOf(0.0001),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/points/:latitude,:longitude/stations',
    describeRoute({
      description: 'Returns a list of observation stations for a given point',
      operationId: 'point_stations',
      responses: {
        '301': { description: 'redirect to gridpoint stations' },
        default: ErrorResponse,
      },
      deprecated: true,
    }),
    validator(
      'param',
      v.object({
        latitude: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: -90, maximum: 90, multipleOf: 0.0001 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-90),
          v.maxValue(90),
          v.multipleOf(0.0001),
        ),
        longitude: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: -180, maximum: 180, multipleOf: 0.0001 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-180),
          v.maxValue(180),
          v.multipleOf(0.0001),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
