import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const RequestIdSchema = v.pipe(v.string(), v.metadata({ ref: 'RequestId' }))

export type RequestId = v.InferOutput<typeof RequestIdSchema>

export const SuccessSchema = v.pipe(v.boolean(), v.metadata({ ref: 'Success' }))

export type Success = v.InferOutput<typeof SuccessSchema>

export const SendSSHPublicKeyResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        RequestId: v.intersect([
          RequestIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ID of the request. Please provide this ID when contacting AWS Support for assistance.',
            ),
          ),
        ]),
        Success: v.intersect([
          SuccessSchema,
          v.pipe(v.any(), v.description('Is true if the request succeeds and an error otherwise.')),
        ]),
      }),
    ),
    v.metadata({
      examples: [{ RequestId: 'abcd1234-abcd-1234-abcd-1234abcd1234', Success: true }],
    }),
  ),
  v.metadata({ ref: 'SendSSHPublicKeyResponse' }),
)

export type SendSSHPublicKeyResponse = v.InferOutput<typeof SendSSHPublicKeyResponseSchema>

export const InstanceIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^i-[a-f0-9]+$/), v.minCodePoints(10), v.maxCodePoints(32)),
  v.metadata({ ref: 'InstanceId' }),
)

export type InstanceId = v.InferOutput<typeof InstanceIdSchema>

export const InstanceOSUserSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[A-Za-z_][A-Za-z0-9\@\._-]{0,30}[A-Za-z0-9\$_-]?$/),
    v.minCodePoints(1),
    v.maxCodePoints(32),
  ),
  v.metadata({ ref: 'InstanceOSUser' }),
)

export type InstanceOSUser = v.InferOutput<typeof InstanceOSUserSchema>

export const SSHPublicKeySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(80), v.maxCodePoints(4096)),
  v.metadata({ ref: 'SSHPublicKey' }),
)

export type SSHPublicKey = v.InferOutput<typeof SSHPublicKeySchema>

export const AvailabilityZoneSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^(\w+-){2,3}\d+\w+$/), v.minCodePoints(6), v.maxCodePoints(32)),
  v.metadata({ ref: 'AvailabilityZone' }),
)

export type AvailabilityZone = v.InferOutput<typeof AvailabilityZoneSchema>

export const SendSSHPublicKeyRequestSchema = v.pipe(
  v.object({
    InstanceId: v.intersect([
      InstanceIdSchema,
      v.pipe(v.any(), v.description('The ID of the EC2 instance.')),
    ]),
    InstanceOSUser: v.intersect([
      InstanceOSUserSchema,
      v.pipe(
        v.any(),
        v.description(
          'The OS user on the EC2 instance for whom the key can be used to authenticate.',
        ),
      ),
    ]),
    SSHPublicKey: v.intersect([
      SSHPublicKeySchema,
      v.pipe(
        v.any(),
        v.description(
          'The public key material. To use the public key, you must have the matching private key.',
        ),
      ),
    ]),
    AvailabilityZone: v.optional(
      v.intersect([
        AvailabilityZoneSchema,
        v.pipe(
          v.any(),
          v.description('The Availability Zone in which the EC2 instance was launched.'),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'SendSSHPublicKeyRequest' }),
)

export type SendSSHPublicKeyRequest = v.InferOutput<typeof SendSSHPublicKeyRequestSchema>

export const AuthExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'AuthException' }))

export type AuthException = v.InferOutput<typeof AuthExceptionSchema>

export const InvalidArgsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidArgsException' }),
)

export type InvalidArgsException = v.InferOutput<typeof InvalidArgsExceptionSchema>

export const ServiceExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ServiceException' }))

export type ServiceException = v.InferOutput<typeof ServiceExceptionSchema>

export const ThrottlingExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ThrottlingException' }))

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const EC2InstanceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'EC2InstanceNotFoundException' }),
)

export type EC2InstanceNotFoundException = v.InferOutput<typeof EC2InstanceNotFoundExceptionSchema>

export const EC2InstanceStateInvalidExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'EC2InstanceStateInvalidException' }),
)

export type EC2InstanceStateInvalidException = v.InferOutput<
  typeof EC2InstanceStateInvalidExceptionSchema
>

export const EC2InstanceUnavailableExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'EC2InstanceUnavailableException' }),
)

export type EC2InstanceUnavailableException = v.InferOutput<
  typeof EC2InstanceUnavailableExceptionSchema
>

export const SendSerialConsoleSSHPublicKeyResponseSchema = v.pipe(
  v.partial(
    v.object({
      RequestId: v.intersect([
        RequestIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the request. Please provide this ID when contacting AWS Support for assistance.',
          ),
        ),
      ]),
      Success: v.intersect([
        SuccessSchema,
        v.pipe(v.any(), v.description('Is true if the request succeeds and an error otherwise.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'SendSerialConsoleSSHPublicKeyResponse' }),
)

export type SendSerialConsoleSSHPublicKeyResponse = v.InferOutput<
  typeof SendSerialConsoleSSHPublicKeyResponseSchema
>

export const SerialPortSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(0)),
  v.metadata({ ref: 'SerialPort' }),
)

export type SerialPort = v.InferOutput<typeof SerialPortSchema>

export const SendSerialConsoleSSHPublicKeyRequestSchema = v.pipe(
  v.object({
    InstanceId: v.intersect([
      InstanceIdSchema,
      v.pipe(v.any(), v.description('The ID of the EC2 instance.')),
    ]),
    SerialPort: v.optional(
      v.intersect([
        SerialPortSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The serial port of the EC2 instance. Currently only port 0 is supported.</p> <p>Default: 0</p>',
          ),
        ),
      ]),
    ),
    SSHPublicKey: v.intersect([
      SSHPublicKeySchema,
      v.pipe(
        v.any(),
        v.description(
          'The public key material. To use the public key, you must have the matching private key. For information about the supported key formats and lengths, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-key-pairs.html#how-to-generate-your-own-key-and-import-it-to-aws">Requirements for key pairs</a> in the <i>Amazon EC2 User Guide</i>.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'SendSerialConsoleSSHPublicKeyRequest' }),
)

export type SendSerialConsoleSSHPublicKeyRequest = v.InferOutput<
  typeof SendSerialConsoleSSHPublicKeyRequestSchema
>

export const SerialConsoleAccessDisabledExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'SerialConsoleAccessDisabledException' }),
)

export type SerialConsoleAccessDisabledException = v.InferOutput<
  typeof SerialConsoleAccessDisabledExceptionSchema
>

export const EC2InstanceTypeInvalidExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'EC2InstanceTypeInvalidException' }),
)

export type EC2InstanceTypeInvalidException = v.InferOutput<
  typeof EC2InstanceTypeInvalidExceptionSchema
>

export const SerialConsoleSessionLimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'SerialConsoleSessionLimitExceededException' }),
)

export type SerialConsoleSessionLimitExceededException = v.InferOutput<
  typeof SerialConsoleSessionLimitExceededExceptionSchema
>

export const SerialConsoleSessionUnavailableExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'SerialConsoleSessionUnavailableException' }),
)

export type SerialConsoleSessionUnavailableException = v.InferOutput<
  typeof SerialConsoleSessionUnavailableExceptionSchema
>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
