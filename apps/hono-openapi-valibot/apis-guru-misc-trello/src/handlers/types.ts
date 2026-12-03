import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const typesHandler = new Hono().get(
  '/types/:id',
  describeRoute({
    operationId: 'getTypesById',
    responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
    security: [{ api_key: [] }, { api_token: [] }],
    summary: 'getTypesById()',
    tags: ['type'],
  }),
  validator('param', v.object({ id: v.string() })),
  validator('query', v.object({ key: v.string(), token: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
