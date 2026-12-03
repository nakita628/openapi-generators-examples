import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      lang: v.picklist(['en', 'cy', 'ga', 'gd', 'pi']),
      rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
      availability: v.optional(v.picklist(['all', 'available']), 'available'),
      mixin: v.optional(v.union([v.literal('live'), v.literal('promotions')])),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
