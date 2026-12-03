import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputExceptionSchema,
  AlreadyExistsExceptionSchema,
  OperationTimeoutExceptionSchema,
  CreateClassifierResponseSchema,
  CreateClassifierRequestSchema,
} from '../components'

export const xAmzTargetAwsGlueCreateClassifierHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.CreateClassifier',
  describeRoute({
    operationId: 'CreateClassifier',
    description:
      "Creates a classifier in the user's account. This can be a <code>GrokClassifier</code>, an <code>XMLClassifier</code>, a <code>JsonClassifier</code>, or a <code>CsvClassifier</code>, depending on which field of the request is present.",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateClassifierResponseSchema) } },
      },
      '480': {
        description: 'AlreadyExistsException',
        content: { 'application/json': { schema: resolver(AlreadyExistsExceptionSchema) } },
      },
      '481': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '482': {
        description: 'OperationTimeoutException',
        content: { 'application/json': { schema: resolver(OperationTimeoutExceptionSchema) } },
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
      'x-amz-target': "'AWSGlue.CreateClassifier'",
    }),
  ),
  validator('json', CreateClassifierRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
