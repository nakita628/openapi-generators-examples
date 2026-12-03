import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
              z.array(
                z.object({
                  'alpha-2-code': z.string().exactOptional(),
                  'alpha-3-code': z.string().exactOptional(),
                  latitude: z.float32().exactOptional(),
                  longitude: z.float32().exactOptional(),
                  name: z.string().exactOptional(),
                }),
              ),
            ),
          },
          'application/xml': {
            schema: resolver(
              z.array(
                z.object({
                  'alpha-2-code': z.string().exactOptional(),
                  'alpha-3-code': z.string().exactOptional(),
                  latitude: z.float32().exactOptional(),
                  longitude: z.float32().exactOptional(),
                  name: z.string().exactOptional(),
                }),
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
  validator('query', z.object({ format: z.enum(['json', 'xml']).default('json').exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
