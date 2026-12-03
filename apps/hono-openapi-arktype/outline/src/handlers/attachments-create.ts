import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              type({
                'data?': type({
                  'maxUploadSize?': 'number',
                  'mode?': type("'post' | 'put'").describe(
                    'Indicates which presigned upload method the server is configured to use. When `post`, the client should perform a multipart form POST using `uploadUrl` and `form`. When `put`, the client should perform a PUT request to `url` with the supplied `headers`.',
                  ),
                  'uploadUrl?': type('string.url').describe(
                    'Present when `mode` is `post`. The endpoint to POST a multipart form upload to.',
                  ),
                  'form?': type({}).describe(
                    'Present when `mode` is `post`. The form fields to include in the multipart upload, including signed credentials.',
                  ),
                  'url?': type('string.url').describe(
                    'Present when `mode` is `put`. The presigned URL to PUT the file contents to.',
                  ),
                  'headers?': type({}).describe(
                    'Present when `mode` is `put`. The HTTP headers that must be sent with the PUT request.',
                  ),
                  'attachment?': AttachmentSchema,
                }),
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
    type({
      name: type('string').describe('Name of the file attachment.'),
      'documentId?': type('string.uuid').describe(
        'Identifier for the associated document, if any.',
      ),
      contentType: type('string').describe('MIME type of the file attachment.'),
      size: type('number.integer >= 0').describe('Size of the file attachment in bytes.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
