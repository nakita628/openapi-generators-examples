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
  InferSNOMEDCTResponseSchema,
  InferSNOMEDCTRequestSchema,
} from '../components'

export const xAmzTargetComprehendMedical20181030InferSnomedctHandler = new Hono().post(
  '/#X-Amz-Target=ComprehendMedical_20181030.InferSNOMEDCT',
  describeRoute({
    operationId: 'InferSNOMEDCT',
    description:
      ' InferSNOMEDCT detects possible medical concepts as entities and links them to codes from the Systematized Nomenclature of Medicine, Clinical Terms (SNOMED-CT) ontology',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(InferSNOMEDCTResponseSchema) } },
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
      'x-amz-target': "'ComprehendMedical_20181030.InferSNOMEDCT'",
    }),
  ),
  validator('json', InferSNOMEDCTRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
