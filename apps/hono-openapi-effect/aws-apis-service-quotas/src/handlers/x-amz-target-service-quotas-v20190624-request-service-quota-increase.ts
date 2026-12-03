import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  DependencyAccessDeniedExceptionSchema,
  AccessDeniedExceptionSchema,
  ServiceExceptionSchema,
  TooManyRequestsExceptionSchema,
  NoSuchResourceExceptionSchema,
  IllegalArgumentExceptionSchema,
  QuotaExceededExceptionSchema,
  RequestServiceQuotaIncreaseResponseSchema,
  RequestServiceQuotaIncreaseRequestSchema,
  ResourceAlreadyExistsExceptionSchema,
  InvalidResourceStateExceptionSchema,
} from '../components'

export const xAmzTargetServiceQuotasV20190624RequestServiceQuotaIncreaseHandler = new Hono().post(
  '/#X-Amz-Target=ServiceQuotasV20190624.RequestServiceQuotaIncrease',
  describeRoute({
    operationId: 'RequestServiceQuotaIncrease',
    description: 'Submits a quota increase request for the specified quota.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RequestServiceQuotaIncreaseResponseSchema)),
          },
        },
      },
      '480': {
        description: 'DependencyAccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DependencyAccessDeniedExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'QuotaExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(QuotaExceededExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ResourceAlreadyExistsException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceAlreadyExistsExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'AccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AccessDeniedExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'NoSuchResourceException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(NoSuchResourceExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'IllegalArgumentException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(IllegalArgumentExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'InvalidResourceStateException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidResourceStateExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'ServiceException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ServiceExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'TooManyRequestsException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TooManyRequestsExceptionSchema)),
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
        'x-amz-target': Schema.Literal('ServiceQuotasV20190624.RequestServiceQuotaIncrease'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(RequestServiceQuotaIncreaseRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
