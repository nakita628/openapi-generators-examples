import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          'application/json': { schema: resolver(AssociateServiceQuotaTemplateResponseSchema) },
        },
      },
      '480': {
        description: 'DependencyAccessDeniedException',
        content: {
          'application/json': { schema: resolver(DependencyAccessDeniedExceptionSchema) },
        },
      },
      '481': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '482': {
        description: 'ServiceException',
        content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
      },
      '483': {
        description: 'TooManyRequestsException',
        content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
      },
      '484': {
        description: 'AWSServiceAccessNotEnabledException',
        content: {
          'application/json': { schema: resolver(AWSServiceAccessNotEnabledExceptionSchema) },
        },
      },
      '485': {
        description: 'OrganizationNotInAllFeaturesModeException',
        content: {
          'application/json': { schema: resolver(OrganizationNotInAllFeaturesModeExceptionSchema) },
        },
      },
      '486': {
        description: 'TemplatesNotAvailableInRegionException',
        content: {
          'application/json': { schema: resolver(TemplatesNotAvailableInRegionExceptionSchema) },
        },
      },
      '487': {
        description: 'NoAvailableOrganizationException',
        content: {
          'application/json': { schema: resolver(NoAvailableOrganizationExceptionSchema) },
        },
      },
    },
  }),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('ServiceQuotasV20190624.AssociateServiceQuotaTemplate'),
    }),
  ),
  validator('json', AssociateServiceQuotaTemplateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
