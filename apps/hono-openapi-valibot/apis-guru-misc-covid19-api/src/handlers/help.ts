import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const helpHandler = new Hono().get(
  '/help/countries',
  describeRoute({
    description: 'Get name name, alpha-2, alpha-3 code, latitude and longitude for every country.',
    operationId: 'getListOfCountries',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.array(
                v.partial(
                  v.object({
                    'alpha-2-code': v.string(),
                    'alpha-3-code': v.string(),
                    latitude: v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    longitude: v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    name: v.string(),
                  }),
                ),
              ),
            ),
          },
          'application/xml': {
            schema: resolver(
              v.array(
                v.partial(
                  v.object({
                    'alpha-2-code': v.string(),
                    'alpha-3-code': v.string(),
                    latitude: v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    longitude: v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    name: v.string(),
                  }),
                ),
              ),
            ),
          },
        },
        description:
          'Get name name, alpha-2, alpha-3 code, latitude and longitude for every country',
      },
    },
    summary: 'getListOfCountries',
    tags: ['Help'],
  }),
  validator('query', v.object({ format: v.optional(v.picklist(['json', 'xml']), 'json') })),
  (c) => { throw new Error('Not implemented') },
)
