import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StarlingDoveService.GetComplianceSummaryByConfigRule'",
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
