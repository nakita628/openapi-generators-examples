import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.partial(
                v.object({
                  data: v.partial(
                    v.object({
                      maxUploadSize: v.number(),
                      mode: v.pipe(
                        v.picklist(['post', 'put']),
                        v.description(
                          'Indicates which presigned upload method the server is configured to use. When `post`, the client should perform a multipart form POST using `uploadUrl` and `form`. When `put`, the client should perform a PUT request to `url` with the supplied `headers`.',
                        ),
                      ),
                      uploadUrl: v.pipe(
                        v.pipe(v.string(), v.url()),
                        v.description(
                          'Present when `mode` is `post`. The endpoint to POST a multipart form upload to.',
                        ),
                      ),
                      form: v.pipe(
                        v.object({}),
                        v.description(
                          'Present when `mode` is `post`. The form fields to include in the multipart upload, including signed credentials.',
                        ),
                      ),
                      url: v.pipe(
                        v.pipe(v.string(), v.url()),
                        v.description(
                          'Present when `mode` is `put`. The presigned URL to PUT the file contents to.',
                        ),
                      ),
                      headers: v.pipe(
                        v.object({}),
                        v.description(
                          'Present when `mode` is `put`. The HTTP headers that must be sent with the PUT request.',
                        ),
                      ),
                      attachment: AttachmentSchema,
                    }),
                  ),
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
    operationId: 'attachmentsCreate',
  }),
  validator(
    'json',
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the file attachment.'),
        v.metadata({ examples: ['image.png'] }),
      ),
      documentId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Identifier for the associated document, if any.'),
        ),
      ),
      contentType: v.pipe(
        v.string(),
        v.description('MIME type of the file attachment.'),
        v.metadata({ examples: ['image/png'] }),
      ),
      size: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('Size of the file attachment in bytes.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
