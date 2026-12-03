import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const getRecentChangesHandler = new Hono().get(
  '/getRecentChanges',
  describeRoute({
    description:
      'getRecentChangesGet the recently changed pathways.<br>Note: the recent changes table only retains items for a limited time (2 months), so there is no guarantee that you will get all changes when the timestamp points to a date that is more than 2 months in the past.',
    responses: { '200': { description: 'everything ok' } },
    tags: ['History', 'All functions'],
  }),
  validator(
    'query',
    v.object({
      timestamp: v.string(),
      format: v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
