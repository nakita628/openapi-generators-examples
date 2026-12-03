import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const setClientApiKeyHandler = new Hono().get(
  '/setClientApiKey',
  describeRoute({
    tags: ['search'],
    operationId: 'setClientApiKey',
    summary: 'Switch the API key used to authenticate requests',
    description: 'Switch the API key used to authenticate requests.\n',
    responses: { '204': { description: 'No content.' } },
  }),
  validator('query', type({ apiKey: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
