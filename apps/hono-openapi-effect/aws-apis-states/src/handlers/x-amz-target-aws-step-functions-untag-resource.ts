import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidArnSchema,
  ResourceNotFoundSchema,
  UntagResourceOutputSchema,
  UntagResourceInputSchema,
} from '../components'

export const xAmzTargetAwsStepFunctionsUntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.UntagResource',
  describeRoute({
    operationId: 'UntagResource',
    description: 'Remove a tag from a Step Functions resource',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UntagResourceOutputSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidArn',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(InvalidArnSchema)) },
        },
      },
      '481': {
        description: 'ResourceNotFound',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundSchema)),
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
        'x-amz-target': Schema.Literal('AWSStepFunctions.UntagResource'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(UntagResourceInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
