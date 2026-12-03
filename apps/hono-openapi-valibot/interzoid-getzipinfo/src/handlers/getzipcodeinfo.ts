import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const getzipcodeinfoHandler = new Hono().get(
  '/getzipcodeinfo',
  describeRoute({
    description:
      'For a given zip code, detailed information is returned, including city, state, latitude, longitude, area size, and various population demographics, including income, age, and presence of farming data.',
    operationId: 'getzipcodeinfo',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  AreaSquareMiles: v.string(),
                  City: v.string(),
                  Code: v.string(),
                  Credits: v.string(),
                  ElderlyHouseholdPercent: v.string(),
                  FarmerHouseholdPercent: v.string(),
                  IncomePercent100k: v.string(),
                  IncomePercent200k: v.string(),
                  IncomePercent50k: v.string(),
                  Latitude: v.string(),
                  Longitude: v.string(),
                  MarriedHouseholdPercent: v.string(),
                  Population: v.string(),
                  State: v.string(),
                  ZipCode: v.string(),
                }),
              ),
            ),
          },
        },
        description: 'Zip code detailed code information',
      },
      '400': { description: 'bad request - insufficient parameters' },
      '402': { description: 'credits exhausted' },
      '403': { description: 'invalid license API key' },
      '404': { description: 'zip code not found' },
      '405': { description: 'method not allowed' },
      '500': { description: 'internal server error' },
    },
    summary: 'Gets detailed zip code information',
    tags: ['Detailed Zip Code Information'],
  }),
  validator('query', v.object({ license: v.string(), zip: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
