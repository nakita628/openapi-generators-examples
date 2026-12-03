import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import { TopicListResponseResponse, ErrorResponse } from '../components'

export const topicsHandler = new Hono().get(
  '/topics/search',
  describeRoute({
    operationId: 'topicSearch',
    responses: { '200': TopicListResponseResponse, default: ErrorResponse },
    summary: 'search topics via keyword',
    tags: ['repository'],
  }),
  validator(
    'query',
    z.object({
      q: z.string(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
