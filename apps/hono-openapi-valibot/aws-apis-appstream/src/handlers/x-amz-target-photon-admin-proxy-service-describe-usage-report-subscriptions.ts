import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundExceptionSchema,
  InvalidAccountStatusExceptionSchema,
  DescribeUsageReportSubscriptionsResultSchema,
  DescribeUsageReportSubscriptionsRequestSchema,
} from '../components'

export const xAmzTargetPhotonAdminProxyServiceDescribeUsageReportSubscriptionsHandler =
  new Hono().post(
    '/#X-Amz-Target=PhotonAdminProxyService.DescribeUsageReportSubscriptions',
    describeRoute({
      operationId: 'DescribeUsageReportSubscriptions',
      description: 'Retrieves a list that describes one or more usage report subscriptions.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DescribeUsageReportSubscriptionsResultSchema) },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InvalidAccountStatusException',
          content: {
            'application/json': { schema: resolver(InvalidAccountStatusExceptionSchema) },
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
        'x-amz-target': v.literal('PhotonAdminProxyService.DescribeUsageReportSubscriptions'),
      }),
    ),
    validator('json', DescribeUsageReportSubscriptionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
