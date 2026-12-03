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

export const attachmentsCreateHandler = new Hono().post(
  '/attachments.create',
  describeRoute({
    tags: ['Attachments'],
    summary: 'Create an attachment',
    description:
      'Creating an attachment object creates a database record and returns the inputs needed to generate a signed url and upload the file from the client to cloud storage.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                data: z
                  .object({
                    maxUploadSize: z.number().exactOptional(),
                    mode: z
                      .enum(['post', 'put'])
                      .meta({
                        description:
                          'Indicates which presigned upload method the server is configured to use. When `post`, the client should perform a multipart form POST using `uploadUrl` and `form`. When `put`, the client should perform a PUT request to `url` with the supplied `headers`.',
                      })
                      .exactOptional(),
                    uploadUrl: z
                      .url()
                      .meta({
                        description:
                          'Present when `mode` is `post`. The endpoint to POST a multipart form upload to.',
                      })
                      .exactOptional(),
                    form: z
                      .object({})
                      .meta({
                        description:
                          'Present when `mode` is `post`. The form fields to include in the multipart upload, including signed credentials.',
                      })
                      .exactOptional(),
                    url: z
                      .url()
                      .meta({
                        description:
                          'Present when `mode` is `put`. The presigned URL to PUT the file contents to.',
                      })
                      .exactOptional(),
                    headers: z
                      .object({})
                      .meta({
                        description:
                          'Present when `mode` is `put`. The HTTP headers that must be sent with the PUT request.',
                      })
                      .exactOptional(),
                    attachment: AttachmentSchema.exactOptional(),
                  })
                  .exactOptional(),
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
    operationId: 'attachmentsCreate',
  }),
  validator(
    'json',
    z.object({
      name: z
        .string()
        .meta({ description: 'Name of the file attachment.', examples: ['image.png'] }),
      documentId: z
        .uuid()
        .meta({ description: 'Identifier for the associated document, if any.' })
        .exactOptional(),
      contentType: z
        .string()
        .meta({ description: 'MIME type of the file attachment.', examples: ['image/png'] }),
      size: z.int().min(0).meta({ description: 'Size of the file attachment in bytes.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
