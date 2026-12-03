import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.partial(v.object({ data: v.array(ViewSchema), pagination: PaginationSchema })),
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
    v.intersect([
      PaginationSchema,
      v.object({
        documentId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The document ID to retrieve views for'),
        ),
        includeSuspended: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Whether to include views from suspended users'),
        ),
      }),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
