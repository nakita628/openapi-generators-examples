import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidParameterValueExceptionSchema,
  NoSuchRetentionConfigurationExceptionSchema,
  InvalidNextTokenExceptionSchema,
  DescribeRetentionConfigurationsResponseSchema,
  DescribeRetentionConfigurationsRequestSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceDescribeRetentionConfigurationsHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.DescribeRetentionConfigurations',
  describeRoute({
    operationId: 'DescribeRetentionConfigurations',
    description:
      '<p>Returns the details of one or more retention configurations. If the retention configuration name is not specified, this action returns the details for all the retention configurations for that account.</p> <note> <p>Currently, Config supports only one retention configuration per region in your account.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeRetentionConfigurationsResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidParameterValueException',
        content: { 'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) } },
      },
      '481': {
        description: 'NoSuchRetentionConfigurationException',
        content: {
          'application/json': { schema: resolver(NoSuchRetentionConfigurationExceptionSchema) },
        },
      },
      '482': {
        description: 'InvalidNextTokenException',
        content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
      },
    },
  }),
  validator('query', type({ 'NextToken?': 'string' })),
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
      'x-amz-target': "'StarlingDoveService.DescribeRetentionConfigurations'",
    }),
  ),
  validator('json', DescribeRetentionConfigurationsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
