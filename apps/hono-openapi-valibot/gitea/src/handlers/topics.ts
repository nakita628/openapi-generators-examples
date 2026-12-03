import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      q: v.string(),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
