import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidRequestExceptionSchema,
  InternalServerExceptionSchema,
  ResourceUnavailableExceptionSchema,
  ResourceInUseExceptionSchema,
  TooManyTagsExceptionSchema,
  TooManyRequestsExceptionSchema,
  ResourceNotFoundExceptionSchema,
  KmsKeyValidationExceptionSchema,
  StartDocumentClassificationJobResponseSchema,
  StartDocumentClassificationJobRequestSchema,
} from '../components'

export const xAmzTargetComprehend20171127StartDocumentClassificationJobHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.StartDocumentClassificationJob',
  describeRoute({
    operationId: 'StartDocumentClassificationJob',
    description:
      'Starts an asynchronous document classification job. Use the <code>DescribeDocumentClassificationJob</code> operation to track the progress of the job.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(StartDocumentClassificationJobResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'TooManyRequestsException',
        content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '483': {
        description: 'ResourceUnavailableException',
        content: { 'application/json': { schema: resolver(ResourceUnavailableExceptionSchema) } },
      },
      '484': {
        description: 'KmsKeyValidationException',
        content: { 'application/json': { schema: resolver(KmsKeyValidationExceptionSchema) } },
      },
      '485': {
        description: 'TooManyTagsException',
        content: { 'application/json': { schema: resolver(TooManyTagsExceptionSchema) } },
      },
      '486': {
        description: 'ResourceInUseException',
        content: { 'application/json': { schema: resolver(ResourceInUseExceptionSchema) } },
      },
      '487': {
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
      'x-amz-target': z.literal('Comprehend_20171127.StartDocumentClassificationJob'),
    }),
  ),
  validator('json', StartDocumentClassificationJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
