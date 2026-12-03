import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('StarlingDoveService.GetComplianceSummaryByConfigRule'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
