import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidRequestExceptionSchema,
  TooManyRequestsExceptionSchema,
  InternalServerExceptionSchema,
  ServiceUnavailableExceptionSchema,
  InvalidEncodingExceptionSchema,
  TextSizeLimitExceededExceptionSchema,
  DetectPHIResponseSchema,
  DetectPHIRequestSchema,
} from '../components'

export const xAmzTargetComprehendMedical20181030DetectPhiHandler = new Hono().post(
  '/#X-Amz-Target=ComprehendMedical_20181030.DetectPHI',
  describeRoute({
    operationId: 'DetectPHI',
    description:
      ' Inspects the clinical text for protected health information (PHI) entities and returns the entity category, location, and confidence score for each entity. Amazon Comprehend Medical only detects entities in English language texts.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DetectPHIResponseSchema) } },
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ComprehendMedical_20181030.DetectPHI'",
    }),
  ),
  validator('json', DetectPHIRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
