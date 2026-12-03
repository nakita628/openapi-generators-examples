import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              schema: resolver(PutServiceQuotaIncreaseRequestIntoTemplateResponseSchema),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'DependencyAccessDeniedException',
          content: {
            'application/json': { schema: resolver(DependencyAccessDeniedExceptionSchema) },
          },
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
          description: 'IllegalArgumentException',
          content: { 'application/json': { schema: resolver(IllegalArgumentExceptionSchema) } },
        },
        '485': {
          description: 'QuotaExceededException',
          content: { 'application/json': { schema: resolver(QuotaExceededExceptionSchema) } },
        },
        '486': {
          description: 'NoSuchResourceException',
          content: { 'application/json': { schema: resolver(NoSuchResourceExceptionSchema) } },
        },
        '487': {
          description: 'AWSServiceAccessNotEnabledException',
          content: {
            'application/json': { schema: resolver(AWSServiceAccessNotEnabledExceptionSchema) },
          },
        },
        '488': {
          description: 'TemplatesNotAvailableInRegionException',
          content: {
            'application/json': { schema: resolver(TemplatesNotAvailableInRegionExceptionSchema) },
          },
        },
        '489': {
          description: 'NoAvailableOrganizationException',
          content: {
            'application/json': { schema: resolver(NoAvailableOrganizationExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-target': z.literal(
          'ServiceQuotasV20190624.PutServiceQuotaIncreaseRequestIntoTemplate',
        ),
      }),
    ),
    validator('json', PutServiceQuotaIncreaseRequestIntoTemplateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
