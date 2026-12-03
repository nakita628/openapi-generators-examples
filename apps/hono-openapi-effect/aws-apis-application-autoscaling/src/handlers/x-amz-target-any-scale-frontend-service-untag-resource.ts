import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ValidationExceptionSchema,
  ResourceNotFoundExceptionSchema,
  UntagResourceResponseSchema,
  UntagResourceRequestSchema,
} from '../components'

export const xAmzTargetAnyScaleFrontendServiceUntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AnyScaleFrontendService.UntagResource',
  describeRoute({
    operationId: 'UntagResource',
    description:
      'Deletes tags from an Application Auto Scaling scalable target. To delete a tag, specify the tag key and the Application Auto Scaling scalable target.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UntagResourceResponseSchema)),
          },
        },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ValidationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ValidationExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AnyScaleFrontendService.UntagResource'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(UntagResourceRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
