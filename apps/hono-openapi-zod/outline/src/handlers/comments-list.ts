import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  PaginationSchema,
  SortingSchema,
  CommentSchema,
  PolicySchema,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const commentsListHandler = new Hono().post(
  '/comments.list',
  describeRoute({
    tags: ['Comments'],
    summary: 'List all comments',
    description: 'This method will list all comments matching the given properties.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                data: z.array(CommentSchema).exactOptional(),
                policies: z.array(PolicySchema).exactOptional(),
                pagination: PaginationSchema.exactOptional(),
              }),
            ),
          },
        },
      },
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'commentsList',
  }),
  validator(
    'json',
    z.intersection(
      z.intersection(PaginationSchema, SortingSchema),
      z.object({
        documentId: z.uuid().meta({ description: 'Filter to a specific document' }).exactOptional(),
        collectionId: z
          .uuid()
          .meta({ description: 'Filter to a specific collection' })
          .exactOptional(),
        includeAnchorText: z
          .boolean()
          .meta({
            description:
              'Include the document text that the comment is anchored to, if any, in the response.',
          })
          .exactOptional(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
