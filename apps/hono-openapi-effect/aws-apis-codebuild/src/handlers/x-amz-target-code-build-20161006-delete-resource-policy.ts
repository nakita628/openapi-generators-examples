import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidInputExceptionSchema,
  DeleteResourcePolicyOutputSchema,
  DeleteResourcePolicyInputSchema,
} from '../components'

export const xAmzTargetCodeBuild20161006DeleteResourcePolicyHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.DeleteResourcePolicy',
  describeRoute({
    operationId: 'DeleteResourcePolicy',
    description: ' Deletes a resource policy that is identified by its resource ARN. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DeleteResourcePolicyOutputSchema)),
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
        'x-amz-target': Schema.Literal('CodeBuild_20161006.DeleteResourcePolicy'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeleteResourcePolicyInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
