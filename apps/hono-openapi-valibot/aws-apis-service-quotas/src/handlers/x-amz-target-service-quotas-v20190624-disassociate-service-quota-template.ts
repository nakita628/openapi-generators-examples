import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  DependencyAccessDeniedExceptionSchema,
  AccessDeniedExceptionSchema,
  ServiceExceptionSchema,
  TooManyRequestsExceptionSchema,
  AWSServiceAccessNotEnabledExceptionSchema,
  TemplatesNotAvailableInRegionExceptionSchema,
  NoAvailableOrganizationExceptionSchema,
  DisassociateServiceQuotaTemplateResponseSchema,
  DisassociateServiceQuotaTemplateRequestSchema,
  ServiceQuotaTemplateNotInUseExceptionSchema,
} from '../components'

export const xAmzTargetServiceQuotasV20190624DisassociateServiceQuotaTemplateHandler =
  new Hono().post(
    '/#X-Amz-Target=ServiceQuotasV20190624.DisassociateServiceQuotaTemplate',
    describeRoute({
      operationId: 'DisassociateServiceQuotaTemplate',
      description:
        'Disables your quota request template. After a template is disabled, the quota increase requests in the template are not applied to new accounts in your organization. Disabling a quota request template does not apply its quota increase requests.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(DisassociateServiceQuotaTemplateResponseSchema),
            },
          },
        },
        '480': {
          description: 'DependencyAccessDeniedException',
          content: {
            'application/json': { schema: resolver(DependencyAccessDeniedExceptionSchema) },
          },
        },
        '481': {
          description: 'ServiceQuotaTemplateNotInUseException',
          content: {
            'application/json': { schema: resolver(ServiceQuotaTemplateNotInUseExceptionSchema) },
          },
        },
        '482': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '483': {
          description: 'ServiceException',
          content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
        },
        '484': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '485': {
          description: 'AWSServiceAccessNotEnabledException',
          content: {
            'application/json': { schema: resolver(AWSServiceAccessNotEnabledExceptionSchema) },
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
        'x-amz-target': v.literal('ServiceQuotasV20190624.DisassociateServiceQuotaTemplate'),
      }),
    ),
    validator('json', DisassociateServiceQuotaTemplateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
