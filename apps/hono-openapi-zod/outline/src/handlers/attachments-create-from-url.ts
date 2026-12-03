import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AttachmentSchema,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const attachmentsCreateFromUrlHandler = new Hono().post(
  '/attachments.createFromUrl',
  describeRoute({
    tags: ['Attachments'],
    summary: 'Create an attachment from a URL',
    description:
      'Fetch a file from a remote URL and store it as an attachment. Unlike `attachments.create`, the server downloads and uploads the file, so the returned attachment is immediately available.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(z.object({ data: AttachmentSchema.exactOptional() })),
          },
        },
      },
      '400': ValidationResponse,
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'attachmentsCreateFromUrl',
  }),
  validator(
    'json',
    z.object({
      url: z.url().meta({ description: 'The remote URL to fetch the file from.' }),
      documentId: z
        .uuid()
        .meta({ description: 'Identifier for the associated document, if any.' })
        .exactOptional(),
      id: z
        .uuid()
        .meta({ description: 'An optional client-generated identifier for the attachment.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
