import { Elysia } from 'elysia'
import {
  AuthExceptionSchema,
  EC2InstanceNotFoundExceptionSchema,
  EC2InstanceStateInvalidExceptionSchema,
  EC2InstanceTypeInvalidExceptionSchema,
  EC2InstanceUnavailableExceptionSchema,
  InstanceIdSchema,
  InvalidArgsExceptionSchema,
  RequestIdSchema,
  SSHPublicKeySchema,
  SendSerialConsoleSSHPublicKeyRequestSchema,
  SendSerialConsoleSSHPublicKeyResponseSchema,
  SerialConsoleAccessDisabledExceptionSchema,
  SerialConsoleSessionLimitExceededExceptionSchema,
  SerialConsoleSessionUnavailableExceptionSchema,
  SerialPortSchema,
  ServiceExceptionSchema,
  SuccessSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsec2instanceconnectserviceSendserialconsolesshpublickeyModel } from './model'

export const xAmzTargetAwsec2instanceconnectserviceSendserialconsolesshpublickey = new Elysia()
  .model({
    AuthException: AuthExceptionSchema,
    EC2InstanceNotFoundException: EC2InstanceNotFoundExceptionSchema,
    EC2InstanceStateInvalidException: EC2InstanceStateInvalidExceptionSchema,
    EC2InstanceTypeInvalidException: EC2InstanceTypeInvalidExceptionSchema,
    EC2InstanceUnavailableException: EC2InstanceUnavailableExceptionSchema,
    InstanceId: InstanceIdSchema,
    InvalidArgsException: InvalidArgsExceptionSchema,
    RequestId: RequestIdSchema,
    SSHPublicKey: SSHPublicKeySchema,
    SendSerialConsoleSSHPublicKeyRequest: SendSerialConsoleSSHPublicKeyRequestSchema,
    SendSerialConsoleSSHPublicKeyResponse: SendSerialConsoleSSHPublicKeyResponseSchema,
    SerialConsoleAccessDisabledException: SerialConsoleAccessDisabledExceptionSchema,
    SerialConsoleSessionLimitExceededException: SerialConsoleSessionLimitExceededExceptionSchema,
    SerialConsoleSessionUnavailableException: SerialConsoleSessionUnavailableExceptionSchema,
    SerialPort: SerialPortSchema,
    ServiceException: ServiceExceptionSchema,
    Success: SuccessSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSEC2InstanceConnectService.SendSerialConsoleSSHPublicKey',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsec2instanceconnectserviceSendserialconsolesshpublickeyModel.SendSerialConsoleSSHPublicKeyHeaders,
      body: 'SendSerialConsoleSSHPublicKeyRequest',
      response: {
        200: 'SendSerialConsoleSSHPublicKeyResponse',
        480: 'AuthException',
        481: 'SerialConsoleAccessDisabledException',
        482: 'InvalidArgsException',
        483: 'ServiceException',
        484: 'ThrottlingException',
        485: 'EC2InstanceNotFoundException',
        486: 'EC2InstanceTypeInvalidException',
        487: 'SerialConsoleSessionLimitExceededException',
        488: 'SerialConsoleSessionUnavailableException',
        489: 'EC2InstanceStateInvalidException',
        490: 'EC2InstanceUnavailableException',
      },
      detail: {
        tags: [],
        description:
          'Pushes an SSH public key to the specified EC2 instance. The key remains for 60 seconds, which gives you 60 seconds to establish a serial console connection to the instance using SSH. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-serial-console.html">EC2 Serial Console</a> in the <i>Amazon EC2 User Guide</i>.',
        operationId: 'SendSerialConsoleSSHPublicKey',
      },
    },
  )
