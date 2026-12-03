import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  GetQueryRuntimeStatisticsOutputSchema,
  GetQueryRuntimeStatisticsInputSchema,
} from '../components'

export const xAmzTargetAmazonAthenaGetQueryRuntimeStatisticsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.GetQueryRuntimeStatistics',
  describeRoute({
    operationId: 'GetQueryRuntimeStatistics',
    description:
      'Returns query execution runtime statistics related to a single execution of a query if you have access to the workgroup in which the query ran. Query execution runtime statistics are returned only when <a>QueryExecutionStatus$State</a> is in a SUCCEEDED or FAILED state. Stage-level input and output row count and data size statistics are not shown when a query has row-level filters defined in Lake Formation.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(GetQueryRuntimeStatisticsOutputSchema) },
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
      'x-amz-target': v.literal('AmazonAthena.GetQueryRuntimeStatistics'),
    }),
  ),
  validator('json', GetQueryRuntimeStatisticsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
