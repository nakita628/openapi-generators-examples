import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const RequestIdSchema = Type.String({ ref: 'RequestId' })

export type RequestId = Static<typeof RequestIdSchema>

export const SuccessSchema = Type.Boolean({ ref: 'Success' })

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
  {
    ref: 'SendSSHPublicKeyResponse',
    examples: [{ RequestId: 'abcd1234-abcd-1234-abcd-1234abcd1234', Success: true }],
  },
)

export type SendSSHPublicKeyResponse = Static<typeof SendSSHPublicKeyResponseSchema>

export const InstanceIdSchema = Type.String({
  ref: 'InstanceId',
  pattern: '^i-[a-f0-9]+$',
  minLength: 10,
  maxLength: 32,
})

export type InstanceId = Static<typeof InstanceIdSchema>

export const InstanceOSUserSchema = Type.String({
  ref: 'InstanceOSUser',
  pattern: '^[A-Za-z_][A-Za-z0-9\\@\\._-]{0,30}[A-Za-z0-9\\$_-]?$',
  minLength: 1,
  maxLength: 32,
})

export type InstanceOSUser = Static<typeof InstanceOSUserSchema>

export const SSHPublicKeySchema = Type.String({
  ref: 'SSHPublicKey',
  minLength: 80,
  maxLength: 4096,
})

export type SSHPublicKey = Static<typeof SSHPublicKeySchema>

export const AvailabilityZoneSchema = Type.String({
  ref: 'AvailabilityZone',
  pattern: '^(\\w+-){2,3}\\d+\\w+$',
  minLength: 6,
  maxLength: 32,
})

export type AvailabilityZone = Static<typeof AvailabilityZoneSchema>

export const SendSSHPublicKeyRequestSchema = Type.Object(
  {
    InstanceId: Type.Intersect([
      InstanceIdSchema,
      Type.Any({ description: 'The ID of the EC2 instance.' }),
    ]),
    InstanceOSUser: Type.Intersect([
      InstanceOSUserSchema,
      Type.Any({
        description:
          'The OS user on the EC2 instance for whom the key can be used to authenticate.',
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
  },
  { ref: 'SendSSHPublicKeyRequest' },
)

export type SendSSHPublicKeyRequest = Static<typeof SendSSHPublicKeyRequestSchema>

export const AuthExceptionSchema = Type.Any({ ref: 'AuthException' })

export type AuthException = Static<typeof AuthExceptionSchema>

export const InvalidArgsExceptionSchema = Type.Any({ ref: 'InvalidArgsException' })

export type InvalidArgsException = Static<typeof InvalidArgsExceptionSchema>

export const ServiceExceptionSchema = Type.Any({ ref: 'ServiceException' })

export type ServiceException = Static<typeof ServiceExceptionSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const EC2InstanceNotFoundExceptionSchema = Type.Any({ ref: 'EC2InstanceNotFoundException' })

export type EC2InstanceNotFoundException = Static<typeof EC2InstanceNotFoundExceptionSchema>

export const EC2InstanceStateInvalidExceptionSchema = Type.Any({
  ref: 'EC2InstanceStateInvalidException',
})

export type EC2InstanceStateInvalidException = Static<typeof EC2InstanceStateInvalidExceptionSchema>

export const EC2InstanceUnavailableExceptionSchema = Type.Any({
  ref: 'EC2InstanceUnavailableException',
})

export type EC2InstanceUnavailableException = Static<typeof EC2InstanceUnavailableExceptionSchema>

export const SendSerialConsoleSSHPublicKeyResponseSchema = Type.Object(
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
  { ref: 'SendSerialConsoleSSHPublicKeyResponse' },
)

export type SendSerialConsoleSSHPublicKeyResponse = Static<
  typeof SendSerialConsoleSSHPublicKeyResponseSchema
>

export const SerialPortSchema = Type.Integer({ ref: 'SerialPort', minimum: 0, maximum: 0 })

export type SerialPort = Static<typeof SerialPortSchema>

export const SendSerialConsoleSSHPublicKeyRequestSchema = Type.Object(
  {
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
  },
  { ref: 'SendSerialConsoleSSHPublicKeyRequest' },
)

export type SendSerialConsoleSSHPublicKeyRequest = Static<
  typeof SendSerialConsoleSSHPublicKeyRequestSchema
>

export const SerialConsoleAccessDisabledExceptionSchema = Type.Any({
  ref: 'SerialConsoleAccessDisabledException',
})

export type SerialConsoleAccessDisabledException = Static<
  typeof SerialConsoleAccessDisabledExceptionSchema
>

export const EC2InstanceTypeInvalidExceptionSchema = Type.Any({
  ref: 'EC2InstanceTypeInvalidException',
})

export type EC2InstanceTypeInvalidException = Static<typeof EC2InstanceTypeInvalidExceptionSchema>

export const SerialConsoleSessionLimitExceededExceptionSchema = Type.Any({
  ref: 'SerialConsoleSessionLimitExceededException',
})

export type SerialConsoleSessionLimitExceededException = Static<
  typeof SerialConsoleSessionLimitExceededExceptionSchema
>

export const SerialConsoleSessionUnavailableExceptionSchema = Type.Any({
  ref: 'SerialConsoleSessionUnavailableException',
})

export type SerialConsoleSessionUnavailableException = Static<
  typeof SerialConsoleSessionUnavailableExceptionSchema
>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
