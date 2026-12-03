import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AccessDeniedExceptionSchema,
  ServiceExceptionSchema,
  TooManyRequestsExceptionSchema,
  NoSuchResourceExceptionSchema,
  IllegalArgumentExceptionSchema,
  TagResourceResponseSchema,
  TagResourceRequestSchema,
  TooManyTagsExceptionSchema,
  TagPolicyViolationExceptionSchema,
} from '../components'

export const xAmzTargetServiceQuotasV20190624TagResourceHandler = new Hono().post(
  '/#X-Amz-Target=ServiceQuotasV20190624.TagResource',
  describeRoute({
    operationId: 'TagResource',
    description:
      'Adds tags to the specified applied quota. You can include one or more tags to add to the quota.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TagResourceResponseSchema)),
          },
        },
      },
      '480': {
        description: 'TooManyRequestsException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TooManyRequestsExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'NoSuchResourceException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(NoSuchResourceExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'TooManyTagsException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TooManyTagsExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'TagPolicyViolationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TagPolicyViolationExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'IllegalArgumentException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(IllegalArgumentExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'AccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AccessDeniedExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'ServiceException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ServiceExceptionSchema)),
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
        'x-amz-target': Schema.Literal('ServiceQuotasV20190624.TagResource'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(TagResourceRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
