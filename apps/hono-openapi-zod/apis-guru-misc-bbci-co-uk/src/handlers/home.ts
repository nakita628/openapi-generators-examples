import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { IblSchema } from '../components'

export const homeHandler = new Hono().get(
  '/home/highlights',
  describeRoute({
    description: 'Get programme highlights',
    operationId: 'Get_Programme highlights_',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(IblSchema) } },
        description: 'Default response',
      },
    },
    security: [],
    summary: 'Get programme highlights',
    tags: ['Programmes (TLEOs)'],
  }),
  validator(
    'query',
    z.object({
      lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']),
      rights: z.enum(['mobile', 'tv', 'web']).default('web'),
      availability: z.enum(['all', 'available']).default('available'),
      mixin: z.union([z.literal('live'), z.literal('promotions')]).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
