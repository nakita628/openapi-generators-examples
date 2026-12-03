import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidRequestExceptionSchema,
  TooManyRequestsExceptionSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  UnsupportedLanguagePairExceptionSchema,
  ServiceUnavailableExceptionSchema,
  TranslateTextResponseSchema,
  TranslateTextRequestSchema,
  TextSizeLimitExceededExceptionSchema,
  DetectedLanguageLowConfidenceExceptionSchema,
} from '../components'

export const xAmzTargetAwsShineFrontendService20170701TranslateTextHandler = new Hono().post(
  '/#X-Amz-Target=AWSShineFrontendService_20170701.TranslateText',
  describeRoute({
    operationId: 'TranslateText',
    description:
      'Translates input text from the source language to the target language. For a list of available languages and language codes, see <a href="https://docs.aws.amazon.com/translate/latest/dg/what-is-languages.html">Supported languages</a>.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(TranslateTextResponseSchema) } },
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
        description: 'TooManyRequestsException',
        content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
      },
      '483': {
        description: 'UnsupportedLanguagePairException',
        content: {
          'application/json': { schema: resolver(UnsupportedLanguagePairExceptionSchema) },
        },
      },
      '484': {
        description: 'DetectedLanguageLowConfidenceException',
        content: {
          'application/json': { schema: resolver(DetectedLanguageLowConfidenceExceptionSchema) },
        },
      },
      '485': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '486': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '487': {
        description: 'ServiceUnavailableException',
        content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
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
      'x-amz-target': v.literal('AWSShineFrontendService_20170701.TranslateText'),
    }),
  ),
  validator('json', TranslateTextRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
