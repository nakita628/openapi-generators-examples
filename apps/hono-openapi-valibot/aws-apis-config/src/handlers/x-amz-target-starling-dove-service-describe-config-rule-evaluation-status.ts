import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParameterValueExceptionSchema,
  NoSuchConfigRuleExceptionSchema,
  InvalidNextTokenExceptionSchema,
  DescribeConfigRuleEvaluationStatusResponseSchema,
  DescribeConfigRuleEvaluationStatusRequestSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceDescribeConfigRuleEvaluationStatusHandler =
  new Hono().post(
    '/#X-Amz-Target=StarlingDoveService.DescribeConfigRuleEvaluationStatus',
    describeRoute({
      operationId: 'DescribeConfigRuleEvaluationStatus',
      description:
        'Returns status information for each of your Config managed rules. The status includes information such as the last time Config invoked the rule, the last time Config failed to invoke the rule, and the related error for the last failure.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(DescribeConfigRuleEvaluationStatusResponseSchema),
            },
          },
        },
        '480': {
          description: 'NoSuchConfigRuleException',
          content: { 'application/json': { schema: resolver(NoSuchConfigRuleExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'InvalidNextTokenException',
          content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
        },
      },
    }),
    validator('query', v.partial(v.object({ Limit: v.string(), NextToken: v.string() }))),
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
        'x-amz-target': v.literal('StarlingDoveService.DescribeConfigRuleEvaluationStatus'),
      }),
    ),
    validator('json', DescribeConfigRuleEvaluationStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
