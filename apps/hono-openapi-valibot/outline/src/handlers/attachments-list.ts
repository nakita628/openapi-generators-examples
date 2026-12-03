import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AttachmentSchema,
  PaginationSchema,
  SortingSchema,
  PolicySchema,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const attachmentsListHandler = new Hono().post(
  '/attachments.list',
  describeRoute({
    tags: ['Attachments'],
    summary: 'List all attachments',
    description:
      'List all attachments in the workspace, optionally filtered by the document or user they are associated with.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  data: v.array(AttachmentSchema),
                  pagination: PaginationSchema,
                  policies: v.array(PolicySchema),
                }),
              ),
            ),
          },
        },
      },
      '400': ValidationResponse,
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'attachmentsList',
  }),
  validator(
    'json',
    v.intersect([
      PaginationSchema,
      SortingSchema,
      v.partial(
        v.object({
          documentId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Filter to attachments associated with this document.'),
          ),
          userId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Filter to attachments uploaded by this user.'),
          ),
        }),
      ),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
