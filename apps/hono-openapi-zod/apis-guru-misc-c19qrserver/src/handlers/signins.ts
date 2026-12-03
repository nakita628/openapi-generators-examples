import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { SigninSchema, KeyFailureResponse, UnauthorizedResponse } from '../components'

export const signinsHandler = new Hono().get(
  '/signins',
  describeRoute({
    description: 'Returns a list of signin objects sorted by signin ID descending.',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(z.array(SigninSchema)) } },
        description: 'Successful response',
      },
      '401': UnauthorizedResponse,
      '503': KeyFailureResponse,
    },
    summary: 'Get signin info',
    tags: ['Attendees signins'],
  }),
  validator(
    'query',
    z.object({
      less_than: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      return_count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(100)
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
