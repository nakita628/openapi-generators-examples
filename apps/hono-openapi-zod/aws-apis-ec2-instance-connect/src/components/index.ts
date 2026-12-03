import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const RequestIdSchema = z.string().meta({ ref: 'RequestId' })

export type RequestId = z.infer<typeof RequestIdSchema>

export const SuccessSchema = z.boolean().meta({ ref: 'Success' })

export type Success = z.infer<typeof SuccessSchema>

export const SendSSHPublicKeyResponseSchema = z
  .object({
    RequestId: z
      .intersection(
        RequestIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the request. Please provide this ID when contacting AWS Support for assistance.',
          }),
      )
      .exactOptional(),
    Success: z
      .intersection(
        SuccessSchema,
        z.any().meta({ description: 'Is true if the request succeeds and an error otherwise.' }),
      )
      .exactOptional(),
  })
  .meta({ examples: [{ RequestId: 'abcd1234-abcd-1234-abcd-1234abcd1234', Success: true }] })
  .meta({ ref: 'SendSSHPublicKeyResponse' })

export type SendSSHPublicKeyResponse = z.infer<typeof SendSSHPublicKeyResponseSchema>

export const InstanceIdSchema = z
  .string()
  .regex(/^i-[a-f0-9]+$/)
  .min(10)
  .max(32)
  .meta({ ref: 'InstanceId' })

export type InstanceId = z.infer<typeof InstanceIdSchema>

export const InstanceOSUserSchema = z
  .string()
  .regex(/^[A-Za-z_][A-Za-z0-9\@\._-]{0,30}[A-Za-z0-9\$_-]?$/)
  .min(1)
  .max(32)
  .meta({ ref: 'InstanceOSUser' })

export type InstanceOSUser = z.infer<typeof InstanceOSUserSchema>

export const SSHPublicKeySchema = z.string().min(80).max(4096).meta({ ref: 'SSHPublicKey' })

export type SSHPublicKey = z.infer<typeof SSHPublicKeySchema>

export const AvailabilityZoneSchema = z
  .string()
  .regex(/^(\w+-){2,3}\d+\w+$/)
  .min(6)
  .max(32)
  .meta({ ref: 'AvailabilityZone' })

export type AvailabilityZone = z.infer<typeof AvailabilityZoneSchema>

export const SendSSHPublicKeyRequestSchema = z
  .object({
    InstanceId: z.intersection(
      InstanceIdSchema,
      z.any().meta({ description: 'The ID of the EC2 instance.' }),
    ),
    InstanceOSUser: z.intersection(
      InstanceOSUserSchema,
      z
        .any()
        .meta({
          description:
            'The OS user on the EC2 instance for whom the key can be used to authenticate.',
        }),
    ),
    SSHPublicKey: z.intersection(
      SSHPublicKeySchema,
      z
        .any()
        .meta({
          description:
            'The public key material. To use the public key, you must have the matching private key.',
        }),
    ),
    AvailabilityZone: z
      .intersection(
        AvailabilityZoneSchema,
        z
          .any()
          .meta({ description: 'The Availability Zone in which the EC2 instance was launched.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'SendSSHPublicKeyRequest' })

export type SendSSHPublicKeyRequest = z.infer<typeof SendSSHPublicKeyRequestSchema>

export const AuthExceptionSchema = z.any().meta({ ref: 'AuthException' })

export type AuthException = z.infer<typeof AuthExceptionSchema>

export const InvalidArgsExceptionSchema = z.any().meta({ ref: 'InvalidArgsException' })

export type InvalidArgsException = z.infer<typeof InvalidArgsExceptionSchema>

export const ServiceExceptionSchema = z.any().meta({ ref: 'ServiceException' })

export type ServiceException = z.infer<typeof ServiceExceptionSchema>

export const ThrottlingExceptionSchema = z.any().meta({ ref: 'ThrottlingException' })

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const EC2InstanceNotFoundExceptionSchema = z
  .any()
  .meta({ ref: 'EC2InstanceNotFoundException' })

export type EC2InstanceNotFoundException = z.infer<typeof EC2InstanceNotFoundExceptionSchema>

export const EC2InstanceStateInvalidExceptionSchema = z
  .any()
  .meta({ ref: 'EC2InstanceStateInvalidException' })

export type EC2InstanceStateInvalidException = z.infer<
  typeof EC2InstanceStateInvalidExceptionSchema
>

export const EC2InstanceUnavailableExceptionSchema = z
  .any()
  .meta({ ref: 'EC2InstanceUnavailableException' })

export type EC2InstanceUnavailableException = z.infer<typeof EC2InstanceUnavailableExceptionSchema>

export const SendSerialConsoleSSHPublicKeyResponseSchema = z
  .object({
    RequestId: z
      .intersection(
        RequestIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the request. Please provide this ID when contacting AWS Support for assistance.',
          }),
      )
      .exactOptional(),
    Success: z
      .intersection(
        SuccessSchema,
        z.any().meta({ description: 'Is true if the request succeeds and an error otherwise.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'SendSerialConsoleSSHPublicKeyResponse' })

export type SendSerialConsoleSSHPublicKeyResponse = z.infer<
  typeof SendSerialConsoleSSHPublicKeyResponseSchema
>

export const SerialPortSchema = z.int().min(0).max(0).meta({ ref: 'SerialPort' })

export type SerialPort = z.infer<typeof SerialPortSchema>

export const SendSerialConsoleSSHPublicKeyRequestSchema = z
  .object({
    InstanceId: z.intersection(
      InstanceIdSchema,
      z.any().meta({ description: 'The ID of the EC2 instance.' }),
    ),
    SerialPort: z
      .intersection(
        SerialPortSchema,
        z
          .any()
          .meta({
            description:
              '<p>The serial port of the EC2 instance. Currently only port 0 is supported.</p> <p>Default: 0</p>',
          }),
      )
      .exactOptional(),
    SSHPublicKey: z.intersection(
      SSHPublicKeySchema,
      z
        .any()
        .meta({
          description:
            'The public key material. To use the public key, you must have the matching private key. For information about the supported key formats and lengths, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-key-pairs.html#how-to-generate-your-own-key-and-import-it-to-aws">Requirements for key pairs</a> in the <i>Amazon EC2 User Guide</i>.',
        }),
    ),
  })
  .meta({ ref: 'SendSerialConsoleSSHPublicKeyRequest' })

export type SendSerialConsoleSSHPublicKeyRequest = z.infer<
  typeof SendSerialConsoleSSHPublicKeyRequestSchema
>

export const SerialConsoleAccessDisabledExceptionSchema = z
  .any()
  .meta({ ref: 'SerialConsoleAccessDisabledException' })

export type SerialConsoleAccessDisabledException = z.infer<
  typeof SerialConsoleAccessDisabledExceptionSchema
>

export const EC2InstanceTypeInvalidExceptionSchema = z
  .any()
  .meta({ ref: 'EC2InstanceTypeInvalidException' })

export type EC2InstanceTypeInvalidException = z.infer<typeof EC2InstanceTypeInvalidExceptionSchema>

export const SerialConsoleSessionLimitExceededExceptionSchema = z
  .any()
  .meta({ ref: 'SerialConsoleSessionLimitExceededException' })

export type SerialConsoleSessionLimitExceededException = z.infer<
  typeof SerialConsoleSessionLimitExceededExceptionSchema
>

export const SerialConsoleSessionUnavailableExceptionSchema = z
  .any()
  .meta({ ref: 'SerialConsoleSessionUnavailableException' })

export type SerialConsoleSessionUnavailableException = z.infer<
  typeof SerialConsoleSessionUnavailableExceptionSchema
>

export const XAmzContentSha256ParamsSchema = resolver(z.string())
export const XAmzDateParamsSchema = resolver(z.string())
export const XAmzAlgorithmParamsSchema = resolver(z.string())
export const XAmzCredentialParamsSchema = resolver(z.string())
export const XAmzSecurityTokenParamsSchema = resolver(z.string())
export const XAmzSignatureParamsSchema = resolver(z.string())
export const XAmzSignedHeadersParamsSchema = resolver(z.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
