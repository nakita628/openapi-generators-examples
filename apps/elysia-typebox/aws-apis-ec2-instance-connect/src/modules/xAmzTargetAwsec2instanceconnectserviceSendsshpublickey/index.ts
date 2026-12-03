import { Elysia } from 'elysia'
import {
  AuthExceptionSchema,
  AvailabilityZoneSchema,
  EC2InstanceNotFoundExceptionSchema,
  EC2InstanceStateInvalidExceptionSchema,
  EC2InstanceUnavailableExceptionSchema,
  InstanceIdSchema,
  InstanceOSUserSchema,
  InvalidArgsExceptionSchema,
  RequestIdSchema,
  SSHPublicKeySchema,
  SendSSHPublicKeyRequestSchema,
  SendSSHPublicKeyResponseSchema,
  ServiceExceptionSchema,
  SuccessSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsec2instanceconnectserviceSendsshpublickeyModel } from './model'

export const xAmzTargetAwsec2instanceconnectserviceSendsshpublickey = new Elysia()
  .model({
    AuthException: AuthExceptionSchema,
    AvailabilityZone: AvailabilityZoneSchema,
    EC2InstanceNotFoundException: EC2InstanceNotFoundExceptionSchema,
    EC2InstanceStateInvalidException: EC2InstanceStateInvalidExceptionSchema,
    EC2InstanceUnavailableException: EC2InstanceUnavailableExceptionSchema,
    InstanceId: InstanceIdSchema,
    InstanceOSUser: InstanceOSUserSchema,
    InvalidArgsException: InvalidArgsExceptionSchema,
    RequestId: RequestIdSchema,
    SSHPublicKey: SSHPublicKeySchema,
    SendSSHPublicKeyRequest: SendSSHPublicKeyRequestSchema,
    SendSSHPublicKeyResponse: SendSSHPublicKeyResponseSchema,
    ServiceException: ServiceExceptionSchema,
    Success: SuccessSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSEC2InstanceConnectService.SendSSHPublicKey', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsec2instanceconnectserviceSendsshpublickeyModel.SendSSHPublicKeyHeaders,
    body: 'SendSSHPublicKeyRequest',
    response: {
      200: 'SendSSHPublicKeyResponse',
      480: 'AuthException',
      481: 'InvalidArgsException',
      482: 'ServiceException',
      483: 'ThrottlingException',
      484: 'EC2InstanceNotFoundException',
      485: 'EC2InstanceStateInvalidException',
      486: 'EC2InstanceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        'Pushes an SSH public key to the specified EC2 instance for use by the specified user. The key remains for 60 seconds. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Connect-using-EC2-Instance-Connect.html">Connect to your Linux instance using EC2 Instance Connect</a> in the <i>Amazon EC2 User Guide</i>.',
      operationId: 'SendSSHPublicKey',
    },
  })
