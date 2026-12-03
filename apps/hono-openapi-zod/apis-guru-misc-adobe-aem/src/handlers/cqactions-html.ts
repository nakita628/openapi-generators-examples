import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const cqactionsHtmlHandler = new Hono().post(
  '/.cqactions.html',
  describeRoute({
    operationId: 'postCqActions',
    responses: { default: { description: 'Default response' } },
    tags: ['cq'],
  }),
  validator('query', z.object({ authorizableId: z.string(), changelog: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
