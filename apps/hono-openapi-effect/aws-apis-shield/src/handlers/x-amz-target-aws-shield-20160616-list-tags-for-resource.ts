import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalErrorExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InvalidResourceExceptionSchema,
  ListTagsForResourceResponseSchema,
  ListTagsForResourceRequestSchema,
} from '../components'

export const xAmzTargetAwsShield20160616ListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSShield_20160616.ListTagsForResource',
  describeRoute({
    operationId: 'ListTagsForResource',
    description:
      'Gets information about Amazon Web Services tags for a specified Amazon Resource Name (ARN) in Shield.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ListTagsForResourceResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InternalErrorException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalErrorExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidResourceException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidResourceExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AWSShield_20160616.ListTagsForResource'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ListTagsForResourceRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
