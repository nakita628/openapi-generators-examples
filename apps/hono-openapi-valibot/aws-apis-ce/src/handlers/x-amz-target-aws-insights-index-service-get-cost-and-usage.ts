import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  LimitExceededExceptionSchema,
  InvalidNextTokenExceptionSchema,
  GetCostAndUsageResponseSchema,
  GetCostAndUsageRequestSchema,
  BillExpirationExceptionSchema,
  DataUnavailableExceptionSchema,
  RequestChangedExceptionSchema,
} from '../components'

export const xAmzTargetAwsInsightsIndexServiceGetCostAndUsageHandler = new Hono().post(
  '/#X-Amz-Target=AWSInsightsIndexService.GetCostAndUsage',
  describeRoute({
    operationId: 'GetCostAndUsage',
    description:
      '<p>Retrieves cost and usage metrics for your account. You can specify which cost and usage-related metric that you want the request to return. For example, you can specify <code>BlendedCosts</code> or <code>UsageQuantity</code>. You can also filter and group your data by various dimensions, such as <code>SERVICE</code> or <code>AZ</code>, in a specific time range. For a complete list of valid dimensions, see the <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_GetDimensionValues.html">GetDimensionValues</a> operation. Management account in an organization in Organizations have access to all member accounts.</p> <p>For information about filter limitations, see <a href="https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/billing-limits.html">Quotas and restrictions</a> in the <i>Billing and Cost Management User Guide</i>.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetCostAndUsageResponseSchema) } },
      },
      '480': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '481': {
        description: 'BillExpirationException',
        content: { 'application/json': { schema: resolver(BillExpirationExceptionSchema) } },
      },
      '482': {
        description: 'DataUnavailableException',
        content: { 'application/json': { schema: resolver(DataUnavailableExceptionSchema) } },
      },
      '483': {
        description: 'InvalidNextTokenException',
        content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
      },
      '484': {
        description: 'RequestChangedException',
        content: { 'application/json': { schema: resolver(RequestChangedExceptionSchema) } },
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
      'x-amz-target': v.literal('AWSInsightsIndexService.GetCostAndUsage'),
    }),
  ),
  validator('json', GetCostAndUsageRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
