import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const cqactionsHtmlHandler = new Hono().post(
  '/.cqactions.html',
  describeRoute({
    operationId: 'postCqActions',
    responses: { default: { description: 'Default response' } },
    tags: ['cq'],
  }),
  validator('query', type({ authorizableId: 'string', changelog: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
