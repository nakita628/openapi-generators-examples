import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
              schema: resolver(
                Schema.toStandardSchemaV1(DescribeConfigRuleEvaluationStatusResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'NoSuchConfigRuleException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NoSuchConfigRuleExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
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
          'x-amz-target': Schema.Literal('StarlingDoveService.DescribeConfigRuleEvaluationStatus'),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DescribeConfigRuleEvaluationStatusRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
