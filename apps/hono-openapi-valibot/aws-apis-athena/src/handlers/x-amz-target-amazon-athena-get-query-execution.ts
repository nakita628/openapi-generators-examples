import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonAthena.GetQueryExecution'),
    }),
  ),
  validator('json', GetQueryExecutionInputSchema),
  (c) => { throw new Error('Not implemented') },
)
