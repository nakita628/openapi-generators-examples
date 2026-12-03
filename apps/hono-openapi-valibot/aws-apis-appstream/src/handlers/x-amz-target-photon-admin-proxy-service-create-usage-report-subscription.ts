import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-target': v.literal('PhotonAdminProxyService.CreateUsageReportSubscription'),
      }),
    ),
    validator('json', CreateUsageReportSubscriptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
