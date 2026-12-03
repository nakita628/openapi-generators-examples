import { Elysia, t } from 'elysia'
import {
  InternalErrorExceptionSchema,
  InvalidOperationExceptionSchema,
  PutNotificationChannelRequestSchema,
  ResourceArnSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsfms20180101PutnotificationchannelModel } from './model'

export const xAmzTargetAwsfms20180101Putnotificationchannel = new Elysia()
  .model({
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidOperationException: InvalidOperationExceptionSchema,
    PutNotificationChannelRequest: PutNotificationChannelRequestSchema,
    ResourceArn: ResourceArnSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSFMS_20180101.PutNotificationChannel', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsfms20180101PutnotificationchannelModel.PutNotificationChannelHeaders,
    body: 'PutNotificationChannelRequest',
    response: {
      200: t.Void(),
      480: 'ResourceNotFoundException',
      481: 'InvalidOperationException',
      482: 'InternalErrorException',
    },
    detail: {
      tags: [],
      description:
        '<p>Designates the IAM role and Amazon Simple Notification Service (SNS) topic that Firewall Manager uses to record SNS logs.</p> <p>To perform this action outside of the console, you must first configure the SNS topic\'s access policy to allow the <code>SnsRoleName</code> to publish SNS logs. If the <code>SnsRoleName</code> provided is a role other than the <code>AWSServiceRoleForFMS</code> service-linked role, this role must have a trust relationship configured to allow the Firewall Manager service principal <code>fms.amazonaws.com</code> to assume this role. For information about configuring an SNS access policy, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/fms-security_iam_service-with-iam.html#fms-security_iam_service-with-iam-roles-service">Service roles for Firewall Manager</a> in the <i>Firewall Manager Developer Guide</i>.</p>',
      operationId: 'PutNotificationChannel',
    },
  })
