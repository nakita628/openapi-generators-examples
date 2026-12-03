import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const saveCurationTagHandler = new Hono().get(
  '/saveCurationTag',
  describeRoute({
    description: 'saveCurationTag',
    responses: { '200': { description: 'everything ok' } },
    tags: ['All functions', 'Write (create/update/delete)', 'Curation tags'],
  }),
  validator(
    'query',
    type({
      pwId: 'string',
      tagName: 'string',
      text: 'string',
      revision: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      auth: 'string',
      username: 'string',
      'format?': "'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'",
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
