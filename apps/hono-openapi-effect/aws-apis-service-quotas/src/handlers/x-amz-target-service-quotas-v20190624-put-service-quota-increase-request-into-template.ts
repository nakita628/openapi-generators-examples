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
  NoSuchResourceExceptionSchema,
  IllegalArgumentExceptionSchema,
  PutServiceQuotaIncreaseRequestIntoTemplateResponseSchema,
  PutServiceQuotaIncreaseRequestIntoTemplateRequestSchema,
  QuotaExceededExceptionSchema,
} from '../components'

export const xAmzTargetServiceQuotasV20190624PutServiceQuotaIncreaseRequestIntoTemplateHandler =
  new Hono().post(
    '/#X-Amz-Target=ServiceQuotasV20190624.PutServiceQuotaIncreaseRequestIntoTemplate',
    describeRoute({
      operationId: 'PutServiceQuotaIncreaseRequestIntoTemplate',
      description: 'Adds a quota increase request to your quota request template.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(PutServiceQuotaIncreaseRequestIntoTemplateResponseSchema),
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
          description: 'QuotaExceededException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(QuotaExceededExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'NoSuchResourceException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NoSuchResourceExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'AWSServiceAccessNotEnabledException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(AWSServiceAccessNotEnabledExceptionSchema),
              ),
            },
          },
        },
        '488': {
          description: 'TemplatesNotAvailableInRegionException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(TemplatesNotAvailableInRegionExceptionSchema),
              ),
            },
          },
        },
        '489': {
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
            'ServiceQuotasV20190624.PutServiceQuotaIncreaseRequestIntoTemplate',
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(PutServiceQuotaIncreaseRequestIntoTemplateRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
