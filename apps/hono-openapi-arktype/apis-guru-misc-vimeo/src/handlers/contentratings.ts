import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'
import { ContentRatingSchema } from '../components'

export const contentratingsHandler = new Hono().get(
  '/contentratings',
  describeRoute({
    operationId: 'get_content_ratings',
    responses: {
      '200': {
        content: {
          'application/vnd.vimeo.contentrating+json': {
            schema: resolver(type(ContentRatingSchema).array()),
          },
        },
        description: 'The content ratings were returned.',
      },
    },
    summary: 'Get all content ratings',
    tags: ['Videos\\Content Ratings'],
  }),
  (c) => { throw new Error('Not implemented') },
)
