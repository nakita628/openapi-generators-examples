import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  PaginationSchema,
  DocumentSchema,
  PolicySchema,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const documentsViewedHandler = new Hono().post(
  '/documents.viewed',
  describeRoute({
    tags: ['Documents'],
    summary: 'List all recently viewed documents',
    description: 'This method will list all documents recently viewed by the current user.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  data: v.array(DocumentSchema),
                  policies: v.array(PolicySchema),
                  pagination: PaginationSchema,
                }),
              ),
            ),
          },
        },
      },
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'documentsViewed',
  }),
  validator(
    'json',
    v.intersect([
      PaginationSchema,
      v.object({
        sort: v.pipe(
          v.optional(v.picklist(['updatedAt', 'createdAt']), 'updatedAt'),
          v.description(
            'The field to sort by. Note that sorting is by a column of the view record, not the document itself.',
          ),
        ),
        direction: v.pipe(
          v.optional(v.picklist(['ASC', 'DESC']), 'DESC'),
          v.metadata({ examples: ['DESC'] }),
        ),
      }),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
