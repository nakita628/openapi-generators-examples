import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidRequestExceptionSchema,
  TooManyRequestsExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InternalServerExceptionSchema,
  StartRxNormInferenceJobResponseSchema,
  StartRxNormInferenceJobRequestSchema,
} from '../components'

export const xAmzTargetComprehendMedical20181030StartRxNormInferenceJobHandler = new Hono().post(
  '/#X-Amz-Target=ComprehendMedical_20181030.StartRxNormInferenceJob',
  describeRoute({
    operationId: 'StartRxNormInferenceJob',
    description:
      'Starts an asynchronous job to detect medication entities and link them to the RxNorm ontology. Use the <code>DescribeRxNormInferenceJob</code> operation to track the status of a job.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(StartRxNormInferenceJobResponseSchema) },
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
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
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
      'x-amz-target': "'ComprehendMedical_20181030.StartRxNormInferenceJob'",
    }),
  ),
  validator('json', StartRxNormInferenceJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
