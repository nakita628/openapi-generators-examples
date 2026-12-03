import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const saveCurationTagHandler = new Hono().get(
  '/saveCurationTag',
  describeRoute({
    description: 'saveCurationTag',
    responses: { '200': { description: 'everything ok' } },
    tags: ['All functions', 'Write (create/update/delete)', 'Curation tags'],
  }),
  validator(
    'query',
    v.object({
      pwId: v.string(),
      tagName: v.string(),
      text: v.string(),
      revision: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      auth: v.string(),
      username: v.string(),
      format: v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
