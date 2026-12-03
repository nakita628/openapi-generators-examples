import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
              type({
                'AreaSquareMiles?': 'string',
                'City?': 'string',
                'Code?': 'string',
                'Credits?': 'string',
                'ElderlyHouseholdPercent?': 'string',
                'FarmerHouseholdPercent?': 'string',
                'IncomePercent100k?': 'string',
                'IncomePercent200k?': 'string',
                'IncomePercent50k?': 'string',
                'Latitude?': 'string',
                'Longitude?': 'string',
                'MarriedHouseholdPercent?': 'string',
                'Population?': 'string',
                'State?': 'string',
                'ZipCode?': 'string',
              }),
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
  validator('query', type({ license: 'string', zip: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
