import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonAthena.StartCalculationExecution'),
    }),
  ),
  validator('json', StartCalculationExecutionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
