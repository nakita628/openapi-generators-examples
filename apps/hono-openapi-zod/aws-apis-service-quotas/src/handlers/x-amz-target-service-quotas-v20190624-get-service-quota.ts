import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AccessDeniedExceptionSchema,
  ServiceExceptionSchema,
  TooManyRequestsExceptionSchema,
  NoSuchResourceExceptionSchema,
  IllegalArgumentExceptionSchema,
  GetServiceQuotaResponseSchema,
  GetServiceQuotaRequestSchema,
} from '../components'

export const xAmzTargetServiceQuotasV20190624GetServiceQuotaHandler = new Hono().post(
  '/#X-Amz-Target=ServiceQuotasV20190624.GetServiceQuota',
  describeRoute({
    operationId: 'GetServiceQuota',
    description:
      'Retrieves the applied quota value for the specified quota. For some quotas, only the default values are available. If the applied quota value is not available for a quota, the quota is not retrieved.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetServiceQuotaResponseSchema) } },
      },
      '480': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '481': {
        description: 'NoSuchResourceException',
        content: { 'application/json': { schema: resolver(NoSuchResourceExceptionSchema) } },
      },
      '482': {
        description: 'IllegalArgumentException',
        content: { 'application/json': { schema: resolver(IllegalArgumentExceptionSchema) } },
      },
      '483': {
        description: 'ServiceException',
        content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
      },
      '484': {
        description: 'TooManyRequestsException',
        content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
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
      'x-amz-target': z.literal('ServiceQuotasV20190624.GetServiceQuota'),
    }),
  ),
  validator('json', GetServiceQuotaRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
