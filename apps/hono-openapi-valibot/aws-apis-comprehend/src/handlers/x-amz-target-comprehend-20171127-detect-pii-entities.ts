import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidRequestExceptionSchema,
  TextSizeLimitExceededExceptionSchema,
  InternalServerExceptionSchema,
  UnsupportedLanguageExceptionSchema,
  DetectPiiEntitiesResponseSchema,
  DetectPiiEntitiesRequestSchema,
} from '../components'

export const xAmzTargetComprehend20171127DetectPiiEntitiesHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.DetectPiiEntities',
  describeRoute({
    operationId: 'DetectPiiEntities',
    description:
      'Inspects the input text for entities that contain personally identifiable information (PII) and returns information about them.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DetectPiiEntitiesResponseSchema) } },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'TextSizeLimitExceededException',
        content: { 'application/json': { schema: resolver(TextSizeLimitExceededExceptionSchema) } },
      },
      '482': {
        description: 'UnsupportedLanguageException',
        content: { 'application/json': { schema: resolver(UnsupportedLanguageExceptionSchema) } },
      },
      '483': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('Comprehend_20171127.DetectPiiEntities'),
    }),
  ),
  validator('json', DetectPiiEntitiesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
