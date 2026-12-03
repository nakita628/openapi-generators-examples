import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const cqactionsHtmlHandler = new Hono().post(
  '/.cqactions.html',
  describeRoute({
    operationId: 'postCqActions',
    responses: { default: { description: 'Default response' } },
    tags: ['cq'],
  }),
  validator('query', v.object({ authorizableId: v.string(), changelog: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
