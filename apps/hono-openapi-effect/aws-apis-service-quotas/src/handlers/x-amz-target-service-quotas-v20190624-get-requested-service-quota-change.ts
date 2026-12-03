import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AccessDeniedExceptionSchema,
  ServiceExceptionSchema,
  TooManyRequestsExceptionSchema,
  NoSuchResourceExceptionSchema,
  IllegalArgumentExceptionSchema,
  GetRequestedServiceQuotaChangeResponseSchema,
  GetRequestedServiceQuotaChangeRequestSchema,
} from '../components'

export const xAmzTargetServiceQuotasV20190624GetRequestedServiceQuotaChangeHandler =
  new Hono().post(
    '/#X-Amz-Target=ServiceQuotasV20190624.GetRequestedServiceQuotaChange',
    describeRoute({
      operationId: 'GetRequestedServiceQuotaChange',
      description: 'Retrieves information about the specified quota increase request.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(GetRequestedServiceQuotaChangeResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedExceptionSchema)),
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
          description: 'IllegalArgumentException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IllegalArgumentExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ServiceException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceExceptionSchema)),
            },
          },
        },
        '484': {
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
          'x-amz-target': Schema.Literal('ServiceQuotasV20190624.GetRequestedServiceQuotaChange'),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GetRequestedServiceQuotaChangeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
