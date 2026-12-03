import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  NoSuchConformancePackExceptionSchema,
  InvalidLimitExceptionSchema,
  InvalidNextTokenExceptionSchema,
  GetConformancePackComplianceSummaryResponseSchema,
  GetConformancePackComplianceSummaryRequestSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceGetConformancePackComplianceSummaryHandler =
  new Hono().post(
    '/#X-Amz-Target=StarlingDoveService.GetConformancePackComplianceSummary',
    describeRoute({
      operationId: 'GetConformancePackComplianceSummary',
      description:
        'Returns compliance details for the conformance pack based on the cumulative compliance results of all the rules in that conformance pack.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(GetConformancePackComplianceSummaryResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'NoSuchConformancePackException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NoSuchConformancePackExceptionSchema)),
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
          'x-amz-target': Schema.Literal('StarlingDoveService.GetConformancePackComplianceSummary'),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GetConformancePackComplianceSummaryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
