import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidOperationExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InternalErrorExceptionSchema,
  PutNotificationChannelRequestSchema,
} from '../components'

export const xAmzTargetAwsfms20180101PutNotificationChannelHandler = new Hono().post(
  '/#X-Amz-Target=AWSFMS_20180101.PutNotificationChannel',
  describeRoute({
    operationId: 'PutNotificationChannel',
    description:
      '<p>Designates the IAM role and Amazon Simple Notification Service (SNS) topic that Firewall Manager uses to record SNS logs.</p> <p>To perform this action outside of the console, you must first configure the SNS topic\'s access policy to allow the <code>SnsRoleName</code> to publish SNS logs. If the <code>SnsRoleName</code> provided is a role other than the <code>AWSServiceRoleForFMS</code> service-linked role, this role must have a trust relationship configured to allow the Firewall Manager service principal <code>fms.amazonaws.com</code> to assume this role. For information about configuring an SNS access policy, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/fms-security_iam_service-with-iam.html#fms-security_iam_service-with-iam-roles-service">Service roles for Firewall Manager</a> in the <i>Firewall Manager Developer Guide</i>.</p>',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'InvalidOperationException',
        content: { 'application/json': { schema: resolver(InvalidOperationExceptionSchema) } },
      },
      '482': {
        description: 'InternalErrorException',
        content: { 'application/json': { schema: resolver(InternalErrorExceptionSchema) } },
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
      'x-amz-target': v.literal('AWSFMS_20180101.PutNotificationChannel'),
    }),
  ),
  validator('json', PutNotificationChannelRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
