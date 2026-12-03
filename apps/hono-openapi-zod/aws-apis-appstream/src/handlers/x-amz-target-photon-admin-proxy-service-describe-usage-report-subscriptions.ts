import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-target': z.literal('PhotonAdminProxyService.DescribeUsageReportSubscriptions'),
      }),
    ),
    validator('json', DescribeUsageReportSubscriptionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
