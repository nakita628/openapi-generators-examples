import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
            'application/json': { schema: resolver(GetRequestedServiceQuotaChangeResponseSchema) },
          },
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
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-target': v.literal('ServiceQuotasV20190624.GetRequestedServiceQuotaChange'),
      }),
    ),
    validator('json', GetRequestedServiceQuotaChangeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
