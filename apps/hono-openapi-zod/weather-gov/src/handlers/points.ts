import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        latitude: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(-90).max(90).multipleOf(0.0001),
        ),
        longitude: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(-180).max(180).multipleOf(0.0001),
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
      z.object({
        latitude: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(-90).max(90).multipleOf(0.0001),
        ),
        longitude: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(-180).max(180).multipleOf(0.0001),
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
      z.object({
        latitude: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(-90).max(90).multipleOf(0.0001),
        ),
        longitude: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(-180).max(180).multipleOf(0.0001),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
