import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      q: 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
