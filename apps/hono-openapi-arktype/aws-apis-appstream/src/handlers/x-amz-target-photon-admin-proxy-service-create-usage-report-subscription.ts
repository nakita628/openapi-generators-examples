import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'PhotonAdminProxyService.CreateUsageReportSubscription'",
      }),
    ),
    validator('json', CreateUsageReportSubscriptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
