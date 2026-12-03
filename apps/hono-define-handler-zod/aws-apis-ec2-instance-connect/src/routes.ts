import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const RequestIdSchema = z.string()

export type RequestId = z.infer<typeof RequestIdSchema>

export const SuccessSchema = z.boolean()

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

export type SendSSHPublicKeyResponse = z.infer<typeof SendSSHPublicKeyResponseSchema>

export const InstanceIdSchema = z
  .string()
  .regex(/^i-[a-f0-9]+$/)
  .min(10)
  .max(32)

export type InstanceId = z.infer<typeof InstanceIdSchema>

export const InstanceOSUserSchema = z
  .string()
  .regex(/^[A-Za-z_][A-Za-z0-9\@\._-]{0,30}[A-Za-z0-9\$_-]?$/)
  .min(1)
  .max(32)

export type InstanceOSUser = z.infer<typeof InstanceOSUserSchema>

export const SSHPublicKeySchema = z.string().min(80).max(4096)

export type SSHPublicKey = z.infer<typeof SSHPublicKeySchema>

export const AvailabilityZoneSchema = z
  .string()
  .regex(/^(\w+-){2,3}\d+\w+$/)
  .min(6)
  .max(32)

export type AvailabilityZone = z.infer<typeof AvailabilityZoneSchema>

export const SendSSHPublicKeyRequestSchema = z.object({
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

export type SendSSHPublicKeyRequest = z.infer<typeof SendSSHPublicKeyRequestSchema>

export const AuthExceptionSchema = z.any()

export type AuthException = z.infer<typeof AuthExceptionSchema>

export const InvalidArgsExceptionSchema = z.any()

export type InvalidArgsException = z.infer<typeof InvalidArgsExceptionSchema>

export const ServiceExceptionSchema = z.any()

export type ServiceException = z.infer<typeof ServiceExceptionSchema>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const EC2InstanceNotFoundExceptionSchema = z.any()

export type EC2InstanceNotFoundException = z.infer<typeof EC2InstanceNotFoundExceptionSchema>

export const EC2InstanceStateInvalidExceptionSchema = z.any()

export type EC2InstanceStateInvalidException = z.infer<
  typeof EC2InstanceStateInvalidExceptionSchema
>

export const EC2InstanceUnavailableExceptionSchema = z.any()

export type EC2InstanceUnavailableException = z.infer<typeof EC2InstanceUnavailableExceptionSchema>

export const SendSerialConsoleSSHPublicKeyResponseSchema = z.object({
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

export type SendSerialConsoleSSHPublicKeyResponse = z.infer<
  typeof SendSerialConsoleSSHPublicKeyResponseSchema
>

export const SerialPortSchema = z.int().min(0).max(0)

export type SerialPort = z.infer<typeof SerialPortSchema>

export const SendSerialConsoleSSHPublicKeyRequestSchema = z.object({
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

export type SendSerialConsoleSSHPublicKeyRequest = z.infer<
  typeof SendSerialConsoleSSHPublicKeyRequestSchema
>

export const SerialConsoleAccessDisabledExceptionSchema = z.any()

export type SerialConsoleAccessDisabledException = z.infer<
  typeof SerialConsoleAccessDisabledExceptionSchema
>

export const EC2InstanceTypeInvalidExceptionSchema = z.any()

export type EC2InstanceTypeInvalidException = z.infer<typeof EC2InstanceTypeInvalidExceptionSchema>

export const SerialConsoleSessionLimitExceededExceptionSchema = z.any()

export type SerialConsoleSessionLimitExceededException = z.infer<
  typeof SerialConsoleSessionLimitExceededExceptionSchema
>

export const SerialConsoleSessionUnavailableExceptionSchema = z.any()

export type SerialConsoleSessionUnavailableException = z.infer<
  typeof SerialConsoleSessionUnavailableExceptionSchema
>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetAWSEC2InstanceConnectServiceSendSSHPublicKeyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSEC2InstanceConnectService.SendSSHPublicKey'),
  }),
  json: SendSSHPublicKeyRequestSchema,
  response: SendSSHPublicKeyResponseSchema,
})

export const postXAmzTargetAWSEC2InstanceConnectServiceSendSerialConsoleSSHPublicKeyHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSEC2InstanceConnectService.SendSerialConsoleSSHPublicKey'),
    }),
    json: SendSerialConsoleSSHPublicKeyRequestSchema,
    response: SendSerialConsoleSSHPublicKeyResponseSchema,
  })
