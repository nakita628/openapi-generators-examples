import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              z.object({
                data: z.array(AttachmentSchema).exactOptional(),
                pagination: PaginationSchema.exactOptional(),
                policies: z.array(PolicySchema).exactOptional(),
              }),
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
    z.intersection(
      z.intersection(PaginationSchema, SortingSchema),
      z.object({
        documentId: z
          .uuid()
          .meta({ description: 'Filter to attachments associated with this document.' })
          .exactOptional(),
        userId: z
          .uuid()
          .meta({ description: 'Filter to attachments uploaded by this user.' })
          .exactOptional(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
