import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const openapiTypeHandler = new Hono().get(
  '/openapi.:type',
  describeRoute({
    description: 'Get the swagger for this API as {type}. Type can be either "yml" or "json".',
    responses: { '200': { description: 'This API swagger documentation in {type} format.' } },
    summary: 'Get the swagger for this API as {type}',
    tags: ['all'],
  }),
  validator('param', z.object({ type: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
