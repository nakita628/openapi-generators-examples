import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const getXrefListHandler = new Hono().get(
  '/getXrefList',
  describeRoute({
    description: 'getXrefList',
    responses: { '200': { description: 'everything ok' } },
    tags: ['Download', 'All functions'],
  }),
  validator(
    'query',
    v.object({
      pwId: v.string(),
      code: v.string(),
      format: v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
