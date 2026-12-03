import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DocumentFieldDetectionRequestSchema,
  DocumentFieldDetectionResponseSchema,
  ErrorResponseSchema,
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
            schema: resolver(toStandardSchemaV1(DocumentFieldDetectionResponseSchema)),
          },
        },
      },
      '4XX': {
        description: 'failed_operation',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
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
  validator('json', toStandardSchemaV1(DocumentFieldDetectionRequestSchema)),
  validator('form', toStandardSchemaV1(DocumentFieldDetectionRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
