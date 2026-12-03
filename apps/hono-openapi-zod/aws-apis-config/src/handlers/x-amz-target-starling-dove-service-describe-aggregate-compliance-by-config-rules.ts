import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ValidationExceptionSchema,
  NoSuchConfigurationAggregatorExceptionSchema,
  DescribeAggregateComplianceByConfigRulesResponseSchema,
  DescribeAggregateComplianceByConfigRulesRequestSchema,
  InvalidLimitExceptionSchema,
  InvalidNextTokenExceptionSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceDescribeAggregateComplianceByConfigRulesHandler =
  new Hono().post(
    '/#X-Amz-Target=StarlingDoveService.DescribeAggregateComplianceByConfigRules',
    describeRoute({
      operationId: 'DescribeAggregateComplianceByConfigRules',
      description:
        '<p>Returns a list of compliant and noncompliant rules with the number of resources for compliant and noncompliant rules. Does not display rules that do not have compliance results. </p> <note> <p>The results can return an empty result page, but if you have a <code>nextToken</code>, the results are displayed on the next page.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(DescribeAggregateComplianceByConfigRulesResponseSchema),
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
        'x-amz-target': z.literal('StarlingDoveService.DescribeAggregateComplianceByConfigRules'),
      }),
    ),
    validator('json', DescribeAggregateComplianceByConfigRulesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
