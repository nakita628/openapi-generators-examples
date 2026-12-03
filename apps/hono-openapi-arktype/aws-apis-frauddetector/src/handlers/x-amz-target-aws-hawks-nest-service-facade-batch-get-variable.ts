import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ValidationExceptionSchema,
  InternalServerExceptionSchema,
  ThrottlingExceptionSchema,
  AccessDeniedExceptionSchema,
  BatchGetVariableResultSchema,
  BatchGetVariableRequestSchema,
} from '../components'

export const xAmzTargetAwsHawksNestServiceFacadeBatchGetVariableHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.BatchGetVariable',
  describeRoute({
    operationId: 'BatchGetVariable',
    description: 'Gets a batch of variables.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(BatchGetVariableResultSchema) } },
      },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '481': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '482': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '483': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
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
      'x-amz-target': "'AWSHawksNestServiceFacade.BatchGetVariable'",
    }),
  ),
  validator('json', BatchGetVariableRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
