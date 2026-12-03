import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ValidationExceptionSchema,
  NoSuchConfigurationAggregatorExceptionSchema,
  InvalidLimitExceptionSchema,
  InvalidNextTokenExceptionSchema,
  DescribeAggregateComplianceByConformancePacksResponseSchema,
  DescribeAggregateComplianceByConformancePacksRequestSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceDescribeAggregateComplianceByConformancePacksHandler =
  new Hono().post(
    '/#X-Amz-Target=StarlingDoveService.DescribeAggregateComplianceByConformancePacks',
    describeRoute({
      operationId: 'DescribeAggregateComplianceByConformancePacks',
      description:
        '<p>Returns a list of the conformance packs and their associated compliance status with the count of compliant and noncompliant Config rules within each conformance pack. Also returns the total rule count which includes compliant rules, noncompliant rules, and rules that cannot be evaluated due to insufficient data.</p> <note> <p>The results can return an empty result page, but if you have a <code>nextToken</code>, the results are displayed on the next page.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(DescribeAggregateComplianceByConformancePacksResponseSchema),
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
    validator('query', type({ 'Limit?': 'string', 'NextToken?': 'string' })),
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
        'x-amz-target': "'StarlingDoveService.DescribeAggregateComplianceByConformancePacks'",
      }),
    ),
    validator('json', DescribeAggregateComplianceByConformancePacksRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
