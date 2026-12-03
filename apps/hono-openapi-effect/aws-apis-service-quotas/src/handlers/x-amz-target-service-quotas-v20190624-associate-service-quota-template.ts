import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AssociateServiceQuotaTemplateResponseSchema,
  AssociateServiceQuotaTemplateRequestSchema,
  DependencyAccessDeniedExceptionSchema,
  AccessDeniedExceptionSchema,
  ServiceExceptionSchema,
  TooManyRequestsExceptionSchema,
  AWSServiceAccessNotEnabledExceptionSchema,
  OrganizationNotInAllFeaturesModeExceptionSchema,
  TemplatesNotAvailableInRegionExceptionSchema,
  NoAvailableOrganizationExceptionSchema,
} from '../components'

export const xAmzTargetServiceQuotasV20190624AssociateServiceQuotaTemplateHandler = new Hono().post(
  '/#X-Amz-Target=ServiceQuotasV20190624.AssociateServiceQuotaTemplate',
  describeRoute({
    operationId: 'AssociateServiceQuotaTemplate',
    description:
      'Associates your quota request template with your organization. When a new account is created in your organization, the quota increase requests in the template are automatically applied to the account. You can add a quota increase request for any adjustable quota to your template.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(AssociateServiceQuotaTemplateResponseSchema),
            ),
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
        description: 'AccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AccessDeniedExceptionSchema)),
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
        description: 'AWSServiceAccessNotEnabledException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AWSServiceAccessNotEnabledExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'OrganizationNotInAllFeaturesModeException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(OrganizationNotInAllFeaturesModeExceptionSchema),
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
        'x-amz-target': Schema.Literal('ServiceQuotasV20190624.AssociateServiceQuotaTemplate'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(AssociateServiceQuotaTemplateRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
