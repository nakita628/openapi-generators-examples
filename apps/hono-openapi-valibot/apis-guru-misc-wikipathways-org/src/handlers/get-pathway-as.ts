import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const getPathwayAsHandler = new Hono().get(
  '/getPathwayAs',
  describeRoute({
    description: 'getPathwayAsDownload a pathway in the specified file format.',
    responses: { '200': { description: 'everything ok' } },
    tags: ['Download', 'All functions'],
  }),
  validator(
    'query',
    v.object({
      fileType: v.string(),
      pwId: v.string(),
      revision: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      format: v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
