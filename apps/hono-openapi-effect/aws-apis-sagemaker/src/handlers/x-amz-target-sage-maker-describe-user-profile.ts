import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceNotFoundSchema,
  DescribeUserProfileResponseSchema,
  DescribeUserProfileRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDescribeUserProfileHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeUserProfile',
  describeRoute({
    operationId: 'DescribeUserProfile',
    description:
      'Describes a user profile. For more information, see <code>CreateUserProfile</code>.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DescribeUserProfileResponseSchema)),
          },
        },
      },
      '480': {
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
        'x-amz-target': Schema.Literal('SageMaker.DescribeUserProfile'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeUserProfileRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
