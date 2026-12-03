import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      size: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(50),
          ),
          '5',
        ),
        v.metadata({ examples: [5], default: 5 }),
      ),
    }),
  ),
  validator('json', LocationSchema),
  validator(
    'form',
    v.object({
      latitude: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: -90, maximum: 90 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
              v.minValue(-90),
              v.maxValue(90),
            ),
          ),
        ),
        v.description(
          'A positive or negative decimal indicating the geographic latitude of the address, specifying the north-to-south position of a location. This should be input with `longitude` to pinpoint locations on a map.\n',
        ),
      ),
      longitude: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: -180, maximum: 180 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
              v.minValue(-180),
              v.maxValue(180),
            ),
          ),
        ),
        v.description(
          'A positive or negative decimal indicating the geographic longitude of the address, specifying the north-to-south position of a location. This should be input with `latitude` to pinpoint locations on a map.\n',
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
