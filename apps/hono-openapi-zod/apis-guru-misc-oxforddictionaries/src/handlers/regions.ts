import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { RegionsSchema } from '../components'

export const regionsHandler = new Hono().get(
  '/regions/:source_language',
  describeRoute({
    description:
      'Returns a list of the available [regions](documentation/glossary?term=regions) for a given monolingual language dataset.\n',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(RegionsSchema) } },
        description: 'Successful response.',
      },
      '404': { description: 'Unknown source_language.' },
    },
    summary: 'Lists available regions in a monolingual dataset',
    tags: ['Utility'],
  }),
  validator('param', z.object({ source_language: z.literal('en') })),
  validator(
    'header',
    z.object({
      app_id: z.string().default('5037d509'),
      app_key: z.string().default('4dc1aebaa63721f0f8e79a55e2514bc7'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
