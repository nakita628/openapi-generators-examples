import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const findInteractionsHandler = new Hono().get(
  '/findInteractions',
  describeRoute({
    description: 'findInteractionsFind interactions defined in WikiPathways pathways.',
    responses: { '200': { description: 'everything ok' } },
    tags: ['Search', 'All functions'],
  }),
  validator(
    'query',
    v.object({
      query: v.string(),
      format: v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
