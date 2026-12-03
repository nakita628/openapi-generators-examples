import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const setClientApiKeyHandler = new Hono().get(
  '/setClientApiKey',
  describeRoute({
    tags: ['search'],
    operationId: 'setClientApiKey',
    summary: 'Switch the API key used to authenticate requests',
    description: 'Switch the API key used to authenticate requests.\n',
    responses: { '204': { description: 'No content.' } },
  }),
  validator('query', v.object({ apiKey: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
