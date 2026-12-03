import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const v3Handler = new Hono().post(
  '/v3/generate-upload-url',
  describeRoute({
    operationId: 'fileInput.generateUploadUrlProcedure',
    summary: 'Generate upload URL',
    description: 'Used to upload anything from the client to S3 bucket',
    tags: ['File upload'],
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              type({
                presignedUrl: 'string',
                formData: type({ '[string]': 'string' }),
                'fileType?': 'string',
                'maxFileSize?': 'number',
                fileUrl: 'string',
              }),
            ),
          },
        },
      },
      '400': {
        description: '400',
        content: {
          'application/json': {
            schema: resolver(
              type(
                type({
                  defined: 'true',
                  code: "'BAD_REQUEST'",
                  status: '400',
                  message: 'string',
                  'data?': 'unknown',
                }),
              ).or(
                type({
                  defined: 'false',
                  code: 'string',
                  status: 'number',
                  message: 'string',
                  'data?': 'unknown',
                }),
              ),
            ),
          },
        },
      },
      '401': {
        description: '401',
        content: {
          'application/json': {
            schema: resolver(
              type(
                type({
                  defined: 'true',
                  code: "'UNAUTHORIZED'",
                  status: '401',
                  message: 'string',
                  'data?': 'unknown',
                }),
              ).or(
                type({
                  defined: 'false',
                  code: 'string',
                  status: 'number',
                  message: 'string',
                  'data?': 'unknown',
                }),
              ),
            ),
          },
        },
      },
      '403': {
        description: '403',
        content: {
          'application/json': {
            schema: resolver(
              type(
                type({
                  defined: 'true',
                  code: "'FORBIDDEN'",
                  status: '403',
                  message: 'string',
                  'data?': 'unknown',
                }),
              ).or(
                type({
                  defined: 'false',
                  code: 'string',
                  status: 'number',
                  message: 'string',
                  'data?': 'unknown',
                }),
              ),
            ),
          },
        },
      },
      '404': {
        description: '404',
        content: {
          'application/json': {
            schema: resolver(
              type(
                type({
                  defined: 'true',
                  code: "'NOT_FOUND'",
                  status: '404',
                  message: 'string',
                  'data?': 'unknown',
                }),
              ).or(
                type({
                  defined: 'false',
                  code: 'string',
                  status: 'number',
                  message: 'string',
                  'data?': 'unknown',
                }),
              ),
            ),
          },
        },
      },
      '500': {
        description: '500',
        content: {
          'application/json': {
            schema: resolver(
              type(
                type({
                  defined: 'true',
                  code: "'INTERNAL_SERVER_ERROR'",
                  status: '500',
                  message: 'string',
                  'data?': 'unknown',
                }),
              ).or(
                type({
                  defined: 'false',
                  code: 'string',
                  status: 'number',
                  message: 'string',
                  'data?': 'unknown',
                }),
              ),
            ),
          },
        },
      },
    },
  }),
  validator(
    'json',
    type({
      sessionId: 'string',
      blockId: 'string',
      fileName: 'string',
      'fileType?': 'string',
      'fileSize?': 'number',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
