import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const typesHandler = new Hono().get(
  '/types/:id',
  describeRoute({
    operationId: 'getTypesById',
    responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
    security: [{ api_key: [] }, { api_token: [] }],
    summary: 'getTypesById()',
    tags: ['type'],
  }),
  validator('param', z.object({ id: z.string() })),
  validator('query', z.object({ key: z.string(), token: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
