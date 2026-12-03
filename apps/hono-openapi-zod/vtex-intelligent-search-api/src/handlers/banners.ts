import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { BannersSchema } from '../components'

export const bannersHandler = new Hono().get(
  '/banners/:facets',
  describeRoute({
    description:
      'Lists the banners registered for a given query. Check the [configuring banners documentation](https://help.vtex.com/en/tracks/vtex-intelligent-search--19wrbB7nEQcmwzDPl1l4Cb/4ViKEivLJtJsvpaW0aqIQ5) for a full explanation of the banner feature.',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(BannersSchema) } },
        description: 'OK',
      },
    },
    summary: 'Get list of banners registered for query',
    tags: ['Product List Page'],
  }),
  validator('param', z.object({ facets: z.string().nullable().default('/') })),
  validator(
    'query',
    z.object({ query: z.string().exactOptional(), locale: z.string().nullable().exactOptional() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
