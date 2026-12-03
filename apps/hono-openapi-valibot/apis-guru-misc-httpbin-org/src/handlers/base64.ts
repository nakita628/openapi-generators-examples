import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const base64Handler = new Hono().get(
  '/base64/:value',
  describeRoute({
    responses: { '200': { description: 'Decoded base64 content.' } },
    summary: 'Decodes base64url-encoded string.',
    tags: ['Dynamic data'],
  }),
  validator('param', v.object({ value: v.optional(v.string(), 'SFRUUEJJTiBpcyBhd2Vzb21l') })),
  (c) => { throw new Error('Not implemented') },
)
