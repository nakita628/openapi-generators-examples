import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('Comprehend_20171127.DetectPiiEntities'),
    }),
  ),
  validator('json', DetectPiiEntitiesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
