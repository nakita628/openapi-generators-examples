import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidInputExceptionSchema,
  BatchGetReportGroupsOutputSchema,
  BatchGetReportGroupsInputSchema,
} from '../components'

export const xAmzTargetCodeBuild20161006BatchGetReportGroupsHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.BatchGetReportGroups',
  describeRoute({
    operationId: 'BatchGetReportGroups',
    description: ' Returns an array of report groups. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(BatchGetReportGroupsOutputSchema)),
          },
        },
      },
      '480': {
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
        'x-amz-target': Schema.Literal('CodeBuild_20161006.BatchGetReportGroups'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(BatchGetReportGroupsInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
