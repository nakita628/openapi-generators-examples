import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  DependencyAccessDeniedExceptionSchema,
  AccessDeniedExceptionSchema,
  ServiceExceptionSchema,
  TooManyRequestsExceptionSchema,
  AWSServiceAccessNotEnabledExceptionSchema,
  TemplatesNotAvailableInRegionExceptionSchema,
  NoAvailableOrganizationExceptionSchema,
  IllegalArgumentExceptionSchema,
  ListServiceQuotaIncreaseRequestsInTemplateResponseSchema,
  ListServiceQuotaIncreaseRequestsInTemplateRequestSchema,
} from '../components'

export const xAmzTargetServiceQuotasV20190624ListServiceQuotaIncreaseRequestsInTemplateHandler =
  new Hono().post(
    '/#X-Amz-Target=ServiceQuotasV20190624.ListServiceQuotaIncreaseRequestsInTemplate',
    describeRoute({
      operationId: 'ListServiceQuotaIncreaseRequestsInTemplate',
      description: 'Lists the quota increase requests in the specified quota request template.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ListServiceQuotaIncreaseRequestsInTemplateResponseSchema),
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
          description: 'DependencyAccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DependencyAccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ServiceException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TooManyRequestsExceptionSchema)),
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
          description: 'AWSServiceAccessNotEnabledException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(AWSServiceAccessNotEnabledExceptionSchema),
              ),
            },
          },
        },
        '486': {
          description: 'TemplatesNotAvailableInRegionException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(TemplatesNotAvailableInRegionExceptionSchema),
              ),
            },
          },
        },
        '487': {
          description: 'NoAvailableOrganizationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NoAvailableOrganizationExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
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
          'x-amz-target': Schema.Literal(
            'ServiceQuotasV20190624.ListServiceQuotaIncreaseRequestsInTemplate',
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(ListServiceQuotaIncreaseRequestsInTemplateRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
