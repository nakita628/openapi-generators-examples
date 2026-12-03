import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ValidationExceptionSchema,
  NoSuchConfigurationAggregatorExceptionSchema,
  InvalidLimitExceptionSchema,
  InvalidNextTokenExceptionSchema,
  GetAggregateConformancePackComplianceSummaryResponseSchema,
  GetAggregateConformancePackComplianceSummaryRequestSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceGetAggregateConformancePackComplianceSummaryHandler =
  new Hono().post(
    '/#X-Amz-Target=StarlingDoveService.GetAggregateConformancePackComplianceSummary',
    describeRoute({
      operationId: 'GetAggregateConformancePackComplianceSummary',
      description:
        '<p>Returns the count of compliant and noncompliant conformance packs across all Amazon Web Services accounts and Amazon Web Services Regions in an aggregator. You can filter based on Amazon Web Services account ID or Amazon Web Services Region.</p> <note> <p>The results can return an empty result page, but if you have a nextToken, the results are displayed on the next page.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  GetAggregateConformancePackComplianceSummaryResponseSchema,
                ),
              ),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ValidationExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidLimitException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidLimitExceptionSchema)),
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
        '483': {
          description: 'NoSuchConfigurationAggregatorException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(NoSuchConfigurationAggregatorExceptionSchema),
              ),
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
          'x-amz-target': Schema.Literal(
            'StarlingDoveService.GetAggregateConformancePackComplianceSummary',
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(GetAggregateConformancePackComplianceSummaryRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
