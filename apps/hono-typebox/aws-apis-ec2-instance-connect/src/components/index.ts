import { Type, type Static } from 'typebox'

export const RequestIdSchema = Type.String()

export type RequestId = Static<typeof RequestIdSchema>

export const SuccessSchema = Type.Boolean()

export type Success = Static<typeof SuccessSchema>

export const SendSSHPublicKeyResponseSchema = Type.Object(
  {
    RequestId: Type.Optional(
      Type.Intersect([
        RequestIdSchema,
        Type.Any({
          description:
            'The ID of the request. Please provide this ID when contacting AWS Support for assistance.',
        }),
      ]),
    ),
    Success: Type.Optional(
      Type.Intersect([
        SuccessSchema,
        Type.Any({ description: 'Is true if the request succeeds and an error otherwise.' }),
      ]),
    ),
  },
  { examples: [{ RequestId: 'abcd1234-abcd-1234-abcd-1234abcd1234', Success: true }] },
)

export type SendSSHPublicKeyResponse = Static<typeof SendSSHPublicKeyResponseSchema>

export const InstanceIdSchema = Type.String({
  pattern: '^i-[a-f0-9]+$',
  minLength: 10,
  maxLength: 32,
})

export type InstanceId = Static<typeof InstanceIdSchema>

export const InstanceOSUserSchema = Type.String({
  pattern: '^[A-Za-z_][A-Za-z0-9\\@\\._-]{0,30}[A-Za-z0-9\\$_-]?$',
  minLength: 1,
  maxLength: 32,
})

export type InstanceOSUser = Static<typeof InstanceOSUserSchema>

export const SSHPublicKeySchema = Type.String({ minLength: 80, maxLength: 4096 })

export type SSHPublicKey = Static<typeof SSHPublicKeySchema>

export const AvailabilityZoneSchema = Type.String({
  pattern: '^(\\w+-){2,3}\\d+\\w+$',
  minLength: 6,
  maxLength: 32,
})

export type AvailabilityZone = Static<typeof AvailabilityZoneSchema>

export const SendSSHPublicKeyRequestSchema = Type.Object({
  InstanceId: Type.Intersect([
    InstanceIdSchema,
    Type.Any({ description: 'The ID of the EC2 instance.' }),
  ]),
  InstanceOSUser: Type.Intersect([
    InstanceOSUserSchema,
    Type.Any({
      description: 'The OS user on the EC2 instance for whom the key can be used to authenticate.',
    }),
  ]),
  SSHPublicKey: Type.Intersect([
    SSHPublicKeySchema,
    Type.Any({
      description:
        'The public key material. To use the public key, you must have the matching private key.',
    }),
  ]),
  AvailabilityZone: Type.Optional(
    Type.Intersect([
      AvailabilityZoneSchema,
      Type.Any({ description: 'The Availability Zone in which the EC2 instance was launched.' }),
    ]),
  ),
})

export type SendSSHPublicKeyRequest = Static<typeof SendSSHPublicKeyRequestSchema>

export const AuthExceptionSchema = Type.Any()

export type AuthException = Static<typeof AuthExceptionSchema>

export const InvalidArgsExceptionSchema = Type.Any()

export type InvalidArgsException = Static<typeof InvalidArgsExceptionSchema>

export const ServiceExceptionSchema = Type.Any()

export type ServiceException = Static<typeof ServiceExceptionSchema>

export const ThrottlingExceptionSchema = Type.Any()

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const EC2InstanceNotFoundExceptionSchema = Type.Any()

export type EC2InstanceNotFoundException = Static<typeof EC2InstanceNotFoundExceptionSchema>

export const EC2InstanceStateInvalidExceptionSchema = Type.Any()

export type EC2InstanceStateInvalidException = Static<typeof EC2InstanceStateInvalidExceptionSchema>

export const EC2InstanceUnavailableExceptionSchema = Type.Any()

export type EC2InstanceUnavailableException = Static<typeof EC2InstanceUnavailableExceptionSchema>

export const SendSerialConsoleSSHPublicKeyResponseSchema = Type.Object({
  RequestId: Type.Optional(
    Type.Intersect([
      RequestIdSchema,
      Type.Any({
        description:
          'The ID of the request. Please provide this ID when contacting AWS Support for assistance.',
      }),
    ]),
  ),
  Success: Type.Optional(
    Type.Intersect([
      SuccessSchema,
      Type.Any({ description: 'Is true if the request succeeds and an error otherwise.' }),
    ]),
  ),
})

export type SendSerialConsoleSSHPublicKeyResponse = Static<
  typeof SendSerialConsoleSSHPublicKeyResponseSchema
>

export const SerialPortSchema = Type.Integer({ minimum: 0, maximum: 0 })

export type SerialPort = Static<typeof SerialPortSchema>

export const SendSerialConsoleSSHPublicKeyRequestSchema = Type.Object({
  InstanceId: Type.Intersect([
    InstanceIdSchema,
    Type.Any({ description: 'The ID of the EC2 instance.' }),
  ]),
  SerialPort: Type.Optional(
    Type.Intersect([
      SerialPortSchema,
      Type.Any({
        description:
          '<p>The serial port of the EC2 instance. Currently only port 0 is supported.</p> <p>Default: 0</p>',
      }),
    ]),
  ),
  SSHPublicKey: Type.Intersect([
    SSHPublicKeySchema,
    Type.Any({
      description:
        'The public key material. To use the public key, you must have the matching private key. For information about the supported key formats and lengths, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-key-pairs.html#how-to-generate-your-own-key-and-import-it-to-aws">Requirements for key pairs</a> in the <i>Amazon EC2 User Guide</i>.',
    }),
  ]),
})

export type SendSerialConsoleSSHPublicKeyRequest = Static<
  typeof SendSerialConsoleSSHPublicKeyRequestSchema
>

export const SerialConsoleAccessDisabledExceptionSchema = Type.Any()

export type SerialConsoleAccessDisabledException = Static<
  typeof SerialConsoleAccessDisabledExceptionSchema
>

export const EC2InstanceTypeInvalidExceptionSchema = Type.Any()

export type EC2InstanceTypeInvalidException = Static<typeof EC2InstanceTypeInvalidExceptionSchema>

export const SerialConsoleSessionLimitExceededExceptionSchema = Type.Any()

export type SerialConsoleSessionLimitExceededException = Static<
  typeof SerialConsoleSessionLimitExceededExceptionSchema
>

export const SerialConsoleSessionUnavailableExceptionSchema = Type.Any()

export type SerialConsoleSessionUnavailableException = Static<
  typeof SerialConsoleSessionUnavailableExceptionSchema
>

export const XAmzContentSha256ParamsSchema = Type.String()
export const XAmzDateParamsSchema = Type.String()
export const XAmzAlgorithmParamsSchema = Type.String()
export const XAmzCredentialParamsSchema = Type.String()
export const XAmzSecurityTokenParamsSchema = Type.String()
export const XAmzSignatureParamsSchema = Type.String()
export const XAmzSignedHeadersParamsSchema = Type.String()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
