import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
              z.object({
                AreaSquareMiles: z.string().exactOptional(),
                City: z.string().exactOptional(),
                Code: z.string().exactOptional(),
                Credits: z.string().exactOptional(),
                ElderlyHouseholdPercent: z.string().exactOptional(),
                FarmerHouseholdPercent: z.string().exactOptional(),
                IncomePercent100k: z.string().exactOptional(),
                IncomePercent200k: z.string().exactOptional(),
                IncomePercent50k: z.string().exactOptional(),
                Latitude: z.string().exactOptional(),
                Longitude: z.string().exactOptional(),
                MarriedHouseholdPercent: z.string().exactOptional(),
                Population: z.string().exactOptional(),
                State: z.string().exactOptional(),
                ZipCode: z.string().exactOptional(),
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
  validator('query', z.object({ license: z.string(), zip: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
