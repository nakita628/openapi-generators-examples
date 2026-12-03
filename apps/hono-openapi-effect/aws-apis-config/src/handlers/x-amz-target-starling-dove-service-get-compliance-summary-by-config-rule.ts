import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(GetComplianceSummaryByConfigRuleResponseSchema),
            ),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('StarlingDoveService.GetComplianceSummaryByConfigRule'),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
