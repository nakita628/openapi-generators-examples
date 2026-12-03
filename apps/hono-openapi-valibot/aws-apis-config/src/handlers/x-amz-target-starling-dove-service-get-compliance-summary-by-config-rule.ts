import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { GetComplianceSummaryByConfigRuleResponseSchema } from '../components'

export const xAmzTargetStarlingDoveServiceGetComplianceSummaryByConfigRuleHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.GetComplianceSummaryByConfigRule',
  describeRoute({
    operationId: 'GetComplianceSummaryByConfigRule',
    description:
      'Returns the number of Config rules that are compliant and noncompliant, up to a maximum of 25 for each.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(GetComplianceSummaryByConfigRuleResponseSchema) },
        },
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
      'x-amz-target': v.literal('StarlingDoveService.GetComplianceSummaryByConfigRule'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
