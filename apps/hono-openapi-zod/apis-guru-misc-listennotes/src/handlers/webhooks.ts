import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import { PodcastMinimumRssSchema, RssFieldSchema } from '../components'

export const webhooksHandler = new Hono()
  .post(
    '/podcastDeleted',
    describeRoute({
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator('json', PodcastMinimumRssSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/podcastsSubmitAccepted',
    describeRoute({
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator('json', PodcastMinimumRssSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/podcastsSubmitRejected',
    describeRoute({
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'json',
      z.object({ podcast: z.object({ rss: RssFieldSchema.exactOptional() }).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
