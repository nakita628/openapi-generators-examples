import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('ComprehendMedical_20181030.InferSNOMEDCT'),
    }),
  ),
  validator('json', InferSNOMEDCTRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
