import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ListTagsForResourceOutputSchema,
  ListTagsForResourceInputSchema,
  ArnNotSupportedExceptionSchema,
  InvalidArnExceptionSchema,
  ResourceArnRequiredExceptionSchema,
} from '../components'

export const xAmzTargetCodeDeploy20141006ListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.ListTagsForResource',
  describeRoute({
    operationId: 'ListTagsForResource',
    description:
      ' Returns a list of tags for the resource identified by a specified Amazon Resource Name (ARN). Tags are used to organize and categorize your CodeDeploy resources. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ListTagsForResourceOutputSchema)),
          },
        },
      },
      '480': {
        description: 'ArnNotSupportedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ArnNotSupportedExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidArnException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidArnExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ResourceArnRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceArnRequiredExceptionSchema)),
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
        'x-amz-target': Schema.Literal('CodeDeploy_20141006.ListTagsForResource'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ListTagsForResourceInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
