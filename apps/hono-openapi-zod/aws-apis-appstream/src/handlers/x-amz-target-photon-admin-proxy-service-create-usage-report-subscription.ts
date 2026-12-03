import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  LimitExceededExceptionSchema,
  InvalidAccountStatusExceptionSchema,
  InvalidRoleExceptionSchema,
  CreateUsageReportSubscriptionResultSchema,
  CreateUsageReportSubscriptionRequestSchema,
} from '../components'

export const xAmzTargetPhotonAdminProxyServiceCreateUsageReportSubscriptionHandler =
  new Hono().post(
    '/#X-Amz-Target=PhotonAdminProxyService.CreateUsageReportSubscription',
    describeRoute({
      operationId: 'CreateUsageReportSubscription',
      description: 'Creates a usage report subscription. Usage reports are generated daily.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(CreateUsageReportSubscriptionResultSchema) },
          },
        },
        '480': {
          description: 'InvalidRoleException',
          content: { 'application/json': { schema: resolver(InvalidRoleExceptionSchema) } },
        },
        '481': {
          description: 'InvalidAccountStatusException',
          content: {
            'application/json': { schema: resolver(InvalidAccountStatusExceptionSchema) },
          },
        },
        '482': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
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
        'x-amz-target': z.literal('PhotonAdminProxyService.CreateUsageReportSubscription'),
      }),
    ),
    validator('json', CreateUsageReportSubscriptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
