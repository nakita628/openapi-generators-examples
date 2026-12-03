import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  BadRequestSchema,
  InternalServerErrorSchema,
  ResourceNotFoundSchema,
  NotServiceResourceErrorSchema,
  ResourceDoesNotSupportTaggingSchema,
  TagResourceResponseSchema,
  TagResourceRequestSchema,
} from '../components'

export const xAmzTargetAwsSimbaApiServiceV20180301TagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSSimbaAPIService_v20180301.TagResource',
  describeRoute({
    operationId: 'TagResource',
    description: 'Tags an Amazon FSx resource.',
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
        description: 'BadRequest',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(BadRequestSchema)) },
        },
      },
      '481': {
        description: 'InternalServerError',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
          },
        },
      },
      '482': {
        description: 'ResourceNotFound',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundSchema)),
          },
        },
      },
      '483': {
        description: 'NotServiceResourceError',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(NotServiceResourceErrorSchema)),
          },
        },
      },
      '484': {
        description: 'ResourceDoesNotSupportTagging',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceDoesNotSupportTaggingSchema)),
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
        'x-amz-target': Schema.Literal('AWSSimbaAPIService_v20180301.TagResource'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(TagResourceRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
