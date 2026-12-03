import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(50),
        )
        .default(5)
        .meta({ examples: [5] })
        .exactOptional(),
    }),
  ),
  validator('json', LocationSchema),
  validator(
    'form',
    z.object({
      latitude: z.preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().min(-90).max(90),
          )
          .nullable()
          .meta({
            description:
              'A positive or negative decimal indicating the geographic latitude of the address, specifying the north-to-south position of a location. This should be input with `longitude` to pinpoint locations on a map.\n',
          }),
      ),
      longitude: z.preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().min(-180).max(180),
          )
          .nullable()
          .meta({
            description:
              'A positive or negative decimal indicating the geographic longitude of the address, specifying the north-to-south position of a location. This should be input with `latitude` to pinpoint locations on a map.\n',
          }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
