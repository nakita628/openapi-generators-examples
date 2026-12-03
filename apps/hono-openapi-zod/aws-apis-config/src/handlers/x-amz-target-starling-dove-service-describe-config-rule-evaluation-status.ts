import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator(
      'query',
      z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    ),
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
        'x-amz-target': z.literal('StarlingDoveService.DescribeConfigRuleEvaluationStatus'),
      }),
    ),
    validator('json', DescribeConfigRuleEvaluationStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
