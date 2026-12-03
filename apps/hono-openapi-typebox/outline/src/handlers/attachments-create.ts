import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AttachmentSchema,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              toStandardSchemaV1(
                Type.Object({
                  data: Type.Optional(
                    Type.Object({
                      maxUploadSize: Type.Optional(Type.Number()),
                      mode: Type.Optional(
                        Type.Union([Type.Literal('post'), Type.Literal('put')], {
                          description:
                            'Indicates which presigned upload method the server is configured to use. When `post`, the client should perform a multipart form POST using `uploadUrl` and `form`. When `put`, the client should perform a PUT request to `url` with the supplied `headers`.',
                        }),
                      ),
                      uploadUrl: Type.Optional(
                        Type.String({
                          format: 'uri',
                          description:
                            'Present when `mode` is `post`. The endpoint to POST a multipart form upload to.',
                        }),
                      ),
                      form: Type.Optional(
                        Type.Object(
                          {},
                          {
                            description:
                              'Present when `mode` is `post`. The form fields to include in the multipart upload, including signed credentials.',
                          },
                        ),
                      ),
                      url: Type.Optional(
                        Type.String({
                          format: 'uri',
                          description:
                            'Present when `mode` is `put`. The presigned URL to PUT the file contents to.',
                        }),
                      ),
                      headers: Type.Optional(
                        Type.Object(
                          {},
                          {
                            description:
                              'Present when `mode` is `put`. The HTTP headers that must be sent with the PUT request.',
                          },
                        ),
                      ),
                      attachment: Type.Optional(AttachmentSchema),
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
    toStandardSchemaV1(
      Type.Object({
        name: Type.String({ description: 'Name of the file attachment.', examples: ['image.png'] }),
        documentId: Type.Optional(
          Type.String({
            format: 'uuid',
            description: 'Identifier for the associated document, if any.',
          }),
        ),
        contentType: Type.String({
          description: 'MIME type of the file attachment.',
          examples: ['image/png'],
        }),
        size: Type.Integer({ minimum: 0, description: 'Size of the file attachment in bytes.' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
