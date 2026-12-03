import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  DependencyAccessDeniedExceptionSchema,
  AccessDeniedExceptionSchema,
  ServiceExceptionSchema,
  TooManyRequestsExceptionSchema,
  AWSServiceAccessNotEnabledExceptionSchema,
  TemplatesNotAvailableInRegionExceptionSchema,
  NoAvailableOrganizationExceptionSchema,
  ServiceQuotaTemplateNotInUseExceptionSchema,
  GetAssociationForServiceQuotaTemplateResponseSchema,
  GetAssociationForServiceQuotaTemplateRequestSchema,
} from '../components'

export const xAmzTargetServiceQuotasV20190624GetAssociationForServiceQuotaTemplateHandler =
  new Hono().post(
    '/#X-Amz-Target=ServiceQuotasV20190624.GetAssociationForServiceQuotaTemplate',
    describeRoute({
      operationId: 'GetAssociationForServiceQuotaTemplate',
      description: 'Retrieves the status of the association for the quota request template.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(GetAssociationForServiceQuotaTemplateResponseSchema),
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
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'ServiceQuotasV20190624.GetAssociationForServiceQuotaTemplate'",
      }),
    ),
    validator('json', GetAssociationForServiceQuotaTemplateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
