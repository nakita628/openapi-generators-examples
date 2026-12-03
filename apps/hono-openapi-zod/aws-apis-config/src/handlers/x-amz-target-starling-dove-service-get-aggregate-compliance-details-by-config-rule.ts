import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ValidationExceptionSchema,
  NoSuchConfigurationAggregatorExceptionSchema,
  InvalidLimitExceptionSchema,
  InvalidNextTokenExceptionSchema,
  GetAggregateComplianceDetailsByConfigRuleResponseSchema,
  GetAggregateComplianceDetailsByConfigRuleRequestSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceGetAggregateComplianceDetailsByConfigRuleHandler =
  new Hono().post(
    '/#X-Amz-Target=StarlingDoveService.GetAggregateComplianceDetailsByConfigRule',
    describeRoute({
      operationId: 'GetAggregateComplianceDetailsByConfigRule',
      description:
        '<p>Returns the evaluation results for the specified Config rule for a specific resource in a rule. The results indicate which Amazon Web Services resources were evaluated by the rule, when each resource was last evaluated, and whether each resource complies with the rule. </p> <note> <p>The results can return an empty result page. But if you have a <code>nextToken</code>, the results are displayed on the next page.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(GetAggregateComplianceDetailsByConfigRuleResponseSchema),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'InvalidLimitException',
          content: { 'application/json': { schema: resolver(InvalidLimitExceptionSchema) } },
        },
        '482': {
          description: 'InvalidNextTokenException',
          content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
        },
        '483': {
          description: 'NoSuchConfigurationAggregatorException',
          content: {
            'application/json': { schema: resolver(NoSuchConfigurationAggregatorExceptionSchema) },
          },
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
        'x-amz-target': z.literal('StarlingDoveService.GetAggregateComplianceDetailsByConfigRule'),
      }),
    ),
    validator('json', GetAggregateComplianceDetailsByConfigRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
