import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidRequestExceptionSchema,
  TooManyRequestsExceptionSchema,
  InternalServerExceptionSchema,
  ServiceUnavailableExceptionSchema,
  InvalidEncodingExceptionSchema,
  TextSizeLimitExceededExceptionSchema,
  InferRxNormResponseSchema,
  InferRxNormRequestSchema,
} from '../components'

export const xAmzTargetComprehendMedical20181030InferRxNormHandler = new Hono().post(
  '/#X-Amz-Target=ComprehendMedical_20181030.InferRxNorm',
  describeRoute({
    operationId: 'InferRxNorm',
    description:
      'InferRxNorm detects medications as entities listed in a patient record and links to the normalized concept identifiers in the RxNorm database from the National Library of Medicine. Amazon Comprehend Medical only detects medical entities in English language texts. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(InferRxNormResponseSchema) } },
      },
      '480': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '481': {
        description: 'ServiceUnavailableException',
        content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
      },
      '482': {
        description: 'TooManyRequestsException',
        content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
      },
      '483': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '484': {
        description: 'InvalidEncodingException',
        content: { 'application/json': { schema: resolver(InvalidEncodingExceptionSchema) } },
      },
      '485': {
        description: 'TextSizeLimitExceededException',
        content: { 'application/json': { schema: resolver(TextSizeLimitExceededExceptionSchema) } },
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
      'x-amz-target': v.literal('ComprehendMedical_20181030.InferRxNorm'),
    }),
  ),
  validator('json', InferRxNormRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
