import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputExceptionSchema,
  InternalServiceExceptionSchema,
  EntityNotFoundExceptionSchema,
  OperationTimeoutExceptionSchema,
  ConditionCheckFailureExceptionSchema,
  PutResourcePolicyResponseSchema,
  PutResourcePolicyRequestSchema,
} from '../components'

export const xAmzTargetAwsGluePutResourcePolicyHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.PutResourcePolicy',
  describeRoute({
    operationId: 'PutResourcePolicy',
    description: 'Sets the Data Catalog resource policy for access control.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(PutResourcePolicyResponseSchema) } },
      },
      '480': {
        description: 'EntityNotFoundException',
        content: { 'application/json': { schema: resolver(EntityNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
      },
      '482': {
        description: 'OperationTimeoutException',
        content: { 'application/json': { schema: resolver(OperationTimeoutExceptionSchema) } },
      },
      '483': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '484': {
        description: 'ConditionCheckFailureException',
        content: { 'application/json': { schema: resolver(ConditionCheckFailureExceptionSchema) } },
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
      'x-amz-target': "'AWSGlue.PutResourcePolicy'",
    }),
  ),
  validator('json', PutResourcePolicyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
