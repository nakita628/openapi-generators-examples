import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidArgumentExceptionSchema,
  InternalServiceErrorSchema,
  NotAuthorizedExceptionSchema,
  GetDimensionKeyDetailsResponseSchema,
  GetDimensionKeyDetailsRequestSchema,
} from '../components'

export const xAmzTargetPerformanceInsightsv20180227GetDimensionKeyDetailsHandler = new Hono().post(
  '/#X-Amz-Target=PerformanceInsightsv20180227.GetDimensionKeyDetails',
  describeRoute({
    operationId: 'GetDimensionKeyDetails',
    description:
      "Get the attributes of the specified dimension group for a DB instance or data source. For example, if you specify a SQL ID, <code>GetDimensionKeyDetails</code> retrieves the full text of the dimension <code>db.sql.statement</code> associated with this ID. This operation is useful because <code>GetResourceMetrics</code> and <code>DescribeDimensionKeys</code> don't support retrieval of large SQL statement text.",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetDimensionKeyDetailsResponseSchema) } },
      },
      '480': {
        description: 'InvalidArgumentException',
        content: { 'application/json': { schema: resolver(InvalidArgumentExceptionSchema) } },
      },
      '481': {
        description: 'InternalServiceError',
        content: { 'application/json': { schema: resolver(InternalServiceErrorSchema) } },
      },
      '482': {
        description: 'NotAuthorizedException',
        content: { 'application/json': { schema: resolver(NotAuthorizedExceptionSchema) } },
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
      'x-amz-target': v.literal('PerformanceInsightsv20180227.GetDimensionKeyDetails'),
    }),
  ),
  validator('json', GetDimensionKeyDetailsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
