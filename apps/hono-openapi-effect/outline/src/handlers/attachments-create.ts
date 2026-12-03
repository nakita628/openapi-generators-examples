import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  data: Schema.optionalKey(
                    Schema.Struct({
                      maxUploadSize: Schema.optionalKey(Schema.Number),
                      mode: Schema.optionalKey(
                        Schema.Literals(['post', 'put']).annotate({
                          description:
                            'Indicates which presigned upload method the server is configured to use. When `post`, the client should perform a multipart form POST using `uploadUrl` and `form`. When `put`, the client should perform a PUT request to `url` with the supplied `headers`.',
                        }),
                      ),
                      uploadUrl: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => URL.canParse(input)),
                        ).annotate({
                          description:
                            'Present when `mode` is `post`. The endpoint to POST a multipart form upload to.',
                        }),
                      ),
                      form: Schema.optionalKey(
                        Schema.Struct({}).annotate({
                          description:
                            'Present when `mode` is `post`. The form fields to include in the multipart upload, including signed credentials.',
                        }),
                      ),
                      url: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => URL.canParse(input)),
                        ).annotate({
                          description:
                            'Present when `mode` is `put`. The presigned URL to PUT the file contents to.',
                        }),
                      ),
                      headers: Schema.optionalKey(
                        Schema.Struct({}).annotate({
                          description:
                            'Present when `mode` is `put`. The HTTP headers that must be sent with the PUT request.',
                        }),
                      ),
                      attachment: Schema.optionalKey(AttachmentSchema),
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
    Schema.toStandardSchemaV1(
      Schema.Struct({
        name: Schema.String.annotate({
          description: 'Name of the file attachment.',
          jsonSchemaExamples: ['image.png'],
        }),
        documentId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Identifier for the associated document, if any.',
          }),
        ),
        contentType: Schema.String.annotate({
          description: 'MIME type of the file attachment.',
          jsonSchemaExamples: ['image/png'],
        }),
        size: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
          description: 'Size of the file attachment in bytes.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
