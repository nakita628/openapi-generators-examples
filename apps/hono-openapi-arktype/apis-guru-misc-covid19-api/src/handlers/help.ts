import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
              type(
                type({
                  'alpha-2-code?': 'string',
                  'alpha-3-code?': 'string',
                  'latitude?': type('number')
                    .atLeast(-3.4028234663852886e38)
                    .atMost(3.4028234663852886e38),
                  'longitude?': type('number')
                    .atLeast(-3.4028234663852886e38)
                    .atMost(3.4028234663852886e38),
                  'name?': 'string',
                }),
              ).array(),
            ),
          },
          'application/xml': {
            schema: resolver(
              type(
                type({
                  'alpha-2-code?': 'string',
                  'alpha-3-code?': 'string',
                  'latitude?': type('number')
                    .atLeast(-3.4028234663852886e38)
                    .atMost(3.4028234663852886e38),
                  'longitude?': type('number')
                    .atLeast(-3.4028234663852886e38)
                    .atMost(3.4028234663852886e38),
                  'name?': 'string',
                }),
              ).array(),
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
  validator('query', type({ 'format?': "'json' | 'xml'" })),
  (c) => { throw new Error('Not implemented') },
)
