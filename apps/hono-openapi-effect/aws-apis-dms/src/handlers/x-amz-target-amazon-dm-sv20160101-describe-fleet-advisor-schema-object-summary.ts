import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidResourceStateFaultSchema,
  DescribeFleetAdvisorSchemaObjectSummaryResponseSchema,
  DescribeFleetAdvisorSchemaObjectSummaryRequestSchema,
} from '../components'

export const xAmzTargetAmazonDmSv20160101DescribeFleetAdvisorSchemaObjectSummaryHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorSchemaObjectSummary',
    describeRoute({
      operationId: 'DescribeFleetAdvisorSchemaObjectSummary',
      description:
        'Provides descriptions of the schemas discovered by your Fleet Advisor collectors.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(DescribeFleetAdvisorSchemaObjectSummaryResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'InvalidResourceStateFault',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidResourceStateFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxRecords: Schema.optionalKey(Schema.String),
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
            'AmazonDMSv20160101.DescribeFleetAdvisorSchemaObjectSummary',
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(DescribeFleetAdvisorSchemaObjectSummaryRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
