import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidRequestExceptionSchema,
  TextSizeLimitExceededExceptionSchema,
  InternalServerExceptionSchema,
  UnsupportedLanguageExceptionSchema,
  ContainsPiiEntitiesResponseSchema,
  ContainsPiiEntitiesRequestSchema,
} from '../components'

export const xAmzTargetComprehend20171127ContainsPiiEntitiesHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.ContainsPiiEntities',
  describeRoute({
    operationId: 'ContainsPiiEntities',
    description:
      'Analyzes input text for the presence of personally identifiable information (PII) and returns the labels of identified PII entity types such as name, address, bank account number, or phone number.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ContainsPiiEntitiesResponseSchema) } },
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
      'x-amz-target': v.literal('Comprehend_20171127.ContainsPiiEntities'),
    }),
  ),
  validator('json', ContainsPiiEntitiesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
