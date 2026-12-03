import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'
import { ContentRatingSchema } from '../components'

export const contentratingsHandler = new Hono().get(
  '/contentratings',
  describeRoute({
    operationId: 'get_content_ratings',
    responses: {
      '200': {
        content: {
          'application/vnd.vimeo.contentrating+json': {
            schema: resolver(v.array(ContentRatingSchema)),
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
