import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidParameterValueExceptionSchema,
  NoSuchConformancePackExceptionSchema,
  InvalidLimitExceptionSchema,
  InvalidNextTokenExceptionSchema,
  DescribeConformancePackComplianceResponseSchema,
  DescribeConformancePackComplianceRequestSchema,
  NoSuchConfigRuleInConformancePackExceptionSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceDescribeConformancePackComplianceHandler =
  new Hono().post(
    '/#X-Amz-Target=StarlingDoveService.DescribeConformancePackCompliance',
    describeRoute({
      operationId: 'DescribeConformancePackCompliance',
      description:
        '<p>Returns compliance details for each rule in that conformance pack.</p> <note> <p>You must provide exact rule names.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(DescribeConformancePackComplianceResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'InvalidLimitException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidLimitExceptionSchema)),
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
        '483': {
          description: 'NoSuchConfigRuleInConformancePackException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(NoSuchConfigRuleInConformancePackExceptionSchema),
              ),
            },
          },
        },
        '484': {
          description: 'NoSuchConformancePackException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NoSuchConformancePackExceptionSchema)),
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
          'x-amz-target': Schema.Literal('StarlingDoveService.DescribeConformancePackCompliance'),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DescribeConformancePackComplianceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
