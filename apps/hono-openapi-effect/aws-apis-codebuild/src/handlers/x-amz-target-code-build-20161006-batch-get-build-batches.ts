import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidInputExceptionSchema,
  BatchGetBuildBatchesOutputSchema,
  BatchGetBuildBatchesInputSchema,
} from '../components'

export const xAmzTargetCodeBuild20161006BatchGetBuildBatchesHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.BatchGetBuildBatches',
  describeRoute({
    operationId: 'BatchGetBuildBatches',
    description: 'Retrieves information about one or more batch builds.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(BatchGetBuildBatchesOutputSchema)),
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
        'x-amz-target': Schema.Literal('CodeBuild_20161006.BatchGetBuildBatches'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(BatchGetBuildBatchesInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
