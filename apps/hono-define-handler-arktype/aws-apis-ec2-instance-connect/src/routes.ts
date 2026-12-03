import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const RequestIdSchema = type('string')

export type RequestId = typeof RequestIdSchema.infer

export const SuccessSchema = type('boolean')

export type Success = typeof SuccessSchema.infer

export const SendSSHPublicKeyResponseSchema = type({
  'RequestId?': type(RequestIdSchema).and(
    type('unknown').describe(
      'The ID of the request. Please provide this ID when contacting AWS Support for assistance.',
    ),
  ),
  'Success?': type(SuccessSchema).and(
    type('unknown').describe('Is true if the request succeeds and an error otherwise.'),
  ),
})

export type SendSSHPublicKeyResponse = typeof SendSSHPublicKeyResponseSchema.infer

export const InstanceIdSchema = type('string')
  .and(/^i-[a-f0-9]+$/)
  .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type InstanceId = typeof InstanceIdSchema.infer

export const InstanceOSUserSchema = type('string')
  .and(/^[A-Za-z_][A-Za-z0-9\@\._-]{0,30}[A-Za-z0-9\$_-]?$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type InstanceOSUser = typeof InstanceOSUserSchema.infer

export const SSHPublicKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 80 || ctx.mustBe('at least 80 characters'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))

export type SSHPublicKey = typeof SSHPublicKeySchema.infer

export const AvailabilityZoneSchema = type('string')
  .and(/^(\w+-){2,3}\d+\w+$/)
  .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type AvailabilityZone = typeof AvailabilityZoneSchema.infer

export const SendSSHPublicKeyRequestSchema = type({
  InstanceId: type(InstanceIdSchema).and(type('unknown').describe('The ID of the EC2 instance.')),
  InstanceOSUser: type(InstanceOSUserSchema).and(
    type('unknown').describe(
      'The OS user on the EC2 instance for whom the key can be used to authenticate.',
    ),
  ),
  SSHPublicKey: type(SSHPublicKeySchema).and(
    type('unknown').describe(
      'The public key material. To use the public key, you must have the matching private key.',
    ),
  ),
  'AvailabilityZone?': type(AvailabilityZoneSchema).and(
    type('unknown').describe('The Availability Zone in which the EC2 instance was launched.'),
  ),
})

export type SendSSHPublicKeyRequest = typeof SendSSHPublicKeyRequestSchema.infer

export const AuthExceptionSchema = type('unknown')

export type AuthException = typeof AuthExceptionSchema.infer

export const InvalidArgsExceptionSchema = type('unknown')

export type InvalidArgsException = typeof InvalidArgsExceptionSchema.infer

export const ServiceExceptionSchema = type('unknown')

export type ServiceException = typeof ServiceExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown')

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const EC2InstanceNotFoundExceptionSchema = type('unknown')

export type EC2InstanceNotFoundException = typeof EC2InstanceNotFoundExceptionSchema.infer

export const EC2InstanceStateInvalidExceptionSchema = type('unknown')

export type EC2InstanceStateInvalidException = typeof EC2InstanceStateInvalidExceptionSchema.infer

export const EC2InstanceUnavailableExceptionSchema = type('unknown')

export type EC2InstanceUnavailableException = typeof EC2InstanceUnavailableExceptionSchema.infer

export const SendSerialConsoleSSHPublicKeyResponseSchema = type({
  'RequestId?': type(RequestIdSchema).and(
    type('unknown').describe(
      'The ID of the request. Please provide this ID when contacting AWS Support for assistance.',
    ),
  ),
  'Success?': type(SuccessSchema).and(
    type('unknown').describe('Is true if the request succeeds and an error otherwise.'),
  ),
})

export type SendSerialConsoleSSHPublicKeyResponse =
  typeof SendSerialConsoleSSHPublicKeyResponseSchema.infer

export const SerialPortSchema = type('number.integer >= 0 & number.integer <= 0')

export type SerialPort = typeof SerialPortSchema.infer

export const SendSerialConsoleSSHPublicKeyRequestSchema = type({
  InstanceId: type(InstanceIdSchema).and(type('unknown').describe('The ID of the EC2 instance.')),
  'SerialPort?': type(SerialPortSchema).and(
    type('unknown').describe(
      '<p>The serial port of the EC2 instance. Currently only port 0 is supported.</p> <p>Default: 0</p>',
    ),
  ),
  SSHPublicKey: type(SSHPublicKeySchema).and(
    type('unknown').describe(
      'The public key material. To use the public key, you must have the matching private key. For information about the supported key formats and lengths, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-key-pairs.html#how-to-generate-your-own-key-and-import-it-to-aws">Requirements for key pairs</a> in the <i>Amazon EC2 User Guide</i>.',
    ),
  ),
})

export type SendSerialConsoleSSHPublicKeyRequest =
  typeof SendSerialConsoleSSHPublicKeyRequestSchema.infer

export const SerialConsoleAccessDisabledExceptionSchema = type('unknown')

export type SerialConsoleAccessDisabledException =
  typeof SerialConsoleAccessDisabledExceptionSchema.infer

export const EC2InstanceTypeInvalidExceptionSchema = type('unknown')

export type EC2InstanceTypeInvalidException = typeof EC2InstanceTypeInvalidExceptionSchema.infer

export const SerialConsoleSessionLimitExceededExceptionSchema = type('unknown')

export type SerialConsoleSessionLimitExceededException =
  typeof SerialConsoleSessionLimitExceededExceptionSchema.infer

export const SerialConsoleSessionUnavailableExceptionSchema = type('unknown')

export type SerialConsoleSessionUnavailableException =
  typeof SerialConsoleSessionUnavailableExceptionSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetAWSEC2InstanceConnectServiceSendSSHPublicKeyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSEC2InstanceConnectService.SendSSHPublicKey'",
    })['~standard'],
  },
  json: { '~standard': SendSSHPublicKeyRequestSchema['~standard'] },
  response: { '~standard': SendSSHPublicKeyResponseSchema['~standard'] },
})

export const postXAmzTargetAWSEC2InstanceConnectServiceSendSerialConsoleSSHPublicKeyHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSEC2InstanceConnectService.SendSerialConsoleSSHPublicKey'",
      })['~standard'],
    },
    json: { '~standard': SendSerialConsoleSSHPublicKeyRequestSchema['~standard'] },
    response: { '~standard': SendSerialConsoleSSHPublicKeyResponseSchema['~standard'] },
  })
