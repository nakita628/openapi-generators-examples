import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidOperationExceptionSchema,
  InvalidInputExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InternalErrorExceptionSchema,
  LimitExceededExceptionSchema,
  BatchAssociateResourceResponseSchema,
  BatchAssociateResourceRequestSchema,
} from '../components'

export const xAmzTargetAwsfms20180101BatchAssociateResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSFMS_20180101.BatchAssociateResource',
  describeRoute({
    operationId: 'BatchAssociateResource',
    description: 'Associate resources to a Firewall Manager resource set.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(BatchAssociateResourceResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidOperationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidOperationExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InternalErrorException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalErrorExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidInputException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidInputExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'LimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
          },
        },
      },
      '484': {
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
        'x-amz-target': Schema.Literal('AWSFMS_20180101.BatchAssociateResource'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(BatchAssociateResourceRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
