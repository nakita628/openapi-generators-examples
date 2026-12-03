import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidRequestExceptionSchema,
  InternalServerExceptionSchema,
  UnsupportedLanguageExceptionSchema,
  ResourceInUseExceptionSchema,
  TooManyTagsExceptionSchema,
  TooManyRequestsExceptionSchema,
  ResourceLimitExceededExceptionSchema,
  KmsKeyValidationExceptionSchema,
  CreateEntityRecognizerResponseSchema,
  CreateEntityRecognizerRequestSchema,
} from '../components'

export const xAmzTargetComprehend20171127CreateEntityRecognizerHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.CreateEntityRecognizer',
  describeRoute({
    operationId: 'CreateEntityRecognizer',
    description:
      'Creates an entity recognizer using submitted files. After your <code>CreateEntityRecognizer</code> request is submitted, you can check job status using the <code>DescribeEntityRecognizer</code> API. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateEntityRecognizerResponseSchema) } },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'ResourceInUseException',
        content: { 'application/json': { schema: resolver(ResourceInUseExceptionSchema) } },
      },
      '482': {
        description: 'TooManyTagsException',
        content: { 'application/json': { schema: resolver(TooManyTagsExceptionSchema) } },
      },
      '483': {
        description: 'TooManyRequestsException',
        content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
      },
      '484': {
        description: 'ResourceLimitExceededException',
        content: { 'application/json': { schema: resolver(ResourceLimitExceededExceptionSchema) } },
      },
      '485': {
        description: 'UnsupportedLanguageException',
        content: { 'application/json': { schema: resolver(UnsupportedLanguageExceptionSchema) } },
      },
      '486': {
        description: 'KmsKeyValidationException',
        content: { 'application/json': { schema: resolver(KmsKeyValidationExceptionSchema) } },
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
      'x-amz-target': z.literal('Comprehend_20171127.CreateEntityRecognizer'),
    }),
  ),
  validator('json', CreateEntityRecognizerRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
