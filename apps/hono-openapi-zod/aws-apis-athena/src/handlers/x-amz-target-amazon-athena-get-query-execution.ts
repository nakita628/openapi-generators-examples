import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  GetQueryExecutionOutputSchema,
  GetQueryExecutionInputSchema,
} from '../components'

export const xAmzTargetAmazonAthenaGetQueryExecutionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.GetQueryExecution',
  describeRoute({
    operationId: 'GetQueryExecution',
    description:
      'Returns information about a single execution of a query if you have access to the workgroup in which the query ran. Each time a query executes, information about the query execution is saved with a unique ID.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetQueryExecutionOutputSchema) } },
      },
      '480': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '481': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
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
      'x-amz-target': z.literal('AmazonAthena.GetQueryExecution'),
    }),
  ),
  validator('json', GetQueryExecutionInputSchema),
  (c) => { throw new Error('Not implemented') },
)
