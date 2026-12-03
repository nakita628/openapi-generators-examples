import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidInputExceptionSchema,
  DeleteReportGroupOutputSchema,
  DeleteReportGroupInputSchema,
} from '../components'

export const xAmzTargetCodeBuild20161006DeleteReportGroupHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.DeleteReportGroup',
  describeRoute({
    operationId: 'DeleteReportGroup',
    description:
      'Deletes a report group. Before you delete a report group, you must delete its reports. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DeleteReportGroupOutputSchema)),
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
        'x-amz-target': Schema.Literal('CodeBuild_20161006.DeleteReportGroup'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeleteReportGroupInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
