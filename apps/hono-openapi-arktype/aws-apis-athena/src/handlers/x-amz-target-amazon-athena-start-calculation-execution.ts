import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StartCalculationExecutionResponseSchema,
  StartCalculationExecutionRequestSchema,
} from '../components'

export const xAmzTargetAmazonAthenaStartCalculationExecutionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.StartCalculationExecution',
  describeRoute({
    operationId: 'StartCalculationExecution',
    description:
      'Submits calculations for execution within a session. You can supply the code to run as an inline code block within the request.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(StartCalculationExecutionResponseSchema) },
        },
      },
      '480': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '481': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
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
      'x-amz-target': "'AmazonAthena.StartCalculationExecution'",
    }),
  ),
  validator('json', StartCalculationExecutionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
