import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  PaginationSchema,
  ViewSchema,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const viewsListHandler = new Hono().post(
  '/views.list',
  describeRoute({
    tags: ['Views'],
    summary: 'List all views',
    description: 'List all users that have viewed a document and the overall view count.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                data: z.array(ViewSchema).exactOptional(),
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
    operationId: 'viewsList',
  }),
  validator(
    'json',
    z.intersection(
      PaginationSchema,
      z.object({
        documentId: z.uuid().meta({ description: 'The document ID to retrieve views for' }),
        includeSuspended: z
          .boolean()
          .default(false)
          .meta({ description: 'Whether to include views from suspended users' })
          .exactOptional(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
