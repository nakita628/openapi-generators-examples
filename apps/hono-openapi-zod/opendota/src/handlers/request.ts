import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const requestHandler = new Hono()
  .get(
    '/request/:jobId',
    describeRoute({
      operationId: 'get_request_by_job_id',
      summary: 'GET /request/{jobId}',
      description: 'Get parse request state',
      tags: ['request'],
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json; charset=utf-8': { schema: resolver(z.object({})) } },
        },
      },
    }),
    validator('param', z.object({ jobId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/request/:match_id',
    describeRoute({
      operationId: 'post_request_by_job_id',
      summary: 'POST /request/{match_id}',
      description:
        'Submit a new parse request. This call counts as 10 calls for rate limit (but not billing) purposes.',
      tags: ['request'],
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json; charset=utf-8': { schema: resolver(z.object({})) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        match_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
