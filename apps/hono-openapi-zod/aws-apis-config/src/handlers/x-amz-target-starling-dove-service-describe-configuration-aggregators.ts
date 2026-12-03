import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  NoSuchConfigurationAggregatorExceptionSchema,
  InvalidParameterValueExceptionSchema,
  InvalidLimitExceptionSchema,
  InvalidNextTokenExceptionSchema,
  DescribeConfigurationAggregatorsResponseSchema,
  DescribeConfigurationAggregatorsRequestSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceDescribeConfigurationAggregatorsHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.DescribeConfigurationAggregators',
  describeRoute({
    operationId: 'DescribeConfigurationAggregators',
    description:
      'Returns the details of one or more configuration aggregators. If the configuration aggregator is not specified, this action returns the details for all the configuration aggregators associated with the account. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeConfigurationAggregatorsResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidParameterValueException',
        content: { 'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) } },
      },
      '481': {
        description: 'NoSuchConfigurationAggregatorException',
        content: {
          'application/json': { schema: resolver(NoSuchConfigurationAggregatorExceptionSchema) },
        },
      },
      '482': {
        description: 'InvalidNextTokenException',
        content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
      },
      '483': {
        description: 'InvalidLimitException',
        content: { 'application/json': { schema: resolver(InvalidLimitExceptionSchema) } },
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
      'x-amz-target': z.literal('StarlingDoveService.DescribeConfigurationAggregators'),
    }),
  ),
  validator('json', DescribeConfigurationAggregatorsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
