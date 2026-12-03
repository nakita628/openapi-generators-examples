import { t } from 'elysia'

export const RequestIdSchema = t.String()

export const SuccessSchema = t.Boolean()

export const SendSSHPublicKeyResponseSchema = t.Object(
  {
    RequestId: t.Optional(t.Intersect([RequestIdSchema, t.Unknown()])),
    Success: t.Optional(t.Intersect([SuccessSchema, t.Unknown()])),
  },
  { example: { RequestId: 'abcd1234-abcd-1234-abcd-1234abcd1234', Success: true } },
)

export const InstanceIdSchema = t.String({ pattern: '^i-[a-f0-9]+$', minLength: 10, maxLength: 32 })

export const InstanceOSUserSchema = t.String({
  pattern: '^[A-Za-z_][A-Za-z0-9\\@\\._-]{0,30}[A-Za-z0-9\\$_-]?$',
  minLength: 1,
  maxLength: 32,
})

export const SSHPublicKeySchema = t.String({ minLength: 80, maxLength: 4096 })

export const AvailabilityZoneSchema = t.String({
  pattern: '^(\\w+-){2,3}\\d+\\w+$',
  minLength: 6,
  maxLength: 32,
})

export const SendSSHPublicKeyRequestSchema = t.Object(
  {
    InstanceId: t.Intersect([InstanceIdSchema, t.Unknown()]),
    InstanceOSUser: t.Intersect([InstanceOSUserSchema, t.Unknown()]),
    SSHPublicKey: t.Intersect([SSHPublicKeySchema, t.Unknown()]),
    AvailabilityZone: t.Optional(t.Intersect([AvailabilityZoneSchema, t.Unknown()])),
  },
  { title: 'SendSSHPublicKeyRequest' },
)

export const AuthExceptionSchema = t.Unknown()

export const InvalidArgsExceptionSchema = t.Unknown()

export const ServiceExceptionSchema = t.Unknown()

export const ThrottlingExceptionSchema = t.Unknown()

export const EC2InstanceNotFoundExceptionSchema = t.Unknown()

export const EC2InstanceStateInvalidExceptionSchema = t.Unknown()

export const EC2InstanceUnavailableExceptionSchema = t.Unknown()

export const SendSerialConsoleSSHPublicKeyResponseSchema = t.Object({
  RequestId: t.Optional(t.Intersect([RequestIdSchema, t.Unknown()])),
  Success: t.Optional(t.Intersect([SuccessSchema, t.Unknown()])),
})

export const SerialPortSchema = t.Integer({ minimum: 0, maximum: 0 })

export const SendSerialConsoleSSHPublicKeyRequestSchema = t.Object(
  {
    InstanceId: t.Intersect([InstanceIdSchema, t.Unknown()]),
    SerialPort: t.Optional(t.Intersect([SerialPortSchema, t.Unknown()])),
    SSHPublicKey: t.Intersect([SSHPublicKeySchema, t.Unknown()]),
  },
  { title: 'SendSerialConsoleSSHPublicKeyRequest' },
)

export const SerialConsoleAccessDisabledExceptionSchema = t.Unknown()

export const EC2InstanceTypeInvalidExceptionSchema = t.Unknown()

export const SerialConsoleSessionLimitExceededExceptionSchema = t.Unknown()

export const SerialConsoleSessionUnavailableExceptionSchema = t.Unknown()
