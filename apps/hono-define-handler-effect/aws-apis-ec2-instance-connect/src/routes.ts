import { defineHandler } from 'hono/factory'
import { Effect, Schema } from 'effect'

export const RequestIdSchema = Schema.String

export type RequestId = Schema.Schema.Type<typeof RequestIdSchema>

export const SuccessSchema = Schema.Boolean

export type Success = Schema.Schema.Type<typeof SuccessSchema>

export const SendSSHPublicKeyResponseSchema = Schema.Struct({
  RequestId: Schema.optionalKey(
    (() => {
      const M0 = RequestIdSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The ID of the request. Please provide this ID when contacting AWS Support for assistance.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  Success: Schema.optionalKey(
    (() => {
      const M0 = SuccessSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Is true if the request succeeds and an error otherwise.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({
  jsonSchemaExamples: [{ RequestId: 'abcd1234-abcd-1234-abcd-1234abcd1234', Success: true }],
})

export type SendSSHPublicKeyResponse = Schema.Schema.Type<typeof SendSSHPublicKeyResponseSchema>

export const InstanceIdSchema = Schema.String.check(
  Schema.isPattern(/^i-[a-f0-9]+$/),
  Schema.makeFilter((input) => [...input].length >= 10, {
    expected: 'a string of at least 10 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 32, {
    expected: 'a string of at most 32 characters',
  }),
)

export type InstanceId = Schema.Schema.Type<typeof InstanceIdSchema>

export const InstanceOSUserSchema = Schema.String.check(
  Schema.isPattern(/^[A-Za-z_][A-Za-z0-9\@\._-]{0,30}[A-Za-z0-9\$_-]?$/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 32, {
    expected: 'a string of at most 32 characters',
  }),
)

export type InstanceOSUser = Schema.Schema.Type<typeof InstanceOSUserSchema>

export const SSHPublicKeySchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 80, {
    expected: 'a string of at least 80 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 4096, {
    expected: 'a string of at most 4096 characters',
  }),
)

export type SSHPublicKey = Schema.Schema.Type<typeof SSHPublicKeySchema>

export const AvailabilityZoneSchema = Schema.String.check(
  Schema.isPattern(/^(\w+-){2,3}\d+\w+$/),
  Schema.makeFilter((input) => [...input].length >= 6, {
    expected: 'a string of at least 6 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 32, {
    expected: 'a string of at most 32 characters',
  }),
)

export type AvailabilityZone = Schema.Schema.Type<typeof AvailabilityZoneSchema>

export const SendSSHPublicKeyRequestSchema = Schema.Struct({
  InstanceId: (() => {
    const M0 = InstanceIdSchema
    const M1 = Schema.Unknown.annotate({ description: 'The ID of the EC2 instance.' })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  InstanceOSUser: (() => {
    const M0 = InstanceOSUserSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The OS user on the EC2 instance for whom the key can be used to authenticate.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  SSHPublicKey: (() => {
    const M0 = SSHPublicKeySchema
    const M1 = Schema.Unknown.annotate({
      description:
        'The public key material. To use the public key, you must have the matching private key.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  AvailabilityZone: Schema.optionalKey(
    (() => {
      const M0 = AvailabilityZoneSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The Availability Zone in which the EC2 instance was launched.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export type SendSSHPublicKeyRequest = Schema.Schema.Type<typeof SendSSHPublicKeyRequestSchema>

export const AuthExceptionSchema = Schema.Unknown

export type AuthException = Schema.Schema.Type<typeof AuthExceptionSchema>

export const InvalidArgsExceptionSchema = Schema.Unknown

export type InvalidArgsException = Schema.Schema.Type<typeof InvalidArgsExceptionSchema>

export const ServiceExceptionSchema = Schema.Unknown

export type ServiceException = Schema.Schema.Type<typeof ServiceExceptionSchema>

export const ThrottlingExceptionSchema = Schema.Unknown

export type ThrottlingException = Schema.Schema.Type<typeof ThrottlingExceptionSchema>

export const EC2InstanceNotFoundExceptionSchema = Schema.Unknown

export type EC2InstanceNotFoundException = Schema.Schema.Type<
  typeof EC2InstanceNotFoundExceptionSchema
>

export const EC2InstanceStateInvalidExceptionSchema = Schema.Unknown

export type EC2InstanceStateInvalidException = Schema.Schema.Type<
  typeof EC2InstanceStateInvalidExceptionSchema
>

export const EC2InstanceUnavailableExceptionSchema = Schema.Unknown

export type EC2InstanceUnavailableException = Schema.Schema.Type<
  typeof EC2InstanceUnavailableExceptionSchema
>

export const SendSerialConsoleSSHPublicKeyResponseSchema = Schema.Struct({
  RequestId: Schema.optionalKey(
    (() => {
      const M0 = RequestIdSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The ID of the request. Please provide this ID when contacting AWS Support for assistance.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  Success: Schema.optionalKey(
    (() => {
      const M0 = SuccessSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Is true if the request succeeds and an error otherwise.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export type SendSerialConsoleSSHPublicKeyResponse = Schema.Schema.Type<
  typeof SendSerialConsoleSSHPublicKeyResponseSchema
>

export const SerialPortSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(0),
)

export type SerialPort = Schema.Schema.Type<typeof SerialPortSchema>

export const SendSerialConsoleSSHPublicKeyRequestSchema = Schema.Struct({
  InstanceId: (() => {
    const M0 = InstanceIdSchema
    const M1 = Schema.Unknown.annotate({ description: 'The ID of the EC2 instance.' })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  SerialPort: Schema.optionalKey(
    (() => {
      const M0 = SerialPortSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>The serial port of the EC2 instance. Currently only port 0 is supported.</p> <p>Default: 0</p>',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  SSHPublicKey: (() => {
    const M0 = SSHPublicKeySchema
    const M1 = Schema.Unknown.annotate({
      description:
        'The public key material. To use the public key, you must have the matching private key. For information about the supported key formats and lengths, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-key-pairs.html#how-to-generate-your-own-key-and-import-it-to-aws">Requirements for key pairs</a> in the <i>Amazon EC2 User Guide</i>.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
})

export type SendSerialConsoleSSHPublicKeyRequest = Schema.Schema.Type<
  typeof SendSerialConsoleSSHPublicKeyRequestSchema
>

export const SerialConsoleAccessDisabledExceptionSchema = Schema.Unknown

export type SerialConsoleAccessDisabledException = Schema.Schema.Type<
  typeof SerialConsoleAccessDisabledExceptionSchema
>

export const EC2InstanceTypeInvalidExceptionSchema = Schema.Unknown

export type EC2InstanceTypeInvalidException = Schema.Schema.Type<
  typeof EC2InstanceTypeInvalidExceptionSchema
>

export const SerialConsoleSessionLimitExceededExceptionSchema = Schema.Unknown

export type SerialConsoleSessionLimitExceededException = Schema.Schema.Type<
  typeof SerialConsoleSessionLimitExceededExceptionSchema
>

export const SerialConsoleSessionUnavailableExceptionSchema = Schema.Unknown

export type SerialConsoleSessionUnavailableException = Schema.Schema.Type<
  typeof SerialConsoleSessionUnavailableExceptionSchema
>

export const XAmzContentSha256ParamsSchema = Schema.String
export const XAmzDateParamsSchema = Schema.String
export const XAmzAlgorithmParamsSchema = Schema.String
export const XAmzCredentialParamsSchema = Schema.String
export const XAmzSecurityTokenParamsSchema = Schema.String
export const XAmzSignatureParamsSchema = Schema.String
export const XAmzSignedHeadersParamsSchema = Schema.String

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetAWSEC2InstanceConnectServiceSendSSHPublicKeyHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
      'x-amz-target': Schema.Literal('AWSEC2InstanceConnectService.SendSSHPublicKey'),
    }),
  ),
  json: Schema.toStandardSchemaV1(SendSSHPublicKeyRequestSchema),
  response: Schema.toStandardSchemaV1(SendSSHPublicKeyResponseSchema),
})

export const postXAmzTargetAWSEC2InstanceConnectServiceSendSerialConsoleSSHPublicKeyHandler =
  defineHandler({
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal(
          'AWSEC2InstanceConnectService.SendSerialConsoleSSHPublicKey',
        ),
      }),
    ),
    json: Schema.toStandardSchemaV1(SendSerialConsoleSSHPublicKeyRequestSchema),
    response: Schema.toStandardSchemaV1(SendSerialConsoleSSHPublicKeyResponseSchema),
  })
