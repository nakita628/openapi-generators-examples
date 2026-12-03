import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  LocationSchema,
  ReverseGeocodeLookupsErrorResponse,
  ReverseGeocodeLookupsResponse,
} from '../components'

export const usReverseGeocodeLookupsHandler = new Hono().post(
  '/us_reverse_geocode_lookups',
  describeRoute({
    operationId: 'reverse_geocode_lookup',
    summary: 'Reverse Geocode Lookup',
    description: 'Reverse geocode a valid US location with a live API key.',
    tags: ['Reverse Geocode Lookups'],
    responses: {
      '200': ReverseGeocodeLookupsResponse,
      default: ReverseGeocodeLookupsErrorResponse,
    },
  }),
  validator(
    'query',
    type({
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
    }),
  ),
  validator('json', LocationSchema),
  validator(
    'form',
    type({
      latitude: type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            })
            .pipe(
              type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .atLeast(-90)
                .atMost(90),
            ),
        )
          .or('null')
          .describe(
            'A positive or negative decimal indicating the geographic latitude of the address, specifying the north-to-south position of a location. This should be input with `longitude` to pinpoint locations on a map.\n',
          ),
      ),
      longitude: type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            })
            .pipe(
              type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .atLeast(-180)
                .atMost(180),
            ),
        )
          .or('null')
          .describe(
            'A positive or negative decimal indicating the geographic longitude of the address, specifying the north-to-south position of a location. This should be input with `latitude` to pinpoint locations on a map.\n',
          ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
