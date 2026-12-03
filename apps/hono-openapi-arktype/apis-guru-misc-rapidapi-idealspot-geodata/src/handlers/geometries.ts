import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  Describetheregionwithin5minutedriveTimeofageographicpointSchema,
  FetchAdministrativeRegionsusingLatLngSchema,
} from '../components'

export const geometriesHandler = new Hono()
  .get(
    '/geometries/geometry',
    describeRoute({
      deprecated: false,
      description: 'Fetch location GeoJSON',
      operationId: 'FetchGeometries',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              schema: resolver(Describetheregionwithin5minutedriveTimeofageographicpointSchema),
            },
          },
          description: '',
          headers: {
            Connection: { schema: { default: 'keep-alive', type: 'string' } },
            'Content-Encoding': { schema: { default: 'gzip', type: 'string' } },
            'Content-Length': { schema: { default: '16704', type: 'string' } },
            Date: { schema: { default: 'Fri, 26 Jun 2020 01:37:31 GMT', type: 'string' } },
            Server: { schema: { default: 'RapidAPI-1.1.15', type: 'string' } },
            Vary: { schema: { default: 'Accept-Encoding', type: 'string' } },
            Via: { schema: { default: '1.1 google', type: 'string' } },
            'X-RapidAPI-Region': { schema: { default: 'AWS - us-east-1', type: 'string' } },
            'X-RapidAPI-Version': { schema: { default: '1.1.15', type: 'string' } },
            'access-control-allow-credentials': { schema: { default: 'true', type: 'string' } },
            'access-control-allow-origin': { schema: { default: '*', type: 'string' } },
            'access-control-expose-headers': { schema: { default: '', type: 'string' } },
            'cache-control': {
              schema: { default: 'max-age=0, private, must-revalidate', type: 'string' },
            },
          },
        },
      },
      security: [],
      summary: 'Fetch Geometries',
      tags: ['Geometries API'],
    }),
    validator('query', type({ 'location[]': 'string' })),
    validator('header', type({ 'x-rapidapi-key': 'string', 'x-rapidapi-host': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/geometries/regions/intersecting/:latitude/:longitude',
    describeRoute({
      deprecated: false,
      description:
        'For given latitude and longitude, find intersecting administrative regions. Region polygons are simplified for web mapping.',
      operationId: 'FetchAdministrativeRegionsusingLat/Lng',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              schema: resolver(FetchAdministrativeRegionsusingLatLngSchema),
            },
          },
          description: '',
          headers: {
            Connection: { schema: { default: 'keep-alive', type: 'string' } },
            'Content-Encoding': { schema: { default: 'gzip', type: 'string' } },
            Date: { schema: { default: 'Fri, 26 Jun 2020 01:40:28 GMT', type: 'string' } },
            Server: { schema: { default: 'RapidAPI-1.1.15', type: 'string' } },
            Vary: { schema: { default: 'Accept-Encoding', type: 'string' } },
            Via: { schema: { default: '1.1 google', type: 'string' } },
            'X-RapidAPI-Region': { schema: { default: 'AWS - us-east-1', type: 'string' } },
            'X-RapidAPI-Version': { schema: { default: '1.1.15', type: 'string' } },
            'access-control-allow-credentials': { schema: { default: 'true', type: 'string' } },
            'access-control-allow-origin': { schema: { default: '*', type: 'string' } },
            'access-control-expose-headers': { schema: { default: '', type: 'string' } },
            'cache-control': {
              schema: { default: 'max-age=0, private, must-revalidate', type: 'string' },
            },
            'transfer-encoding': { schema: { default: 'chunked', type: 'string' } },
          },
        },
      },
      security: [],
      summary: 'Fetch Administrative Regions using Lat/Lng',
      tags: ['Geometries API'],
    }),
    validator(
      'param',
      type({
        latitude: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        longitude: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    validator('header', type({ 'x-rapidapi-key': 'string', 'x-rapidapi-host': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
