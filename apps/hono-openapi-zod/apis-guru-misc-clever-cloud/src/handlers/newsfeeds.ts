import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const newsfeedsHandler = new Hono()
  .get(
    '/newsfeeds/blog',
    describeRoute({
      operationId: 'getNewsfeedsBlog',
      responses: { '200': { description: 'getBlogFeed' } },
      tags: ['all'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/newsfeeds/engineering',
    describeRoute({
      operationId: 'getNewsfeedEngineering',
      responses: { '200': { description: 'getEngineeringFeed' } },
      tags: ['all'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
