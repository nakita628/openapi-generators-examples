import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const getColoredPathwayHandler = new Hono().get(
  '/getColoredPathway',
  describeRoute({
    description: 'getColoredPathwayGet a colored image version of the pathway.',
    responses: { '200': { description: 'everything ok' } },
    tags: ['All functions', 'Download'],
  }),
  validator(
    'query',
    v.object({
      pwId: v.string(),
      revision: v.string(),
      graphId: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.any()),
      ),
      color: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.any()),
      ),
      fileType: v.string(),
      format: v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
