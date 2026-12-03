import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'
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
            schema: resolver(v.array(ContentRatingSchema)),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
