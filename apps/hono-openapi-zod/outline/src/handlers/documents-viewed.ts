import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              z.object({
                data: z.array(DocumentSchema).exactOptional(),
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
    operationId: 'documentsViewed',
  }),
  validator(
    'json',
    z.intersection(
      PaginationSchema,
      z.object({
        sort: z
          .enum(['updatedAt', 'createdAt'])
          .default('updatedAt')
          .meta({
            description:
              'The field to sort by. Note that sorting is by a column of the view record, not the document itself.',
          })
          .exactOptional(),
        direction: z
          .enum(['ASC', 'DESC'])
          .default('DESC')
          .meta({ examples: ['DESC'] })
          .exactOptional(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
