import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const typesHandler = new Hono().get(
  '/types/:id',
  describeRoute({
    operationId: 'getTypesById',
    responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
    security: [{ api_key: [] }, { api_token: [] }],
    summary: 'getTypesById()',
    tags: ['type'],
  }),
  validator('param', type({ id: 'string' })),
  validator('query', type({ key: 'string', token: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
