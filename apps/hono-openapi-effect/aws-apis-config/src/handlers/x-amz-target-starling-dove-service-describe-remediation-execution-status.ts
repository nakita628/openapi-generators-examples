import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidParameterValueExceptionSchema,
  NoSuchRemediationConfigurationExceptionSchema,
  InvalidNextTokenExceptionSchema,
  DescribeRemediationExecutionStatusResponseSchema,
  DescribeRemediationExecutionStatusRequestSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceDescribeRemediationExecutionStatusHandler =
  new Hono().post(
    '/#X-Amz-Target=StarlingDoveService.DescribeRemediationExecutionStatus',
    describeRoute({
      operationId: 'DescribeRemediationExecutionStatus',
      description:
        'Provides a detailed view of a Remediation Execution for a set of resources including state, timestamps for when steps for the remediation execution occur, and any error messages for steps that have failed. When you specify the limit and the next token, you receive a paginated response.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(DescribeRemediationExecutionStatusResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'NoSuchRemediationConfigurationException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(NoSuchRemediationConfigurationExceptionSchema),
              ),
            },
          },
        },
        '481': {
          description: 'InvalidNextTokenException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Limit: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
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
          'x-amz-target': Schema.Literal('StarlingDoveService.DescribeRemediationExecutionStatus'),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DescribeRemediationExecutionStatusRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
