import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const getPathwayInfoHandler = new Hono().get(
  '/getPathwayInfo',
  describeRoute({
    description:
      'getPathwayInfoGet some general info about the pathway, such as the name, species, without downloading the GPML.',
    responses: { '200': { description: 'everything ok' } },
    tags: ['Pathway information', 'All functions'],
  }),
  validator(
    'query',
    v.object({
      pwId: v.string(),
      format: v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
