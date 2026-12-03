import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(DescribeRetentionConfigurationsResponseSchema),
            ),
          },
        },
      },
      '480': {
        description: 'InvalidParameterValueException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'NoSuchRetentionConfigurationException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(NoSuchRetentionConfigurationExceptionSchema),
            ),
          },
        },
      },
      '482': {
        description: 'InvalidNextTokenException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ NextToken: Schema.optionalKey(Schema.String) })),
  ),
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
        'x-amz-target': Schema.Literal('StarlingDoveService.DescribeRetentionConfigurations'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeRetentionConfigurationsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
