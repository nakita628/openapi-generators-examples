import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AccessDeniedExceptionSchema,
  ServiceExceptionSchema,
  TooManyRequestsExceptionSchema,
  NoSuchResourceExceptionSchema,
  IllegalArgumentExceptionSchema,
  InvalidPaginationTokenExceptionSchema,
  ListRequestedServiceQuotaChangeHistoryResponseSchema,
  ListRequestedServiceQuotaChangeHistoryRequestSchema,
} from '../components'

export const xAmzTargetServiceQuotasV20190624ListRequestedServiceQuotaChangeHistoryHandler =
  new Hono().post(
    '/#X-Amz-Target=ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistory',
    describeRoute({
      operationId: 'ListRequestedServiceQuotaChangeHistory',
      description: 'Retrieves the quota increase requests for the specified service.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(ListRequestedServiceQuotaChangeHistoryResponseSchema),
            },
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
          description: 'InvalidPaginationTokenException',
          content: {
            'application/json': { schema: resolver(InvalidPaginationTokenExceptionSchema) },
          },
        },
        '484': {
          description: 'ServiceException',
          content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
        },
        '485': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    ),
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
        'x-amz-target': z.literal('ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistory'),
      }),
    ),
    validator('json', ListRequestedServiceQuotaChangeHistoryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
