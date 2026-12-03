import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ProtectionResultSchema } from '../components'

export const protectionHandler = new Hono().get(
  '/protection',
  describeRoute({
    description:
      'Get daily protection time by location, UV Index from and UV Index to with 10 minutes accuracy. Optional altitide and ozone level could be provided.',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(ProtectionResultSchema) } },
        description: '',
      },
    },
  }),
  validator(
    'query',
    v.object({
      lat: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('latitude, from -90.00 to 90.00'),
        v.metadata({ examples: [78.67] }),
      ),
      lng: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('longitude, from -180.00 to 180.00'),
        v.metadata({ examples: [115.67] }),
      ),
      from: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('UV Index from value for protection datetime lookup. From 0 to 40.'),
        v.metadata({ examples: [2.5] }),
      ),
      to: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('UV Index to value for protection datetime lookup. From 0 to 40.'),
        v.metadata({ examples: [3.6] }),
      ),
      alt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.description(
            'Altitude in meters, from 0 to 10000m, 0m by default. If provided the altitude correction factor will be applied to clear sky sea level UV Index value.',
          ),
          v.metadata({ examples: [1050] }),
        ),
      ),
      ozone: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.description(
            'Ozone in du (Dobson Units), from 100 to 550du, the latest forecast from OMI dataset is used by default.',
          ),
          v.metadata({ examples: [304.5] }),
        ),
      ),
    }),
  ),
  validator(
    'header',
    v.object({
      'x-access-token': v.pipe(
        v.string(),
        v.description('This header is used to send data that contains your OpenUV API key'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
