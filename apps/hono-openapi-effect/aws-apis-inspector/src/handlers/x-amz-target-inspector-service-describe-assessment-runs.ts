import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalExceptionSchema,
  InvalidInputExceptionSchema,
  DescribeAssessmentRunsResponseSchema,
  DescribeAssessmentRunsRequestSchema,
} from '../components'

export const xAmzTargetInspectorServiceDescribeAssessmentRunsHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.DescribeAssessmentRuns',
  describeRoute({
    operationId: 'DescribeAssessmentRuns',
    description:
      'Describes the assessment runs that are specified by the ARNs of the assessment runs.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DescribeAssessmentRunsResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InternalException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidInputException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidInputExceptionSchema)),
          },
        },
      },
    },
  }),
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
        'x-amz-target': Schema.Literal('InspectorService.DescribeAssessmentRuns'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeAssessmentRunsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
