import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const getCurationTagHistoryHandler = new Hono().get(
  '/getCurationTagHistory',
  describeRoute({
    description: 'getCurationTagHistory',
    responses: { '200': { description: 'everything ok' } },
    tags: ['All functions', 'History', 'Curation tags'],
  }),
  validator(
    'query',
    v.object({
      pwId: v.string(),
      timestamp: v.optional(v.string()),
      format: v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
