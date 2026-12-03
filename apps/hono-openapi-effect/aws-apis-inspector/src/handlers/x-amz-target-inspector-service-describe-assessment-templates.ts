import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalExceptionSchema,
  InvalidInputExceptionSchema,
  DescribeAssessmentTemplatesResponseSchema,
  DescribeAssessmentTemplatesRequestSchema,
} from '../components'

export const xAmzTargetInspectorServiceDescribeAssessmentTemplatesHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.DescribeAssessmentTemplates',
  describeRoute({
    operationId: 'DescribeAssessmentTemplates',
    description:
      'Describes the assessment templates that are specified by the ARNs of the assessment templates.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DescribeAssessmentTemplatesResponseSchema)),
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
        'x-amz-target': Schema.Literal('InspectorService.DescribeAssessmentTemplates'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeAssessmentTemplatesRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
