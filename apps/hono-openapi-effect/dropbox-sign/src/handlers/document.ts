import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  DocumentFieldDetectionRequestSchema,
  DocumentFieldDetectionResponseSchema,
  ErrorResponseSchema,
} from '../components'

export const documentHandler = new Hono().post(
  '/document/detect_fields',
  describeRoute({
    tags: ['Document'],
    summary: 'Detect Document Fields',
    description:
      'Detects form fields in a PDF document using either PDF form annotations or Dropbox Sign text tags.',
    operationId: 'documentDetectFields',
    responses: {
      '200': {
        description: 'successful operation',
        headers: {
          'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
          'X-Ratelimit-Reset': { $ref: '#/components/headers/X-Ratelimit-Reset' },
        },
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DocumentFieldDetectionResponseSchema)),
          },
        },
      },
      '4XX': {
        description: 'failed_operation',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            examples: {
              '400_example': { $ref: '#/components/examples/Error400Response' },
              '401_example': { $ref: '#/components/examples/Error401Response' },
              '402_example': { $ref: '#/components/examples/Error402Response' },
              '403_example': { $ref: '#/components/examples/Error403Response' },
              '429_example': { $ref: '#/components/examples/Error429Response' },
              '422_example': { $ref: '#/components/examples/Error422Response' },
              '4XX_example': { $ref: '#/components/examples/Error4XXResponse' },
            },
          },
        },
      },
    },
    security: [{ api_key: [] }, { oauth2: ['request_signature', 'signature_request_access'] }],
  }),
  validator('json', Schema.toStandardSchemaV1(DocumentFieldDetectionRequestSchema)),
  validator('form', Schema.toStandardSchemaV1(DocumentFieldDetectionRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
