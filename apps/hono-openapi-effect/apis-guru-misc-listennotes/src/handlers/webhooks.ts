import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
    validator('json', Schema.toStandardSchemaV1(PodcastMinimumRssSchema)),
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
    validator('json', Schema.toStandardSchemaV1(PodcastMinimumRssSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          podcast: Schema.optionalKey(Schema.Struct({ rss: Schema.optionalKey(RssFieldSchema) })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
