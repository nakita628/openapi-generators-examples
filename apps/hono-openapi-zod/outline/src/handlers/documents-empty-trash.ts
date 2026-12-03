import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'
import { UnauthorizedResponse, UnauthenticatedResponse, RateLimitedResponse } from '../components'

export const documentsEmptyTrashHandler = new Hono().post(
  '/documents.empty_trash',
  describeRoute({
    tags: ['Documents'],
    summary: 'Empty trash',
    description:
      'Permanently delete all documents in the trash. This action is irreversible. Only available to admin users.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                success: z
                  .boolean()
                  .meta({ examples: [true] })
                  .exactOptional(),
              }),
            ),
          },
        },
      },
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'documentsEmptyTrash',
  }),
  (c) => { throw new Error('Not implemented') },
)
