import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { ContentRatingSchema } from '../components'

export const contentratingsHandler = new Hono().get(
  '/contentratings',
  describeRoute({
    summary: 'Get all content ratings',
    description: 'This method returns all available content ratings.',
    operationId: 'get_content_ratings',
    tags: ['Videos\\Content ratings'],
    responses: {
      '200': {
        description: 'The content ratings were returned.',
        content: {
          'application/vnd.vimeo.contentrating+json': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ContentRatingSchema))),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
