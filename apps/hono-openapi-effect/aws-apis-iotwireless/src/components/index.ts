import { resolver } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const AmazonIdSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 2048, {
    expected: 'a string of at most 2048 characters',
  }),
)
  .annotate({ description: 'The Sidewalk Amazon ID.' })
  .annotate({ identifier: 'AmazonId' })

export type AmazonId = Schema.Schema.Type<typeof AmazonIdSchema>

export const AppServerPrivateKeySchema = Schema.String.check(
  Schema.isPattern(/[a-fA-F0-9]{64}/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 4096, {
    expected: 'a string of at most 4096 characters',
  }),
).annotate({ identifier: 'AppServerPrivateKey' })

export type AppServerPrivateKey = Schema.Schema.Type<typeof AppServerPrivateKeySchema>

export const SidewalkAccountInfoSchema = Schema.Struct({
  AmazonId: Schema.optionalKey(
    (() => {
      const M0 = AmazonIdSchema
      const M1 = Schema.Unknown.annotate({ description: 'The Sidewalk Amazon ID.' })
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
  AppServerPrivateKey: Schema.optionalKey(
    (() => {
      const M0 = AppServerPrivateKeySchema
      const M1 = Schema.Unknown.annotate({
        description: 'The Sidewalk application server private key.',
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
  .annotate({ description: 'Information about a Sidewalk account.' })
  .annotate({ identifier: 'SidewalkAccountInfo' })

export type SidewalkAccountInfo = Schema.Schema.Type<typeof SidewalkAccountInfoSchema>

export const PartnerAccountArnSchema = Schema.String.annotate({ identifier: 'PartnerAccountArn' })

export type PartnerAccountArn = Schema.Schema.Type<typeof PartnerAccountArnSchema>

export const AssociateAwsAccountWithPartnerAccountResponseSchema = Schema.Struct({
  Sidewalk: Schema.optionalKey(
    (() => {
      const M0 = SidewalkAccountInfoSchema
      const M1 = Schema.Unknown.annotate({ description: 'The Sidewalk account credentials.' })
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
  Arn: Schema.optionalKey(
    (() => {
      const M0 = PartnerAccountArnSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The Amazon Resource Name of the resource.',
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
}).annotate({ identifier: 'AssociateAwsAccountWithPartnerAccountResponse' })

export type AssociateAwsAccountWithPartnerAccountResponse = Schema.Schema.Type<
  typeof AssociateAwsAccountWithPartnerAccountResponseSchema
>

export const TagKeySchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 128, {
    expected: 'a string of at most 128 characters',
  }),
).annotate({ identifier: 'TagKey' })

export type TagKey = Schema.Schema.Type<typeof TagKeySchema>

export const TagValueSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 0, {
    expected: 'a string of at least 0 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 256, {
    expected: 'a string of at most 256 characters',
  }),
).annotate({ identifier: 'TagValue' })

export type TagValue = Schema.Schema.Type<typeof TagValueSchema>

export const TagSchema = Schema.Struct({
  Key: (() => {
    const M0 = TagKeySchema
    const M1 = Schema.Unknown.annotate({ description: "The tag's key value." })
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
  Value: (() => {
    const M0 = TagValueSchema
    const M1 = Schema.Unknown.annotate({ description: "The tag's value." })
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
  .annotate({ description: 'A simple label consisting of a customer-defined key-value pair' })
  .annotate({ identifier: 'Tag' })

export type Tag = Schema.Schema.Type<typeof TagSchema>

export const ValidationExceptionSchema = Schema.Unknown.annotate({
  identifier: 'ValidationException',
})

export type ValidationException = Schema.Schema.Type<typeof ValidationExceptionSchema>

export const ResourceNotFoundExceptionSchema = Schema.Unknown.annotate({
  identifier: 'ResourceNotFoundException',
})

export type ResourceNotFoundException = Schema.Schema.Type<typeof ResourceNotFoundExceptionSchema>

export const InternalServerExceptionSchema = Schema.Unknown.annotate({
  identifier: 'InternalServerException',
})

export type InternalServerException = Schema.Schema.Type<typeof InternalServerExceptionSchema>

export const ThrottlingExceptionSchema = Schema.Unknown.annotate({
  identifier: 'ThrottlingException',
})

export type ThrottlingException = Schema.Schema.Type<typeof ThrottlingExceptionSchema>

export const ConflictExceptionSchema = Schema.Unknown.annotate({ identifier: 'ConflictException' })

export type ConflictException = Schema.Schema.Type<typeof ConflictExceptionSchema>

export const AccessDeniedExceptionSchema = Schema.Unknown.annotate({
  identifier: 'AccessDeniedException',
})

export type AccessDeniedException = Schema.Schema.Type<typeof AccessDeniedExceptionSchema>

export const AssociateMulticastGroupWithFuotaTaskResponseSchema = Schema.Struct({}).annotate({
  identifier: 'AssociateMulticastGroupWithFuotaTaskResponse',
})

export type AssociateMulticastGroupWithFuotaTaskResponse = Schema.Schema.Type<
  typeof AssociateMulticastGroupWithFuotaTaskResponseSchema
>

export const AssociateWirelessDeviceWithFuotaTaskResponseSchema = Schema.Struct({}).annotate({
  identifier: 'AssociateWirelessDeviceWithFuotaTaskResponse',
})

export type AssociateWirelessDeviceWithFuotaTaskResponse = Schema.Schema.Type<
  typeof AssociateWirelessDeviceWithFuotaTaskResponseSchema
>

export const AssociateWirelessDeviceWithMulticastGroupResponseSchema = Schema.Struct({}).annotate({
  identifier: 'AssociateWirelessDeviceWithMulticastGroupResponse',
})

export type AssociateWirelessDeviceWithMulticastGroupResponse = Schema.Schema.Type<
  typeof AssociateWirelessDeviceWithMulticastGroupResponseSchema
>

export const AssociateWirelessDeviceWithThingResponseSchema = Schema.Struct({}).annotate({
  identifier: 'AssociateWirelessDeviceWithThingResponse',
})

export type AssociateWirelessDeviceWithThingResponse = Schema.Schema.Type<
  typeof AssociateWirelessDeviceWithThingResponseSchema
>

export const IotCertificateIdSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 4096, {
    expected: 'a string of at most 4096 characters',
  }),
).annotate({ identifier: 'IotCertificateId' })

export type IotCertificateId = Schema.Schema.Type<typeof IotCertificateIdSchema>

export const AssociateWirelessGatewayWithCertificateResponseSchema = Schema.Struct({
  IotCertificateId: Schema.optionalKey(
    (() => {
      const M0 = IotCertificateIdSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The ID of the certificate associated with the wireless gateway.',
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
}).annotate({ identifier: 'AssociateWirelessGatewayWithCertificateResponse' })

export type AssociateWirelessGatewayWithCertificateResponse = Schema.Schema.Type<
  typeof AssociateWirelessGatewayWithCertificateResponseSchema
>

export const AssociateWirelessGatewayWithThingResponseSchema = Schema.Struct({}).annotate({
  identifier: 'AssociateWirelessGatewayWithThingResponse',
})

export type AssociateWirelessGatewayWithThingResponse = Schema.Schema.Type<
  typeof AssociateWirelessGatewayWithThingResponseSchema
>

export const CancelMulticastGroupSessionResponseSchema = Schema.Struct({}).annotate({
  identifier: 'CancelMulticastGroupSessionResponse',
})

export type CancelMulticastGroupSessionResponse = Schema.Schema.Type<
  typeof CancelMulticastGroupSessionResponseSchema
>

export const DestinationArnSchema = Schema.String.annotate({ identifier: 'DestinationArn' })

export type DestinationArn = Schema.Schema.Type<typeof DestinationArnSchema>

export const DestinationNameSchema = Schema.String.check(
  Schema.isPattern(/[a-zA-Z0-9-_]+/),
  Schema.makeFilter((input) => [...input].length <= 128, {
    expected: 'a string of at most 128 characters',
  }),
).annotate({ identifier: 'DestinationName' })

export type DestinationName = Schema.Schema.Type<typeof DestinationNameSchema>

export const CreateDestinationResponseSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    (() => {
      const M0 = DestinationArnSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The Amazon Resource Name of the new resource.',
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
  Name: Schema.optionalKey(
    (() => {
      const M0 = DestinationNameSchema
      const M1 = Schema.Unknown.annotate({ description: 'The name of the new resource.' })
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
}).annotate({ identifier: 'CreateDestinationResponse' })

export type CreateDestinationResponse = Schema.Schema.Type<typeof CreateDestinationResponseSchema>

export const DeviceProfileArnSchema = Schema.String.annotate({ identifier: 'DeviceProfileArn' })

export type DeviceProfileArn = Schema.Schema.Type<typeof DeviceProfileArnSchema>

export const DeviceProfileIdSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 256, {
    expected: 'a string of at most 256 characters',
  }),
).annotate({ identifier: 'DeviceProfileId' })

export type DeviceProfileId = Schema.Schema.Type<typeof DeviceProfileIdSchema>

export const CreateDeviceProfileResponseSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    (() => {
      const M0 = DeviceProfileArnSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The Amazon Resource Name of the new resource.',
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
  Id: Schema.optionalKey(
    (() => {
      const M0 = DeviceProfileIdSchema
      const M1 = Schema.Unknown.annotate({ description: 'The ID of the new device profile.' })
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
}).annotate({ identifier: 'CreateDeviceProfileResponse' })

export type CreateDeviceProfileResponse = Schema.Schema.Type<
  typeof CreateDeviceProfileResponseSchema
>

export const SupportsClassBSchema = Schema.Boolean.annotate({ identifier: 'SupportsClassB' })

export type SupportsClassB = Schema.Schema.Type<typeof SupportsClassBSchema>

export const ClassBTimeoutSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(1000),
).annotate({ identifier: 'ClassBTimeout' })

export type ClassBTimeout = Schema.Schema.Type<typeof ClassBTimeoutSchema>

export const PingSlotPeriodSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(32),
  Schema.isLessThanOrEqualTo(4096),
).annotate({ identifier: 'PingSlotPeriod' })

export type PingSlotPeriod = Schema.Schema.Type<typeof PingSlotPeriodSchema>

export const PingSlotDrSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(15),
).annotate({ identifier: 'PingSlotDr' })

export type PingSlotDr = Schema.Schema.Type<typeof PingSlotDrSchema>

export const PingSlotFreqSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1000000),
  Schema.isLessThanOrEqualTo(16700000),
).annotate({ identifier: 'PingSlotFreq' })

export type PingSlotFreq = Schema.Schema.Type<typeof PingSlotFreqSchema>

export const SupportsClassCSchema = Schema.Boolean.annotate({ identifier: 'SupportsClassC' })

export type SupportsClassC = Schema.Schema.Type<typeof SupportsClassCSchema>

export const ClassCTimeoutSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(1000),
).annotate({ identifier: 'ClassCTimeout' })

export type ClassCTimeout = Schema.Schema.Type<typeof ClassCTimeoutSchema>

export const MacVersionSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 64, {
    expected: 'a string of at most 64 characters',
  }),
).annotate({ identifier: 'MacVersion' })

export type MacVersion = Schema.Schema.Type<typeof MacVersionSchema>

export const RegParamsRevisionSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 64, {
    expected: 'a string of at most 64 characters',
  }),
).annotate({ identifier: 'RegParamsRevision' })

export type RegParamsRevision = Schema.Schema.Type<typeof RegParamsRevisionSchema>

export const RxDelay1Schema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(15),
).annotate({ identifier: 'RxDelay1' })

export type RxDelay1 = Schema.Schema.Type<typeof RxDelay1Schema>

export const RxDrOffset1Schema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(7),
).annotate({ identifier: 'RxDrOffset1' })

export type RxDrOffset1 = Schema.Schema.Type<typeof RxDrOffset1Schema>

export const RxDataRate2Schema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(15),
).annotate({ identifier: 'RxDataRate2' })

export type RxDataRate2 = Schema.Schema.Type<typeof RxDataRate2Schema>

export const RxFreq2Schema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1000000),
  Schema.isLessThanOrEqualTo(16700000),
).annotate({ identifier: 'RxFreq2' })

export type RxFreq2 = Schema.Schema.Type<typeof RxFreq2Schema>

export const PresetFreqSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1000000),
  Schema.isLessThanOrEqualTo(16700000),
).annotate({ identifier: 'PresetFreq' })

export type PresetFreq = Schema.Schema.Type<typeof PresetFreqSchema>

export const FactoryPresetFreqsListSchema = Schema.Array(PresetFreqSchema)
  .check(Schema.isMinLength(0), Schema.isMaxLength(20))
  .annotate({ identifier: 'FactoryPresetFreqsList' })

export type FactoryPresetFreqsList = Schema.Schema.Type<typeof FactoryPresetFreqsListSchema>

export const MaxEirpSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(15),
).annotate({ identifier: 'MaxEirp' })

export type MaxEirp = Schema.Schema.Type<typeof MaxEirpSchema>

export const MaxDutyCycleSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(100),
).annotate({ identifier: 'MaxDutyCycle' })

export type MaxDutyCycle = Schema.Schema.Type<typeof MaxDutyCycleSchema>

export const RfRegionSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 64, {
    expected: 'a string of at most 64 characters',
  }),
)
  .annotate({ description: 'The frequency band (RFRegion) value.' })
  .annotate({ identifier: 'RfRegion' })

export type RfRegion = Schema.Schema.Type<typeof RfRegionSchema>

export const SupportsJoinSchema = Schema.Boolean.annotate({ identifier: 'SupportsJoin' })

export type SupportsJoin = Schema.Schema.Type<typeof SupportsJoinSchema>

export const Supports32BitFCntSchema = Schema.Boolean.annotate({ identifier: 'Supports32BitFCnt' })

export type Supports32BitFCnt = Schema.Schema.Type<typeof Supports32BitFCntSchema>

export const FuotaTaskArnSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 128, {
    expected: 'a string of at most 128 characters',
  }),
)
  .annotate({ description: 'The arn of a FUOTA task.' })
  .annotate({ identifier: 'FuotaTaskArn' })

export type FuotaTaskArn = Schema.Schema.Type<typeof FuotaTaskArnSchema>

export const FuotaTaskIdSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 256, {
    expected: 'a string of at most 256 characters',
  }),
)
  .annotate({ description: 'The ID of a FUOTA task.' })
  .annotate({ identifier: 'FuotaTaskId' })

export type FuotaTaskId = Schema.Schema.Type<typeof FuotaTaskIdSchema>

export const CreateFuotaTaskResponseSchema = Schema.Struct({
  Arn: Schema.optionalKey(FuotaTaskArnSchema),
  Id: Schema.optionalKey(FuotaTaskIdSchema),
}).annotate({ identifier: 'CreateFuotaTaskResponse' })

export type CreateFuotaTaskResponse = Schema.Schema.Type<typeof CreateFuotaTaskResponseSchema>

export const SupportedRfRegionSchema = Schema.Literals([
  'EU868',
  'US915',
  'AU915',
  'AS923-1',
  'AS923-2',
  'AS923-3',
  'AS923-4',
  'EU433',
  'CN470',
  'CN779',
  'RU864',
  'KR920',
  'IN865',
])
  .annotate({ description: 'Supported RfRegions' })
  .annotate({ identifier: 'SupportedRfRegion' })

export type SupportedRfRegion = Schema.Schema.Type<typeof SupportedRfRegionSchema>

export const MulticastGroupArnSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 128, {
    expected: 'a string of at most 128 characters',
  }),
)
  .annotate({ description: 'The arn of the multicast group.' })
  .annotate({ identifier: 'MulticastGroupArn' })

export type MulticastGroupArn = Schema.Schema.Type<typeof MulticastGroupArnSchema>

export const MulticastGroupIdSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 256, {
    expected: 'a string of at most 256 characters',
  }),
)
  .annotate({ description: 'The ID of the multicast group.' })
  .annotate({ identifier: 'MulticastGroupId' })

export type MulticastGroupId = Schema.Schema.Type<typeof MulticastGroupIdSchema>

export const CreateMulticastGroupResponseSchema = Schema.Struct({
  Arn: Schema.optionalKey(MulticastGroupArnSchema),
  Id: Schema.optionalKey(MulticastGroupIdSchema),
}).annotate({ identifier: 'CreateMulticastGroupResponse' })

export type CreateMulticastGroupResponse = Schema.Schema.Type<
  typeof CreateMulticastGroupResponseSchema
>

export const DlClassSchema = Schema.Literals(['ClassB', 'ClassC'])
  .annotate({ description: 'DlClass for LoRaWAM, valid values are ClassB and ClassC.' })
  .annotate({ identifier: 'DlClass' })

export type DlClass = Schema.Schema.Type<typeof DlClassSchema>

export const NetworkAnalyzerConfigurationArnSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 1124, {
    expected: 'a string of at most 1124 characters',
  }),
).annotate({ identifier: 'NetworkAnalyzerConfigurationArn' })

export type NetworkAnalyzerConfigurationArn = Schema.Schema.Type<
  typeof NetworkAnalyzerConfigurationArnSchema
>

export const NetworkAnalyzerConfigurationNameSchema = Schema.String.check(
  Schema.isPattern(/[a-zA-Z0-9-_]+/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 1024, {
    expected: 'a string of at most 1024 characters',
  }),
)
  .annotate({ description: 'Name of the network analyzer configuration.' })
  .annotate({ identifier: 'NetworkAnalyzerConfigurationName' })

export type NetworkAnalyzerConfigurationName = Schema.Schema.Type<
  typeof NetworkAnalyzerConfigurationNameSchema
>

export const CreateNetworkAnalyzerConfigurationResponseSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    (() => {
      const M0 = NetworkAnalyzerConfigurationArnSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The Amazon Resource Name of the new resource.',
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
  Name: Schema.optionalKey(NetworkAnalyzerConfigurationNameSchema),
}).annotate({ identifier: 'CreateNetworkAnalyzerConfigurationResponse' })

export type CreateNetworkAnalyzerConfigurationResponse = Schema.Schema.Type<
  typeof CreateNetworkAnalyzerConfigurationResponseSchema
>

export const WirelessDeviceFrameInfoSchema = Schema.Literals(['ENABLED', 'DISABLED'])
  .annotate({
    description:
      ' <code>FrameInfo</code> of your wireless device resources for the trace content. Use FrameInfo to debug the communication between your LoRaWAN end devices and the network server.',
  })
  .annotate({ identifier: 'WirelessDeviceFrameInfo' })

export type WirelessDeviceFrameInfo = Schema.Schema.Type<typeof WirelessDeviceFrameInfoSchema>

export const LogLevelSchema = Schema.Literals(['INFO', 'ERROR', 'DISABLED'])
  .annotate({
    description:
      'The log level for a log message. The log levels can be disabled, or set to <code>ERROR</code> to display less verbose logs containing only error information, or to <code>INFO</code> for more detailed logs.',
  })
  .annotate({ identifier: 'LogLevel' })

export type LogLevel = Schema.Schema.Type<typeof LogLevelSchema>

export const WirelessDeviceIdSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 256, {
    expected: 'a string of at most 256 characters',
  }),
)
  .annotate({ description: 'The ID of the wireless device.' })
  .annotate({ identifier: 'WirelessDeviceId' })

export type WirelessDeviceId = Schema.Schema.Type<typeof WirelessDeviceIdSchema>

export const WirelessGatewayIdSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 256, {
    expected: 'a string of at most 256 characters',
  }),
).annotate({ identifier: 'WirelessGatewayId' })

export type WirelessGatewayId = Schema.Schema.Type<typeof WirelessGatewayIdSchema>

export const ServiceProfileArnSchema = Schema.String.annotate({ identifier: 'ServiceProfileArn' })

export type ServiceProfileArn = Schema.Schema.Type<typeof ServiceProfileArnSchema>

export const ServiceProfileIdSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 256, {
    expected: 'a string of at most 256 characters',
  }),
).annotate({ identifier: 'ServiceProfileId' })

export type ServiceProfileId = Schema.Schema.Type<typeof ServiceProfileIdSchema>

export const CreateServiceProfileResponseSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    (() => {
      const M0 = ServiceProfileArnSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The Amazon Resource Name of the new resource.',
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
  Id: Schema.optionalKey(
    (() => {
      const M0 = ServiceProfileIdSchema
      const M1 = Schema.Unknown.annotate({ description: 'The ID of the new service profile.' })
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
}).annotate({ identifier: 'CreateServiceProfileResponse' })

export type CreateServiceProfileResponse = Schema.Schema.Type<
  typeof CreateServiceProfileResponseSchema
>

export const AddGwMetadataSchema = Schema.Boolean.annotate({ identifier: 'AddGwMetadata' })

export type AddGwMetadata = Schema.Schema.Type<typeof AddGwMetadataSchema>

export const DrMinBoxSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(15),
).annotate({ identifier: 'DrMinBox' })

export type DrMinBox = Schema.Schema.Type<typeof DrMinBoxSchema>

export const DrMaxBoxSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(15),
).annotate({ identifier: 'DrMaxBox' })

export type DrMaxBox = Schema.Schema.Type<typeof DrMaxBoxSchema>

export const PrAllowedSchema = Schema.Boolean.annotate({ identifier: 'PrAllowed' })

export type PrAllowed = Schema.Schema.Type<typeof PrAllowedSchema>

export const RaAllowedSchema = Schema.Boolean.annotate({ identifier: 'RaAllowed' })

export type RaAllowed = Schema.Schema.Type<typeof RaAllowedSchema>

export const WirelessDeviceArnSchema = Schema.String.annotate({ identifier: 'WirelessDeviceArn' })

export type WirelessDeviceArn = Schema.Schema.Type<typeof WirelessDeviceArnSchema>

export const CreateWirelessDeviceResponseSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    (() => {
      const M0 = WirelessDeviceArnSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The Amazon Resource Name of the new resource.',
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
  Id: Schema.optionalKey(
    (() => {
      const M0 = WirelessDeviceIdSchema
      const M1 = Schema.Unknown.annotate({ description: 'The ID of the new wireless device.' })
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
}).annotate({ identifier: 'CreateWirelessDeviceResponse' })

export type CreateWirelessDeviceResponse = Schema.Schema.Type<
  typeof CreateWirelessDeviceResponseSchema
>

export const DevEuiSchema = Schema.String.check(Schema.isPattern(/[a-fA-F0-9]{16}/)).annotate({
  identifier: 'DevEui',
})

export type DevEui = Schema.Schema.Type<typeof DevEuiSchema>

export const AppKeySchema = Schema.String.check(Schema.isPattern(/[a-fA-F0-9]{32}/)).annotate({
  identifier: 'AppKey',
})

export type AppKey = Schema.Schema.Type<typeof AppKeySchema>

export const NwkKeySchema = Schema.String.check(Schema.isPattern(/[a-fA-F0-9]{32}/)).annotate({
  identifier: 'NwkKey',
})

export type NwkKey = Schema.Schema.Type<typeof NwkKeySchema>

export const JoinEuiSchema = Schema.String.check(Schema.isPattern(/[a-fA-F0-9]{16}/)).annotate({
  identifier: 'JoinEui',
})

export type JoinEui = Schema.Schema.Type<typeof JoinEuiSchema>

export const OtaaV11Schema = Schema.Struct({
  AppKey: Schema.optionalKey(
    (() => {
      const M0 = AppKeySchema
      const M1 = Schema.Unknown.annotate({ description: 'The AppKey value.' })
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
  NwkKey: Schema.optionalKey(
    (() => {
      const M0 = NwkKeySchema
      const M1 = Schema.Unknown.annotate({ description: 'The NwkKey value.' })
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
  JoinEui: Schema.optionalKey(
    (() => {
      const M0 = JoinEuiSchema
      const M1 = Schema.Unknown.annotate({ description: 'The JoinEUI value.' })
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
  .annotate({ description: 'OTAA device object for v1.1' })
  .annotate({ identifier: 'OtaaV1_1' })

export type OtaaV11 = Schema.Schema.Type<typeof OtaaV11Schema>

export const AppEuiSchema = Schema.String.check(Schema.isPattern(/[a-fA-F0-9]{16}/)).annotate({
  identifier: 'AppEui',
})

export type AppEui = Schema.Schema.Type<typeof AppEuiSchema>

export const GenAppKeySchema = Schema.String.check(Schema.isPattern(/[a-fA-F0-9]{32}/)).annotate({
  identifier: 'GenAppKey',
})

export type GenAppKey = Schema.Schema.Type<typeof GenAppKeySchema>

export const OtaaV10XSchema = Schema.Struct({
  AppKey: Schema.optionalKey(
    (() => {
      const M0 = AppKeySchema
      const M1 = Schema.Unknown.annotate({ description: 'The AppKey value.' })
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
  AppEui: Schema.optionalKey(
    (() => {
      const M0 = AppEuiSchema
      const M1 = Schema.Unknown.annotate({ description: 'The AppEUI value.' })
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
  GenAppKey: Schema.optionalKey(
    (() => {
      const M0 = GenAppKeySchema
      const M1 = Schema.Unknown.annotate({ description: 'The GenAppKey value.' })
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
  .annotate({ description: 'OTAA device object for v1.0.x' })
  .annotate({ identifier: 'OtaaV1_0_x' })

export type OtaaV10X = Schema.Schema.Type<typeof OtaaV10XSchema>

export const DevAddrSchema = Schema.String.check(Schema.isPattern(/[a-fA-F0-9]{8}/)).annotate({
  identifier: 'DevAddr',
})

export type DevAddr = Schema.Schema.Type<typeof DevAddrSchema>

export const FNwkSIntKeySchema = Schema.String.check(Schema.isPattern(/[a-fA-F0-9]{32}/)).annotate({
  identifier: 'FNwkSIntKey',
})

export type FNwkSIntKey = Schema.Schema.Type<typeof FNwkSIntKeySchema>

export const SNwkSIntKeySchema = Schema.String.check(Schema.isPattern(/[a-fA-F0-9]{32}/)).annotate({
  identifier: 'SNwkSIntKey',
})

export type SNwkSIntKey = Schema.Schema.Type<typeof SNwkSIntKeySchema>

export const NwkSEncKeySchema = Schema.String.check(Schema.isPattern(/[a-fA-F0-9]{32}/)).annotate({
  identifier: 'NwkSEncKey',
})

export type NwkSEncKey = Schema.Schema.Type<typeof NwkSEncKeySchema>

export const AppSKeySchema = Schema.String.check(Schema.isPattern(/[a-fA-F0-9]{32}/)).annotate({
  identifier: 'AppSKey',
})

export type AppSKey = Schema.Schema.Type<typeof AppSKeySchema>

export const SessionKeysAbpV11Schema = Schema.Struct({
  FNwkSIntKey: Schema.optionalKey(
    (() => {
      const M0 = FNwkSIntKeySchema
      const M1 = Schema.Unknown.annotate({ description: 'The FNwkSIntKey value.' })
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
  SNwkSIntKey: Schema.optionalKey(
    (() => {
      const M0 = SNwkSIntKeySchema
      const M1 = Schema.Unknown.annotate({ description: 'The SNwkSIntKey value.' })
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
  NwkSEncKey: Schema.optionalKey(
    (() => {
      const M0 = NwkSEncKeySchema
      const M1 = Schema.Unknown.annotate({ description: 'The NwkSEncKey value.' })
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
  AppSKey: Schema.optionalKey(
    (() => {
      const M0 = AppSKeySchema
      const M1 = Schema.Unknown.annotate({ description: 'The AppSKey value.' })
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
  .annotate({ description: 'Session keys for ABP v1.1' })
  .annotate({ identifier: 'SessionKeysAbpV1_1' })

export type SessionKeysAbpV11 = Schema.Schema.Type<typeof SessionKeysAbpV11Schema>

export const FCntStartSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(65535),
)
  .annotate({ description: 'The FCnt init value.' })
  .annotate({ identifier: 'FCntStart' })

export type FCntStart = Schema.Schema.Type<typeof FCntStartSchema>

export const AbpV11Schema = Schema.Struct({
  DevAddr: Schema.optionalKey(
    (() => {
      const M0 = DevAddrSchema
      const M1 = Schema.Unknown.annotate({ description: 'The DevAddr value.' })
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
  SessionKeys: Schema.optionalKey(
    (() => {
      const M0 = SessionKeysAbpV11Schema
      const M1 = Schema.Unknown.annotate({ description: 'Session keys for ABP v1.1' })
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
  FCntStart: Schema.optionalKey(
    (() => {
      const M0 = FCntStartSchema
      const M1 = Schema.Unknown.annotate({ description: 'The FCnt init value.' })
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
  .annotate({ description: 'ABP device object for LoRaWAN specification v1.1' })
  .annotate({ identifier: 'AbpV1_1' })

export type AbpV11 = Schema.Schema.Type<typeof AbpV11Schema>

export const NwkSKeySchema = Schema.String.check(Schema.isPattern(/[a-fA-F0-9]{32}/)).annotate({
  identifier: 'NwkSKey',
})

export type NwkSKey = Schema.Schema.Type<typeof NwkSKeySchema>

export const SessionKeysAbpV10XSchema = Schema.Struct({
  NwkSKey: Schema.optionalKey(
    (() => {
      const M0 = NwkSKeySchema
      const M1 = Schema.Unknown.annotate({ description: 'The NwkSKey value.' })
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
  AppSKey: Schema.optionalKey(
    (() => {
      const M0 = AppSKeySchema
      const M1 = Schema.Unknown.annotate({ description: 'The AppSKey value.' })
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
  .annotate({ description: 'Session keys for ABP v1.1' })
  .annotate({ identifier: 'SessionKeysAbpV1_0_x' })

export type SessionKeysAbpV10X = Schema.Schema.Type<typeof SessionKeysAbpV10XSchema>

export const AbpV10XSchema = Schema.Struct({
  DevAddr: Schema.optionalKey(
    (() => {
      const M0 = DevAddrSchema
      const M1 = Schema.Unknown.annotate({ description: 'The DevAddr value.' })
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
  SessionKeys: Schema.optionalKey(
    (() => {
      const M0 = SessionKeysAbpV10XSchema
      const M1 = Schema.Unknown.annotate({ description: 'Session keys for ABP v1.0.x' })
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
  FCntStart: Schema.optionalKey(
    (() => {
      const M0 = FCntStartSchema
      const M1 = Schema.Unknown.annotate({ description: 'The FCnt init value.' })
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
  .annotate({ description: 'ABP device object for LoRaWAN specification v1.0.x' })
  .annotate({ identifier: 'AbpV1_0_x' })

export type AbpV10X = Schema.Schema.Type<typeof AbpV10XSchema>

export const FPortSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(223),
)
  .annotate({ description: 'The Fport value.' })
  .annotate({ identifier: 'FPort' })

export type FPort = Schema.Schema.Type<typeof FPortSchema>

export const PositioningSchema = Schema.Struct({
  ClockSync: Schema.optionalKey(FPortSchema),
  Stream: Schema.optionalKey(FPortSchema),
  Gnss: Schema.optionalKey(FPortSchema),
})
  .annotate({ description: 'The FPorts for the position information.' })
  .annotate({ identifier: 'Positioning' })

export type Positioning = Schema.Schema.Type<typeof PositioningSchema>

export const ApplicationConfigTypeSchema = Schema.Literal('SemtechGeolocation').annotate({
  identifier: 'ApplicationConfigType',
})

export type ApplicationConfigType = Schema.Schema.Type<typeof ApplicationConfigTypeSchema>

export const ApplicationConfigSchema = Schema.Struct({
  FPort: Schema.optionalKey(FPortSchema),
  Type: Schema.optionalKey(
    (() => {
      const M0 = ApplicationConfigTypeSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Application type, which can be specified to obtain real-time position information of your LoRaWAN device.',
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
  DestinationName: Schema.optionalKey(
    (() => {
      const M0 = DestinationNameSchema
      const M1 = Schema.Unknown.annotate({
        description:
          "The name of the position data destination that describes the AWS IoT rule that processes the device's position data for use by AWS IoT Core for LoRaWAN.",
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
  .annotate({
    description: 'LoRaWAN application configuration, which can be used to perform geolocation.',
  })
  .annotate({ identifier: 'ApplicationConfig' })

export type ApplicationConfig = Schema.Schema.Type<typeof ApplicationConfigSchema>

export const ApplicationsSchema = Schema.Array(ApplicationConfigSchema).annotate({
  identifier: 'Applications',
})

export type Applications = Schema.Schema.Type<typeof ApplicationsSchema>

export const FPortsSchema = Schema.Struct({
  Fuota: Schema.optionalKey(FPortSchema),
  Multicast: Schema.optionalKey(FPortSchema),
  ClockSync: Schema.optionalKey(FPortSchema),
  Positioning: Schema.optionalKey(
    (() => {
      const M0 = PositioningSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'FPort values for the GNSS, stream, and ClockSync functions of the positioning information.',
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
  Applications: Schema.optionalKey(
    (() => {
      const M0 = ApplicationsSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Optional LoRaWAN application information, which can be used for geolocation.',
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
  .annotate({
    description: 'List of FPort assigned for different LoRaWAN application packages to use',
  })
  .annotate({ identifier: 'FPorts' })

export type FPorts = Schema.Schema.Type<typeof FPortsSchema>

export const WirelessGatewayArnSchema = Schema.String.annotate({ identifier: 'WirelessGatewayArn' })

export type WirelessGatewayArn = Schema.Schema.Type<typeof WirelessGatewayArnSchema>

export const CreateWirelessGatewayResponseSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    (() => {
      const M0 = WirelessGatewayArnSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The Amazon Resource Name of the new resource.',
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
  Id: Schema.optionalKey(
    (() => {
      const M0 = WirelessDeviceIdSchema
      const M1 = Schema.Unknown.annotate({ description: 'The ID of the new wireless gateway.' })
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
}).annotate({ identifier: 'CreateWirelessGatewayResponse' })

export type CreateWirelessGatewayResponse = Schema.Schema.Type<
  typeof CreateWirelessGatewayResponseSchema
>

export const GatewayEuiSchema = Schema.String.check(
  Schema.isPattern(
    /^(([0-9A-Fa-f]{2}-){7}|([0-9A-Fa-f]{2}:){7}|([0-9A-Fa-f]{2}\s){7}|([0-9A-Fa-f]{2}){7})([0-9A-Fa-f]{2})$/,
  ),
).annotate({ identifier: 'GatewayEui' })

export type GatewayEui = Schema.Schema.Type<typeof GatewayEuiSchema>

export const JoinEuiRangeSchema = Schema.Array(JoinEuiSchema)
  .check(Schema.isBetweenLength(2, 2))
  .annotate({
    description: 'A pair of join EUI describing a range [BegEui, EndEui], both ends are inclusive.',
  })
  .annotate({ identifier: 'JoinEuiRange' })

export type JoinEuiRange = Schema.Schema.Type<typeof JoinEuiRangeSchema>

export const JoinEuiFiltersSchema = Schema.Array(JoinEuiRangeSchema)
  .check(Schema.isMinLength(0), Schema.isMaxLength(3))
  .annotate({ description: 'A list of JoinEuiRange used by LoRa gateways to filter LoRa frames.' })
  .annotate({ identifier: 'JoinEuiFilters' })

export type JoinEuiFilters = Schema.Schema.Type<typeof JoinEuiFiltersSchema>

export const NetIdSchema = Schema.String.check(Schema.isPattern(/[a-fA-F0-9]{6}/))
  .annotate({ description: 'LoRaWAN network ID.' })
  .annotate({ identifier: 'NetId' })

export type NetId = Schema.Schema.Type<typeof NetIdSchema>

export const NetIdFiltersSchema = Schema.Array(NetIdSchema)
  .check(Schema.isMinLength(0), Schema.isMaxLength(10))
  .annotate({
    description:
      'A list of NetId values that are used by LoRa gateways to filter the uplink frames.',
  })
  .annotate({ identifier: 'NetIdFilters' })

export type NetIdFilters = Schema.Schema.Type<typeof NetIdFiltersSchema>

export const SubBandSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(8),
)
  .annotate({ description: 'A subset of supported frequency channels in a certain RFRegion.' })
  .annotate({ identifier: 'SubBand' })

export type SubBand = Schema.Schema.Type<typeof SubBandSchema>

export const SubBandsSchema = Schema.Array(SubBandSchema)
  .check(Schema.isMinLength(0), Schema.isMaxLength(8))
  .annotate({
    description: 'A list of integer indicating which sub bands are supported by LoRa gateway.',
  })
  .annotate({ identifier: 'SubBands' })

export type SubBands = Schema.Schema.Type<typeof SubBandsSchema>

export const BeaconingDataRateSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(15),
).annotate({ identifier: 'BeaconingDataRate' })

export type BeaconingDataRate = Schema.Schema.Type<typeof BeaconingDataRateSchema>

export const BeaconingFrequencySchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(100000000),
  Schema.isLessThanOrEqualTo(1000000000),
).annotate({ identifier: 'BeaconingFrequency' })

export type BeaconingFrequency = Schema.Schema.Type<typeof BeaconingFrequencySchema>

export const BeaconingFrequenciesSchema = Schema.Array(BeaconingFrequencySchema)
  .check(Schema.isMinLength(0), Schema.isMaxLength(10))
  .annotate({ identifier: 'BeaconingFrequencies' })

export type BeaconingFrequencies = Schema.Schema.Type<typeof BeaconingFrequenciesSchema>

export const BeaconingSchema = Schema.Struct({
  DataRate: Schema.optionalKey(
    (() => {
      const M0 = BeaconingDataRateSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The data rate for gateways that are sending the beacons.',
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
  Frequencies: Schema.optionalKey(
    (() => {
      const M0 = BeaconingFrequenciesSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The frequency list for the gateways to send the beacons.',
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
  .annotate({ description: 'Beaconing parameters for configuring the wireless gateways.' })
  .annotate({ identifier: 'Beaconing' })

export type Beaconing = Schema.Schema.Type<typeof BeaconingSchema>

export const GatewayMaxEirpSchema = Schema.Number.check(
  Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(30),
).annotate({ identifier: 'GatewayMaxEirp' })

export type GatewayMaxEirp = Schema.Schema.Type<typeof GatewayMaxEirpSchema>

export const WirelessGatewayTaskDefinitionIdSchema = Schema.String.check(
  Schema.isPattern(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/),
  Schema.makeFilter((input) => [...input].length <= 36, {
    expected: 'a string of at most 36 characters',
  }),
).annotate({ identifier: 'WirelessGatewayTaskDefinitionId' })

export type WirelessGatewayTaskDefinitionId = Schema.Schema.Type<
  typeof WirelessGatewayTaskDefinitionIdSchema
>

export const WirelessGatewayTaskStatusSchema = Schema.Literals([
  'PENDING',
  'IN_PROGRESS',
  'FIRST_RETRY',
  'SECOND_RETRY',
  'COMPLETED',
  'FAILED',
]).annotate({ identifier: 'WirelessGatewayTaskStatus' })

export type WirelessGatewayTaskStatus = Schema.Schema.Type<typeof WirelessGatewayTaskStatusSchema>

export const CreateWirelessGatewayTaskResponseSchema = Schema.Struct({
  WirelessGatewayTaskDefinitionId: Schema.optionalKey(
    (() => {
      const M0 = WirelessGatewayTaskDefinitionIdSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The ID of the WirelessGatewayTaskDefinition.',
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
  Status: Schema.optionalKey(
    (() => {
      const M0 = WirelessGatewayTaskStatusSchema
      const M1 = Schema.Unknown.annotate({ description: 'The status of the request.' })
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
}).annotate({ identifier: 'CreateWirelessGatewayTaskResponse' })

export type CreateWirelessGatewayTaskResponse = Schema.Schema.Type<
  typeof CreateWirelessGatewayTaskResponseSchema
>

export const WirelessGatewayTaskDefinitionArnSchema = Schema.String.annotate({
  identifier: 'WirelessGatewayTaskDefinitionArn',
})

export type WirelessGatewayTaskDefinitionArn = Schema.Schema.Type<
  typeof WirelessGatewayTaskDefinitionArnSchema
>

export const CreateWirelessGatewayTaskDefinitionResponseSchema = Schema.Struct({
  Id: Schema.optionalKey(
    (() => {
      const M0 = WirelessGatewayTaskDefinitionIdSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The ID of the new wireless gateway task definition.',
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
  Arn: Schema.optionalKey(
    (() => {
      const M0 = WirelessGatewayTaskDefinitionArnSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The Amazon Resource Name of the resource.',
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
}).annotate({ identifier: 'CreateWirelessGatewayTaskDefinitionResponse' })

export type CreateWirelessGatewayTaskDefinitionResponse = Schema.Schema.Type<
  typeof CreateWirelessGatewayTaskDefinitionResponseSchema
>

export const UpdateDataSourceSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 4096, {
    expected: 'a string of at most 4096 characters',
  }),
).annotate({ identifier: 'UpdateDataSource' })

export type UpdateDataSource = Schema.Schema.Type<typeof UpdateDataSourceSchema>

export const UpdateSignatureSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 4096, {
    expected: 'a string of at most 4096 characters',
  }),
).annotate({ identifier: 'UpdateSignature' })

export type UpdateSignature = Schema.Schema.Type<typeof UpdateSignatureSchema>

export const CrcSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(4294967295),
).annotate({ identifier: 'Crc' })

export type Crc = Schema.Schema.Type<typeof CrcSchema>

export const PackageVersionSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 32, {
    expected: 'a string of at most 32 characters',
  }),
).annotate({ identifier: 'PackageVersion' })

export type PackageVersion = Schema.Schema.Type<typeof PackageVersionSchema>

export const ModelSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 4096, {
    expected: 'a string of at most 4096 characters',
  }),
).annotate({ identifier: 'Model' })

export type Model = Schema.Schema.Type<typeof ModelSchema>

export const StationSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 4096, {
    expected: 'a string of at most 4096 characters',
  }),
).annotate({ identifier: 'Station' })

export type Station = Schema.Schema.Type<typeof StationSchema>

export const LoRaWANGatewayVersionSchema = Schema.Struct({
  PackageVersion: Schema.optionalKey(
    (() => {
      const M0 = PackageVersionSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The version of the wireless gateway firmware.',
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
  Model: Schema.optionalKey(
    (() => {
      const M0 = ModelSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The model number of the wireless gateway.',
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
  Station: Schema.optionalKey(
    (() => {
      const M0 = StationSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The basic station version of the wireless gateway.',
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
  .annotate({ description: 'LoRaWANGatewayVersion object.' })
  .annotate({ identifier: 'LoRaWANGatewayVersion' })

export type LoRaWANGatewayVersion = Schema.Schema.Type<typeof LoRaWANGatewayVersionSchema>

export const LoRaWANUpdateGatewayTaskCreateSchema = Schema.Struct({
  UpdateSignature: Schema.optionalKey(
    (() => {
      const M0 = UpdateSignatureSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The signature used to verify the update firmware.',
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
  SigKeyCrc: Schema.optionalKey(
    (() => {
      const M0 = CrcSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The CRC of the signature private key to check.',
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
  CurrentVersion: Schema.optionalKey(
    (() => {
      const M0 = LoRaWANGatewayVersionSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The version of the gateways that should receive the update.',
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
  UpdateVersion: Schema.optionalKey(
    (() => {
      const M0 = LoRaWANGatewayVersionSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The firmware version to update the gateway to.',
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
  .annotate({ description: 'LoRaWANUpdateGatewayTaskCreate object.' })
  .annotate({ identifier: 'LoRaWANUpdateGatewayTaskCreate' })

export type LoRaWANUpdateGatewayTaskCreate = Schema.Schema.Type<
  typeof LoRaWANUpdateGatewayTaskCreateSchema
>

export const DeleteDestinationResponseSchema = Schema.Struct({}).annotate({
  identifier: 'DeleteDestinationResponse',
})

export type DeleteDestinationResponse = Schema.Schema.Type<typeof DeleteDestinationResponseSchema>

export const DeleteDeviceProfileResponseSchema = Schema.Struct({}).annotate({
  identifier: 'DeleteDeviceProfileResponse',
})

export type DeleteDeviceProfileResponse = Schema.Schema.Type<
  typeof DeleteDeviceProfileResponseSchema
>

export const DeleteFuotaTaskResponseSchema = Schema.Struct({}).annotate({
  identifier: 'DeleteFuotaTaskResponse',
})

export type DeleteFuotaTaskResponse = Schema.Schema.Type<typeof DeleteFuotaTaskResponseSchema>

export const DeleteMulticastGroupResponseSchema = Schema.Struct({}).annotate({
  identifier: 'DeleteMulticastGroupResponse',
})

export type DeleteMulticastGroupResponse = Schema.Schema.Type<
  typeof DeleteMulticastGroupResponseSchema
>

export const DeleteNetworkAnalyzerConfigurationResponseSchema = Schema.Struct({}).annotate({
  identifier: 'DeleteNetworkAnalyzerConfigurationResponse',
})

export type DeleteNetworkAnalyzerConfigurationResponse = Schema.Schema.Type<
  typeof DeleteNetworkAnalyzerConfigurationResponseSchema
>

export const DeleteQueuedMessagesResponseSchema = Schema.Struct({}).annotate({
  identifier: 'DeleteQueuedMessagesResponse',
})

export type DeleteQueuedMessagesResponse = Schema.Schema.Type<
  typeof DeleteQueuedMessagesResponseSchema
>

export const DeleteServiceProfileResponseSchema = Schema.Struct({}).annotate({
  identifier: 'DeleteServiceProfileResponse',
})

export type DeleteServiceProfileResponse = Schema.Schema.Type<
  typeof DeleteServiceProfileResponseSchema
>

export const DeleteWirelessDeviceResponseSchema = Schema.Struct({}).annotate({
  identifier: 'DeleteWirelessDeviceResponse',
})

export type DeleteWirelessDeviceResponse = Schema.Schema.Type<
  typeof DeleteWirelessDeviceResponseSchema
>

export const DeleteWirelessDeviceImportTaskResponseSchema = Schema.Struct({}).annotate({
  identifier: 'DeleteWirelessDeviceImportTaskResponse',
})

export type DeleteWirelessDeviceImportTaskResponse = Schema.Schema.Type<
  typeof DeleteWirelessDeviceImportTaskResponseSchema
>

export const DeleteWirelessGatewayResponseSchema = Schema.Struct({}).annotate({
  identifier: 'DeleteWirelessGatewayResponse',
})

export type DeleteWirelessGatewayResponse = Schema.Schema.Type<
  typeof DeleteWirelessGatewayResponseSchema
>

export const DeleteWirelessGatewayTaskResponseSchema = Schema.Struct({}).annotate({
  identifier: 'DeleteWirelessGatewayTaskResponse',
})

export type DeleteWirelessGatewayTaskResponse = Schema.Schema.Type<
  typeof DeleteWirelessGatewayTaskResponseSchema
>

export const DeleteWirelessGatewayTaskDefinitionResponseSchema = Schema.Struct({}).annotate({
  identifier: 'DeleteWirelessGatewayTaskDefinitionResponse',
})

export type DeleteWirelessGatewayTaskDefinitionResponse = Schema.Schema.Type<
  typeof DeleteWirelessGatewayTaskDefinitionResponseSchema
>

export const DeregisterWirelessDeviceResponseSchema = Schema.Struct({}).annotate({
  identifier: 'DeregisterWirelessDeviceResponse',
})

export type DeregisterWirelessDeviceResponse = Schema.Schema.Type<
  typeof DeregisterWirelessDeviceResponseSchema
>

export const DisassociateAwsAccountFromPartnerAccountResponseSchema = Schema.Struct({}).annotate({
  identifier: 'DisassociateAwsAccountFromPartnerAccountResponse',
})

export type DisassociateAwsAccountFromPartnerAccountResponse = Schema.Schema.Type<
  typeof DisassociateAwsAccountFromPartnerAccountResponseSchema
>

export const DisassociateMulticastGroupFromFuotaTaskResponseSchema = Schema.Struct({}).annotate({
  identifier: 'DisassociateMulticastGroupFromFuotaTaskResponse',
})

export type DisassociateMulticastGroupFromFuotaTaskResponse = Schema.Schema.Type<
  typeof DisassociateMulticastGroupFromFuotaTaskResponseSchema
>

export const DisassociateWirelessDeviceFromFuotaTaskResponseSchema = Schema.Struct({}).annotate({
  identifier: 'DisassociateWirelessDeviceFromFuotaTaskResponse',
})

export type DisassociateWirelessDeviceFromFuotaTaskResponse = Schema.Schema.Type<
  typeof DisassociateWirelessDeviceFromFuotaTaskResponseSchema
>

export const DisassociateWirelessDeviceFromMulticastGroupResponseSchema = Schema.Struct(
  {},
).annotate({ identifier: 'DisassociateWirelessDeviceFromMulticastGroupResponse' })

export type DisassociateWirelessDeviceFromMulticastGroupResponse = Schema.Schema.Type<
  typeof DisassociateWirelessDeviceFromMulticastGroupResponseSchema
>

export const DisassociateWirelessDeviceFromThingResponseSchema = Schema.Struct({}).annotate({
  identifier: 'DisassociateWirelessDeviceFromThingResponse',
})

export type DisassociateWirelessDeviceFromThingResponse = Schema.Schema.Type<
  typeof DisassociateWirelessDeviceFromThingResponseSchema
>

export const DisassociateWirelessGatewayFromCertificateResponseSchema = Schema.Struct({}).annotate({
  identifier: 'DisassociateWirelessGatewayFromCertificateResponse',
})

export type DisassociateWirelessGatewayFromCertificateResponse = Schema.Schema.Type<
  typeof DisassociateWirelessGatewayFromCertificateResponseSchema
>

export const DisassociateWirelessGatewayFromThingResponseSchema = Schema.Struct({}).annotate({
  identifier: 'DisassociateWirelessGatewayFromThingResponse',
})

export type DisassociateWirelessGatewayFromThingResponse = Schema.Schema.Type<
  typeof DisassociateWirelessGatewayFromThingResponseSchema
>

export const ExpressionSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 2048, {
    expected: 'a string of at most 2048 characters',
  }),
).annotate({ identifier: 'Expression' })

export type Expression = Schema.Schema.Type<typeof ExpressionSchema>

export const ExpressionTypeSchema = Schema.Literals(['RuleName', 'MqttTopic']).annotate({
  identifier: 'ExpressionType',
})

export type ExpressionType = Schema.Schema.Type<typeof ExpressionTypeSchema>

export const DescriptionSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 2048, {
    expected: 'a string of at most 2048 characters',
  }),
)
  .annotate({ description: 'The description of the new resource.' })
  .annotate({ identifier: 'Description' })

export type Description = Schema.Schema.Type<typeof DescriptionSchema>

export const RoleArnSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 20, {
    expected: 'a string of at least 20 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 2048, {
    expected: 'a string of at most 2048 characters',
  }),
).annotate({ identifier: 'RoleArn' })

export type RoleArn = Schema.Schema.Type<typeof RoleArnSchema>

export const GetDestinationResponseSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    (() => {
      const M0 = DestinationArnSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The Amazon Resource Name of the resource.',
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
  Name: Schema.optionalKey(
    (() => {
      const M0 = DestinationNameSchema
      const M1 = Schema.Unknown.annotate({ description: 'The name of the resource.' })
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
  Expression: Schema.optionalKey(
    (() => {
      const M0 = ExpressionSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The rule name or topic rule to send messages to.',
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
  ExpressionType: Schema.optionalKey(
    (() => {
      const M0 = ExpressionTypeSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The type of value in <code>Expression</code>.',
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
  Description: Schema.optionalKey(
    (() => {
      const M0 = DescriptionSchema
      const M1 = Schema.Unknown.annotate({ description: 'The description of the resource.' })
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
  RoleArn: Schema.optionalKey(
    (() => {
      const M0 = RoleArnSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The ARN of the IAM Role that authorizes the destination.',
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
}).annotate({ identifier: 'GetDestinationResponse' })

export type GetDestinationResponse = Schema.Schema.Type<typeof GetDestinationResponseSchema>

export const DeviceProfileNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 256, {
    expected: 'a string of at most 256 characters',
  }),
).annotate({ identifier: 'DeviceProfileName' })

export type DeviceProfileName = Schema.Schema.Type<typeof DeviceProfileNameSchema>

export const LoRaWANDeviceProfileSchema = Schema.Struct({
  SupportsClassB: Schema.optionalKey(
    (() => {
      const M0 = SupportsClassBSchema
      const M1 = Schema.Unknown.annotate({ description: 'The SupportsClassB value.' })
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
  ClassBTimeout: Schema.optionalKey(
    (() => {
      const M0 = ClassBTimeoutSchema
      const M1 = Schema.Unknown.annotate({ description: 'The ClassBTimeout value.' })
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
  PingSlotPeriod: Schema.optionalKey(
    (() => {
      const M0 = PingSlotPeriodSchema
      const M1 = Schema.Unknown.annotate({ description: 'The PingSlotPeriod value.' })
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
  PingSlotDr: Schema.optionalKey(
    (() => {
      const M0 = PingSlotDrSchema
      const M1 = Schema.Unknown.annotate({ description: 'The PingSlotDR value.' })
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
  PingSlotFreq: Schema.optionalKey(
    (() => {
      const M0 = PingSlotFreqSchema
      const M1 = Schema.Unknown.annotate({ description: 'The PingSlotFreq value.' })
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
  SupportsClassC: Schema.optionalKey(
    (() => {
      const M0 = SupportsClassCSchema
      const M1 = Schema.Unknown.annotate({ description: 'The SupportsClassC value.' })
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
  ClassCTimeout: Schema.optionalKey(
    (() => {
      const M0 = ClassCTimeoutSchema
      const M1 = Schema.Unknown.annotate({ description: 'The ClassCTimeout value.' })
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
  MacVersion: Schema.optionalKey(
    (() => {
      const M0 = MacVersionSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The MAC version (such as OTAA 1.1 or OTAA 1.0.3) to use with this device profile.',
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
  RegParamsRevision: Schema.optionalKey(
    (() => {
      const M0 = RegParamsRevisionSchema
      const M1 = Schema.Unknown.annotate({ description: 'The version of regional parameters.' })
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
  RxDelay1: Schema.optionalKey(
    (() => {
      const M0 = RxDelay1Schema
      const M1 = Schema.Unknown.annotate({ description: 'The RXDelay1 value.' })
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
  RxDrOffset1: Schema.optionalKey(
    (() => {
      const M0 = RxDrOffset1Schema
      const M1 = Schema.Unknown.annotate({ description: 'The RXDROffset1 value.' })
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
  RxDataRate2: Schema.optionalKey(
    (() => {
      const M0 = RxDataRate2Schema
      const M1 = Schema.Unknown.annotate({ description: 'The RXDataRate2 value.' })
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
  RxFreq2: Schema.optionalKey(
    (() => {
      const M0 = RxFreq2Schema
      const M1 = Schema.Unknown.annotate({ description: 'The RXFreq2 value.' })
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
  FactoryPresetFreqsList: Schema.optionalKey(
    (() => {
      const M0 = FactoryPresetFreqsListSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The list of values that make up the FactoryPresetFreqs value.',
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
  MaxEirp: Schema.optionalKey(
    (() => {
      const M0 = MaxEirpSchema
      const M1 = Schema.Unknown.annotate({ description: 'The MaxEIRP value.' })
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
  MaxDutyCycle: Schema.optionalKey(
    (() => {
      const M0 = MaxDutyCycleSchema
      const M1 = Schema.Unknown.annotate({ description: 'The MaxDutyCycle value.' })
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
  RfRegion: Schema.optionalKey(
    (() => {
      const M0 = RfRegionSchema
      const M1 = Schema.Unknown.annotate({ description: 'The frequency band (RFRegion) value.' })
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
  SupportsJoin: Schema.optionalKey(
    (() => {
      const M0 = SupportsJoinSchema
      const M1 = Schema.Unknown.annotate({ description: 'The SupportsJoin value.' })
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
  Supports32BitFCnt: Schema.optionalKey(
    (() => {
      const M0 = Supports32BitFCntSchema
      const M1 = Schema.Unknown.annotate({ description: 'The Supports32BitFCnt value.' })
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
  .annotate({ description: 'LoRaWANDeviceProfile object.' })
  .annotate({ identifier: 'LoRaWANDeviceProfile' })

export type LoRaWANDeviceProfile = Schema.Schema.Type<typeof LoRaWANDeviceProfileSchema>

export const ApplicationServerPublicKeySchema = Schema.String.check(
  Schema.isPattern(/[a-fA-F0-9]{64}/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 4096, {
    expected: 'a string of at most 4096 characters',
  }),
).annotate({ identifier: 'ApplicationServerPublicKey' })

export type ApplicationServerPublicKey = Schema.Schema.Type<typeof ApplicationServerPublicKeySchema>

export const QualificationStatusSchema = Schema.Boolean.annotate({
  identifier: 'QualificationStatus',
})

export type QualificationStatus = Schema.Schema.Type<typeof QualificationStatusSchema>

export const DakCertificateIdSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 256, {
    expected: 'a string of at most 256 characters',
  }),
).annotate({ identifier: 'DakCertificateId' })

export type DakCertificateId = Schema.Schema.Type<typeof DakCertificateIdSchema>

export const MaxAllowedSignatureSchema = Schema.Number.check(Schema.isInt()).annotate({
  identifier: 'MaxAllowedSignature',
})

export type MaxAllowedSignature = Schema.Schema.Type<typeof MaxAllowedSignatureSchema>

export const FactorySupportSchema = Schema.Boolean.annotate({ identifier: 'FactorySupport' })

export type FactorySupport = Schema.Schema.Type<typeof FactorySupportSchema>

export const ApIdSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 256, {
    expected: 'a string of at most 256 characters',
  }),
).annotate({ identifier: 'ApId' })

export type ApId = Schema.Schema.Type<typeof ApIdSchema>

export const DeviceTypeIdSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 2048, {
    expected: 'a string of at most 2048 characters',
  }),
).annotate({ identifier: 'DeviceTypeId' })

export type DeviceTypeId = Schema.Schema.Type<typeof DeviceTypeIdSchema>

export const DakCertificateMetadataSchema = Schema.Struct({
  CertificateId: (() => {
    const M0 = DakCertificateIdSchema
    const M1 = Schema.Unknown.annotate({ description: 'The certificate ID for the DAK.' })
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
  MaxAllowedSignature: Schema.optionalKey(
    (() => {
      const M0 = MaxAllowedSignatureSchema
      const M1 = Schema.Unknown.annotate({
        description:
          "The maximum number of signatures that the DAK can sign. A value of <code>-1</code> indicates that there's no device limit.",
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
  FactorySupport: Schema.optionalKey(
    (() => {
      const M0 = FactorySupportSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Whether factory support has been enabled.',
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
  ApId: Schema.optionalKey(
    (() => {
      const M0 = ApIdSchema
      const M1 = Schema.Unknown.annotate({
        description:
          "The advertised product ID (APID) that's used for pre-production and production applications.",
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
  DeviceTypeId: Schema.optionalKey(
    (() => {
      const M0 = DeviceTypeIdSchema
      const M1 = Schema.Unknown.annotate({
        description: "The device type ID that's used for prototyping applications.",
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
  .annotate({ description: 'The device attestation key (DAK) information.' })
  .annotate({ identifier: 'DakCertificateMetadata' })

export type DakCertificateMetadata = Schema.Schema.Type<typeof DakCertificateMetadataSchema>

export const DakCertificateMetadataListSchema = Schema.Array(DakCertificateMetadataSchema).annotate(
  { identifier: 'DakCertificateMetadataList' },
)

export type DakCertificateMetadataList = Schema.Schema.Type<typeof DakCertificateMetadataListSchema>

export const SidewalkGetDeviceProfileSchema = Schema.Struct({
  ApplicationServerPublicKey: Schema.optionalKey(
    (() => {
      const M0 = ApplicationServerPublicKeySchema
      const M1 = Schema.Unknown.annotate({
        description: 'The Sidewalk application server public key.',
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
  QualificationStatus: Schema.optionalKey(
    (() => {
      const M0 = QualificationStatusSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Gets information about the certification status of a Sidewalk device profile.',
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
  DakCertificateMetadata: Schema.optionalKey(
    (() => {
      const M0 = DakCertificateMetadataListSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The DAK certificate information of the Sidewalk device profile.',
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
  .annotate({ description: 'Gets information about a Sidewalk device profile.' })
  .annotate({ identifier: 'SidewalkGetDeviceProfile' })

export type SidewalkGetDeviceProfile = Schema.Schema.Type<typeof SidewalkGetDeviceProfileSchema>

export const GetDeviceProfileResponseSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    (() => {
      const M0 = DeviceProfileArnSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The Amazon Resource Name of the resource.',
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
  Name: Schema.optionalKey(
    (() => {
      const M0 = DeviceProfileNameSchema
      const M1 = Schema.Unknown.annotate({ description: 'The name of the resource.' })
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
  Id: Schema.optionalKey(
    (() => {
      const M0 = DeviceProfileIdSchema
      const M1 = Schema.Unknown.annotate({ description: 'The ID of the device profile.' })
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
  LoRaWAN: Schema.optionalKey(
    (() => {
      const M0 = LoRaWANDeviceProfileSchema
      const M1 = Schema.Unknown.annotate({ description: 'Information about the device profile.' })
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
  Sidewalk: Schema.optionalKey(
    (() => {
      const M0 = SidewalkGetDeviceProfileSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Information about the Sidewalk parameters in the device profile.',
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
}).annotate({ identifier: 'GetDeviceProfileResponse' })

export type GetDeviceProfileResponse = Schema.Schema.Type<typeof GetDeviceProfileResponseSchema>

export const EventNotificationTopicStatusSchema = Schema.Literals(['Enabled', 'Disabled']).annotate(
  { identifier: 'EventNotificationTopicStatus' },
)

export type EventNotificationTopicStatus = Schema.Schema.Type<
  typeof EventNotificationTopicStatusSchema
>

export const SidewalkResourceTypeEventConfigurationSchema = Schema.Struct({
  WirelessDeviceEventTopic: Schema.optionalKey(
    (() => {
      const M0 = EventNotificationTopicStatusSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Denotes whether the wireless device join event topic is enabled or disabled.',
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
  .annotate({
    description:
      'Sidewalk resource type event configuration object for enabling or disabling topic.',
  })
  .annotate({ identifier: 'SidewalkResourceTypeEventConfiguration' })

export type SidewalkResourceTypeEventConfiguration = Schema.Schema.Type<
  typeof SidewalkResourceTypeEventConfigurationSchema
>

export const DeviceRegistrationStateResourceTypeEventConfigurationSchema = Schema.Struct({
  Sidewalk: Schema.optionalKey(
    (() => {
      const M0 = SidewalkResourceTypeEventConfigurationSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Device registration resource type state event configuration object for enabling or disabling Sidewalk related event topics.',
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
  .annotate({
    description:
      'Device registration state resource type event configuration object for enabling or disabling topic.',
  })
  .annotate({ identifier: 'DeviceRegistrationStateResourceTypeEventConfiguration' })

export type DeviceRegistrationStateResourceTypeEventConfiguration = Schema.Schema.Type<
  typeof DeviceRegistrationStateResourceTypeEventConfigurationSchema
>

export const ProximityResourceTypeEventConfigurationSchema = Schema.Struct({
  Sidewalk: Schema.optionalKey(
    (() => {
      const M0 = SidewalkResourceTypeEventConfigurationSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Proximity resource type event configuration object for enabling and disabling wireless device topic.',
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
  .annotate({
    description:
      'Proximity resource type event configuration object for enabling or disabling topic.',
  })
  .annotate({ identifier: 'ProximityResourceTypeEventConfiguration' })

export type ProximityResourceTypeEventConfiguration = Schema.Schema.Type<
  typeof ProximityResourceTypeEventConfigurationSchema
>

export const LoRaWANJoinResourceTypeEventConfigurationSchema = Schema.Struct({
  WirelessDeviceEventTopic: Schema.optionalKey(
    (() => {
      const M0 = EventNotificationTopicStatusSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Denotes whether the wireless device join event topic is enabled or disabled.',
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
  .annotate({ description: 'Object for LoRaWAN join resource type event configuration.' })
  .annotate({ identifier: 'LoRaWANJoinResourceTypeEventConfiguration' })

export type LoRaWANJoinResourceTypeEventConfiguration = Schema.Schema.Type<
  typeof LoRaWANJoinResourceTypeEventConfigurationSchema
>

export const JoinResourceTypeEventConfigurationSchema = Schema.Struct({
  LoRaWAN: Schema.optionalKey(
    (() => {
      const M0 = LoRaWANJoinResourceTypeEventConfigurationSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Join resource type event configuration object for enabling or disabling LoRaWAN related event topics.',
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
  .annotate({
    description: 'Join resource type event configuration object for enabling or disabling topic.',
  })
  .annotate({ identifier: 'JoinResourceTypeEventConfiguration' })

export type JoinResourceTypeEventConfiguration = Schema.Schema.Type<
  typeof JoinResourceTypeEventConfigurationSchema
>

export const LoRaWANConnectionStatusResourceTypeEventConfigurationSchema = Schema.Struct({
  WirelessGatewayEventTopic: Schema.optionalKey(
    (() => {
      const M0 = EventNotificationTopicStatusSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Denotes whether the wireless gateway connection status event topic is enabled or disabled.',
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
  .annotate({
    description: 'Object for LoRaWAN connection status resource type event configuration.',
  })
  .annotate({ identifier: 'LoRaWANConnectionStatusResourceTypeEventConfiguration' })

export type LoRaWANConnectionStatusResourceTypeEventConfiguration = Schema.Schema.Type<
  typeof LoRaWANConnectionStatusResourceTypeEventConfigurationSchema
>

export const ConnectionStatusResourceTypeEventConfigurationSchema = Schema.Struct({
  LoRaWAN: Schema.optionalKey(
    (() => {
      const M0 = LoRaWANConnectionStatusResourceTypeEventConfigurationSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Connection status resource type event configuration object for enabling or disabling LoRaWAN related event topics.',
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
  .annotate({
    description:
      'Connection status resource type event configuration object for enabling or disabling topic.',
  })
  .annotate({ identifier: 'ConnectionStatusResourceTypeEventConfiguration' })

export type ConnectionStatusResourceTypeEventConfiguration = Schema.Schema.Type<
  typeof ConnectionStatusResourceTypeEventConfigurationSchema
>

export const MessageDeliveryStatusResourceTypeEventConfigurationSchema = Schema.Struct({
  Sidewalk: Schema.optionalKey(SidewalkResourceTypeEventConfigurationSchema),
})
  .annotate({
    description:
      'Message delivery status resource type event configuration object for enabling or disabling relevant topic.',
  })
  .annotate({ identifier: 'MessageDeliveryStatusResourceTypeEventConfiguration' })

export type MessageDeliveryStatusResourceTypeEventConfiguration = Schema.Schema.Type<
  typeof MessageDeliveryStatusResourceTypeEventConfigurationSchema
>

export const GetEventConfigurationByResourceTypesResponseSchema = Schema.Struct({
  DeviceRegistrationState: Schema.optionalKey(
    (() => {
      const M0 = DeviceRegistrationStateResourceTypeEventConfigurationSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Resource type event configuration for the device registration state event.',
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
  Proximity: Schema.optionalKey(
    (() => {
      const M0 = ProximityResourceTypeEventConfigurationSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Resource type event configuration for the proximity event.',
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
  Join: Schema.optionalKey(
    (() => {
      const M0 = JoinResourceTypeEventConfigurationSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Resource type event configuration for the join event.',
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
  ConnectionStatus: Schema.optionalKey(
    (() => {
      const M0 = ConnectionStatusResourceTypeEventConfigurationSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Resource type event configuration for the connection status event.',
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
  MessageDeliveryStatus: Schema.optionalKey(
    (() => {
      const M0 = MessageDeliveryStatusResourceTypeEventConfigurationSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Resource type event configuration object for the message delivery status event.',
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
}).annotate({ identifier: 'GetEventConfigurationByResourceTypesResponse' })

export type GetEventConfigurationByResourceTypesResponse = Schema.Schema.Type<
  typeof GetEventConfigurationByResourceTypesResponseSchema
>

export const FuotaTaskStatusSchema = Schema.Literals([
  'Pending',
  'FuotaSession_Waiting',
  'In_FuotaSession',
  'FuotaDone',
  'Delete_Waiting',
])
  .annotate({ description: 'The status of a FUOTA task.' })
  .annotate({ identifier: 'FuotaTaskStatus' })

export type FuotaTaskStatus = Schema.Schema.Type<typeof FuotaTaskStatusSchema>

export const FuotaTaskNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 256, {
    expected: 'a string of at most 256 characters',
  }),
)
  .annotate({ description: 'The name of a FUOTA task.' })
  .annotate({ identifier: 'FuotaTaskName' })

export type FuotaTaskName = Schema.Schema.Type<typeof FuotaTaskNameSchema>

export const StartTimeSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
  .annotate({ description: 'Start time of a FUOTA task.' })
  .annotate({ identifier: 'StartTime' })

export type StartTime = Schema.Schema.Type<typeof StartTimeSchema>

export const LoRaWANFuotaTaskGetInfoSchema = Schema.Struct({
  RfRegion: Schema.optionalKey(RfRegionSchema),
  StartTime: Schema.optionalKey(StartTimeSchema),
})
  .annotate({ description: 'The LoRaWAN information returned from getting a FUOTA task.' })
  .annotate({ identifier: 'LoRaWANFuotaTaskGetInfo' })

export type LoRaWANFuotaTaskGetInfo = Schema.Schema.Type<typeof LoRaWANFuotaTaskGetInfoSchema>

export const FirmwareUpdateImageSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 4096, {
    expected: 'a string of at most 4096 characters',
  }),
)
  .annotate({
    description:
      'The S3 URI points to a firmware update image that is to be used with a FUOTA task.',
  })
  .annotate({ identifier: 'FirmwareUpdateImage' })

export type FirmwareUpdateImage = Schema.Schema.Type<typeof FirmwareUpdateImageSchema>

export const FirmwareUpdateRoleSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 2048, {
    expected: 'a string of at most 2048 characters',
  }),
)
  .annotate({ description: 'The firmware update role that is to be used with a FUOTA task.' })
  .annotate({ identifier: 'FirmwareUpdateRole' })

export type FirmwareUpdateRole = Schema.Schema.Type<typeof FirmwareUpdateRoleSchema>

export const CreatedAtSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
  .annotate({ description: 'Created at timestamp for the resource.' })
  .annotate({ identifier: 'CreatedAt' })

export type CreatedAt = Schema.Schema.Type<typeof CreatedAtSchema>

export const RedundancyPercentSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(100),
)
  .annotate({
    description:
      'The percentage of added redundant fragments. For example, if firmware file is 100 bytes and fragment size is 10 bytes, with <code>RedundancyPercent</code> set to 50(%), the final number of encoded fragments is (100 / 10) + (100 / 10 * 50%) = 15.',
  })
  .annotate({ identifier: 'RedundancyPercent' })

export type RedundancyPercent = Schema.Schema.Type<typeof RedundancyPercentSchema>

export const FragmentSizeBytesSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
)
  .annotate({
    description:
      'The size of each fragment in bytes. Currently only supported in fuota tasks with multicast groups.',
  })
  .annotate({ identifier: 'FragmentSizeBytes' })

export type FragmentSizeBytes = Schema.Schema.Type<typeof FragmentSizeBytesSchema>

export const FragmentIntervalMSSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
)
  .annotate({
    description:
      "The interval of sending fragments in milliseconds. Currently the interval will be rounded to the nearest second. Note that this interval only controls the timing when the cloud sends the fragments down. The actual delay of receiving fragments at device side depends on the device's class and the communication delay with the cloud.",
  })
  .annotate({ identifier: 'FragmentIntervalMS' })

export type FragmentIntervalMS = Schema.Schema.Type<typeof FragmentIntervalMSSchema>

export const GetFuotaTaskResponseSchema = Schema.Struct({
  Arn: Schema.optionalKey(FuotaTaskArnSchema),
  Id: Schema.optionalKey(FuotaTaskIdSchema),
  Status: Schema.optionalKey(FuotaTaskStatusSchema),
  Name: Schema.optionalKey(FuotaTaskNameSchema),
  Description: Schema.optionalKey(DescriptionSchema),
  LoRaWAN: Schema.optionalKey(LoRaWANFuotaTaskGetInfoSchema),
  FirmwareUpdateImage: Schema.optionalKey(FirmwareUpdateImageSchema),
  FirmwareUpdateRole: Schema.optionalKey(FirmwareUpdateRoleSchema),
  CreatedAt: Schema.optionalKey(CreatedAtSchema),
  RedundancyPercent: Schema.optionalKey(RedundancyPercentSchema),
  FragmentSizeBytes: Schema.optionalKey(FragmentSizeBytesSchema),
  FragmentIntervalMS: Schema.optionalKey(FragmentIntervalMSSchema),
}).annotate({ identifier: 'GetFuotaTaskResponse' })

export type GetFuotaTaskResponse = Schema.Schema.Type<typeof GetFuotaTaskResponseSchema>

export const WirelessGatewayTypeSchema = Schema.Literal('LoRaWAN')
  .annotate({ description: 'The wireless gateway type.' })
  .annotate({ identifier: 'WirelessGatewayType' })

export type WirelessGatewayType = Schema.Schema.Type<typeof WirelessGatewayTypeSchema>

export const WirelessGatewayEventSchema = Schema.Literals(['CUPS_Request', 'Certificate'])
  .annotate({
    description: 'The event for a log message, if the log message is tied to a wireless gateway.',
  })
  .annotate({ identifier: 'WirelessGatewayEvent' })

export type WirelessGatewayEvent = Schema.Schema.Type<typeof WirelessGatewayEventSchema>

export const WirelessGatewayEventLogOptionSchema = Schema.Struct({
  Event: WirelessGatewayEventSchema,
  LogLevel: LogLevelSchema,
})
  .annotate({
    description:
      '<p>The log options for a wireless gateway event and can be used to set log levels for a specific wireless gateway event.</p> <p>For a LoRaWAN gateway, possible events for a log message are <code>CUPS_Request</code> and <code>Certificate</code>.</p>',
  })
  .annotate({ identifier: 'WirelessGatewayEventLogOption' })

export type WirelessGatewayEventLogOption = Schema.Schema.Type<
  typeof WirelessGatewayEventLogOptionSchema
>

export const WirelessGatewayEventLogOptionListSchema = Schema.Array(
  WirelessGatewayEventLogOptionSchema,
)
  .annotate({ description: 'The list of wireless gateway event log options.' })
  .annotate({ identifier: 'WirelessGatewayEventLogOptionList' })

export type WirelessGatewayEventLogOptionList = Schema.Schema.Type<
  typeof WirelessGatewayEventLogOptionListSchema
>

export const WirelessGatewayLogOptionSchema = Schema.Struct({
  Type: WirelessGatewayTypeSchema,
  LogLevel: LogLevelSchema,
  Events: Schema.optionalKey(WirelessGatewayEventLogOptionListSchema),
})
  .annotate({
    description:
      'The log options for wireless gateways and can be used to set log levels for a specific type of wireless gateway.',
  })
  .annotate({ identifier: 'WirelessGatewayLogOption' })

export type WirelessGatewayLogOption = Schema.Schema.Type<typeof WirelessGatewayLogOptionSchema>

export const WirelessGatewayLogOptionListSchema = Schema.Array(WirelessGatewayLogOptionSchema)
  .annotate({ description: 'The list of wireless gateway log options.' })
  .annotate({ identifier: 'WirelessGatewayLogOptionList' })

export type WirelessGatewayLogOptionList = Schema.Schema.Type<
  typeof WirelessGatewayLogOptionListSchema
>

export const WirelessDeviceTypeSchema = Schema.Literals(['Sidewalk', 'LoRaWAN']).annotate({
  identifier: 'WirelessDeviceType',
})

export type WirelessDeviceType = Schema.Schema.Type<typeof WirelessDeviceTypeSchema>

export const WirelessDeviceEventSchema = Schema.Literals([
  'Join',
  'Rejoin',
  'Uplink_Data',
  'Downlink_Data',
  'Registration',
])
  .annotate({
    description: 'The event for a log message, if the log message is tied to a wireless device.',
  })
  .annotate({ identifier: 'WirelessDeviceEvent' })

export type WirelessDeviceEvent = Schema.Schema.Type<typeof WirelessDeviceEventSchema>

export const WirelessDeviceEventLogOptionSchema = Schema.Struct({
  Event: WirelessDeviceEventSchema,
  LogLevel: LogLevelSchema,
})
  .annotate({
    description:
      '<p>The log options for a wireless device event and can be used to set log levels for a specific wireless device event.</p> <p>For a LoRaWAN device, possible events for a log messsage are: <code>Join</code>, <code>Rejoin</code>, <code>Downlink_Data</code>, and <code>Uplink_Data</code>. For a Sidewalk device, possible events for a log message are <code>Registration</code>, <code>Downlink_Data</code>, and <code>Uplink_Data</code>.</p>',
  })
  .annotate({ identifier: 'WirelessDeviceEventLogOption' })

export type WirelessDeviceEventLogOption = Schema.Schema.Type<
  typeof WirelessDeviceEventLogOptionSchema
>

export const WirelessDeviceEventLogOptionListSchema = Schema.Array(
  WirelessDeviceEventLogOptionSchema,
)
  .annotate({ description: 'The list of wireless device event log options.' })
  .annotate({ identifier: 'WirelessDeviceEventLogOptionList' })

export type WirelessDeviceEventLogOptionList = Schema.Schema.Type<
  typeof WirelessDeviceEventLogOptionListSchema
>

export const WirelessDeviceLogOptionSchema = Schema.Struct({
  Type: (() => {
    const M0 = WirelessDeviceTypeSchema
    const M1 = Schema.Unknown.annotate({ description: 'The wireless device type.' })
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
  LogLevel: LogLevelSchema,
  Events: Schema.optionalKey(WirelessDeviceEventLogOptionListSchema),
})
  .annotate({
    description:
      'The log options for wireless devices and can be used to set log levels for a specific type of wireless device.',
  })
  .annotate({ identifier: 'WirelessDeviceLogOption' })

export type WirelessDeviceLogOption = Schema.Schema.Type<typeof WirelessDeviceLogOptionSchema>

export const WirelessDeviceLogOptionListSchema = Schema.Array(WirelessDeviceLogOptionSchema)
  .annotate({ description: 'The list of wireless device log options.' })
  .annotate({ identifier: 'WirelessDeviceLogOptionList' })

export type WirelessDeviceLogOptionList = Schema.Schema.Type<
  typeof WirelessDeviceLogOptionListSchema
>

export const GetLogLevelsByResourceTypesResponseSchema = Schema.Struct({
  DefaultLogLevel: Schema.optionalKey(LogLevelSchema),
  WirelessGatewayLogOptions: Schema.optionalKey(WirelessGatewayLogOptionListSchema),
  WirelessDeviceLogOptions: Schema.optionalKey(WirelessDeviceLogOptionListSchema),
}).annotate({ identifier: 'GetLogLevelsByResourceTypesResponse' })

export type GetLogLevelsByResourceTypesResponse = Schema.Schema.Type<
  typeof GetLogLevelsByResourceTypesResponseSchema
>

export const MulticastGroupNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 256, {
    expected: 'a string of at most 256 characters',
  }),
)
  .annotate({ description: 'The name of the multicast group.' })
  .annotate({ identifier: 'MulticastGroupName' })

export type MulticastGroupName = Schema.Schema.Type<typeof MulticastGroupNameSchema>

export const MulticastGroupStatusSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 256, {
    expected: 'a string of at most 256 characters',
  }),
)
  .annotate({ description: 'The status of the multicast group.' })
  .annotate({ identifier: 'MulticastGroupStatus' })

export type MulticastGroupStatus = Schema.Schema.Type<typeof MulticastGroupStatusSchema>

export const NumberOfDevicesRequestedSchema = Schema.Number.check(Schema.isInt())
  .annotate({
    description: 'Number of devices that are requested to be associated with the multicast group.',
  })
  .annotate({ identifier: 'NumberOfDevicesRequested' })

export type NumberOfDevicesRequested = Schema.Schema.Type<typeof NumberOfDevicesRequestedSchema>

export const NumberOfDevicesInGroupSchema = Schema.Number.check(Schema.isInt())
  .annotate({ description: 'Number of devices that are associated to the multicast group.' })
  .annotate({ identifier: 'NumberOfDevicesInGroup' })

export type NumberOfDevicesInGroup = Schema.Schema.Type<typeof NumberOfDevicesInGroupSchema>

export const LoRaWANMulticastGetSchema = Schema.Struct({
  RfRegion: Schema.optionalKey(SupportedRfRegionSchema),
  DlClass: Schema.optionalKey(DlClassSchema),
  NumberOfDevicesRequested: Schema.optionalKey(NumberOfDevicesRequestedSchema),
  NumberOfDevicesInGroup: Schema.optionalKey(NumberOfDevicesInGroupSchema),
})
  .annotate({
    description:
      'The LoRaWAN information that is to be returned from getting multicast group information.',
  })
  .annotate({ identifier: 'LoRaWANMulticastGet' })

export type LoRaWANMulticastGet = Schema.Schema.Type<typeof LoRaWANMulticastGetSchema>

export const GetMulticastGroupResponseSchema = Schema.Struct({
  Arn: Schema.optionalKey(MulticastGroupArnSchema),
  Id: Schema.optionalKey(MulticastGroupIdSchema),
  Name: Schema.optionalKey(MulticastGroupNameSchema),
  Description: Schema.optionalKey(DescriptionSchema),
  Status: Schema.optionalKey(MulticastGroupStatusSchema),
  LoRaWAN: Schema.optionalKey(LoRaWANMulticastGetSchema),
  CreatedAt: Schema.optionalKey(CreatedAtSchema),
}).annotate({ identifier: 'GetMulticastGroupResponse' })

export type GetMulticastGroupResponse = Schema.Schema.Type<typeof GetMulticastGroupResponseSchema>

export const DlDrSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(15),
)
  .annotate({ description: 'Downlink data rate.' })
  .annotate({ identifier: 'DlDr' })

export type DlDr = Schema.Schema.Type<typeof DlDrSchema>

export const DlFreqSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(100000000),
  Schema.isLessThanOrEqualTo(1000000000),
)
  .annotate({ description: 'Downlink frequency.' })
  .annotate({ identifier: 'DlFreq' })

export type DlFreq = Schema.Schema.Type<typeof DlFreqSchema>

export const SessionStartTimeTimestampSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
  .annotate({ description: 'Timestamp of when the multicast group session is to start.' })
  .annotate({ identifier: 'SessionStartTimeTimestamp' })

export type SessionStartTimeTimestamp = Schema.Schema.Type<typeof SessionStartTimeTimestampSchema>

export const SessionTimeoutSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(60),
  Schema.isLessThanOrEqualTo(172800),
)
  .annotate({ description: 'How long before a multicast group session is to timeout.' })
  .annotate({ identifier: 'SessionTimeout' })

export type SessionTimeout = Schema.Schema.Type<typeof SessionTimeoutSchema>

export const LoRaWANMulticastSessionSchema = Schema.Struct({
  DlDr: Schema.optionalKey(DlDrSchema),
  DlFreq: Schema.optionalKey(DlFreqSchema),
  SessionStartTime: Schema.optionalKey(SessionStartTimeTimestampSchema),
  SessionTimeout: Schema.optionalKey(SessionTimeoutSchema),
  PingSlotPeriod: Schema.optionalKey(
    (() => {
      const M0 = PingSlotPeriodSchema
      const M1 = Schema.Unknown.annotate({ description: 'The PingSlotPeriod value.' })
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
  .annotate({ description: 'The LoRaWAN information used with the multicast session.' })
  .annotate({ identifier: 'LoRaWANMulticastSession' })

export type LoRaWANMulticastSession = Schema.Schema.Type<typeof LoRaWANMulticastSessionSchema>

export const GetMulticastGroupSessionResponseSchema = Schema.Struct({
  LoRaWAN: Schema.optionalKey(LoRaWANMulticastSessionSchema),
}).annotate({ identifier: 'GetMulticastGroupSessionResponse' })

export type GetMulticastGroupSessionResponse = Schema.Schema.Type<
  typeof GetMulticastGroupSessionResponseSchema
>

export const TraceContentSchema = Schema.Struct({
  WirelessDeviceFrameInfo: Schema.optionalKey(WirelessDeviceFrameInfoSchema),
  LogLevel: Schema.optionalKey(LogLevelSchema),
})
  .annotate({
    description: 'Trace content for your wireless gateway and wireless device resources.',
  })
  .annotate({ identifier: 'TraceContent' })

export type TraceContent = Schema.Schema.Type<typeof TraceContentSchema>

export const WirelessDeviceListSchema = Schema.Array(WirelessDeviceIdSchema)
  .check(Schema.isMinLength(0), Schema.isMaxLength(250))
  .annotate({ identifier: 'WirelessDeviceList' })

export type WirelessDeviceList = Schema.Schema.Type<typeof WirelessDeviceListSchema>

export const WirelessGatewayListSchema = Schema.Array(WirelessGatewayIdSchema).annotate({
  identifier: 'WirelessGatewayList',
})

export type WirelessGatewayList = Schema.Schema.Type<typeof WirelessGatewayListSchema>

export const GetNetworkAnalyzerConfigurationResponseSchema = Schema.Struct({
  TraceContent: Schema.optionalKey(TraceContentSchema),
  WirelessDevices: Schema.optionalKey(
    (() => {
      const M0 = WirelessDeviceListSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'List of wireless gateway resources that have been added to the network analyzer configuration.',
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
  WirelessGateways: Schema.optionalKey(
    (() => {
      const M0 = WirelessGatewayListSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'List of wireless gateway resources that have been added to the network analyzer configuration.',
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
  Description: Schema.optionalKey(DescriptionSchema),
  Arn: Schema.optionalKey(
    (() => {
      const M0 = NetworkAnalyzerConfigurationArnSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The Amazon Resource Name of the new resource.',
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
  Name: Schema.optionalKey(NetworkAnalyzerConfigurationNameSchema),
}).annotate({ identifier: 'GetNetworkAnalyzerConfigurationResponse' })

export type GetNetworkAnalyzerConfigurationResponse = Schema.Schema.Type<
  typeof GetNetworkAnalyzerConfigurationResponseSchema
>

export const FingerprintSchema = Schema.String.check(
  Schema.isPattern(/[a-fA-F0-9]{64}/),
  Schema.makeFilter((input) => [...input].length === 64, { expected: 'a string of 64 characters' }),
).annotate({ identifier: 'Fingerprint' })

export type Fingerprint = Schema.Schema.Type<typeof FingerprintSchema>

export const SidewalkAccountInfoWithFingerprintSchema = Schema.Struct({
  AmazonId: Schema.optionalKey(
    (() => {
      const M0 = AmazonIdSchema
      const M1 = Schema.Unknown.annotate({ description: 'The Sidewalk Amazon ID.' })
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
  Fingerprint: Schema.optionalKey(
    (() => {
      const M0 = FingerprintSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The fingerprint of the Sidewalk application server private key.',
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
  Arn: Schema.optionalKey(
    (() => {
      const M0 = PartnerAccountArnSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The Amazon Resource Name of the resource.',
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
  .annotate({ description: 'Information about a Sidewalk account.' })
  .annotate({ identifier: 'SidewalkAccountInfoWithFingerprint' })

export type SidewalkAccountInfoWithFingerprint = Schema.Schema.Type<
  typeof SidewalkAccountInfoWithFingerprintSchema
>

export const AccountLinkedSchema = Schema.Boolean.annotate({ identifier: 'AccountLinked' })

export type AccountLinked = Schema.Schema.Type<typeof AccountLinkedSchema>

export const GetPartnerAccountResponseSchema = Schema.Struct({
  Sidewalk: Schema.optionalKey(
    (() => {
      const M0 = SidewalkAccountInfoWithFingerprintSchema
      const M1 = Schema.Unknown.annotate({ description: 'The Sidewalk account credentials.' })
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
  AccountLinked: Schema.optionalKey(
    (() => {
      const M0 = AccountLinkedSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Whether the partner account is linked to the AWS account.',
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
}).annotate({ identifier: 'GetPartnerAccountResponse' })

export type GetPartnerAccountResponse = Schema.Schema.Type<typeof GetPartnerAccountResponseSchema>

export const PositionCoordinateValueSchema = Schema.Number.check(
  Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
).annotate({ identifier: 'PositionCoordinateValue' })

export type PositionCoordinateValue = Schema.Schema.Type<typeof PositionCoordinateValueSchema>

export const PositionCoordinateSchema = Schema.Array(PositionCoordinateValueSchema).annotate({
  identifier: 'PositionCoordinate',
})

export type PositionCoordinate = Schema.Schema.Type<typeof PositionCoordinateSchema>

export const HorizontalAccuracySchema = Schema.Number.check(
  Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  Schema.isGreaterThanOrEqualTo(0),
).annotate({ identifier: 'HorizontalAccuracy' })

export type HorizontalAccuracy = Schema.Schema.Type<typeof HorizontalAccuracySchema>

export const VerticalAccuracySchema = Schema.Number.check(
  Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  Schema.isGreaterThanOrEqualTo(0),
).annotate({ identifier: 'VerticalAccuracy' })

export type VerticalAccuracy = Schema.Schema.Type<typeof VerticalAccuracySchema>

export const AccuracySchema = Schema.Struct({
  HorizontalAccuracy: Schema.optionalKey(
    (() => {
      const M0 = HorizontalAccuracySchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The horizontal accuracy of the estimated position, which is the difference between the estimated location and the actual device location.',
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
  VerticalAccuracy: Schema.optionalKey(
    (() => {
      const M0 = VerticalAccuracySchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The vertical accuracy of the estimated position, which is the difference between the estimated altitude and actual device latitude in meters.',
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
  .annotate({
    description:
      'The accuracy of the estimated position in meters. An empty value indicates that no position data is available. A value of ‘0.0’ value indicates that position data is available. This data corresponds to the position information that you specified instead of the position computed by solver.',
  })
  .annotate({ identifier: 'Accuracy' })

export type Accuracy = Schema.Schema.Type<typeof AccuracySchema>

export const PositionSolverTypeSchema = Schema.Literal('GNSS').annotate({
  identifier: 'PositionSolverType',
})

export type PositionSolverType = Schema.Schema.Type<typeof PositionSolverTypeSchema>

export const PositionSolverProviderSchema = Schema.Literal('Semtech').annotate({
  identifier: 'PositionSolverProvider',
})

export type PositionSolverProvider = Schema.Schema.Type<typeof PositionSolverProviderSchema>

export const PositionSolverVersionSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 0, {
    expected: 'a string of at least 0 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 50, {
    expected: 'a string of at most 50 characters',
  }),
).annotate({ identifier: 'PositionSolverVersion' })

export type PositionSolverVersion = Schema.Schema.Type<typeof PositionSolverVersionSchema>

export const ISODateTimeStringSchema = Schema.String.check(
  Schema.isPattern(
    /^([\+-]?\d{4}(?!\d{2}\b))((-?)((0[1-9]|1[0-2])(\3([12]\d|0[1-9]|3[01]))?|W([0-4]\d|5[0-2])(-?[1-7])?|(00[1-9]|0[1-9]\d|[12]\d{2}|3([0-5]\d|6[1-6])))([T\s]((([01]\d|2[0-3])((:?)[0-5]\d)?|24\:?00)([\.,]\d+(?!:))?)?(\17[0-5]\d([\.,]\d+)?)?([zZ]|([\+-])([01]\d|2[0-3]):?([0-5]\d)?)?)?)?$/,
  ),
).annotate({ identifier: 'ISODateTimeString' })

export type ISODateTimeString = Schema.Schema.Type<typeof ISODateTimeStringSchema>

export const GetPositionResponseSchema = Schema.Struct({
  Position: Schema.optionalKey(
    (() => {
      const M0 = PositionCoordinateSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The position information of the resource.',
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
  Accuracy: Schema.optionalKey(
    (() => {
      const M0 = AccuracySchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The accuracy of the estimated position in meters. An empty value indicates that no position data is available. A value of ‘0.0’ value indicates that position data is available. This data corresponds to the position information that you specified instead of the position computed by solver.',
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
  SolverType: Schema.optionalKey(
    (() => {
      const M0 = PositionSolverTypeSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The type of solver used to identify the position of the resource.',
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
  SolverProvider: Schema.optionalKey(
    (() => {
      const M0 = PositionSolverProviderSchema
      const M1 = Schema.Unknown.annotate({ description: 'The vendor of the positioning solver.' })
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
  SolverVersion: Schema.optionalKey(
    (() => {
      const M0 = PositionSolverVersionSchema
      const M1 = Schema.Unknown.annotate({ description: 'The version of the positioning solver.' })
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
  Timestamp: Schema.optionalKey(
    (() => {
      const M0 = ISODateTimeStringSchema
      const M1 = Schema.Unknown.annotate({
        description: "The timestamp at which the device's position was determined.",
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
  .annotate({ description: 'This operation is no longer supported.', jsonSchemaDeprecated: true })
  .annotate({ identifier: 'GetPositionResponse' })

export type GetPositionResponse = Schema.Schema.Type<typeof GetPositionResponseSchema>

export const PositionConfigurationStatusSchema = Schema.Literals(['Enabled', 'Disabled']).annotate({
  identifier: 'PositionConfigurationStatus',
})

export type PositionConfigurationStatus = Schema.Schema.Type<
  typeof PositionConfigurationStatusSchema
>

export const PositionConfigurationFecSchema = Schema.Literals(['ROSE', 'NONE']).annotate({
  identifier: 'PositionConfigurationFec',
})

export type PositionConfigurationFec = Schema.Schema.Type<typeof PositionConfigurationFecSchema>

export const SemtechGnssDetailSchema = Schema.Struct({
  Provider: Schema.optionalKey(
    (() => {
      const M0 = PositionSolverProviderSchema
      const M1 = Schema.Unknown.annotate({ description: 'The vendor of the solver object.' })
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
  Type: Schema.optionalKey(
    (() => {
      const M0 = PositionSolverTypeSchema
      const M1 = Schema.Unknown.annotate({ description: 'The type of positioning solver used.' })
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
  Status: Schema.optionalKey(
    (() => {
      const M0 = PositionConfigurationStatusSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The status indicating whether the solver is enabled.',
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
  Fec: Schema.optionalKey(
    (() => {
      const M0 = PositionConfigurationFecSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Whether forward error correction is enabled.',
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
  .annotate({ description: 'Details of the Semtech GNSS solver object.' })
  .annotate({ identifier: 'SemtechGnssDetail' })

export type SemtechGnssDetail = Schema.Schema.Type<typeof SemtechGnssDetailSchema>

export const PositionSolverDetailsSchema = Schema.Struct({
  SemtechGnss: Schema.optionalKey(
    (() => {
      const M0 = SemtechGnssDetailSchema
      const M1 = Schema.Unknown.annotate({ description: 'The Semtech GNSS solver object details.' })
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
  .annotate({ description: 'The wrapper for position solver details.' })
  .annotate({ identifier: 'PositionSolverDetails' })

export type PositionSolverDetails = Schema.Schema.Type<typeof PositionSolverDetailsSchema>

export const GetPositionConfigurationResponseSchema = Schema.Struct({
  Solvers: Schema.optionalKey(
    (() => {
      const M0 = PositionSolverDetailsSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The wrapper for the solver configuration details object.',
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
  Destination: Schema.optionalKey(
    (() => {
      const M0 = DestinationNameSchema
      const M1 = Schema.Unknown.annotate({
        description:
          "The position data destination that describes the AWS IoT rule that processes the device's position data for use by AWS IoT Core for LoRaWAN.",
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
  .annotate({ description: 'This operation is no longer supported.', jsonSchemaDeprecated: true })
  .annotate({ identifier: 'GetPositionConfigurationResponse' })

export type GetPositionConfigurationResponse = Schema.Schema.Type<
  typeof GetPositionConfigurationResponseSchema
>

export const GeoJsonPayloadSchema = Schema.String.annotate({ identifier: 'GeoJsonPayload' })

export type GeoJsonPayload = Schema.Schema.Type<typeof GeoJsonPayloadSchema>

export const GetPositionEstimateResponseSchema = Schema.Struct({
  GeoJsonPayload: Schema.optionalKey(
    (() => {
      const M0 = GeoJsonPayloadSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The position information of the resource, displayed as a JSON payload. The payload uses the GeoJSON format, which a format that\'s used to encode geographic data structures. For more information, see <a href="https://geojson.org/">GeoJSON</a>.',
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
}).annotate({ identifier: 'GetPositionEstimateResponse' })

export type GetPositionEstimateResponse = Schema.Schema.Type<
  typeof GetPositionEstimateResponseSchema
>

export const MacAddressSchema = Schema.String.check(
  Schema.isPattern(/^([0-9A-Fa-f]{2}[:-]?){5}([0-9A-Fa-f]{2})$/),
  Schema.makeFilter((input) => [...input].length >= 12, {
    expected: 'a string of at least 12 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 17, {
    expected: 'a string of at most 17 characters',
  }),
).annotate({ identifier: 'MacAddress' })

export type MacAddress = Schema.Schema.Type<typeof MacAddressSchema>

export const RSSSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(-128),
  Schema.isLessThanOrEqualTo(0),
).annotate({ identifier: 'RSS' })

export type RSS = Schema.Schema.Type<typeof RSSSchema>

export const WiFiAccessPointSchema = Schema.Struct({
  MacAddress: (() => {
    const M0 = MacAddressSchema
    const M1 = Schema.Unknown.annotate({ description: 'Wi-Fi MAC Address.' })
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
  Rss: (() => {
    const M0 = RSSSchema
    const M1 = Schema.Unknown.annotate({
      description: 'Received signal strength (dBm) of the WLAN measurement data.',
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
  .annotate({ description: 'Wi-Fi access point.' })
  .annotate({ identifier: 'WiFiAccessPoint' })

export type WiFiAccessPoint = Schema.Schema.Type<typeof WiFiAccessPointSchema>

export const MCCSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(200),
  Schema.isLessThanOrEqualTo(999),
).annotate({ identifier: 'MCC' })

export type MCC = Schema.Schema.Type<typeof MCCSchema>

export const MNCSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(999),
).annotate({ identifier: 'MNC' })

export type MNC = Schema.Schema.Type<typeof MNCSchema>

export const LACSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(65535),
).annotate({ identifier: 'LAC' })

export type LAC = Schema.Schema.Type<typeof LACSchema>

export const GeranCidSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(65535),
).annotate({ identifier: 'GeranCid' })

export type GeranCid = Schema.Schema.Type<typeof GeranCidSchema>

export const BSICSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(63),
).annotate({ identifier: 'BSIC' })

export type BSIC = Schema.Schema.Type<typeof BSICSchema>

export const BCCHSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(1023),
).annotate({ identifier: 'BCCH' })

export type BCCH = Schema.Schema.Type<typeof BCCHSchema>

export const GsmLocalIdSchema = Schema.Struct({
  Bsic: (() => {
    const M0 = BSICSchema
    const M1 = Schema.Unknown.annotate({ description: 'GSM base station identity code (BSIC).' })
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
  Bcch: (() => {
    const M0 = BCCHSchema
    const M1 = Schema.Unknown.annotate({ description: 'GSM broadcast control channel.' })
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
  .annotate({
    description:
      'GSM local ID information, which corresponds to the local identification parameters of a GSM cell.',
  })
  .annotate({ identifier: 'GsmLocalId' })

export type GsmLocalId = Schema.Schema.Type<typeof GsmLocalIdSchema>

export const GsmTimingAdvanceSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(63),
).annotate({ identifier: 'GsmTimingAdvance' })

export type GsmTimingAdvance = Schema.Schema.Type<typeof GsmTimingAdvanceSchema>

export const RxLevelSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(-110),
  Schema.isLessThanOrEqualTo(-25),
).annotate({ identifier: 'RxLevel' })

export type RxLevel = Schema.Schema.Type<typeof RxLevelSchema>

export const GlobalIdentitySchema = Schema.Struct({
  Lac: (() => {
    const M0 = LACSchema
    const M1 = Schema.Unknown.annotate({
      description: 'Location area code of the global identity.',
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
  GeranCid: (() => {
    const M0 = GeranCidSchema
    const M1 = Schema.Unknown.annotate({
      description: 'GERAN (GSM EDGE Radio Access Network) cell global identifier.',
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
  .annotate({ description: 'Global identity information.' })
  .annotate({ identifier: 'GlobalIdentity' })

export type GlobalIdentity = Schema.Schema.Type<typeof GlobalIdentitySchema>

export const GsmNmrObjSchema = Schema.Struct({
  Bsic: (() => {
    const M0 = BSICSchema
    const M1 = Schema.Unknown.annotate({ description: 'GSM base station identity code (BSIC).' })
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
  Bcch: (() => {
    const M0 = BCCHSchema
    const M1 = Schema.Unknown.annotate({ description: 'GSM broadcast control channel.' })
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
  RxLevel: Schema.optionalKey(
    (() => {
      const M0 = RxLevelSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Rx level, which is the received signal power, measured in dBm (decibel-milliwatts).',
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
  GlobalIdentity: Schema.optionalKey(
    (() => {
      const M0 = GlobalIdentitySchema
      const M1 = Schema.Unknown.annotate({
        description: 'Global identity information of the GSM object.',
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
  .annotate({ description: 'GSM object for network measurement reports.' })
  .annotate({ identifier: 'GsmNmrObj' })

export type GsmNmrObj = Schema.Schema.Type<typeof GsmNmrObjSchema>

export const GsmNmrListSchema = Schema.Array(GsmNmrObjSchema)
  .check(Schema.isMinLength(1), Schema.isMaxLength(32))
  .annotate({ identifier: 'GsmNmrList' })

export type GsmNmrList = Schema.Schema.Type<typeof GsmNmrListSchema>

export const GsmObjSchema = Schema.Struct({
  Mcc: (() => {
    const M0 = MCCSchema
    const M1 = Schema.Unknown.annotate({ description: 'Mobile Country Code.' })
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
  Mnc: (() => {
    const M0 = MNCSchema
    const M1 = Schema.Unknown.annotate({ description: 'Mobile Network Code.' })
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
  Lac: (() => {
    const M0 = LACSchema
    const M1 = Schema.Unknown.annotate({ description: 'Location area code.' })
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
  GeranCid: (() => {
    const M0 = GeranCidSchema
    const M1 = Schema.Unknown.annotate({
      description: 'GERAN (GSM EDGE Radio Access Network) Cell Global Identifier.',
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
  GsmLocalId: Schema.optionalKey(
    (() => {
      const M0 = GsmLocalIdSchema
      const M1 = Schema.Unknown.annotate({
        description: 'GSM local identification (local ID) information.',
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
  GsmTimingAdvance: Schema.optionalKey(
    (() => {
      const M0 = GsmTimingAdvanceSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Timing advance value, which corresponds to the length of time a signal takes to reach the base station from a mobile phone.',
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
  RxLevel: Schema.optionalKey(
    (() => {
      const M0 = RxLevelSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Rx level, which is the received signal power, measured in dBm (decibel-milliwatts).',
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
  GsmNmr: Schema.optionalKey(
    (() => {
      const M0 = GsmNmrListSchema
      const M1 = Schema.Unknown.annotate({
        description: 'GSM object for network measurement reports.',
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
  .annotate({ description: 'GSM object.' })
  .annotate({ identifier: 'GsmObj' })

export type GsmObj = Schema.Schema.Type<typeof GsmObjSchema>

export const GsmListSchema = Schema.Array(GsmObjSchema)
  .check(Schema.isMinLength(1), Schema.isMaxLength(16))
  .annotate({ identifier: 'GsmList' })

export type GsmList = Schema.Schema.Type<typeof GsmListSchema>

export const UtranCidSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(268435455),
).annotate({ identifier: 'UtranCid' })

export type UtranCid = Schema.Schema.Type<typeof UtranCidSchema>

export const UARFCNDLSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(16383),
).annotate({ identifier: 'UARFCNDL' })

export type UARFCNDL = Schema.Schema.Type<typeof UARFCNDLSchema>

export const PSCSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(511),
).annotate({ identifier: 'PSC' })

export type PSC = Schema.Schema.Type<typeof PSCSchema>

export const WcdmaLocalIdSchema = Schema.Struct({
  Uarfcndl: (() => {
    const M0 = UARFCNDLSchema
    const M1 = Schema.Unknown.annotate({
      description: 'WCDMA UTRA Absolute RF Channel Number downlink.',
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
  Psc: (() => {
    const M0 = PSCSchema
    const M1 = Schema.Unknown.annotate({ description: 'Primary Scrambling Code.' })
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
  .annotate({ description: 'WCDMA local identification (local ID) information.' })
  .annotate({ identifier: 'WcdmaLocalId' })

export type WcdmaLocalId = Schema.Schema.Type<typeof WcdmaLocalIdSchema>

export const RSCPSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(-120),
  Schema.isLessThanOrEqualTo(-25),
).annotate({ identifier: 'RSCP' })

export type RSCP = Schema.Schema.Type<typeof RSCPSchema>

export const PathLossSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(46),
  Schema.isLessThanOrEqualTo(158),
).annotate({ identifier: 'PathLoss' })

export type PathLoss = Schema.Schema.Type<typeof PathLossSchema>

export const WcdmaNmrObjSchema = Schema.Struct({
  Uarfcndl: (() => {
    const M0 = UARFCNDLSchema
    const M1 = Schema.Unknown.annotate({
      description: 'WCDMA UTRA Absolute RF Channel Number downlink.',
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
  Psc: (() => {
    const M0 = PSCSchema
    const M1 = Schema.Unknown.annotate({ description: 'Primary Scrambling Code.' })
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
  UtranCid: (() => {
    const M0 = UtranCidSchema
    const M1 = Schema.Unknown.annotate({
      description: 'UTRAN (UMTS Terrestrial Radio Access Network) Cell Global Identifier.',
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
  Rscp: Schema.optionalKey(
    (() => {
      const M0 = RSCPSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Received Signal Code Power (signal power) (dBm)',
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
  PathLoss: Schema.optionalKey(
    (() => {
      const M0 = PathLossSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Path loss, or path attenuation, is the reduction in power density of an electromagnetic wave as it propagates through space.',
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
  .annotate({ description: 'Network Measurement Reports.' })
  .annotate({ identifier: 'WcdmaNmrObj' })

export type WcdmaNmrObj = Schema.Schema.Type<typeof WcdmaNmrObjSchema>

export const WcdmaNmrListSchema = Schema.Array(WcdmaNmrObjSchema)
  .check(Schema.isMinLength(1), Schema.isMaxLength(32))
  .annotate({ identifier: 'WcdmaNmrList' })

export type WcdmaNmrList = Schema.Schema.Type<typeof WcdmaNmrListSchema>

export const WcdmaObjSchema = Schema.Struct({
  Mcc: (() => {
    const M0 = MCCSchema
    const M1 = Schema.Unknown.annotate({ description: 'Mobile Country Code.' })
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
  Mnc: (() => {
    const M0 = MNCSchema
    const M1 = Schema.Unknown.annotate({ description: 'Mobile Network Code.' })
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
  Lac: Schema.optionalKey(
    (() => {
      const M0 = LACSchema
      const M1 = Schema.Unknown.annotate({ description: 'Location Area Code.' })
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
  UtranCid: (() => {
    const M0 = UtranCidSchema
    const M1 = Schema.Unknown.annotate({
      description: 'UTRAN (UMTS Terrestrial Radio Access Network) Cell Global Identifier.',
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
  WcdmaLocalId: Schema.optionalKey(
    (() => {
      const M0 = WcdmaLocalIdSchema
      const M1 = Schema.Unknown.annotate({ description: 'WCDMA local ID information.' })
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
  Rscp: Schema.optionalKey(
    (() => {
      const M0 = RSCPSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Received Signal Code Power (signal power) (dBm).',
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
  PathLoss: Schema.optionalKey(
    (() => {
      const M0 = PathLossSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Path loss, or path attenuation, is the reduction in power density of an electromagnetic wave as it propagates through space.',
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
  WcdmaNmr: Schema.optionalKey(
    (() => {
      const M0 = WcdmaNmrListSchema
      const M1 = Schema.Unknown.annotate({
        description: 'WCDMA object for network measurement reports.',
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
  .annotate({ description: 'WCDMA.' })
  .annotate({ identifier: 'WcdmaObj' })

export type WcdmaObj = Schema.Schema.Type<typeof WcdmaObjSchema>

export const WcdmaListSchema = Schema.Array(WcdmaObjSchema)
  .check(Schema.isMinLength(1), Schema.isMaxLength(16))
  .annotate({ identifier: 'WcdmaList' })

export type WcdmaList = Schema.Schema.Type<typeof WcdmaListSchema>

export const UARFCNSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(16383),
).annotate({ identifier: 'UARFCN' })

export type UARFCN = Schema.Schema.Type<typeof UARFCNSchema>

export const CellParamsSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(127),
).annotate({ identifier: 'CellParams' })

export type CellParams = Schema.Schema.Type<typeof CellParamsSchema>

export const TdscdmaLocalIdSchema = Schema.Struct({
  Uarfcn: (() => {
    const M0 = UARFCNSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'TD-SCDMA UTRA (Universal Terrestrial Radio Access Network) absolute RF channel number (UARFCN).',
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
  CellParams: (() => {
    const M0 = CellParamsSchema
    const M1 = Schema.Unknown.annotate({ description: 'Cell parameters for TD-SCDMA.' })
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
  .annotate({ description: 'TD-SCDMA local identification (local Id) information.' })
  .annotate({ identifier: 'TdscdmaLocalId' })

export type TdscdmaLocalId = Schema.Schema.Type<typeof TdscdmaLocalIdSchema>

export const TdscdmaTimingAdvanceSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(1530),
).annotate({ identifier: 'TdscdmaTimingAdvance' })

export type TdscdmaTimingAdvance = Schema.Schema.Type<typeof TdscdmaTimingAdvanceSchema>

export const TdscdmaNmrObjSchema = Schema.Struct({
  Uarfcn: (() => {
    const M0 = UARFCNSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'TD-SCDMA UTRA (Universal Terrestrial Radio Access Network) absolute RF channel number.',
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
  CellParams: (() => {
    const M0 = CellParamsSchema
    const M1 = Schema.Unknown.annotate({
      description: 'Cell parameters for TD-SCDMA network measurement reports object.',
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
  UtranCid: Schema.optionalKey(
    (() => {
      const M0 = UtranCidSchema
      const M1 = Schema.Unknown.annotate({
        description: 'UTRAN (UMTS Terrestrial Radio Access Network) cell global identifier.',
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
  Rscp: Schema.optionalKey(
    (() => {
      const M0 = RSCPSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Code power of the received signal, measured in decibel-milliwatts (dBm).',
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
  PathLoss: Schema.optionalKey(
    (() => {
      const M0 = PathLossSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Path loss, or path attenuation, is the reduction in power density of an electromagnetic wave as it propagates through space.',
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
  .annotate({ description: 'TD-SCDMA object for network measurement reports.' })
  .annotate({ identifier: 'TdscdmaNmrObj' })

export type TdscdmaNmrObj = Schema.Schema.Type<typeof TdscdmaNmrObjSchema>

export const TdscdmaNmrListSchema = Schema.Array(TdscdmaNmrObjSchema)
  .check(Schema.isMinLength(1), Schema.isMaxLength(32))
  .annotate({ identifier: 'TdscdmaNmrList' })

export type TdscdmaNmrList = Schema.Schema.Type<typeof TdscdmaNmrListSchema>

export const TdscdmaObjSchema = Schema.Struct({
  Mcc: (() => {
    const M0 = MCCSchema
    const M1 = Schema.Unknown.annotate({ description: 'Mobile Country Code.' })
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
  Mnc: (() => {
    const M0 = MNCSchema
    const M1 = Schema.Unknown.annotate({ description: 'Mobile Network Code.' })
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
  Lac: Schema.optionalKey(
    (() => {
      const M0 = LACSchema
      const M1 = Schema.Unknown.annotate({ description: 'Location Area Code.' })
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
  UtranCid: (() => {
    const M0 = UtranCidSchema
    const M1 = Schema.Unknown.annotate({
      description: 'UTRAN (UMTS Terrestrial Radio Access Network) Cell Global Identifier.',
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
  TdscdmaLocalId: Schema.optionalKey(
    (() => {
      const M0 = TdscdmaLocalIdSchema
      const M1 = Schema.Unknown.annotate({
        description: 'TD-SCDMA local identification (local ID) information.',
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
  TdscdmaTimingAdvance: Schema.optionalKey(
    (() => {
      const M0 = TdscdmaTimingAdvanceSchema
      const M1 = Schema.Unknown.annotate({ description: 'TD-SCDMA Timing advance.' })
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
  Rscp: Schema.optionalKey(
    (() => {
      const M0 = RSCPSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Signal power of the received signal (Received Signal Code Power), measured in decibel-milliwatts (dBm).',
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
  PathLoss: Schema.optionalKey(
    (() => {
      const M0 = PathLossSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Path loss, or path attenuation, is the reduction in power density of an electromagnetic wave as it propagates through space.',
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
  TdscdmaNmr: Schema.optionalKey(
    (() => {
      const M0 = TdscdmaNmrListSchema
      const M1 = Schema.Unknown.annotate({
        description: 'TD-SCDMA object for network measurement reports.',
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
  .annotate({ description: 'TD-SCDMA object.' })
  .annotate({ identifier: 'TdscdmaObj' })

export type TdscdmaObj = Schema.Schema.Type<typeof TdscdmaObjSchema>

export const TdscdmaListSchema = Schema.Array(TdscdmaObjSchema)
  .check(Schema.isMinLength(1), Schema.isMaxLength(16))
  .annotate({ identifier: 'TdscdmaList' })

export type TdscdmaList = Schema.Schema.Type<typeof TdscdmaListSchema>

export const EutranCidSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(268435455),
).annotate({ identifier: 'EutranCid' })

export type EutranCid = Schema.Schema.Type<typeof EutranCidSchema>

export const TACSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(65535),
).annotate({ identifier: 'TAC' })

export type TAC = Schema.Schema.Type<typeof TACSchema>

export const PCISchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(503),
).annotate({ identifier: 'PCI' })

export type PCI = Schema.Schema.Type<typeof PCISchema>

export const EARFCNSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(262143),
).annotate({ identifier: 'EARFCN' })

export type EARFCN = Schema.Schema.Type<typeof EARFCNSchema>

export const LteLocalIdSchema = Schema.Struct({
  Pci: (() => {
    const M0 = PCISchema
    const M1 = Schema.Unknown.annotate({ description: 'Physical cell ID.' })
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
  Earfcn: (() => {
    const M0 = EARFCNSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'Evolved universal terrestrial radio access (E-UTRA) absolute radio frequency channel number (FCN).',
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
  .annotate({ description: 'LTE local identification (local ID) information.' })
  .annotate({ identifier: 'LteLocalId' })

export type LteLocalId = Schema.Schema.Type<typeof LteLocalIdSchema>

export const LteTimingAdvanceSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(1282),
).annotate({ identifier: 'LteTimingAdvance' })

export type LteTimingAdvance = Schema.Schema.Type<typeof LteTimingAdvanceSchema>

export const RSRPSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(-140),
  Schema.isLessThanOrEqualTo(-44),
).annotate({ identifier: 'RSRP' })

export type RSRP = Schema.Schema.Type<typeof RSRPSchema>

export const RSRQSchema = Schema.Number.check(
  Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  Schema.isGreaterThanOrEqualTo(-19.5),
  Schema.isLessThanOrEqualTo(-3),
).annotate({ identifier: 'RSRQ' })

export type RSRQ = Schema.Schema.Type<typeof RSRQSchema>

export const NRCapableSchema = Schema.Boolean.annotate({ identifier: 'NRCapable' })

export type NRCapable = Schema.Schema.Type<typeof NRCapableSchema>

export const LteNmrObjSchema = Schema.Struct({
  Pci: (() => {
    const M0 = PCISchema
    const M1 = Schema.Unknown.annotate({ description: 'Physical cell ID.' })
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
  Earfcn: (() => {
    const M0 = EARFCNSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'E-UTRA (Evolved universal terrestrial Radio Access) absolute radio frequency channel Number (EARFCN).',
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
  EutranCid: (() => {
    const M0 = EutranCidSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'E-UTRAN (Evolved Universal Terrestrial Radio Access Network) cell global identifier (EUTRANCID).',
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
  Rsrp: Schema.optionalKey(
    (() => {
      const M0 = RSRPSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Signal power of the reference signal received, measured in dBm (decibel-milliwatts).',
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
  Rsrq: Schema.optionalKey(
    (() => {
      const M0 = RSRQSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Signal quality of the reference Signal received, measured in decibels (dB).',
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
  .annotate({ description: 'LTE object for network measurement reports.' })
  .annotate({ identifier: 'LteNmrObj' })

export type LteNmrObj = Schema.Schema.Type<typeof LteNmrObjSchema>

export const LteNmrListSchema = Schema.Array(LteNmrObjSchema)
  .check(Schema.isMinLength(1), Schema.isMaxLength(32))
  .annotate({ identifier: 'LteNmrList' })

export type LteNmrList = Schema.Schema.Type<typeof LteNmrListSchema>

export const LteObjSchema = Schema.Struct({
  Mcc: (() => {
    const M0 = MCCSchema
    const M1 = Schema.Unknown.annotate({ description: 'Mobile Country Code.' })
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
  Mnc: (() => {
    const M0 = MNCSchema
    const M1 = Schema.Unknown.annotate({ description: 'Mobile Network Code.' })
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
  EutranCid: (() => {
    const M0 = EutranCidSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'E-UTRAN (Evolved Universal Terrestrial Radio Access Network) Cell Global Identifier.',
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
  Tac: Schema.optionalKey(
    (() => {
      const M0 = TACSchema
      const M1 = Schema.Unknown.annotate({ description: 'LTE tracking area code.' })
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
  LteLocalId: Schema.optionalKey(
    (() => {
      const M0 = LteLocalIdSchema
      const M1 = Schema.Unknown.annotate({
        description: 'LTE local identification (local ID) information.',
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
  LteTimingAdvance: Schema.optionalKey(
    (() => {
      const M0 = LteTimingAdvanceSchema
      const M1 = Schema.Unknown.annotate({ description: 'LTE timing advance.' })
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
  Rsrp: Schema.optionalKey(
    (() => {
      const M0 = RSRPSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Signal power of the reference signal received, measured in dBm (decibel-milliwatts).',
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
  Rsrq: Schema.optionalKey(
    (() => {
      const M0 = RSRQSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Signal quality of the reference Signal received, measured in decibels (dB).',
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
  NrCapable: Schema.optionalKey(
    (() => {
      const M0 = NRCapableSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Parameter that determines whether the LTE object is capable of supporting NR (new radio).',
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
  LteNmr: Schema.optionalKey(
    (() => {
      const M0 = LteNmrListSchema
      const M1 = Schema.Unknown.annotate({
        description: 'LTE object for network measurement reports.',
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
  .annotate({ description: 'LTE object.' })
  .annotate({ identifier: 'LteObj' })

export type LteObj = Schema.Schema.Type<typeof LteObjSchema>

export const LteListSchema = Schema.Array(LteObjSchema)
  .check(Schema.isMinLength(1), Schema.isMaxLength(16))
  .annotate({ identifier: 'LteList' })

export type LteList = Schema.Schema.Type<typeof LteListSchema>

export const SystemIdSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(32767),
).annotate({ identifier: 'SystemId' })

export type SystemId = Schema.Schema.Type<typeof SystemIdSchema>

export const NetworkIdSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(65535),
).annotate({ identifier: 'NetworkId' })

export type NetworkId = Schema.Schema.Type<typeof NetworkIdSchema>

export const BaseStationIdSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(65535),
).annotate({ identifier: 'BaseStationId' })

export type BaseStationId = Schema.Schema.Type<typeof BaseStationIdSchema>

export const RegistrationZoneSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(4095),
).annotate({ identifier: 'RegistrationZone' })

export type RegistrationZone = Schema.Schema.Type<typeof RegistrationZoneSchema>

export const PnOffsetSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(511),
).annotate({ identifier: 'PnOffset' })

export type PnOffset = Schema.Schema.Type<typeof PnOffsetSchema>

export const CdmaChannelSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(4095),
).annotate({ identifier: 'CdmaChannel' })

export type CdmaChannel = Schema.Schema.Type<typeof CdmaChannelSchema>

export const CdmaLocalIdSchema = Schema.Struct({
  PnOffset: (() => {
    const M0 = PnOffsetSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'Pseudo-noise offset, which is a characteristic of the signal from a cell on a radio tower.',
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
  CdmaChannel: (() => {
    const M0 = CdmaChannelSchema
    const M1 = Schema.Unknown.annotate({ description: 'CDMA channel information.' })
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
  .annotate({
    description:
      'CDMA local ID information, which corresponds to the local identification parameters of a CDMA cell.',
  })
  .annotate({ identifier: 'CdmaLocalId' })

export type CdmaLocalId = Schema.Schema.Type<typeof CdmaLocalIdSchema>

export const PilotPowerSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(-142),
  Schema.isLessThanOrEqualTo(-49),
).annotate({ identifier: 'PilotPower' })

export type PilotPower = Schema.Schema.Type<typeof PilotPowerSchema>

export const BaseLatSchema = Schema.Number.check(
  Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  Schema.isGreaterThanOrEqualTo(-90),
  Schema.isLessThanOrEqualTo(90),
).annotate({ identifier: 'BaseLat' })

export type BaseLat = Schema.Schema.Type<typeof BaseLatSchema>

export const BaseLngSchema = Schema.Number.check(
  Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  Schema.isGreaterThanOrEqualTo(-180),
  Schema.isLessThanOrEqualTo(180),
).annotate({ identifier: 'BaseLng' })

export type BaseLng = Schema.Schema.Type<typeof BaseLngSchema>

export const CdmaNmrObjSchema = Schema.Struct({
  PnOffset: (() => {
    const M0 = PnOffsetSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'Pseudo-noise offset, which is a characteristic of the signal from a cell on a radio tower.',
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
  CdmaChannel: (() => {
    const M0 = CdmaChannelSchema
    const M1 = Schema.Unknown.annotate({ description: 'CDMA channel information.' })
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
  PilotPower: Schema.optionalKey(
    (() => {
      const M0 = PilotPowerSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Transmit power level of the pilot signal, measured in dBm (decibel-milliwatts).',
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
  BaseStationId: Schema.optionalKey(
    (() => {
      const M0 = BaseStationIdSchema
      const M1 = Schema.Unknown.annotate({ description: 'CDMA base station ID (BSID).' })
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
  .annotate({ description: 'CDMA object for network measurement reports.' })
  .annotate({ identifier: 'CdmaNmrObj' })

export type CdmaNmrObj = Schema.Schema.Type<typeof CdmaNmrObjSchema>

export const CdmaNmrListSchema = Schema.Array(CdmaNmrObjSchema)
  .check(Schema.isMinLength(1), Schema.isMaxLength(32))
  .annotate({ identifier: 'CdmaNmrList' })

export type CdmaNmrList = Schema.Schema.Type<typeof CdmaNmrListSchema>

export const CdmaObjSchema = Schema.Struct({
  SystemId: (() => {
    const M0 = SystemIdSchema
    const M1 = Schema.Unknown.annotate({ description: 'CDMA system ID (SID).' })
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
  NetworkId: (() => {
    const M0 = NetworkIdSchema
    const M1 = Schema.Unknown.annotate({ description: 'CDMA network ID (NID).' })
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
  BaseStationId: (() => {
    const M0 = BaseStationIdSchema
    const M1 = Schema.Unknown.annotate({ description: 'CDMA base station ID (BSID).' })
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
  RegistrationZone: Schema.optionalKey(
    (() => {
      const M0 = RegistrationZoneSchema
      const M1 = Schema.Unknown.annotate({ description: 'CDMA registration zone (RZ).' })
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
  CdmaLocalId: Schema.optionalKey(
    (() => {
      const M0 = CdmaLocalIdSchema
      const M1 = Schema.Unknown.annotate({
        description: 'CDMA local identification (local ID) parameters.',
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
  PilotPower: Schema.optionalKey(
    (() => {
      const M0 = PilotPowerSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Transmit power level of the pilot signal, measured in dBm (decibel-milliwatts).',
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
  BaseLat: Schema.optionalKey(
    (() => {
      const M0 = BaseLatSchema
      const M1 = Schema.Unknown.annotate({ description: 'CDMA base station latitude in degrees.' })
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
  BaseLng: Schema.optionalKey(
    (() => {
      const M0 = BaseLngSchema
      const M1 = Schema.Unknown.annotate({ description: 'CDMA base station longitude in degrees.' })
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
  CdmaNmr: Schema.optionalKey(
    (() => {
      const M0 = CdmaNmrListSchema
      const M1 = Schema.Unknown.annotate({ description: 'CDMA network measurement reports.' })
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
  .annotate({ description: 'CDMA (Code-division multiple access) object.' })
  .annotate({ identifier: 'CdmaObj' })

export type CdmaObj = Schema.Schema.Type<typeof CdmaObjSchema>

export const CdmaListSchema = Schema.Array(CdmaObjSchema)
  .check(Schema.isMinLength(1), Schema.isMaxLength(16))
  .annotate({ identifier: 'CdmaList' })

export type CdmaList = Schema.Schema.Type<typeof CdmaListSchema>

export const IPAddressSchema = Schema.String.annotate({ identifier: 'IPAddress' })

export type IPAddress = Schema.Schema.Type<typeof IPAddressSchema>

export const GnssNavSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 2048, {
    expected: 'a string of at most 2048 characters',
  }),
).annotate({ identifier: 'GnssNav' })

export type GnssNav = Schema.Schema.Type<typeof GnssNavSchema>

export const GPSTSchema = Schema.Number.check(
  Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
).annotate({ identifier: 'GPST' })

export type GPST = Schema.Schema.Type<typeof GPSTSchema>

export const CaptureTimeAccuracySchema = Schema.Number.check(
  Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
).annotate({ identifier: 'CaptureTimeAccuracy' })

export type CaptureTimeAccuracy = Schema.Schema.Type<typeof CaptureTimeAccuracySchema>

export const CoordinateSchema = Schema.Number.check(
  Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
).annotate({ identifier: 'Coordinate' })

export type Coordinate = Schema.Schema.Type<typeof CoordinateSchema>

export const AssistPositionSchema = Schema.Array(CoordinateSchema)
  .check(Schema.isBetweenLength(2, 2))
  .annotate({ identifier: 'AssistPosition' })

export type AssistPosition = Schema.Schema.Type<typeof AssistPositionSchema>

export const Use2DSolverSchema = Schema.Boolean.annotate({ identifier: 'Use2DSolver' })

export type Use2DSolver = Schema.Schema.Type<typeof Use2DSolverSchema>

export const SidewalkEventNotificationConfigurationsSchema = Schema.Struct({
  AmazonIdEventTopic: Schema.optionalKey(
    (() => {
      const M0 = EventNotificationTopicStatusSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Denotes whether the Amazon ID event topic is enabled or disabled.',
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
  .annotate({
    description:
      ' <code>SidewalkEventNotificationConfigurations</code> object, which is the event configuration object for Sidewalk-related event topics.',
  })
  .annotate({ identifier: 'SidewalkEventNotificationConfigurations' })

export type SidewalkEventNotificationConfigurations = Schema.Schema.Type<
  typeof SidewalkEventNotificationConfigurationsSchema
>

export const DeviceRegistrationStateEventConfigurationSchema = Schema.Struct({
  Sidewalk: Schema.optionalKey(
    (() => {
      const M0 = SidewalkEventNotificationConfigurationsSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Device registration state event configuration object for enabling or disabling Sidewalk related event topics.',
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
  WirelessDeviceIdEventTopic: Schema.optionalKey(
    (() => {
      const M0 = EventNotificationTopicStatusSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Denotes whether the wireless device ID device registration state event topic is enabled or disabled.',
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
  .annotate({
    description:
      'Device registration state event configuration object for enabling and disabling relevant topics.',
  })
  .annotate({ identifier: 'DeviceRegistrationStateEventConfiguration' })

export type DeviceRegistrationStateEventConfiguration = Schema.Schema.Type<
  typeof DeviceRegistrationStateEventConfigurationSchema
>

export const ProximityEventConfigurationSchema = Schema.Struct({
  Sidewalk: Schema.optionalKey(
    (() => {
      const M0 = SidewalkEventNotificationConfigurationsSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Proximity event configuration object for enabling or disabling Sidewalk related event topics.',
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
  WirelessDeviceIdEventTopic: Schema.optionalKey(
    (() => {
      const M0 = EventNotificationTopicStatusSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Denotes whether the wireless device ID proximity event topic is enabled or disabled.',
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
  .annotate({
    description: 'Proximity event configuration object for enabling and disabling relevant topics.',
  })
  .annotate({ identifier: 'ProximityEventConfiguration' })

export type ProximityEventConfiguration = Schema.Schema.Type<
  typeof ProximityEventConfigurationSchema
>

export const LoRaWANJoinEventNotificationConfigurationsSchema = Schema.Struct({
  DevEuiEventTopic: Schema.optionalKey(
    (() => {
      const M0 = EventNotificationTopicStatusSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Denotes whether the Dev EUI join event topic is enabled or disabled.',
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
  .annotate({ description: 'Object for LoRaWAN join resource type event configuration.' })
  .annotate({ identifier: 'LoRaWANJoinEventNotificationConfigurations' })

export type LoRaWANJoinEventNotificationConfigurations = Schema.Schema.Type<
  typeof LoRaWANJoinEventNotificationConfigurationsSchema
>

export const JoinEventConfigurationSchema = Schema.Struct({
  LoRaWAN: Schema.optionalKey(
    (() => {
      const M0 = LoRaWANJoinEventNotificationConfigurationsSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Join event configuration object for enabling or disabling LoRaWAN related event topics.',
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
  WirelessDeviceIdEventTopic: Schema.optionalKey(
    (() => {
      const M0 = EventNotificationTopicStatusSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Denotes whether the wireless device ID join event topic is enabled or disabled.',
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
  .annotate({ description: 'Join event configuration object for enabling or disabling topic.' })
  .annotate({ identifier: 'JoinEventConfiguration' })

export type JoinEventConfiguration = Schema.Schema.Type<typeof JoinEventConfigurationSchema>

export const LoRaWANConnectionStatusEventNotificationConfigurationsSchema = Schema.Struct({
  GatewayEuiEventTopic: Schema.optionalKey(
    (() => {
      const M0 = EventNotificationTopicStatusSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Denotes whether the gateway EUI connection status event topic is enabled or disabled.',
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
  .annotate({
    description: 'Object for LoRaWAN connection status resource type event configuration.',
  })
  .annotate({ identifier: 'LoRaWANConnectionStatusEventNotificationConfigurations' })

export type LoRaWANConnectionStatusEventNotificationConfigurations = Schema.Schema.Type<
  typeof LoRaWANConnectionStatusEventNotificationConfigurationsSchema
>

export const ConnectionStatusEventConfigurationSchema = Schema.Struct({
  LoRaWAN: Schema.optionalKey(
    (() => {
      const M0 = LoRaWANConnectionStatusEventNotificationConfigurationsSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Connection status event configuration object for enabling or disabling LoRaWAN related event topics.',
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
  WirelessGatewayIdEventTopic: Schema.optionalKey(
    (() => {
      const M0 = EventNotificationTopicStatusSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Denotes whether the wireless gateway ID connection status event topic is enabled or disabled.',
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
  .annotate({
    description: 'Connection status event configuration object for enabling or disabling topic.',
  })
  .annotate({ identifier: 'ConnectionStatusEventConfiguration' })

export type ConnectionStatusEventConfiguration = Schema.Schema.Type<
  typeof ConnectionStatusEventConfigurationSchema
>

export const MessageDeliveryStatusEventConfigurationSchema = Schema.Struct({
  Sidewalk: Schema.optionalKey(SidewalkEventNotificationConfigurationsSchema),
  WirelessDeviceIdEventTopic: Schema.optionalKey(
    (() => {
      const M0 = EventNotificationTopicStatusSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Denotes whether the wireless device ID message delivery status event topic is enabled or disabled.',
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
  .annotate({
    description:
      'Message delivery status event configuration object for enabling and disabling relevant topics.',
  })
  .annotate({ identifier: 'MessageDeliveryStatusEventConfiguration' })

export type MessageDeliveryStatusEventConfiguration = Schema.Schema.Type<
  typeof MessageDeliveryStatusEventConfigurationSchema
>

export const GetResourceEventConfigurationResponseSchema = Schema.Struct({
  DeviceRegistrationState: Schema.optionalKey(
    (() => {
      const M0 = DeviceRegistrationStateEventConfigurationSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Event configuration for the device registration state event.',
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
  Proximity: Schema.optionalKey(
    (() => {
      const M0 = ProximityEventConfigurationSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Event configuration for the proximity event.',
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
  Join: Schema.optionalKey(
    (() => {
      const M0 = JoinEventConfigurationSchema
      const M1 = Schema.Unknown.annotate({ description: 'Event configuration for the join event.' })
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
  ConnectionStatus: Schema.optionalKey(
    (() => {
      const M0 = ConnectionStatusEventConfigurationSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Event configuration for the connection status event.',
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
  MessageDeliveryStatus: Schema.optionalKey(
    (() => {
      const M0 = MessageDeliveryStatusEventConfigurationSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Event configuration for the message delivery status event.',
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
}).annotate({ identifier: 'GetResourceEventConfigurationResponse' })

export type GetResourceEventConfigurationResponse = Schema.Schema.Type<
  typeof GetResourceEventConfigurationResponseSchema
>

export const GetResourceLogLevelResponseSchema = Schema.Struct({
  LogLevel: Schema.optionalKey(LogLevelSchema),
}).annotate({ identifier: 'GetResourceLogLevelResponse' })

export type GetResourceLogLevelResponse = Schema.Schema.Type<
  typeof GetResourceLogLevelResponseSchema
>

export const GetResourcePositionResponseSchema = Schema.Struct({
  GeoJsonPayload: Schema.optionalKey(
    (() => {
      const M0 = GeoJsonPayloadSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The position information of the resource, displayed as a JSON payload. The payload uses the GeoJSON format, which a format that\'s used to encode geographic data structures. For more information, see <a href="https://geojson.org/">GeoJSON</a>.',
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
}).annotate({ identifier: 'GetResourcePositionResponse' })

export type GetResourcePositionResponse = Schema.Schema.Type<
  typeof GetResourcePositionResponseSchema
>

export const WirelessGatewayServiceTypeSchema = Schema.Literals(['CUPS', 'LNS']).annotate({
  identifier: 'WirelessGatewayServiceType',
})

export type WirelessGatewayServiceType = Schema.Schema.Type<typeof WirelessGatewayServiceTypeSchema>

export const EndPointSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 256, {
    expected: 'a string of at most 256 characters',
  }),
).annotate({ identifier: 'EndPoint' })

export type EndPoint = Schema.Schema.Type<typeof EndPointSchema>

export const CertificatePEMSchema = Schema.String.check(
  Schema.isPattern(/[^-A-Za-z0-9\+\/=]\|=[^=]\|=\{3,\}$\{1,4096\}/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 4096, {
    expected: 'a string of at most 4096 characters',
  }),
).annotate({ identifier: 'CertificatePEM' })

export type CertificatePEM = Schema.Schema.Type<typeof CertificatePEMSchema>

export const GetServiceEndpointResponseSchema = Schema.Struct({
  ServiceType: Schema.optionalKey(
    (() => {
      const M0 = WirelessGatewayServiceTypeSchema
      const M1 = Schema.Unknown.annotate({ description: "The endpoint's service type." })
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
  ServiceEndpoint: Schema.optionalKey(
    (() => {
      const M0 = EndPointSchema
      const M1 = Schema.Unknown.annotate({ description: 'The service endpoint value.' })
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
  ServerTrust: Schema.optionalKey(
    (() => {
      const M0 = CertificatePEMSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The Root CA of the server trust certificate.',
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
}).annotate({ identifier: 'GetServiceEndpointResponse' })

export type GetServiceEndpointResponse = Schema.Schema.Type<typeof GetServiceEndpointResponseSchema>

export const ServiceProfileNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 256, {
    expected: 'a string of at most 256 characters',
  }),
).annotate({ identifier: 'ServiceProfileName' })

export type ServiceProfileName = Schema.Schema.Type<typeof ServiceProfileNameSchema>

export const UlRateSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(2147483647),
).annotate({ identifier: 'UlRate' })

export type UlRate = Schema.Schema.Type<typeof UlRateSchema>

export const UlBucketSizeSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(2147483647),
).annotate({ identifier: 'UlBucketSize' })

export type UlBucketSize = Schema.Schema.Type<typeof UlBucketSizeSchema>

export const UlRatePolicySchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 256, {
    expected: 'a string of at most 256 characters',
  }),
).annotate({ identifier: 'UlRatePolicy' })

export type UlRatePolicy = Schema.Schema.Type<typeof UlRatePolicySchema>

export const DlRateSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(2147483647),
).annotate({ identifier: 'DlRate' })

export type DlRate = Schema.Schema.Type<typeof DlRateSchema>

export const DlBucketSizeSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(2147483647),
).annotate({ identifier: 'DlBucketSize' })

export type DlBucketSize = Schema.Schema.Type<typeof DlBucketSizeSchema>

export const DlRatePolicySchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 256, {
    expected: 'a string of at most 256 characters',
  }),
).annotate({ identifier: 'DlRatePolicy' })

export type DlRatePolicy = Schema.Schema.Type<typeof DlRatePolicySchema>

export const DevStatusReqFreqSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(2147483647),
).annotate({ identifier: 'DevStatusReqFreq' })

export type DevStatusReqFreq = Schema.Schema.Type<typeof DevStatusReqFreqSchema>

export const ReportDevStatusBatterySchema = Schema.Boolean.annotate({
  identifier: 'ReportDevStatusBattery',
})

export type ReportDevStatusBattery = Schema.Schema.Type<typeof ReportDevStatusBatterySchema>

export const ReportDevStatusMarginSchema = Schema.Boolean.annotate({
  identifier: 'ReportDevStatusMargin',
})

export type ReportDevStatusMargin = Schema.Schema.Type<typeof ReportDevStatusMarginSchema>

export const DrMinSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(15),
).annotate({ identifier: 'DrMin' })

export type DrMin = Schema.Schema.Type<typeof DrMinSchema>

export const DrMaxSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(15),
).annotate({ identifier: 'DrMax' })

export type DrMax = Schema.Schema.Type<typeof DrMaxSchema>

export const ChannelMaskSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 2048, {
    expected: 'a string of at most 2048 characters',
  }),
).annotate({ identifier: 'ChannelMask' })

export type ChannelMask = Schema.Schema.Type<typeof ChannelMaskSchema>

export const HrAllowedSchema = Schema.Boolean.annotate({ identifier: 'HrAllowed' })

export type HrAllowed = Schema.Schema.Type<typeof HrAllowedSchema>

export const NwkGeoLocSchema = Schema.Boolean.annotate({ identifier: 'NwkGeoLoc' })

export type NwkGeoLoc = Schema.Schema.Type<typeof NwkGeoLocSchema>

export const TargetPerSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(100),
).annotate({ identifier: 'TargetPer' })

export type TargetPer = Schema.Schema.Type<typeof TargetPerSchema>

export const MinGwDiversitySchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(100),
).annotate({ identifier: 'MinGwDiversity' })

export type MinGwDiversity = Schema.Schema.Type<typeof MinGwDiversitySchema>

export const LoRaWANGetServiceProfileInfoSchema = Schema.Struct({
  UlRate: Schema.optionalKey(
    (() => {
      const M0 = UlRateSchema
      const M1 = Schema.Unknown.annotate({ description: 'The ULRate value.' })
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
  UlBucketSize: Schema.optionalKey(
    (() => {
      const M0 = UlBucketSizeSchema
      const M1 = Schema.Unknown.annotate({ description: 'The ULBucketSize value.' })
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
  UlRatePolicy: Schema.optionalKey(
    (() => {
      const M0 = UlRatePolicySchema
      const M1 = Schema.Unknown.annotate({ description: 'The ULRatePolicy value.' })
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
  DlRate: Schema.optionalKey(
    (() => {
      const M0 = DlRateSchema
      const M1 = Schema.Unknown.annotate({ description: 'The DLRate value.' })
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
  DlBucketSize: Schema.optionalKey(
    (() => {
      const M0 = DlBucketSizeSchema
      const M1 = Schema.Unknown.annotate({ description: 'The DLBucketSize value.' })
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
  DlRatePolicy: Schema.optionalKey(
    (() => {
      const M0 = DlRatePolicySchema
      const M1 = Schema.Unknown.annotate({ description: 'The DLRatePolicy value.' })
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
  AddGwMetadata: Schema.optionalKey(
    (() => {
      const M0 = AddGwMetadataSchema
      const M1 = Schema.Unknown.annotate({ description: 'The AddGWMetaData value.' })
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
  DevStatusReqFreq: Schema.optionalKey(
    (() => {
      const M0 = DevStatusReqFreqSchema
      const M1 = Schema.Unknown.annotate({ description: 'The DevStatusReqFreq value.' })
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
  ReportDevStatusBattery: Schema.optionalKey(
    (() => {
      const M0 = ReportDevStatusBatterySchema
      const M1 = Schema.Unknown.annotate({ description: 'The ReportDevStatusBattery value.' })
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
  ReportDevStatusMargin: Schema.optionalKey(
    (() => {
      const M0 = ReportDevStatusMarginSchema
      const M1 = Schema.Unknown.annotate({ description: 'The ReportDevStatusMargin value.' })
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
  DrMin: Schema.optionalKey(
    (() => {
      const M0 = DrMinSchema
      const M1 = Schema.Unknown.annotate({ description: 'The DRMin value.' })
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
  DrMax: Schema.optionalKey(
    (() => {
      const M0 = DrMaxSchema
      const M1 = Schema.Unknown.annotate({ description: 'The DRMax value.' })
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
  ChannelMask: Schema.optionalKey(
    (() => {
      const M0 = ChannelMaskSchema
      const M1 = Schema.Unknown.annotate({ description: 'The ChannelMask value.' })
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
  PrAllowed: Schema.optionalKey(
    (() => {
      const M0 = PrAllowedSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The PRAllowed value that describes whether passive roaming is allowed.',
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
  HrAllowed: Schema.optionalKey(
    (() => {
      const M0 = HrAllowedSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The HRAllowed value that describes whether handover roaming is allowed.',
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
  RaAllowed: Schema.optionalKey(
    (() => {
      const M0 = RaAllowedSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The RAAllowed value that describes whether roaming activation is allowed.',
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
  NwkGeoLoc: Schema.optionalKey(
    (() => {
      const M0 = NwkGeoLocSchema
      const M1 = Schema.Unknown.annotate({ description: 'The NwkGeoLoc value.' })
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
  TargetPer: Schema.optionalKey(
    (() => {
      const M0 = TargetPerSchema
      const M1 = Schema.Unknown.annotate({ description: 'The TargetPER value.' })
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
  MinGwDiversity: Schema.optionalKey(
    (() => {
      const M0 = MinGwDiversitySchema
      const M1 = Schema.Unknown.annotate({ description: 'The MinGwDiversity value.' })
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
  .annotate({ description: 'LoRaWANGetServiceProfileInfo object.' })
  .annotate({ identifier: 'LoRaWANGetServiceProfileInfo' })

export type LoRaWANGetServiceProfileInfo = Schema.Schema.Type<
  typeof LoRaWANGetServiceProfileInfoSchema
>

export const GetServiceProfileResponseSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    (() => {
      const M0 = ServiceProfileArnSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The Amazon Resource Name of the resource.',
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
  Name: Schema.optionalKey(
    (() => {
      const M0 = ServiceProfileNameSchema
      const M1 = Schema.Unknown.annotate({ description: 'The name of the resource.' })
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
  Id: Schema.optionalKey(
    (() => {
      const M0 = ServiceProfileIdSchema
      const M1 = Schema.Unknown.annotate({ description: 'The ID of the service profile.' })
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
  LoRaWAN: Schema.optionalKey(
    (() => {
      const M0 = LoRaWANGetServiceProfileInfoSchema
      const M1 = Schema.Unknown.annotate({ description: 'Information about the service profile.' })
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
}).annotate({ identifier: 'GetServiceProfileResponse' })

export type GetServiceProfileResponse = Schema.Schema.Type<typeof GetServiceProfileResponseSchema>

export const WirelessDeviceNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 256, {
    expected: 'a string of at most 256 characters',
  }),
).annotate({ identifier: 'WirelessDeviceName' })

export type WirelessDeviceName = Schema.Schema.Type<typeof WirelessDeviceNameSchema>

export const ThingNameSchema = Schema.String.annotate({ identifier: 'ThingName' })

export type ThingName = Schema.Schema.Type<typeof ThingNameSchema>

export const ThingArnSchema = Schema.String.annotate({ identifier: 'ThingArn' })

export type ThingArn = Schema.Schema.Type<typeof ThingArnSchema>

export const LoRaWANDeviceSchema = Schema.Struct({
  DevEui: Schema.optionalKey(
    (() => {
      const M0 = DevEuiSchema
      const M1 = Schema.Unknown.annotate({ description: 'The DevEUI value.' })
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
  DeviceProfileId: Schema.optionalKey(
    (() => {
      const M0 = DeviceProfileIdSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The ID of the device profile for the new wireless device.',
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
  ServiceProfileId: Schema.optionalKey(
    (() => {
      const M0 = ServiceProfileIdSchema
      const M1 = Schema.Unknown.annotate({ description: 'The ID of the service profile.' })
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
  OtaaV1_1: Schema.optionalKey(
    (() => {
      const M0 = OtaaV11Schema
      const M1 = Schema.Unknown.annotate({
        description: 'OTAA device object for v1.1 for create APIs',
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
  OtaaV1_0_x: Schema.optionalKey(
    (() => {
      const M0 = OtaaV10XSchema
      const M1 = Schema.Unknown.annotate({
        description: 'OTAA device object for create APIs for v1.0.x',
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
  AbpV1_1: Schema.optionalKey(
    (() => {
      const M0 = AbpV11Schema
      const M1 = Schema.Unknown.annotate({
        description: 'ABP device object for create APIs for v1.1',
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
  AbpV1_0_x: Schema.optionalKey(
    (() => {
      const M0 = AbpV10XSchema
      const M1 = Schema.Unknown.annotate({ description: 'LoRaWAN object for create APIs' })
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
  FPorts: Schema.optionalKey(FPortsSchema),
})
  .annotate({ description: 'LoRaWAN object for create functions.' })
  .annotate({ identifier: 'LoRaWANDevice' })

export type LoRaWANDevice = Schema.Schema.Type<typeof LoRaWANDeviceSchema>

export const SidewalkIdSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 256, {
    expected: 'a string of at most 256 characters',
  }),
)
  .annotate({ description: 'The sidewalk device identification.' })
  .annotate({ identifier: 'SidewalkId' })

export type SidewalkId = Schema.Schema.Type<typeof SidewalkIdSchema>

export const SidewalkManufacturingSnSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 64, {
    expected: 'a string of at most 64 characters',
  }),
).annotate({ identifier: 'SidewalkManufacturingSn' })

export type SidewalkManufacturingSn = Schema.Schema.Type<typeof SidewalkManufacturingSnSchema>

export const SigningAlgSchema = Schema.Literals(['Ed25519', 'P256r1'])
  .annotate({ description: 'The certificate chain algorithm provided by sidewalk.' })
  .annotate({ identifier: 'SigningAlg' })

export type SigningAlg = Schema.Schema.Type<typeof SigningAlgSchema>

export const CertificateValueSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 0, {
    expected: 'a string of at least 0 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 2048, {
    expected: 'a string of at most 2048 characters',
  }),
)
  .annotate({ description: 'Certificate value.' })
  .annotate({ identifier: 'CertificateValue' })

export type CertificateValue = Schema.Schema.Type<typeof CertificateValueSchema>

export const CertificateListSchema = Schema.Struct({
  SigningAlg: (() => {
    const M0 = SigningAlgSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The certificate chain algorithm provided by sidewalk.',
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
  Value: (() => {
    const M0 = CertificateValueSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The value of the chosen sidewalk certificate.',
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
  .annotate({ description: 'List of sidewalk certificates.' })
  .annotate({ identifier: 'CertificateList' })

export type CertificateList = Schema.Schema.Type<typeof CertificateListSchema>

export const DeviceCertificateListSchema = Schema.Array(CertificateListSchema)
  .annotate({ description: 'List of device certificate chain.' })
  .annotate({ identifier: 'DeviceCertificateList' })

export type DeviceCertificateList = Schema.Schema.Type<typeof DeviceCertificateListSchema>

export const PrivateKeysListSchema = Schema.Array(CertificateListSchema).annotate({
  identifier: 'PrivateKeysList',
})

export type PrivateKeysList = Schema.Schema.Type<typeof PrivateKeysListSchema>

export const WirelessDeviceSidewalkStatusSchema = Schema.Literals([
  'PROVISIONED',
  'REGISTERED',
  'ACTIVATED',
  'UNKNOWN',
]).annotate({ identifier: 'WirelessDeviceSidewalkStatus' })

export type WirelessDeviceSidewalkStatus = Schema.Schema.Type<
  typeof WirelessDeviceSidewalkStatusSchema
>

export const SidewalkDeviceSchema = Schema.Struct({
  AmazonId: Schema.optionalKey(AmazonIdSchema),
  SidewalkId: Schema.optionalKey(
    (() => {
      const M0 = SidewalkIdSchema
      const M1 = Schema.Unknown.annotate({ description: 'The sidewalk device identification.' })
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
  SidewalkManufacturingSn: Schema.optionalKey(
    (() => {
      const M0 = SidewalkManufacturingSnSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The Sidewalk manufacturing series number.',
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
  DeviceCertificates: Schema.optionalKey(
    (() => {
      const M0 = DeviceCertificateListSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The sidewalk device certificates for Ed25519 and P256r1.',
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
  PrivateKeys: Schema.optionalKey(
    (() => {
      const M0 = PrivateKeysListSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The Sidewalk device private keys that will be used for onboarding the device.',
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
  DeviceProfileId: Schema.optionalKey(
    (() => {
      const M0 = DeviceProfileIdSchema
      const M1 = Schema.Unknown.annotate({ description: 'The ID of the Sidewalk device profile.' })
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
  CertificateId: Schema.optionalKey(
    (() => {
      const M0 = DakCertificateIdSchema
      const M1 = Schema.Unknown.annotate({ description: 'The ID of the Sidewalk device profile.' })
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
  Status: Schema.optionalKey(
    (() => {
      const M0 = WirelessDeviceSidewalkStatusSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The Sidewalk device status, such as provisioned or registered.',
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
  .annotate({ description: 'Sidewalk device object.' })
  .annotate({ identifier: 'SidewalkDevice' })

export type SidewalkDevice = Schema.Schema.Type<typeof SidewalkDeviceSchema>

export const PositioningConfigStatusSchema = Schema.Literals(['Enabled', 'Disabled']).annotate({
  identifier: 'PositioningConfigStatus',
})

export type PositioningConfigStatus = Schema.Schema.Type<typeof PositioningConfigStatusSchema>

export const GetWirelessDeviceResponseSchema = Schema.Struct({
  Type: Schema.optionalKey(
    (() => {
      const M0 = WirelessDeviceTypeSchema
      const M1 = Schema.Unknown.annotate({ description: 'The wireless device type.' })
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
  Name: Schema.optionalKey(
    (() => {
      const M0 = WirelessDeviceNameSchema
      const M1 = Schema.Unknown.annotate({ description: 'The name of the resource.' })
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
  Description: Schema.optionalKey(
    (() => {
      const M0 = DescriptionSchema
      const M1 = Schema.Unknown.annotate({ description: 'The description of the resource.' })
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
  DestinationName: Schema.optionalKey(
    (() => {
      const M0 = DestinationNameSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The name of the destination to which the device is assigned.',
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
  Id: Schema.optionalKey(
    (() => {
      const M0 = WirelessDeviceIdSchema
      const M1 = Schema.Unknown.annotate({ description: 'The ID of the wireless device.' })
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
  Arn: Schema.optionalKey(
    (() => {
      const M0 = WirelessDeviceArnSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The Amazon Resource Name of the resource.',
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
  ThingName: Schema.optionalKey(
    (() => {
      const M0 = ThingNameSchema
      const M1 = Schema.Unknown.annotate({
        description:
          "The name of the thing associated with the wireless device. The value is empty if a thing isn't associated with the device.",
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
  ThingArn: Schema.optionalKey(
    (() => {
      const M0 = ThingArnSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The ARN of the thing associated with the wireless device.',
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
  LoRaWAN: Schema.optionalKey(
    (() => {
      const M0 = LoRaWANDeviceSchema
      const M1 = Schema.Unknown.annotate({ description: 'Information about the wireless device.' })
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
  Sidewalk: Schema.optionalKey(
    (() => {
      const M0 = SidewalkDeviceSchema
      const M1 = Schema.Unknown.annotate({ description: 'Sidewalk device object.' })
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
  Positioning: Schema.optionalKey(
    (() => {
      const M0 = PositioningConfigStatusSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'FPort values for the GNSS, stream, and ClockSync functions of the positioning information.',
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
}).annotate({ identifier: 'GetWirelessDeviceResponse' })

export type GetWirelessDeviceResponse = Schema.Schema.Type<typeof GetWirelessDeviceResponseSchema>

export const ImportTaskIdSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 256, {
    expected: 'a string of at most 256 characters',
  }),
).annotate({ identifier: 'ImportTaskId' })

export type ImportTaskId = Schema.Schema.Type<typeof ImportTaskIdSchema>

export const ImportTaskArnSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 128, {
    expected: 'a string of at most 128 characters',
  }),
).annotate({ identifier: 'ImportTaskArn' })

export type ImportTaskArn = Schema.Schema.Type<typeof ImportTaskArnSchema>

export const DeviceCreationFileSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 1024, {
    expected: 'a string of at most 1024 characters',
  }),
).annotate({ identifier: 'DeviceCreationFile' })

export type DeviceCreationFile = Schema.Schema.Type<typeof DeviceCreationFileSchema>

export const DeviceCreationFileListSchema = Schema.Array(DeviceCreationFileSchema).annotate({
  identifier: 'DeviceCreationFileList',
})

export type DeviceCreationFileList = Schema.Schema.Type<typeof DeviceCreationFileListSchema>

export const RoleSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 2048, {
    expected: 'a string of at most 2048 characters',
  }),
).annotate({ identifier: 'Role' })

export type Role = Schema.Schema.Type<typeof RoleSchema>

export const SidewalkGetStartImportInfoSchema = Schema.Struct({
  DeviceCreationFileList: Schema.optionalKey(
    (() => {
      const M0 = DeviceCreationFileListSchema
      const M1 = Schema.Unknown.annotate({
        description: 'List of Sidewalk devices that are added to the import task.',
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
  Role: Schema.optionalKey(
    (() => {
      const M0 = RoleSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The IAM role that allows AWS IoT Wireless to access the CSV file in the S3 bucket.',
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
  .annotate({
    description:
      'Sidewalk-related information for devices in an import task that are being onboarded.',
  })
  .annotate({ identifier: 'SidewalkGetStartImportInfo' })

export type SidewalkGetStartImportInfo = Schema.Schema.Type<typeof SidewalkGetStartImportInfoSchema>

export const CreationTimeSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({ identifier: 'CreationTime' })

export type CreationTime = Schema.Schema.Type<typeof CreationTimeSchema>

export const ImportTaskStatusSchema = Schema.Literals([
  'INITIALIZING',
  'INITIALIZED',
  'PENDING',
  'COMPLETE',
  'FAILED',
  'DELETING',
]).annotate({ identifier: 'ImportTaskStatus' })

export type ImportTaskStatus = Schema.Schema.Type<typeof ImportTaskStatusSchema>

export const StatusReasonSchema = Schema.String.annotate({ identifier: 'StatusReason' })

export type StatusReason = Schema.Schema.Type<typeof StatusReasonSchema>

export const ImportedWirelessDeviceCountSchema = Schema.Number.check(Schema.isInt()).annotate({
  identifier: 'ImportedWirelessDeviceCount',
})

export type ImportedWirelessDeviceCount = Schema.Schema.Type<
  typeof ImportedWirelessDeviceCountSchema
>

export const GetWirelessDeviceImportTaskResponseSchema = Schema.Struct({
  Id: Schema.optionalKey(
    (() => {
      const M0 = ImportTaskIdSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The identifier of the import task for which information is retrieved.',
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
  Arn: Schema.optionalKey(
    (() => {
      const M0 = ImportTaskArnSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The ARN (Amazon Resource Name) of the import task.',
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
  DestinationName: Schema.optionalKey(
    (() => {
      const M0 = DestinationNameSchema
      const M1 = Schema.Unknown.annotate({
        description:
          "The name of the destination that's assigned to the wireless devices in the import task.",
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
  Sidewalk: Schema.optionalKey(
    (() => {
      const M0 = SidewalkGetStartImportInfoSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The Sidewalk-related information about an import task.',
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
  CreationTime: Schema.optionalKey(
    (() => {
      const M0 = CreationTimeSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The time at which the import task was created.',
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
  Status: Schema.optionalKey(
    (() => {
      const M0 = ImportTaskStatusSchema
      const M1 = Schema.Unknown.annotate({ description: 'The import task status.' })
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
  StatusReason: Schema.optionalKey(
    (() => {
      const M0 = StatusReasonSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The reason for the provided status information, such as a validation error that causes the import task to fail.',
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
  InitializedImportedDeviceCount: Schema.optionalKey(
    (() => {
      const M0 = ImportedWirelessDeviceCountSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The number of devices in the import task that are waiting for the control log to start processing.',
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
  PendingImportedDeviceCount: Schema.optionalKey(
    (() => {
      const M0 = ImportedWirelessDeviceCountSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The number of devices in the import task that are waiting in the import task queue to be onboarded.',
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
  OnboardedImportedDeviceCount: Schema.optionalKey(
    (() => {
      const M0 = ImportedWirelessDeviceCountSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The number of devices in the import task that have been onboarded to the import task.',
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
  FailedImportedDeviceCount: Schema.optionalKey(
    (() => {
      const M0 = ImportedWirelessDeviceCountSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The number of devices in the import task that failed to onboard to the import task.',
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
}).annotate({ identifier: 'GetWirelessDeviceImportTaskResponse' })

export type GetWirelessDeviceImportTaskResponse = Schema.Schema.Type<
  typeof GetWirelessDeviceImportTaskResponseSchema
>

export const IntegerSchema = Schema.Number.check(Schema.isInt()).annotate({ identifier: 'Integer' })

export type Integer = Schema.Schema.Type<typeof IntegerSchema>

export const DoubleSchema = Schema.Number.annotate({ identifier: 'Double' })

export type Double = Schema.Schema.Type<typeof DoubleSchema>

export const LoRaWANGatewayMetadataSchema = Schema.Struct({
  GatewayEui: Schema.optionalKey(
    (() => {
      const M0 = GatewayEuiSchema
      const M1 = Schema.Unknown.annotate({ description: "The gateway's EUI value." })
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
  Snr: Schema.optionalKey(
    (() => {
      const M0 = DoubleSchema
      const M1 = Schema.Unknown.annotate({ description: 'The SNR value.' })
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
  Rssi: Schema.optionalKey(
    (() => {
      const M0 = DoubleSchema
      const M1 = Schema.Unknown.annotate({ description: 'The RSSI value.' })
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
  .annotate({ description: 'LoRaWAN gateway metatdata.' })
  .annotate({ identifier: 'LoRaWANGatewayMetadata' })

export type LoRaWANGatewayMetadata = Schema.Schema.Type<typeof LoRaWANGatewayMetadataSchema>

export const LoRaWANGatewayMetadataListSchema = Schema.Array(LoRaWANGatewayMetadataSchema).annotate(
  { identifier: 'LoRaWANGatewayMetadataList' },
)

export type LoRaWANGatewayMetadataList = Schema.Schema.Type<typeof LoRaWANGatewayMetadataListSchema>

export const LoRaWANDeviceMetadataSchema = Schema.Struct({
  DevEui: Schema.optionalKey(
    (() => {
      const M0 = DevEuiSchema
      const M1 = Schema.Unknown.annotate({ description: 'The DevEUI value.' })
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
  FPort: Schema.optionalKey(
    (() => {
      const M0 = IntegerSchema
      const M1 = Schema.Unknown.annotate({ description: 'The FPort value.' })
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
  DataRate: Schema.optionalKey(
    (() => {
      const M0 = IntegerSchema
      const M1 = Schema.Unknown.annotate({ description: 'The DataRate value.' })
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
  Frequency: Schema.optionalKey(
    (() => {
      const M0 = IntegerSchema
      const M1 = Schema.Unknown.annotate({ description: "The device's channel frequency in Hz." })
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
  Timestamp: Schema.optionalKey(
    (() => {
      const M0 = ISODateTimeStringSchema
      const M1 = Schema.Unknown.annotate({ description: 'The date and time of the metadata.' })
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
  Gateways: Schema.optionalKey(
    (() => {
      const M0 = LoRaWANGatewayMetadataListSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Information about the gateways accessed by the device.',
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
  .annotate({ description: 'LoRaWAN device metatdata.' })
  .annotate({ identifier: 'LoRaWANDeviceMetadata' })

export type LoRaWANDeviceMetadata = Schema.Schema.Type<typeof LoRaWANDeviceMetadataSchema>

export const BatteryLevelSchema = Schema.Literals(['normal', 'low', 'critical'])
  .annotate({ description: 'Sidewalk device battery level.' })
  .annotate({ identifier: 'BatteryLevel' })

export type BatteryLevel = Schema.Schema.Type<typeof BatteryLevelSchema>

export const EventSchema = Schema.Literals(['discovered', 'lost', 'ack', 'nack', 'passthrough'])
  .annotate({ description: 'Sidewalk device status notification.' })
  .annotate({ identifier: 'Event' })

export type Event = Schema.Schema.Type<typeof EventSchema>

export const DeviceStateSchema = Schema.Literals([
  'Provisioned',
  'RegisteredNotSeen',
  'RegisteredReachable',
  'RegisteredUnreachable',
])
  .annotate({ description: 'Device state defines the device status of sidewalk device.' })
  .annotate({ identifier: 'DeviceState' })

export type DeviceState = Schema.Schema.Type<typeof DeviceStateSchema>

export const SidewalkDeviceMetadataSchema = Schema.Struct({
  Rssi: Schema.optionalKey(
    (() => {
      const M0 = IntegerSchema
      const M1 = Schema.Unknown.annotate({ description: 'The RSSI value.' })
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
  BatteryLevel: Schema.optionalKey(
    (() => {
      const M0 = BatteryLevelSchema
      const M1 = Schema.Unknown.annotate({ description: 'Sidewalk device battery level.' })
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
  Event: Schema.optionalKey(
    (() => {
      const M0 = EventSchema
      const M1 = Schema.Unknown.annotate({ description: 'Sidewalk device status notification.' })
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
  DeviceState: Schema.optionalKey(
    (() => {
      const M0 = DeviceStateSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Device state defines the device status of sidewalk device.',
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
  .annotate({ description: 'MetaData for Sidewalk device.' })
  .annotate({ identifier: 'SidewalkDeviceMetadata' })

export type SidewalkDeviceMetadata = Schema.Schema.Type<typeof SidewalkDeviceMetadataSchema>

export const GetWirelessDeviceStatisticsResponseSchema = Schema.Struct({
  WirelessDeviceId: Schema.optionalKey(
    (() => {
      const M0 = WirelessDeviceIdSchema
      const M1 = Schema.Unknown.annotate({ description: 'The ID of the wireless device.' })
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
  LastUplinkReceivedAt: Schema.optionalKey(
    (() => {
      const M0 = ISODateTimeStringSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The date and time when the most recent uplink was received.',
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
  LoRaWAN: Schema.optionalKey(
    (() => {
      const M0 = LoRaWANDeviceMetadataSchema
      const M1 = Schema.Unknown.annotate({
        description: "Information about the wireless device's operations.",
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
  Sidewalk: Schema.optionalKey(
    (() => {
      const M0 = SidewalkDeviceMetadataSchema
      const M1 = Schema.Unknown.annotate({ description: 'MetaData for Sidewalk device.' })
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
}).annotate({ identifier: 'GetWirelessDeviceStatisticsResponse' })

export type GetWirelessDeviceStatisticsResponse = Schema.Schema.Type<
  typeof GetWirelessDeviceStatisticsResponseSchema
>

export const WirelessGatewayNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 256, {
    expected: 'a string of at most 256 characters',
  }),
).annotate({ identifier: 'WirelessGatewayName' })

export type WirelessGatewayName = Schema.Schema.Type<typeof WirelessGatewayNameSchema>

export const LoRaWANGatewaySchema = Schema.Struct({
  GatewayEui: Schema.optionalKey(
    (() => {
      const M0 = GatewayEuiSchema
      const M1 = Schema.Unknown.annotate({ description: "The gateway's EUI value." })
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
  RfRegion: Schema.optionalKey(
    (() => {
      const M0 = RfRegionSchema
      const M1 = Schema.Unknown.annotate({ description: 'The frequency band (RFRegion) value.' })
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
  JoinEuiFilters: Schema.optionalKey(JoinEuiFiltersSchema),
  NetIdFilters: Schema.optionalKey(NetIdFiltersSchema),
  SubBands: Schema.optionalKey(SubBandsSchema),
  Beaconing: Schema.optionalKey(
    (() => {
      const M0 = BeaconingSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Beaconing object information, which consists of the data rate and frequency parameters.',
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
  MaxEirp: Schema.optionalKey(
    (() => {
      const M0 = GatewayMaxEirpSchema
      const M1 = Schema.Unknown.annotate({ description: 'The MaxEIRP value.' })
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
  .annotate({ description: 'LoRaWANGateway object.' })
  .annotate({ identifier: 'LoRaWANGateway' })

export type LoRaWANGateway = Schema.Schema.Type<typeof LoRaWANGatewaySchema>

export const GetWirelessGatewayResponseSchema = Schema.Struct({
  Name: Schema.optionalKey(
    (() => {
      const M0 = WirelessGatewayNameSchema
      const M1 = Schema.Unknown.annotate({ description: 'The name of the resource.' })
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
  Id: Schema.optionalKey(
    (() => {
      const M0 = WirelessGatewayIdSchema
      const M1 = Schema.Unknown.annotate({ description: 'The ID of the wireless gateway.' })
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
  Description: Schema.optionalKey(
    (() => {
      const M0 = DescriptionSchema
      const M1 = Schema.Unknown.annotate({ description: 'The description of the resource.' })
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
  LoRaWAN: Schema.optionalKey(
    (() => {
      const M0 = LoRaWANGatewaySchema
      const M1 = Schema.Unknown.annotate({ description: 'Information about the wireless gateway.' })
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
  Arn: Schema.optionalKey(
    (() => {
      const M0 = WirelessGatewayArnSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The Amazon Resource Name of the resource.',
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
  ThingName: Schema.optionalKey(
    (() => {
      const M0 = ThingNameSchema
      const M1 = Schema.Unknown.annotate({
        description:
          "The name of the thing associated with the wireless gateway. The value is empty if a thing isn't associated with the gateway.",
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
  ThingArn: Schema.optionalKey(
    (() => {
      const M0 = ThingArnSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The ARN of the thing associated with the wireless gateway.',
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
}).annotate({ identifier: 'GetWirelessGatewayResponse' })

export type GetWirelessGatewayResponse = Schema.Schema.Type<typeof GetWirelessGatewayResponseSchema>

export const GetWirelessGatewayCertificateResponseSchema = Schema.Struct({
  IotCertificateId: Schema.optionalKey(
    (() => {
      const M0 = IotCertificateIdSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The ID of the certificate associated with the wireless gateway.',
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
  LoRaWANNetworkServerCertificateId: Schema.optionalKey(
    (() => {
      const M0 = IotCertificateIdSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The ID of the certificate that is associated with the wireless gateway and used for the LoRaWANNetworkServer endpoint.',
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
}).annotate({ identifier: 'GetWirelessGatewayCertificateResponse' })

export type GetWirelessGatewayCertificateResponse = Schema.Schema.Type<
  typeof GetWirelessGatewayCertificateResponseSchema
>

export const LoRaWANGatewayCurrentVersionSchema = Schema.Struct({
  CurrentVersion: Schema.optionalKey(
    (() => {
      const M0 = LoRaWANGatewayVersionSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The version of the gateways that should receive the update.',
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
  .annotate({ description: 'LoRaWANGatewayCurrentVersion object.' })
  .annotate({ identifier: 'LoRaWANGatewayCurrentVersion' })

export type LoRaWANGatewayCurrentVersion = Schema.Schema.Type<
  typeof LoRaWANGatewayCurrentVersionSchema
>

export const GetWirelessGatewayFirmwareInformationResponseSchema = Schema.Struct({
  LoRaWAN: Schema.optionalKey(
    (() => {
      const M0 = LoRaWANGatewayCurrentVersionSchema
      const M1 = Schema.Unknown.annotate({
        description: "Information about the wireless gateway's firmware.",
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
}).annotate({ identifier: 'GetWirelessGatewayFirmwareInformationResponse' })

export type GetWirelessGatewayFirmwareInformationResponse = Schema.Schema.Type<
  typeof GetWirelessGatewayFirmwareInformationResponseSchema
>

export const ConnectionStatusSchema = Schema.Literals(['Connected', 'Disconnected']).annotate({
  identifier: 'ConnectionStatus',
})

export type ConnectionStatus = Schema.Schema.Type<typeof ConnectionStatusSchema>

export const GetWirelessGatewayStatisticsResponseSchema = Schema.Struct({
  WirelessGatewayId: Schema.optionalKey(
    (() => {
      const M0 = WirelessGatewayIdSchema
      const M1 = Schema.Unknown.annotate({ description: 'The ID of the wireless gateway.' })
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
  LastUplinkReceivedAt: Schema.optionalKey(
    (() => {
      const M0 = ISODateTimeStringSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The date and time when the most recent uplink was received.',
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
  ConnectionStatus: Schema.optionalKey(
    (() => {
      const M0 = ConnectionStatusSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The connection status of the wireless gateway.',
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
}).annotate({ identifier: 'GetWirelessGatewayStatisticsResponse' })

export type GetWirelessGatewayStatisticsResponse = Schema.Schema.Type<
  typeof GetWirelessGatewayStatisticsResponseSchema
>

export const GetWirelessGatewayTaskResponseSchema = Schema.Struct({
  WirelessGatewayId: Schema.optionalKey(
    (() => {
      const M0 = WirelessGatewayIdSchema
      const M1 = Schema.Unknown.annotate({ description: 'The ID of the wireless gateway.' })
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
  WirelessGatewayTaskDefinitionId: Schema.optionalKey(
    (() => {
      const M0 = WirelessGatewayTaskDefinitionIdSchema
      const M1 = Schema.Unknown.annotate({ description: 'The ID of the WirelessGatewayTask.' })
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
  LastUplinkReceivedAt: Schema.optionalKey(
    (() => {
      const M0 = ISODateTimeStringSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The date and time when the most recent uplink was received.',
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
  TaskCreatedAt: Schema.optionalKey(
    (() => {
      const M0 = ISODateTimeStringSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The date and time when the task was created.',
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
  Status: Schema.optionalKey(
    (() => {
      const M0 = WirelessGatewayTaskStatusSchema
      const M1 = Schema.Unknown.annotate({ description: 'The status of the request.' })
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
}).annotate({ identifier: 'GetWirelessGatewayTaskResponse' })

export type GetWirelessGatewayTaskResponse = Schema.Schema.Type<
  typeof GetWirelessGatewayTaskResponseSchema
>

export const AutoCreateTasksSchema = Schema.Boolean.annotate({ identifier: 'AutoCreateTasks' })

export type AutoCreateTasks = Schema.Schema.Type<typeof AutoCreateTasksSchema>

export const WirelessGatewayTaskNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 2048, {
    expected: 'a string of at most 2048 characters',
  }),
).annotate({ identifier: 'WirelessGatewayTaskName' })

export type WirelessGatewayTaskName = Schema.Schema.Type<typeof WirelessGatewayTaskNameSchema>

export const UpdateWirelessGatewayTaskCreateSchema = Schema.Struct({
  UpdateDataSource: Schema.optionalKey(
    (() => {
      const M0 = UpdateDataSourceSchema
      const M1 = Schema.Unknown.annotate({ description: 'The link to the S3 bucket.' })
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
  UpdateDataRole: Schema.optionalKey(
    (() => {
      const M0 = UpdateDataSourceSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The IAM role used to read data from the S3 bucket.',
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
  LoRaWAN: Schema.optionalKey(
    (() => {
      const M0 = LoRaWANUpdateGatewayTaskCreateSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The properties that relate to the LoRaWAN wireless gateway.',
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
  .annotate({ description: 'UpdateWirelessGatewayTaskCreate object.' })
  .annotate({ identifier: 'UpdateWirelessGatewayTaskCreate' })

export type UpdateWirelessGatewayTaskCreate = Schema.Schema.Type<
  typeof UpdateWirelessGatewayTaskCreateSchema
>

export const GetWirelessGatewayTaskDefinitionResponseSchema = Schema.Struct({
  AutoCreateTasks: Schema.optionalKey(
    (() => {
      const M0 = AutoCreateTasksSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Whether to automatically create tasks using this task definition for all gateways with the specified current version. If <code>false</code>, the task must me created by calling <code>CreateWirelessGatewayTask</code>.',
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
  Name: Schema.optionalKey(
    (() => {
      const M0 = WirelessGatewayTaskNameSchema
      const M1 = Schema.Unknown.annotate({ description: 'The name of the resource.' })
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
  Update: Schema.optionalKey(
    (() => {
      const M0 = UpdateWirelessGatewayTaskCreateSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Information about the gateways to update.',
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
  Arn: Schema.optionalKey(
    (() => {
      const M0 = WirelessGatewayTaskDefinitionArnSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The Amazon Resource Name of the resource.',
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
}).annotate({ identifier: 'GetWirelessGatewayTaskDefinitionResponse' })

export type GetWirelessGatewayTaskDefinitionResponse = Schema.Schema.Type<
  typeof GetWirelessGatewayTaskDefinitionResponseSchema
>

export const NextTokenSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 4096, {
    expected: 'a string of at most 4096 characters',
  }),
).annotate({ identifier: 'NextToken' })

export type NextToken = Schema.Schema.Type<typeof NextTokenSchema>

export const DestinationsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    (() => {
      const M0 = DestinationArnSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The Amazon Resource Name of the resource.',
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
  Name: Schema.optionalKey(
    (() => {
      const M0 = DestinationNameSchema
      const M1 = Schema.Unknown.annotate({ description: 'The name of the resource.' })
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
  ExpressionType: Schema.optionalKey(
    (() => {
      const M0 = ExpressionTypeSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The type of value in <code>Expression</code>.',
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
  Expression: Schema.optionalKey(
    (() => {
      const M0 = ExpressionSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The rule name or topic rule to send messages to.',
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
  Description: Schema.optionalKey(
    (() => {
      const M0 = DescriptionSchema
      const M1 = Schema.Unknown.annotate({ description: 'The description of the resource.' })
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
  RoleArn: Schema.optionalKey(
    (() => {
      const M0 = RoleArnSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The ARN of the IAM Role that authorizes the destination.',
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
  .annotate({ description: 'Describes a destination.' })
  .annotate({ identifier: 'Destinations' })

export type Destinations = Schema.Schema.Type<typeof DestinationsSchema>

export const DestinationListSchema = Schema.Array(DestinationsSchema).annotate({
  identifier: 'DestinationList',
})

export type DestinationList = Schema.Schema.Type<typeof DestinationListSchema>

export const ListDestinationsResponseSchema = Schema.Struct({
  NextToken: Schema.optionalKey(
    (() => {
      const M0 = NextTokenSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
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
  DestinationList: Schema.optionalKey(
    (() => {
      const M0 = DestinationListSchema
      const M1 = Schema.Unknown.annotate({ description: 'The list of destinations.' })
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
}).annotate({ identifier: 'ListDestinationsResponse' })

export type ListDestinationsResponse = Schema.Schema.Type<typeof ListDestinationsResponseSchema>

export const DeviceProfileSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    (() => {
      const M0 = DeviceProfileArnSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The Amazon Resource Name of the resource.',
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
  Name: Schema.optionalKey(
    (() => {
      const M0 = DeviceProfileNameSchema
      const M1 = Schema.Unknown.annotate({ description: 'The name of the resource.' })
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
  Id: Schema.optionalKey(
    (() => {
      const M0 = DeviceProfileIdSchema
      const M1 = Schema.Unknown.annotate({ description: 'The ID of the device profile.' })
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
  .annotate({ description: 'Describes a device profile.' })
  .annotate({ identifier: 'DeviceProfile' })

export type DeviceProfile = Schema.Schema.Type<typeof DeviceProfileSchema>

export const DeviceProfileListSchema = Schema.Array(DeviceProfileSchema).annotate({
  identifier: 'DeviceProfileList',
})

export type DeviceProfileList = Schema.Schema.Type<typeof DeviceProfileListSchema>

export const ListDeviceProfilesResponseSchema = Schema.Struct({
  NextToken: Schema.optionalKey(
    (() => {
      const M0 = NextTokenSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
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
  DeviceProfileList: Schema.optionalKey(
    (() => {
      const M0 = DeviceProfileListSchema
      const M1 = Schema.Unknown.annotate({ description: 'The list of device profiles.' })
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
}).annotate({ identifier: 'ListDeviceProfilesResponse' })

export type ListDeviceProfilesResponse = Schema.Schema.Type<typeof ListDeviceProfilesResponseSchema>

export const OnboardStatusSchema = Schema.Literals([
  'INITIALIZED',
  'PENDING',
  'ONBOARDED',
  'FAILED',
]).annotate({ identifier: 'OnboardStatus' })

export type OnboardStatus = Schema.Schema.Type<typeof OnboardStatusSchema>

export const OnboardStatusReasonSchema = Schema.String.annotate({
  identifier: 'OnboardStatusReason',
})

export type OnboardStatusReason = Schema.Schema.Type<typeof OnboardStatusReasonSchema>

export const LastUpdateTimeSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({ identifier: 'LastUpdateTime' })

export type LastUpdateTime = Schema.Schema.Type<typeof LastUpdateTimeSchema>

export const ImportedSidewalkDeviceSchema = Schema.Struct({
  SidewalkManufacturingSn: Schema.optionalKey(
    (() => {
      const M0 = SidewalkManufacturingSnSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The Sidewalk manufacturing serial number (SMSN) of the Sidewalk device.',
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
  OnboardingStatus: Schema.optionalKey(
    (() => {
      const M0 = OnboardStatusSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The onboarding status of the Sidewalk device in the import task.',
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
  OnboardingStatusReason: Schema.optionalKey(
    (() => {
      const M0 = OnboardStatusReasonSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The reason for the onboarding status information for the Sidewalk device.',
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
  LastUpdateTime: Schema.optionalKey(
    (() => {
      const M0 = LastUpdateTimeSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The time at which the status information was last updated.',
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
  .annotate({
    description: 'Information about a Sidewalk device that has been added to an import task.',
  })
  .annotate({ identifier: 'ImportedSidewalkDevice' })

export type ImportedSidewalkDevice = Schema.Schema.Type<typeof ImportedSidewalkDeviceSchema>

export const ImportedWirelessDeviceSchema = Schema.Struct({
  Sidewalk: Schema.optionalKey(
    (() => {
      const M0 = ImportedSidewalkDeviceSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The Sidewalk-related information about a device that has been added to an import task.',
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
  .annotate({
    description: 'Information about a wireless device that has been added to an import task.',
  })
  .annotate({ identifier: 'ImportedWirelessDevice' })

export type ImportedWirelessDevice = Schema.Schema.Type<typeof ImportedWirelessDeviceSchema>

export const ImportedWirelessDeviceListSchema = Schema.Array(ImportedWirelessDeviceSchema).annotate(
  { identifier: 'ImportedWirelessDeviceList' },
)

export type ImportedWirelessDeviceList = Schema.Schema.Type<typeof ImportedWirelessDeviceListSchema>

export const ListDevicesForWirelessDeviceImportTaskResponseSchema = Schema.Struct({
  NextToken: Schema.optionalKey(
    (() => {
      const M0 = NextTokenSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The token to use to get the next set of results, or <code>null</code> if there are no additional results.',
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
  DestinationName: Schema.optionalKey(
    (() => {
      const M0 = DestinationNameSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The name of the Sidewalk destination that describes the IoT rule to route messages received from devices in an import task that are onboarded to AWS IoT Wireless.',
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
  ImportedWirelessDeviceList: Schema.optionalKey(
    (() => {
      const M0 = ImportedWirelessDeviceListSchema
      const M1 = Schema.Unknown.annotate({
        description: 'List of wireless devices in an import task and their onboarding status.',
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
}).annotate({ identifier: 'ListDevicesForWirelessDeviceImportTaskResponse' })

export type ListDevicesForWirelessDeviceImportTaskResponse = Schema.Schema.Type<
  typeof ListDevicesForWirelessDeviceImportTaskResponseSchema
>

export const IdentifierSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 256, {
    expected: 'a string of at most 256 characters',
  }),
).annotate({ identifier: 'Identifier' })

export type Identifier = Schema.Schema.Type<typeof IdentifierSchema>

export const IdentifierTypeSchema = Schema.Literals([
  'PartnerAccountId',
  'DevEui',
  'GatewayEui',
  'WirelessDeviceId',
  'WirelessGatewayId',
]).annotate({ identifier: 'IdentifierType' })

export type IdentifierType = Schema.Schema.Type<typeof IdentifierTypeSchema>

export const EventNotificationPartnerTypeSchema = Schema.Literal('Sidewalk').annotate({
  identifier: 'EventNotificationPartnerType',
})

export type EventNotificationPartnerType = Schema.Schema.Type<
  typeof EventNotificationPartnerTypeSchema
>

export const EventNotificationItemConfigurationsSchema = Schema.Struct({
  DeviceRegistrationState: Schema.optionalKey(
    (() => {
      const M0 = DeviceRegistrationStateEventConfigurationSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Device registration state event configuration for an event configuration item.',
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
  Proximity: Schema.optionalKey(
    (() => {
      const M0 = ProximityEventConfigurationSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Proximity event configuration for an event configuration item.',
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
  Join: Schema.optionalKey(
    (() => {
      const M0 = JoinEventConfigurationSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Join event configuration for an event configuration item.',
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
  ConnectionStatus: Schema.optionalKey(
    (() => {
      const M0 = ConnectionStatusEventConfigurationSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Connection status event configuration for an event configuration item.',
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
  MessageDeliveryStatus: Schema.optionalKey(
    (() => {
      const M0 = MessageDeliveryStatusEventConfigurationSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Message delivery status event configuration for an event configuration item.',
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
  .annotate({
    description: 'Object of all event configurations and the status of the event topics.',
  })
  .annotate({ identifier: 'EventNotificationItemConfigurations' })

export type EventNotificationItemConfigurations = Schema.Schema.Type<
  typeof EventNotificationItemConfigurationsSchema
>

export const EventConfigurationItemSchema = Schema.Struct({
  Identifier: Schema.optionalKey(
    (() => {
      const M0 = IdentifierSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Resource identifier opted in for event messaging.',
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
  IdentifierType: Schema.optionalKey(
    (() => {
      const M0 = IdentifierTypeSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Identifier type of the particular resource identifier for event configuration.',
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
  PartnerType: Schema.optionalKey(
    (() => {
      const M0 = EventNotificationPartnerTypeSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Partner type of the resource if the identifier type is PartnerAccountId.',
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
  Events: Schema.optionalKey(EventNotificationItemConfigurationsSchema),
})
  .annotate({ description: 'Event configuration object for a single resource.' })
  .annotate({ identifier: 'EventConfigurationItem' })

export type EventConfigurationItem = Schema.Schema.Type<typeof EventConfigurationItemSchema>

export const EventConfigurationsListSchema = Schema.Array(EventConfigurationItemSchema).annotate({
  identifier: 'EventConfigurationsList',
})

export type EventConfigurationsList = Schema.Schema.Type<typeof EventConfigurationsListSchema>

export const ListEventConfigurationsResponseSchema = Schema.Struct({
  NextToken: Schema.optionalKey(
    (() => {
      const M0 = NextTokenSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'To retrieve the next set of results, the <code>nextToken</code> value from a previous response; otherwise <b>null</b> to receive the first set of results.',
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
  EventConfigurationsList: Schema.optionalKey(
    (() => {
      const M0 = EventConfigurationsListSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Event configurations of all events for a single resource.',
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
}).annotate({ identifier: 'ListEventConfigurationsResponse' })

export type ListEventConfigurationsResponse = Schema.Schema.Type<
  typeof ListEventConfigurationsResponseSchema
>

export const FuotaTaskSchema = Schema.Struct({
  Id: Schema.optionalKey(FuotaTaskIdSchema),
  Arn: Schema.optionalKey(FuotaTaskArnSchema),
  Name: Schema.optionalKey(FuotaTaskNameSchema),
})
  .annotate({ description: 'A FUOTA task.' })
  .annotate({ identifier: 'FuotaTask' })

export type FuotaTask = Schema.Schema.Type<typeof FuotaTaskSchema>

export const FuotaTaskListSchema = Schema.Array(FuotaTaskSchema)
  .annotate({ description: 'Lists the FUOTA tasks registered to your AWS account.' })
  .annotate({ identifier: 'FuotaTaskList' })

export type FuotaTaskList = Schema.Schema.Type<typeof FuotaTaskListSchema>

export const ListFuotaTasksResponseSchema = Schema.Struct({
  NextToken: Schema.optionalKey(
    (() => {
      const M0 = NextTokenSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'To retrieve the next set of results, the <code>nextToken</code> value from a previous response; otherwise <b>null</b> to receive the first set of results.',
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
  FuotaTaskList: Schema.optionalKey(FuotaTaskListSchema),
}).annotate({ identifier: 'ListFuotaTasksResponse' })

export type ListFuotaTasksResponse = Schema.Schema.Type<typeof ListFuotaTasksResponseSchema>

export const MulticastGroupSchema = Schema.Struct({
  Id: Schema.optionalKey(MulticastGroupIdSchema),
  Arn: Schema.optionalKey(MulticastGroupArnSchema),
  Name: Schema.optionalKey(MulticastGroupNameSchema),
})
  .annotate({ description: 'A multicast group.' })
  .annotate({ identifier: 'MulticastGroup' })

export type MulticastGroup = Schema.Schema.Type<typeof MulticastGroupSchema>

export const MulticastGroupListSchema = Schema.Array(MulticastGroupSchema)
  .annotate({ description: 'List of multicast groups.' })
  .annotate({ identifier: 'MulticastGroupList' })

export type MulticastGroupList = Schema.Schema.Type<typeof MulticastGroupListSchema>

export const ListMulticastGroupsResponseSchema = Schema.Struct({
  NextToken: Schema.optionalKey(
    (() => {
      const M0 = NextTokenSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'To retrieve the next set of results, the <code>nextToken</code> value from a previous response; otherwise <b>null</b> to receive the first set of results.',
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
  MulticastGroupList: Schema.optionalKey(MulticastGroupListSchema),
}).annotate({ identifier: 'ListMulticastGroupsResponse' })

export type ListMulticastGroupsResponse = Schema.Schema.Type<
  typeof ListMulticastGroupsResponseSchema
>

export const MulticastGroupByFuotaTaskSchema = Schema.Struct({
  Id: Schema.optionalKey(MulticastGroupIdSchema),
})
  .annotate({ description: 'A multicast group that is associated with a FUOTA task.' })
  .annotate({ identifier: 'MulticastGroupByFuotaTask' })

export type MulticastGroupByFuotaTask = Schema.Schema.Type<typeof MulticastGroupByFuotaTaskSchema>

export const MulticastGroupListByFuotaTaskSchema = Schema.Array(MulticastGroupByFuotaTaskSchema)
  .annotate({ description: 'List of multicast groups associated with a FUOTA task.' })
  .annotate({ identifier: 'MulticastGroupListByFuotaTask' })

export type MulticastGroupListByFuotaTask = Schema.Schema.Type<
  typeof MulticastGroupListByFuotaTaskSchema
>

export const ListMulticastGroupsByFuotaTaskResponseSchema = Schema.Struct({
  NextToken: Schema.optionalKey(
    (() => {
      const M0 = NextTokenSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'To retrieve the next set of results, the <code>nextToken</code> value from a previous response; otherwise <b>null</b> to receive the first set of results.',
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
  MulticastGroupList: Schema.optionalKey(MulticastGroupListByFuotaTaskSchema),
}).annotate({ identifier: 'ListMulticastGroupsByFuotaTaskResponse' })

export type ListMulticastGroupsByFuotaTaskResponse = Schema.Schema.Type<
  typeof ListMulticastGroupsByFuotaTaskResponseSchema
>

export const NetworkAnalyzerConfigurationsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    (() => {
      const M0 = NetworkAnalyzerConfigurationArnSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The Amazon Resource Name of the new resource.',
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
  Name: Schema.optionalKey(NetworkAnalyzerConfigurationNameSchema),
})
  .annotate({ description: 'Network analyzer configurations.' })
  .annotate({ identifier: 'NetworkAnalyzerConfigurations' })

export type NetworkAnalyzerConfigurations = Schema.Schema.Type<
  typeof NetworkAnalyzerConfigurationsSchema
>

export const NetworkAnalyzerConfigurationListSchema = Schema.Array(
  NetworkAnalyzerConfigurationsSchema,
).annotate({ identifier: 'NetworkAnalyzerConfigurationList' })

export type NetworkAnalyzerConfigurationList = Schema.Schema.Type<
  typeof NetworkAnalyzerConfigurationListSchema
>

export const ListNetworkAnalyzerConfigurationsResponseSchema = Schema.Struct({
  NextToken: Schema.optionalKey(
    (() => {
      const M0 = NextTokenSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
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
  NetworkAnalyzerConfigurationList: Schema.optionalKey(
    (() => {
      const M0 = NetworkAnalyzerConfigurationListSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The list of network analyzer configurations.',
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
}).annotate({ identifier: 'ListNetworkAnalyzerConfigurationsResponse' })

export type ListNetworkAnalyzerConfigurationsResponse = Schema.Schema.Type<
  typeof ListNetworkAnalyzerConfigurationsResponseSchema
>

export const SidewalkAccountListSchema = Schema.Array(
  SidewalkAccountInfoWithFingerprintSchema,
).annotate({ identifier: 'SidewalkAccountList' })

export type SidewalkAccountList = Schema.Schema.Type<typeof SidewalkAccountListSchema>

export const ListPartnerAccountsResponseSchema = Schema.Struct({
  NextToken: Schema.optionalKey(
    (() => {
      const M0 = NextTokenSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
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
  Sidewalk: Schema.optionalKey(
    (() => {
      const M0 = SidewalkAccountListSchema
      const M1 = Schema.Unknown.annotate({ description: 'The Sidewalk account credentials.' })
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
}).annotate({ identifier: 'ListPartnerAccountsResponse' })

export type ListPartnerAccountsResponse = Schema.Schema.Type<
  typeof ListPartnerAccountsResponseSchema
>

export const PositionResourceIdentifierSchema = Schema.String.check(
  Schema.isPattern(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/),
).annotate({ identifier: 'PositionResourceIdentifier' })

export type PositionResourceIdentifier = Schema.Schema.Type<typeof PositionResourceIdentifierSchema>

export const PositionResourceTypeSchema = Schema.Literals([
  'WirelessDevice',
  'WirelessGateway',
]).annotate({ identifier: 'PositionResourceType' })

export type PositionResourceType = Schema.Schema.Type<typeof PositionResourceTypeSchema>

export const PositionConfigurationItemSchema = Schema.Struct({
  ResourceIdentifier: Schema.optionalKey(
    (() => {
      const M0 = PositionResourceIdentifierSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Resource identifier for the position configuration.',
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
  ResourceType: Schema.optionalKey(
    (() => {
      const M0 = PositionResourceTypeSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Resource type of the resource for the position configuration.',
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
  Solvers: Schema.optionalKey(
    (() => {
      const M0 = PositionSolverDetailsSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The details of the positioning solver object used to compute the location.',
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
  Destination: Schema.optionalKey(
    (() => {
      const M0 = DestinationNameSchema
      const M1 = Schema.Unknown.annotate({
        description:
          "The position data destination that describes the AWS IoT rule that processes the device's position data for use by AWS IoT Core for LoRaWAN.",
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
  .annotate({ description: 'The wrapper for a position configuration.' })
  .annotate({ identifier: 'PositionConfigurationItem' })

export type PositionConfigurationItem = Schema.Schema.Type<typeof PositionConfigurationItemSchema>

export const PositionConfigurationListSchema = Schema.Array(
  PositionConfigurationItemSchema,
).annotate({ identifier: 'PositionConfigurationList' })

export type PositionConfigurationList = Schema.Schema.Type<typeof PositionConfigurationListSchema>

export const ListPositionConfigurationsResponseSchema = Schema.Struct({
  PositionConfigurationList: Schema.optionalKey(
    (() => {
      const M0 = PositionConfigurationListSchema
      const M1 = Schema.Unknown.annotate({ description: 'A list of position configurations.' })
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
  NextToken: Schema.optionalKey(
    (() => {
      const M0 = NextTokenSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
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
  .annotate({ description: 'This operation is no longer supported.', jsonSchemaDeprecated: true })
  .annotate({ identifier: 'ListPositionConfigurationsResponse' })

export type ListPositionConfigurationsResponse = Schema.Schema.Type<
  typeof ListPositionConfigurationsResponseSchema
>

export const MessageIdSchema = Schema.String.annotate({ identifier: 'MessageId' })

export type MessageId = Schema.Schema.Type<typeof MessageIdSchema>

export const TransmitModeSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(1),
).annotate({ identifier: 'TransmitMode' })

export type TransmitMode = Schema.Schema.Type<typeof TransmitModeSchema>

export const DownlinkModeSchema = Schema.Literals([
  'SEQUENTIAL',
  'CONCURRENT',
  'USING_UPLINK_GATEWAY',
]).annotate({ identifier: 'DownlinkMode' })

export type DownlinkMode = Schema.Schema.Type<typeof DownlinkModeSchema>

export const DownlinkFrequencySchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(100000000),
  Schema.isLessThanOrEqualTo(1000000000),
).annotate({ identifier: 'DownlinkFrequency' })

export type DownlinkFrequency = Schema.Schema.Type<typeof DownlinkFrequencySchema>

export const GatewayListItemSchema = Schema.Struct({
  GatewayId: (() => {
    const M0 = WirelessGatewayIdSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'The ID of the wireless gateways that you want to add to the list of gateways when sending downlink messages.',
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
  DownlinkFrequency: (() => {
    const M0 = DownlinkFrequencySchema
    const M1 = Schema.Unknown.annotate({
      description:
        'The frequency to use for the gateways when sending a downlink message to the wireless device.',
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
  .annotate({
    description:
      'Gateway list item object that specifies the frequency and list of gateways for which the downlink message should be sent.',
  })
  .annotate({ identifier: 'GatewayListItem' })

export type GatewayListItem = Schema.Schema.Type<typeof GatewayListItemSchema>

export const GatewayListSchema = Schema.Array(GatewayListItemSchema).annotate({
  identifier: 'GatewayList',
})

export type GatewayList = Schema.Schema.Type<typeof GatewayListSchema>

export const TransmissionIntervalSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(604800),
).annotate({ identifier: 'TransmissionInterval' })

export type TransmissionInterval = Schema.Schema.Type<typeof TransmissionIntervalSchema>

export const ParticipatingGatewaysSchema = Schema.Struct({
  DownlinkMode: (() => {
    const M0 = DownlinkModeSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'Indicates whether to send the downlink message in sequential mode or concurrent mode, or to use only the chosen gateways from the previous uplink message transmission.',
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
  GatewayList: (() => {
    const M0 = GatewayListSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'The list of gateways that you want to use for sending the downlink data traffic.',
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
  TransmissionInterval: (() => {
    const M0 = TransmissionIntervalSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'The duration of time for which AWS IoT Core for LoRaWAN will wait before transmitting the payload to the next gateway.',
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
  .annotate({
    description:
      'Specify the list of gateways to which you want to send downlink data traffic when the wireless device is running in class B or class C mode.',
  })
  .annotate({ identifier: 'ParticipatingGateways' })

export type ParticipatingGateways = Schema.Schema.Type<typeof ParticipatingGatewaysSchema>

export const LoRaWANSendDataToDeviceSchema = Schema.Struct({
  FPort: Schema.optionalKey(FPortSchema),
  ParticipatingGateways: Schema.optionalKey(
    (() => {
      const M0 = ParticipatingGatewaysSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Choose the gateways that you want to use for the downlink data traffic when the wireless device is running in class B or class C mode.',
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
  .annotate({ description: 'LoRaWAN router info.' })
  .annotate({ identifier: 'LoRaWANSendDataToDevice' })

export type LoRaWANSendDataToDevice = Schema.Schema.Type<typeof LoRaWANSendDataToDeviceSchema>

export const DownlinkQueueMessageSchema = Schema.Struct({
  MessageId: Schema.optionalKey(
    (() => {
      const M0 = MessageIdSchema
      const M1 = Schema.Unknown.annotate({
        description:
          ' The message ID assigned by IoT Wireless to each downlink message, which helps identify the message.',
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
  TransmitMode: Schema.optionalKey(
    (() => {
      const M0 = TransmitModeSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The transmit mode to use for sending data to the wireless device. This can be <code>0</code> for UM (unacknowledge mode) or <code>1</code> for AM (acknowledge mode).',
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
  ReceivedAt: Schema.optionalKey(
    (() => {
      const M0 = ISODateTimeStringSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The time at which Iot Wireless received the downlink message.',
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
  LoRaWAN: Schema.optionalKey(LoRaWANSendDataToDeviceSchema),
})
  .annotate({ description: 'The message in the downlink queue.' })
  .annotate({ identifier: 'DownlinkQueueMessage' })

export type DownlinkQueueMessage = Schema.Schema.Type<typeof DownlinkQueueMessageSchema>

export const DownlinkQueueMessagesListSchema = Schema.Array(DownlinkQueueMessageSchema).annotate({
  identifier: 'DownlinkQueueMessagesList',
})

export type DownlinkQueueMessagesList = Schema.Schema.Type<typeof DownlinkQueueMessagesListSchema>

export const ListQueuedMessagesResponseSchema = Schema.Struct({
  NextToken: Schema.optionalKey(
    (() => {
      const M0 = NextTokenSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'To retrieve the next set of results, the <code>nextToken</code> value from a previous response; otherwise <b>null</b> to receive the first set of results.',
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
  DownlinkQueueMessagesList: Schema.optionalKey(
    (() => {
      const M0 = DownlinkQueueMessagesListSchema
      const M1 = Schema.Unknown.annotate({ description: 'The messages in the downlink queue.' })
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
}).annotate({ identifier: 'ListQueuedMessagesResponse' })

export type ListQueuedMessagesResponse = Schema.Schema.Type<typeof ListQueuedMessagesResponseSchema>

export const ServiceProfileSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    (() => {
      const M0 = ServiceProfileArnSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The Amazon Resource Name of the resource.',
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
  Name: Schema.optionalKey(
    (() => {
      const M0 = ServiceProfileNameSchema
      const M1 = Schema.Unknown.annotate({ description: 'The name of the resource.' })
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
  Id: Schema.optionalKey(
    (() => {
      const M0 = ServiceProfileIdSchema
      const M1 = Schema.Unknown.annotate({ description: 'The ID of the service profile.' })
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
  .annotate({ description: 'Information about a service profile.' })
  .annotate({ identifier: 'ServiceProfile' })

export type ServiceProfile = Schema.Schema.Type<typeof ServiceProfileSchema>

export const ServiceProfileListSchema = Schema.Array(ServiceProfileSchema).annotate({
  identifier: 'ServiceProfileList',
})

export type ServiceProfileList = Schema.Schema.Type<typeof ServiceProfileListSchema>

export const ListServiceProfilesResponseSchema = Schema.Struct({
  NextToken: Schema.optionalKey(
    (() => {
      const M0 = NextTokenSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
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
  ServiceProfileList: Schema.optionalKey(
    (() => {
      const M0 = ServiceProfileListSchema
      const M1 = Schema.Unknown.annotate({ description: 'The list of service profiles.' })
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
}).annotate({ identifier: 'ListServiceProfilesResponse' })

export type ListServiceProfilesResponse = Schema.Schema.Type<
  typeof ListServiceProfilesResponseSchema
>

export const TagListSchema = Schema.Array(TagSchema)
  .check(Schema.isMinLength(0), Schema.isMaxLength(200))
  .annotate({
    description:
      'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
  })
  .annotate({ identifier: 'TagList' })

export type TagList = Schema.Schema.Type<typeof TagListSchema>

export const ListTagsForResourceResponseSchema = Schema.Struct({
  Tags: Schema.optionalKey(
    (() => {
      const M0 = TagListSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The tags to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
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
}).annotate({ identifier: 'ListTagsForResourceResponse' })

export type ListTagsForResourceResponse = Schema.Schema.Type<
  typeof ListTagsForResourceResponseSchema
>

export const WirelessDeviceImportTaskSchema = Schema.Struct({
  Id: Schema.optionalKey(
    (() => {
      const M0 = ImportTaskIdSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The ID of the wireless device import task.',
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
  Arn: Schema.optionalKey(
    (() => {
      const M0 = ImportTaskArnSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The ARN (Amazon Resource Name) of the wireless device import task.',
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
  DestinationName: Schema.optionalKey(
    (() => {
      const M0 = DestinationNameSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The name of the Sidewalk destination that that describes the IoT rule to route messages from the device in the import task that will be onboarded to AWS IoT Wireless',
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
  Sidewalk: Schema.optionalKey(
    (() => {
      const M0 = SidewalkGetStartImportInfoSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The Sidewalk-related information of the wireless device import task.',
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
  CreationTime: Schema.optionalKey(
    (() => {
      const M0 = CreationTimeSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The time at which the import task was created.',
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
  Status: Schema.optionalKey(
    (() => {
      const M0 = ImportTaskStatusSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The status information of the wireless device import task.',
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
  StatusReason: Schema.optionalKey(
    (() => {
      const M0 = StatusReasonSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The reason that provides additional information about the import task status.',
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
  InitializedImportedDeviceCount: Schema.optionalKey(
    (() => {
      const M0 = ImportedWirelessDeviceCountSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The summary information of count of wireless devices that are waiting for the control log to be added to an import task.',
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
  PendingImportedDeviceCount: Schema.optionalKey(
    (() => {
      const M0 = ImportedWirelessDeviceCountSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The summary information of count of wireless devices in an import task that are waiting in the queue to be onboarded.',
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
  OnboardedImportedDeviceCount: Schema.optionalKey(
    (() => {
      const M0 = ImportedWirelessDeviceCountSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The summary information of count of wireless devices in an import task that have been onboarded to the import task.',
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
  FailedImportedDeviceCount: Schema.optionalKey(
    (() => {
      const M0 = ImportedWirelessDeviceCountSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The summary information of count of wireless devices in an import task that failed to onboarded to the import task.',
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
  .annotate({ description: 'Information about an import task for wireless devices.' })
  .annotate({ identifier: 'WirelessDeviceImportTask' })

export type WirelessDeviceImportTask = Schema.Schema.Type<typeof WirelessDeviceImportTaskSchema>

export const WirelessDeviceImportTaskListSchema = Schema.Array(
  WirelessDeviceImportTaskSchema,
).annotate({ identifier: 'WirelessDeviceImportTaskList' })

export type WirelessDeviceImportTaskList = Schema.Schema.Type<
  typeof WirelessDeviceImportTaskListSchema
>

export const ListWirelessDeviceImportTasksResponseSchema = Schema.Struct({
  NextToken: Schema.optionalKey(
    (() => {
      const M0 = NextTokenSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The token to use to get the next set of results, or <code>null</code> if there are no additional results.',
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
  WirelessDeviceImportTaskList: Schema.optionalKey(
    (() => {
      const M0 = WirelessDeviceImportTaskListSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'List of import tasks and summary information of onboarding status of devices in each import task.',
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
}).annotate({ identifier: 'ListWirelessDeviceImportTasksResponse' })

export type ListWirelessDeviceImportTasksResponse = Schema.Schema.Type<
  typeof ListWirelessDeviceImportTasksResponseSchema
>

export const LoRaWANListDeviceSchema = Schema.Struct({
  DevEui: Schema.optionalKey(
    (() => {
      const M0 = DevEuiSchema
      const M1 = Schema.Unknown.annotate({ description: 'The DevEUI value.' })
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
  .annotate({ description: 'LoRaWAN object for list functions.' })
  .annotate({ identifier: 'LoRaWANListDevice' })

export type LoRaWANListDevice = Schema.Schema.Type<typeof LoRaWANListDeviceSchema>

export const SidewalkListDeviceSchema = Schema.Struct({
  AmazonId: Schema.optionalKey(
    (() => {
      const M0 = AmazonIdSchema
      const M1 = Schema.Unknown.annotate({ description: 'The Sidewalk Amazon ID.' })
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
  SidewalkId: Schema.optionalKey(
    (() => {
      const M0 = SidewalkIdSchema
      const M1 = Schema.Unknown.annotate({ description: 'The sidewalk device identification.' })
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
  SidewalkManufacturingSn: Schema.optionalKey(
    (() => {
      const M0 = SidewalkManufacturingSnSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The Sidewalk manufacturing series number.',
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
  DeviceCertificates: Schema.optionalKey(
    (() => {
      const M0 = DeviceCertificateListSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The sidewalk device certificates for Ed25519 and P256r1.',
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
  DeviceProfileId: Schema.optionalKey(
    (() => {
      const M0 = DeviceProfileIdSchema
      const M1 = Schema.Unknown.annotate({ description: 'Sidewalk object used by list functions.' })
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
  Status: Schema.optionalKey(
    (() => {
      const M0 = WirelessDeviceSidewalkStatusSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The status of the Sidewalk devices, such as provisioned or registered.',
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
  .annotate({ description: 'Sidewalk object used by list functions.' })
  .annotate({ identifier: 'SidewalkListDevice' })

export type SidewalkListDevice = Schema.Schema.Type<typeof SidewalkListDeviceSchema>

export const FuotaDeviceStatusSchema = Schema.Literals([
  'Initial',
  'Package_Not_Supported',
  'FragAlgo_unsupported',
  'Not_enough_memory',
  'FragIndex_unsupported',
  'Wrong_descriptor',
  'SessionCnt_replay',
  'MissingFrag',
  'MemoryError',
  'MICError',
  'Successful',
])
  .annotate({ description: 'The status of a wireless device in a FUOTA task.' })
  .annotate({ identifier: 'FuotaDeviceStatus' })

export type FuotaDeviceStatus = Schema.Schema.Type<typeof FuotaDeviceStatusSchema>

export const MulticastDeviceStatusSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 256, {
    expected: 'a string of at most 256 characters',
  }),
).annotate({ identifier: 'MulticastDeviceStatus' })

export type MulticastDeviceStatus = Schema.Schema.Type<typeof MulticastDeviceStatusSchema>

export const McGroupIdSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(256),
)
  .annotate({ description: 'Id of the multicast group.' })
  .annotate({ identifier: 'McGroupId' })

export type McGroupId = Schema.Schema.Type<typeof McGroupIdSchema>

export const WirelessDeviceStatisticsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    (() => {
      const M0 = WirelessDeviceArnSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The Amazon Resource Name of the resource.',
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
  Id: Schema.optionalKey(
    (() => {
      const M0 = WirelessDeviceIdSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The ID of the wireless device reporting the data.',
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
  Type: Schema.optionalKey(
    (() => {
      const M0 = WirelessDeviceTypeSchema
      const M1 = Schema.Unknown.annotate({ description: 'The wireless device type.' })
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
  Name: Schema.optionalKey(
    (() => {
      const M0 = WirelessDeviceNameSchema
      const M1 = Schema.Unknown.annotate({ description: 'The name of the resource.' })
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
  DestinationName: Schema.optionalKey(
    (() => {
      const M0 = DestinationNameSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The name of the destination to which the device is assigned.',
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
  LastUplinkReceivedAt: Schema.optionalKey(
    (() => {
      const M0 = ISODateTimeStringSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The date and time when the most recent uplink was received.',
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
  LoRaWAN: Schema.optionalKey(
    (() => {
      const M0 = LoRaWANListDeviceSchema
      const M1 = Schema.Unknown.annotate({ description: 'LoRaWAN device info.' })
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
  Sidewalk: Schema.optionalKey(
    (() => {
      const M0 = SidewalkListDeviceSchema
      const M1 = Schema.Unknown.annotate({ description: 'The Sidewalk account credentials.' })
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
  FuotaDeviceStatus: Schema.optionalKey(FuotaDeviceStatusSchema),
  MulticastDeviceStatus: Schema.optionalKey(
    (() => {
      const M0 = MulticastDeviceStatusSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The status of the wireless device in the multicast group.',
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
  McGroupId: Schema.optionalKey(McGroupIdSchema),
})
  .annotate({ description: "Information about a wireless device's operation." })
  .annotate({ identifier: 'WirelessDeviceStatistics' })

export type WirelessDeviceStatistics = Schema.Schema.Type<typeof WirelessDeviceStatisticsSchema>

export const WirelessDeviceStatisticsListSchema = Schema.Array(
  WirelessDeviceStatisticsSchema,
).annotate({ identifier: 'WirelessDeviceStatisticsList' })

export type WirelessDeviceStatisticsList = Schema.Schema.Type<
  typeof WirelessDeviceStatisticsListSchema
>

export const ListWirelessDevicesResponseSchema = Schema.Struct({
  NextToken: Schema.optionalKey(
    (() => {
      const M0 = NextTokenSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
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
  WirelessDeviceList: Schema.optionalKey(
    (() => {
      const M0 = WirelessDeviceStatisticsListSchema
      const M1 = Schema.Unknown.annotate({ description: 'The ID of the wireless device.' })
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
}).annotate({ identifier: 'ListWirelessDevicesResponse' })

export type ListWirelessDevicesResponse = Schema.Schema.Type<
  typeof ListWirelessDevicesResponseSchema
>

export const LoRaWANUpdateGatewayTaskEntrySchema = Schema.Struct({
  CurrentVersion: Schema.optionalKey(
    (() => {
      const M0 = LoRaWANGatewayVersionSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The version of the gateways that should receive the update.',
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
  UpdateVersion: Schema.optionalKey(
    (() => {
      const M0 = LoRaWANGatewayVersionSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The firmware version to update the gateway to.',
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
  .annotate({ description: 'LoRaWANUpdateGatewayTaskEntry object.' })
  .annotate({ identifier: 'LoRaWANUpdateGatewayTaskEntry' })

export type LoRaWANUpdateGatewayTaskEntry = Schema.Schema.Type<
  typeof LoRaWANUpdateGatewayTaskEntrySchema
>

export const UpdateWirelessGatewayTaskEntrySchema = Schema.Struct({
  Id: Schema.optionalKey(
    (() => {
      const M0 = WirelessGatewayTaskDefinitionIdSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The ID of the new wireless gateway task entry.',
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
  LoRaWAN: Schema.optionalKey(
    (() => {
      const M0 = LoRaWANUpdateGatewayTaskEntrySchema
      const M1 = Schema.Unknown.annotate({
        description: 'The properties that relate to the LoRaWAN wireless gateway.',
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
  Arn: Schema.optionalKey(
    (() => {
      const M0 = WirelessGatewayTaskDefinitionArnSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The Amazon Resource Name of the resource.',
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
  .annotate({ description: 'UpdateWirelessGatewayTaskEntry object.' })
  .annotate({ identifier: 'UpdateWirelessGatewayTaskEntry' })

export type UpdateWirelessGatewayTaskEntry = Schema.Schema.Type<
  typeof UpdateWirelessGatewayTaskEntrySchema
>

export const WirelessGatewayTaskDefinitionListSchema = Schema.Array(
  UpdateWirelessGatewayTaskEntrySchema,
).annotate({ identifier: 'WirelessGatewayTaskDefinitionList' })

export type WirelessGatewayTaskDefinitionList = Schema.Schema.Type<
  typeof WirelessGatewayTaskDefinitionListSchema
>

export const ListWirelessGatewayTaskDefinitionsResponseSchema = Schema.Struct({
  NextToken: Schema.optionalKey(
    (() => {
      const M0 = NextTokenSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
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
  TaskDefinitions: Schema.optionalKey(
    (() => {
      const M0 = WirelessGatewayTaskDefinitionListSchema
      const M1 = Schema.Unknown.annotate({ description: 'The list of task definitions.' })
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
}).annotate({ identifier: 'ListWirelessGatewayTaskDefinitionsResponse' })

export type ListWirelessGatewayTaskDefinitionsResponse = Schema.Schema.Type<
  typeof ListWirelessGatewayTaskDefinitionsResponseSchema
>

export const WirelessGatewayStatisticsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    (() => {
      const M0 = WirelessGatewayArnSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The Amazon Resource Name of the resource.',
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
  Id: Schema.optionalKey(
    (() => {
      const M0 = WirelessGatewayIdSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The ID of the wireless gateway reporting the data.',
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
  Name: Schema.optionalKey(
    (() => {
      const M0 = WirelessGatewayNameSchema
      const M1 = Schema.Unknown.annotate({ description: 'The name of the resource.' })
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
  Description: Schema.optionalKey(
    (() => {
      const M0 = DescriptionSchema
      const M1 = Schema.Unknown.annotate({ description: 'The description of the resource.' })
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
  LoRaWAN: Schema.optionalKey(
    (() => {
      const M0 = LoRaWANGatewaySchema
      const M1 = Schema.Unknown.annotate({ description: 'LoRaWAN gateway info.' })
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
  LastUplinkReceivedAt: Schema.optionalKey(
    (() => {
      const M0 = ISODateTimeStringSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The date and time when the most recent uplink was received.',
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
  .annotate({ description: "Information about a wireless gateway's operation." })
  .annotate({ identifier: 'WirelessGatewayStatistics' })

export type WirelessGatewayStatistics = Schema.Schema.Type<typeof WirelessGatewayStatisticsSchema>

export const WirelessGatewayStatisticsListSchema = Schema.Array(
  WirelessGatewayStatisticsSchema,
).annotate({ identifier: 'WirelessGatewayStatisticsList' })

export type WirelessGatewayStatisticsList = Schema.Schema.Type<
  typeof WirelessGatewayStatisticsListSchema
>

export const ListWirelessGatewaysResponseSchema = Schema.Struct({
  NextToken: Schema.optionalKey(
    (() => {
      const M0 = NextTokenSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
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
  WirelessGatewayList: Schema.optionalKey(
    (() => {
      const M0 = WirelessGatewayStatisticsListSchema
      const M1 = Schema.Unknown.annotate({ description: 'The ID of the wireless gateway.' })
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
}).annotate({ identifier: 'ListWirelessGatewaysResponse' })

export type ListWirelessGatewaysResponse = Schema.Schema.Type<
  typeof ListWirelessGatewaysResponseSchema
>

export const PutPositionConfigurationResponseSchema = Schema.Struct({})
  .annotate({ description: 'This operation is no longer supported.', jsonSchemaDeprecated: true })
  .annotate({ identifier: 'PutPositionConfigurationResponse' })

export type PutPositionConfigurationResponse = Schema.Schema.Type<
  typeof PutPositionConfigurationResponseSchema
>

export const SemtechGnssConfigurationSchema = Schema.Struct({
  Status: (() => {
    const M0 = PositionConfigurationStatusSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The status indicating whether the solver is enabled.',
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
  Fec: (() => {
    const M0 = PositionConfigurationFecSchema
    const M1 = Schema.Unknown.annotate({
      description: 'Whether forward error correction is enabled.',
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
  .annotate({ description: 'Information about the Semtech GNSS solver configuration.' })
  .annotate({ identifier: 'SemtechGnssConfiguration' })

export type SemtechGnssConfiguration = Schema.Schema.Type<typeof SemtechGnssConfigurationSchema>

export const PutResourceLogLevelResponseSchema = Schema.Struct({}).annotate({
  identifier: 'PutResourceLogLevelResponse',
})

export type PutResourceLogLevelResponse = Schema.Schema.Type<
  typeof PutResourceLogLevelResponseSchema
>

export const ResetAllResourceLogLevelsResponseSchema = Schema.Struct({}).annotate({
  identifier: 'ResetAllResourceLogLevelsResponse',
})

export type ResetAllResourceLogLevelsResponse = Schema.Schema.Type<
  typeof ResetAllResourceLogLevelsResponseSchema
>

export const ResetResourceLogLevelResponseSchema = Schema.Struct({}).annotate({
  identifier: 'ResetResourceLogLevelResponse',
})

export type ResetResourceLogLevelResponse = Schema.Schema.Type<
  typeof ResetResourceLogLevelResponseSchema
>

export const MulticastGroupMessageIdSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 256, {
    expected: 'a string of at most 256 characters',
  }),
)
  .annotate({ description: 'ID of a multicast group message.' })
  .annotate({ identifier: 'MulticastGroupMessageId' })

export type MulticastGroupMessageId = Schema.Schema.Type<typeof MulticastGroupMessageIdSchema>

export const SendDataToMulticastGroupResponseSchema = Schema.Struct({
  MessageId: Schema.optionalKey(MulticastGroupMessageIdSchema),
}).annotate({ identifier: 'SendDataToMulticastGroupResponse' })

export type SendDataToMulticastGroupResponse = Schema.Schema.Type<
  typeof SendDataToMulticastGroupResponseSchema
>

export const LoRaWANMulticastMetadataSchema = Schema.Struct({
  FPort: Schema.optionalKey(FPortSchema),
})
  .annotate({ description: 'The metadata information of the LoRaWAN multicast group.' })
  .annotate({ identifier: 'LoRaWANMulticastMetadata' })

export type LoRaWANMulticastMetadata = Schema.Schema.Type<typeof LoRaWANMulticastMetadataSchema>

export const SendDataToWirelessDeviceResponseSchema = Schema.Struct({
  MessageId: Schema.optionalKey(
    (() => {
      const M0 = MessageIdSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The ID of the message sent to the wireless device.',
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
}).annotate({ identifier: 'SendDataToWirelessDeviceResponse' })

export type SendDataToWirelessDeviceResponse = Schema.Schema.Type<
  typeof SendDataToWirelessDeviceResponseSchema
>

export const SeqSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(16383),
).annotate({ identifier: 'Seq' })

export type Seq = Schema.Schema.Type<typeof SeqSchema>

export const MessageTypeSchema = Schema.Literals([
  'CUSTOM_COMMAND_ID_NOTIFY',
  'CUSTOM_COMMAND_ID_GET',
  'CUSTOM_COMMAND_ID_SET',
  'CUSTOM_COMMAND_ID_RESP',
])
  .annotate({
    description:
      'Sidewalk device message type. Default value is <code>CUSTOM_COMMAND_ID_NOTIFY</code>.',
  })
  .annotate({ identifier: 'MessageType' })

export type MessageType = Schema.Schema.Type<typeof MessageTypeSchema>

export const AckModeRetryDurationSecsSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(604800),
).annotate({ identifier: 'AckModeRetryDurationSecs' })

export type AckModeRetryDurationSecs = Schema.Schema.Type<typeof AckModeRetryDurationSecsSchema>

export const SidewalkSendDataToDeviceSchema = Schema.Struct({
  Seq: Schema.optionalKey(
    (() => {
      const M0 = SeqSchema
      const M1 = Schema.Unknown.annotate({ description: 'The sequence number.' })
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
  MessageType: Schema.optionalKey(MessageTypeSchema),
  AckModeRetryDurationSecs: Schema.optionalKey(
    (() => {
      const M0 = AckModeRetryDurationSecsSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The duration of time in seconds to retry sending the ACK.',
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
  .annotate({ description: 'Information about a Sidewalk router.' })
  .annotate({ identifier: 'SidewalkSendDataToDevice' })

export type SidewalkSendDataToDevice = Schema.Schema.Type<typeof SidewalkSendDataToDeviceSchema>

export const StartBulkAssociateWirelessDeviceWithMulticastGroupResponseSchema = Schema.Struct(
  {},
).annotate({ identifier: 'StartBulkAssociateWirelessDeviceWithMulticastGroupResponse' })

export type StartBulkAssociateWirelessDeviceWithMulticastGroupResponse = Schema.Schema.Type<
  typeof StartBulkAssociateWirelessDeviceWithMulticastGroupResponseSchema
>

export const StartBulkDisassociateWirelessDeviceFromMulticastGroupResponseSchema = Schema.Struct(
  {},
).annotate({ identifier: 'StartBulkDisassociateWirelessDeviceFromMulticastGroupResponse' })

export type StartBulkDisassociateWirelessDeviceFromMulticastGroupResponse = Schema.Schema.Type<
  typeof StartBulkDisassociateWirelessDeviceFromMulticastGroupResponseSchema
>

export const StartFuotaTaskResponseSchema = Schema.Struct({}).annotate({
  identifier: 'StartFuotaTaskResponse',
})

export type StartFuotaTaskResponse = Schema.Schema.Type<typeof StartFuotaTaskResponseSchema>

export const StartMulticastGroupSessionResponseSchema = Schema.Struct({}).annotate({
  identifier: 'StartMulticastGroupSessionResponse',
})

export type StartMulticastGroupSessionResponse = Schema.Schema.Type<
  typeof StartMulticastGroupSessionResponseSchema
>

export const StartSingleWirelessDeviceImportTaskResponseSchema = Schema.Struct({
  Id: Schema.optionalKey(
    (() => {
      const M0 = ImportTaskIdSchema
      const M1 = Schema.Unknown.annotate({ description: 'The import task ID.' })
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
  Arn: Schema.optionalKey(
    (() => {
      const M0 = ImportTaskArnSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The ARN (Amazon Resource Name) of the import task.',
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
}).annotate({ identifier: 'StartSingleWirelessDeviceImportTaskResponse' })

export type StartSingleWirelessDeviceImportTaskResponse = Schema.Schema.Type<
  typeof StartSingleWirelessDeviceImportTaskResponseSchema
>

export const StartWirelessDeviceImportTaskResponseSchema = Schema.Struct({
  Id: Schema.optionalKey(
    (() => {
      const M0 = ImportTaskIdSchema
      const M1 = Schema.Unknown.annotate({ description: 'The import task ID.' })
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
  Arn: Schema.optionalKey(
    (() => {
      const M0 = ImportTaskArnSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The ARN (Amazon Resource Name) of the import task.',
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
}).annotate({ identifier: 'StartWirelessDeviceImportTaskResponse' })

export type StartWirelessDeviceImportTaskResponse = Schema.Schema.Type<
  typeof StartWirelessDeviceImportTaskResponseSchema
>

export const TagResourceResponseSchema = Schema.Struct({}).annotate({
  identifier: 'TagResourceResponse',
})

export type TagResourceResponse = Schema.Schema.Type<typeof TagResourceResponseSchema>

export const TooManyTagsExceptionSchema = Schema.Unknown.annotate({
  identifier: 'TooManyTagsException',
})

export type TooManyTagsException = Schema.Schema.Type<typeof TooManyTagsExceptionSchema>

export const ResultSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 2048, {
    expected: 'a string of at most 2048 characters',
  }),
).annotate({ identifier: 'Result' })

export type Result = Schema.Schema.Type<typeof ResultSchema>

export const TestWirelessDeviceResponseSchema = Schema.Struct({
  Result: Schema.optionalKey(
    (() => {
      const M0 = ResultSchema
      const M1 = Schema.Unknown.annotate({ description: 'The result returned by the test.' })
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
}).annotate({ identifier: 'TestWirelessDeviceResponse' })

export type TestWirelessDeviceResponse = Schema.Schema.Type<typeof TestWirelessDeviceResponseSchema>

export const UntagResourceResponseSchema = Schema.Struct({}).annotate({
  identifier: 'UntagResourceResponse',
})

export type UntagResourceResponse = Schema.Schema.Type<typeof UntagResourceResponseSchema>

export const UpdateDestinationResponseSchema = Schema.Struct({}).annotate({
  identifier: 'UpdateDestinationResponse',
})

export type UpdateDestinationResponse = Schema.Schema.Type<typeof UpdateDestinationResponseSchema>

export const UpdateEventConfigurationByResourceTypesResponseSchema = Schema.Struct({}).annotate({
  identifier: 'UpdateEventConfigurationByResourceTypesResponse',
})

export type UpdateEventConfigurationByResourceTypesResponse = Schema.Schema.Type<
  typeof UpdateEventConfigurationByResourceTypesResponseSchema
>

export const UpdateFuotaTaskResponseSchema = Schema.Struct({}).annotate({
  identifier: 'UpdateFuotaTaskResponse',
})

export type UpdateFuotaTaskResponse = Schema.Schema.Type<typeof UpdateFuotaTaskResponseSchema>

export const UpdateLogLevelsByResourceTypesResponseSchema = Schema.Struct({}).annotate({
  identifier: 'UpdateLogLevelsByResourceTypesResponse',
})

export type UpdateLogLevelsByResourceTypesResponse = Schema.Schema.Type<
  typeof UpdateLogLevelsByResourceTypesResponseSchema
>

export const UpdateMulticastGroupResponseSchema = Schema.Struct({}).annotate({
  identifier: 'UpdateMulticastGroupResponse',
})

export type UpdateMulticastGroupResponse = Schema.Schema.Type<
  typeof UpdateMulticastGroupResponseSchema
>

export const UpdateNetworkAnalyzerConfigurationResponseSchema = Schema.Struct({}).annotate({
  identifier: 'UpdateNetworkAnalyzerConfigurationResponse',
})

export type UpdateNetworkAnalyzerConfigurationResponse = Schema.Schema.Type<
  typeof UpdateNetworkAnalyzerConfigurationResponseSchema
>

export const UpdatePartnerAccountResponseSchema = Schema.Struct({}).annotate({
  identifier: 'UpdatePartnerAccountResponse',
})

export type UpdatePartnerAccountResponse = Schema.Schema.Type<
  typeof UpdatePartnerAccountResponseSchema
>

export const UpdatePositionResponseSchema = Schema.Struct({})
  .annotate({ description: 'This operation is no longer supported.', jsonSchemaDeprecated: true })
  .annotate({ identifier: 'UpdatePositionResponse' })

export type UpdatePositionResponse = Schema.Schema.Type<typeof UpdatePositionResponseSchema>

export const UpdateResourceEventConfigurationResponseSchema = Schema.Struct({}).annotate({
  identifier: 'UpdateResourceEventConfigurationResponse',
})

export type UpdateResourceEventConfigurationResponse = Schema.Schema.Type<
  typeof UpdateResourceEventConfigurationResponseSchema
>

export const UpdateResourcePositionResponseSchema = Schema.Struct({}).annotate({
  identifier: 'UpdateResourcePositionResponse',
})

export type UpdateResourcePositionResponse = Schema.Schema.Type<
  typeof UpdateResourcePositionResponseSchema
>

export const UpdateWirelessDeviceResponseSchema = Schema.Struct({}).annotate({
  identifier: 'UpdateWirelessDeviceResponse',
})

export type UpdateWirelessDeviceResponse = Schema.Schema.Type<
  typeof UpdateWirelessDeviceResponseSchema
>

export const UpdateAbpV11Schema = Schema.Struct({
  FCntStart: Schema.optionalKey(
    (() => {
      const M0 = FCntStartSchema
      const M1 = Schema.Unknown.annotate({ description: 'The FCnt init value.' })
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
  .annotate({ description: 'ABP device object for LoRaWAN specification v1.1' })
  .annotate({ identifier: 'UpdateAbpV1_1' })

export type UpdateAbpV11 = Schema.Schema.Type<typeof UpdateAbpV11Schema>

export const UpdateAbpV10XSchema = Schema.Struct({
  FCntStart: Schema.optionalKey(
    (() => {
      const M0 = FCntStartSchema
      const M1 = Schema.Unknown.annotate({ description: 'The FCnt init value.' })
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
  .annotate({ description: 'ABP device object for LoRaWAN specification v1.0.x' })
  .annotate({ identifier: 'UpdateAbpV1_0_x' })

export type UpdateAbpV10X = Schema.Schema.Type<typeof UpdateAbpV10XSchema>

export const UpdateFPortsSchema = Schema.Struct({
  Positioning: Schema.optionalKey(
    (() => {
      const M0 = PositioningSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Positioning FPorts for the ClockSync, Stream, and GNSS functions.',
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
  Applications: Schema.optionalKey(
    (() => {
      const M0 = ApplicationsSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'LoRaWAN application, which can be used for geolocation by activating positioning.',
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
  .annotate({ description: 'Object for updating the FPorts information.' })
  .annotate({ identifier: 'UpdateFPorts' })

export type UpdateFPorts = Schema.Schema.Type<typeof UpdateFPortsSchema>

export const UpdateWirelessDeviceImportTaskResponseSchema = Schema.Struct({}).annotate({
  identifier: 'UpdateWirelessDeviceImportTaskResponse',
})

export type UpdateWirelessDeviceImportTaskResponse = Schema.Schema.Type<
  typeof UpdateWirelessDeviceImportTaskResponseSchema
>

export const UpdateWirelessGatewayResponseSchema = Schema.Struct({}).annotate({
  identifier: 'UpdateWirelessGatewayResponse',
})

export type UpdateWirelessGatewayResponse = Schema.Schema.Type<
  typeof UpdateWirelessGatewayResponseSchema
>

export const AmazonResourceNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 1011, {
    expected: 'a string of at most 1011 characters',
  }),
).annotate({ identifier: 'AmazonResourceName' })

export type AmazonResourceName = Schema.Schema.Type<typeof AmazonResourceNameSchema>

export const ClientRequestTokenSchema = Schema.String.check(
  Schema.isPattern(/^[a-zA-Z0-9-_]+$/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 64, {
    expected: 'a string of at most 64 characters',
  }),
)
  .annotate({
    description:
      'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
  })
  .annotate({ identifier: 'ClientRequestToken' })

export type ClientRequestToken = Schema.Schema.Type<typeof ClientRequestTokenSchema>

export const AssociateAwsAccountWithPartnerAccountRequestSchema = Schema.Struct({
  Sidewalk: (() => {
    const M0 = SidewalkAccountInfoSchema
    const M1 = Schema.Unknown.annotate({ description: 'The Sidewalk account credentials.' })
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
  ClientRequestToken: Schema.optionalKey(
    (() => {
      const M0 = ClientRequestTokenSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request. ',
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
  Tags: Schema.optionalKey(
    (() => {
      const M0 = TagListSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The tags to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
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
}).annotate({ identifier: 'AssociateAwsAccountWithPartnerAccountRequest' })

export type AssociateAwsAccountWithPartnerAccountRequest = Schema.Schema.Type<
  typeof AssociateAwsAccountWithPartnerAccountRequestSchema
>

export const AssociateMulticastGroupWithFuotaTaskRequestSchema = Schema.Struct({
  MulticastGroupId: MulticastGroupIdSchema,
}).annotate({ identifier: 'AssociateMulticastGroupWithFuotaTaskRequest' })

export type AssociateMulticastGroupWithFuotaTaskRequest = Schema.Schema.Type<
  typeof AssociateMulticastGroupWithFuotaTaskRequestSchema
>

export const AssociateWirelessDeviceWithFuotaTaskRequestSchema = Schema.Struct({
  WirelessDeviceId: WirelessDeviceIdSchema,
}).annotate({ identifier: 'AssociateWirelessDeviceWithFuotaTaskRequest' })

export type AssociateWirelessDeviceWithFuotaTaskRequest = Schema.Schema.Type<
  typeof AssociateWirelessDeviceWithFuotaTaskRequestSchema
>

export const AssociateWirelessDeviceWithMulticastGroupRequestSchema = Schema.Struct({
  WirelessDeviceId: WirelessDeviceIdSchema,
}).annotate({ identifier: 'AssociateWirelessDeviceWithMulticastGroupRequest' })

export type AssociateWirelessDeviceWithMulticastGroupRequest = Schema.Schema.Type<
  typeof AssociateWirelessDeviceWithMulticastGroupRequestSchema
>

export const AssociateWirelessDeviceWithThingRequestSchema = Schema.Struct({
  ThingArn: (() => {
    const M0 = ThingArnSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The ARN of the thing to associate with the wireless device.',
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
}).annotate({ identifier: 'AssociateWirelessDeviceWithThingRequest' })

export type AssociateWirelessDeviceWithThingRequest = Schema.Schema.Type<
  typeof AssociateWirelessDeviceWithThingRequestSchema
>

export const AssociateWirelessGatewayWithCertificateRequestSchema = Schema.Struct({
  IotCertificateId: (() => {
    const M0 = IotCertificateIdSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The ID of the certificate to associate with the wireless gateway.',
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
}).annotate({ identifier: 'AssociateWirelessGatewayWithCertificateRequest' })

export type AssociateWirelessGatewayWithCertificateRequest = Schema.Schema.Type<
  typeof AssociateWirelessGatewayWithCertificateRequestSchema
>

export const AssociateWirelessGatewayWithThingRequestSchema = Schema.Struct({
  ThingArn: (() => {
    const M0 = ThingArnSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The ARN of the thing to associate with the wireless gateway.',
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
}).annotate({ identifier: 'AssociateWirelessGatewayWithThingRequest' })

export type AssociateWirelessGatewayWithThingRequest = Schema.Schema.Type<
  typeof AssociateWirelessGatewayWithThingRequestSchema
>

export const CancelMulticastGroupSessionRequestSchema = Schema.Struct({}).annotate({
  identifier: 'CancelMulticastGroupSessionRequest',
})

export type CancelMulticastGroupSessionRequest = Schema.Schema.Type<
  typeof CancelMulticastGroupSessionRequestSchema
>

export const CellTowersSchema = Schema.Struct({
  Gsm: Schema.optionalKey(
    (() => {
      const M0 = GsmListSchema
      const M1 = Schema.Unknown.annotate({ description: 'GSM object information.' })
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
  Wcdma: Schema.optionalKey(
    (() => {
      const M0 = WcdmaListSchema
      const M1 = Schema.Unknown.annotate({ description: 'WCDMA object information.' })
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
  Tdscdma: Schema.optionalKey(
    (() => {
      const M0 = TdscdmaListSchema
      const M1 = Schema.Unknown.annotate({ description: 'TD-SCDMA object information.' })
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
  Lte: Schema.optionalKey(
    (() => {
      const M0 = LteListSchema
      const M1 = Schema.Unknown.annotate({ description: 'LTE object information.' })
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
  Cdma: Schema.optionalKey(
    (() => {
      const M0 = CdmaListSchema
      const M1 = Schema.Unknown.annotate({ description: 'CDMA object information.' })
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
  .annotate({ description: 'The cell towers that were used to perform the measurements.' })
  .annotate({ identifier: 'CellTowers' })

export type CellTowers = Schema.Schema.Type<typeof CellTowersSchema>

export const CreateDestinationRequestSchema = Schema.Struct({
  Name: (() => {
    const M0 = DestinationNameSchema
    const M1 = Schema.Unknown.annotate({ description: 'The name of the new resource.' })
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
  ExpressionType: (() => {
    const M0 = ExpressionTypeSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The type of value in <code>Expression</code>.',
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
  Expression: (() => {
    const M0 = ExpressionSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The rule name or topic rule to send messages to.',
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
  Description: Schema.optionalKey(
    (() => {
      const M0 = DescriptionSchema
      const M1 = Schema.Unknown.annotate({ description: 'The description of the new resource.' })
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
  RoleArn: (() => {
    const M0 = RoleArnSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The ARN of the IAM Role that authorizes the destination.',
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
  Tags: Schema.optionalKey(
    (() => {
      const M0 = TagListSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The tags to attach to the new destination. Tags are metadata that you can use to manage a resource.',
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
  ClientRequestToken: Schema.optionalKey(
    (() => {
      const M0 = ClientRequestTokenSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request. ',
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
}).annotate({ identifier: 'CreateDestinationRequest' })

export type CreateDestinationRequest = Schema.Schema.Type<typeof CreateDestinationRequestSchema>

export const SidewalkCreateDeviceProfileSchema = Schema.Struct({})
  .annotate({ description: 'Sidewalk object for creating a device profile.' })
  .annotate({ identifier: 'SidewalkCreateDeviceProfile' })

export type SidewalkCreateDeviceProfile = Schema.Schema.Type<
  typeof SidewalkCreateDeviceProfileSchema
>

export const CreateDeviceProfileRequestSchema = Schema.Struct({
  Name: Schema.optionalKey(
    (() => {
      const M0 = DeviceProfileNameSchema
      const M1 = Schema.Unknown.annotate({ description: 'The name of the new resource.' })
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
  LoRaWAN: Schema.optionalKey(
    (() => {
      const M0 = LoRaWANDeviceProfileSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The device profile information to use to create the device profile.',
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
  Tags: Schema.optionalKey(
    (() => {
      const M0 = TagListSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The tags to attach to the new device profile. Tags are metadata that you can use to manage a resource.',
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
  ClientRequestToken: Schema.optionalKey(
    (() => {
      const M0 = ClientRequestTokenSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request. ',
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
  Sidewalk: Schema.optionalKey(
    (() => {
      const M0 = SidewalkCreateDeviceProfileSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The Sidewalk-related information for creating the Sidewalk device profile.',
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
}).annotate({ identifier: 'CreateDeviceProfileRequest' })

export type CreateDeviceProfileRequest = Schema.Schema.Type<typeof CreateDeviceProfileRequestSchema>

export const LoRaWANFuotaTaskSchema = Schema.Struct({
  RfRegion: Schema.optionalKey(SupportedRfRegionSchema),
})
  .annotate({ description: 'The LoRaWAN information used with a FUOTA task.' })
  .annotate({ identifier: 'LoRaWANFuotaTask' })

export type LoRaWANFuotaTask = Schema.Schema.Type<typeof LoRaWANFuotaTaskSchema>

export const CreateFuotaTaskRequestSchema = Schema.Struct({
  Name: Schema.optionalKey(FuotaTaskNameSchema),
  Description: Schema.optionalKey(DescriptionSchema),
  ClientRequestToken: Schema.optionalKey(ClientRequestTokenSchema),
  LoRaWAN: Schema.optionalKey(LoRaWANFuotaTaskSchema),
  FirmwareUpdateImage: FirmwareUpdateImageSchema,
  FirmwareUpdateRole: FirmwareUpdateRoleSchema,
  Tags: Schema.optionalKey(TagListSchema),
  RedundancyPercent: Schema.optionalKey(RedundancyPercentSchema),
  FragmentSizeBytes: Schema.optionalKey(FragmentSizeBytesSchema),
  FragmentIntervalMS: Schema.optionalKey(FragmentIntervalMSSchema),
}).annotate({ identifier: 'CreateFuotaTaskRequest' })

export type CreateFuotaTaskRequest = Schema.Schema.Type<typeof CreateFuotaTaskRequestSchema>

export const LoRaWANMulticastSchema = Schema.Struct({
  RfRegion: Schema.optionalKey(SupportedRfRegionSchema),
  DlClass: Schema.optionalKey(DlClassSchema),
})
  .annotate({ description: 'The LoRaWAN information that is to be used with the multicast group.' })
  .annotate({ identifier: 'LoRaWANMulticast' })

export type LoRaWANMulticast = Schema.Schema.Type<typeof LoRaWANMulticastSchema>

export const CreateMulticastGroupRequestSchema = Schema.Struct({
  Name: Schema.optionalKey(MulticastGroupNameSchema),
  Description: Schema.optionalKey(
    (() => {
      const M0 = DescriptionSchema
      const M1 = Schema.Unknown.annotate({ description: 'The description of the multicast group.' })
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
  ClientRequestToken: Schema.optionalKey(
    (() => {
      const M0 = ClientRequestTokenSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request. ',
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
  LoRaWAN: LoRaWANMulticastSchema,
  Tags: Schema.optionalKey(TagListSchema),
}).annotate({ identifier: 'CreateMulticastGroupRequest' })

export type CreateMulticastGroupRequest = Schema.Schema.Type<
  typeof CreateMulticastGroupRequestSchema
>

export const CreateNetworkAnalyzerConfigurationRequestSchema = Schema.Struct({
  Name: NetworkAnalyzerConfigurationNameSchema,
  TraceContent: Schema.optionalKey(TraceContentSchema),
  WirelessDevices: Schema.optionalKey(
    (() => {
      const M0 = WirelessDeviceListSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Wireless device resources to add to the network analyzer configuration. Provide the <code>WirelessDeviceId</code> of the resource to add in the input array.',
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
  WirelessGateways: Schema.optionalKey(
    (() => {
      const M0 = WirelessGatewayListSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Wireless gateway resources to add to the network analyzer configuration. Provide the <code>WirelessGatewayId</code> of the resource to add in the input array.',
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
  Description: Schema.optionalKey(DescriptionSchema),
  Tags: Schema.optionalKey(TagListSchema),
  ClientRequestToken: Schema.optionalKey(ClientRequestTokenSchema),
}).annotate({ identifier: 'CreateNetworkAnalyzerConfigurationRequest' })

export type CreateNetworkAnalyzerConfigurationRequest = Schema.Schema.Type<
  typeof CreateNetworkAnalyzerConfigurationRequestSchema
>

export const LoRaWANServiceProfileSchema = Schema.Struct({
  AddGwMetadata: Schema.optionalKey(
    (() => {
      const M0 = AddGwMetadataSchema
      const M1 = Schema.Unknown.annotate({ description: 'The AddGWMetaData value.' })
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
  DrMin: Schema.optionalKey(
    (() => {
      const M0 = DrMinBoxSchema
      const M1 = Schema.Unknown.annotate({ description: 'The DrMin value.' })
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
  DrMax: Schema.optionalKey(
    (() => {
      const M0 = DrMaxBoxSchema
      const M1 = Schema.Unknown.annotate({ description: 'The DrMax value.' })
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
  PrAllowed: Schema.optionalKey(
    (() => {
      const M0 = PrAllowedSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The PRAllowed value that describes whether passive roaming is allowed.',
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
  RaAllowed: Schema.optionalKey(
    (() => {
      const M0 = RaAllowedSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The RAAllowed value that describes whether roaming activation is allowed.',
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
  .annotate({ description: 'LoRaWANServiceProfile object.' })
  .annotate({ identifier: 'LoRaWANServiceProfile' })

export type LoRaWANServiceProfile = Schema.Schema.Type<typeof LoRaWANServiceProfileSchema>

export const CreateServiceProfileRequestSchema = Schema.Struct({
  Name: Schema.optionalKey(
    (() => {
      const M0 = ServiceProfileNameSchema
      const M1 = Schema.Unknown.annotate({ description: 'The name of the new resource.' })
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
  LoRaWAN: Schema.optionalKey(
    (() => {
      const M0 = LoRaWANServiceProfileSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The service profile information to use to create the service profile.',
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
  Tags: Schema.optionalKey(
    (() => {
      const M0 = TagListSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The tags to attach to the new service profile. Tags are metadata that you can use to manage a resource.',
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
  ClientRequestToken: Schema.optionalKey(
    (() => {
      const M0 = ClientRequestTokenSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request. ',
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
}).annotate({ identifier: 'CreateServiceProfileRequest' })

export type CreateServiceProfileRequest = Schema.Schema.Type<
  typeof CreateServiceProfileRequestSchema
>

export const SidewalkCreateWirelessDeviceSchema = Schema.Struct({
  DeviceProfileId: Schema.optionalKey(
    (() => {
      const M0 = DeviceProfileIdSchema
      const M1 = Schema.Unknown.annotate({ description: 'The ID of the Sidewalk device profile.' })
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
  .annotate({ description: 'Sidewalk object for creating a wireless device.' })
  .annotate({ identifier: 'SidewalkCreateWirelessDevice' })

export type SidewalkCreateWirelessDevice = Schema.Schema.Type<
  typeof SidewalkCreateWirelessDeviceSchema
>

export const CreateWirelessDeviceRequestSchema = Schema.Struct({
  Type: (() => {
    const M0 = WirelessDeviceTypeSchema
    const M1 = Schema.Unknown.annotate({ description: 'The wireless device type.' })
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
  Name: Schema.optionalKey(
    (() => {
      const M0 = WirelessDeviceNameSchema
      const M1 = Schema.Unknown.annotate({ description: 'The name of the new resource.' })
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
  Description: Schema.optionalKey(
    (() => {
      const M0 = DescriptionSchema
      const M1 = Schema.Unknown.annotate({ description: 'The description of the new resource.' })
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
  DestinationName: (() => {
    const M0 = DestinationNameSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The name of the destination to assign to the new wireless device.',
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
  ClientRequestToken: Schema.optionalKey(
    (() => {
      const M0 = ClientRequestTokenSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request. ',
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
  LoRaWAN: Schema.optionalKey(
    (() => {
      const M0 = LoRaWANDeviceSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The device configuration information to use to create the wireless device.',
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
  Tags: Schema.optionalKey(
    (() => {
      const M0 = TagListSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The tags to attach to the new wireless device. Tags are metadata that you can use to manage a resource.',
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
  Positioning: Schema.optionalKey(
    (() => {
      const M0 = PositioningConfigStatusSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'FPort values for the GNSS, stream, and ClockSync functions of the positioning information.',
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
  Sidewalk: Schema.optionalKey(
    (() => {
      const M0 = SidewalkCreateWirelessDeviceSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The device configuration information to use to create the Sidewalk device.',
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
}).annotate({ identifier: 'CreateWirelessDeviceRequest' })

export type CreateWirelessDeviceRequest = Schema.Schema.Type<
  typeof CreateWirelessDeviceRequestSchema
>

export const CreateWirelessGatewayRequestSchema = Schema.Struct({
  Name: Schema.optionalKey(
    (() => {
      const M0 = WirelessGatewayNameSchema
      const M1 = Schema.Unknown.annotate({ description: 'The name of the new resource.' })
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
  Description: Schema.optionalKey(
    (() => {
      const M0 = DescriptionSchema
      const M1 = Schema.Unknown.annotate({ description: 'The description of the new resource.' })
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
  LoRaWAN: (() => {
    const M0 = LoRaWANGatewaySchema
    const M1 = Schema.Unknown.annotate({
      description: 'The gateway configuration information to use to create the wireless gateway.',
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
  Tags: Schema.optionalKey(
    (() => {
      const M0 = TagListSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The tags to attach to the new wireless gateway. Tags are metadata that you can use to manage a resource.',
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
  ClientRequestToken: Schema.optionalKey(
    (() => {
      const M0 = ClientRequestTokenSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request. ',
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
}).annotate({ identifier: 'CreateWirelessGatewayRequest' })

export type CreateWirelessGatewayRequest = Schema.Schema.Type<
  typeof CreateWirelessGatewayRequestSchema
>

export const CreateWirelessGatewayTaskDefinitionRequestSchema = Schema.Struct({
  AutoCreateTasks: (() => {
    const M0 = AutoCreateTasksSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'Whether to automatically create tasks using this task definition for all gateways with the specified current version. If <code>false</code>, the task must me created by calling <code>CreateWirelessGatewayTask</code>.',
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
  Name: Schema.optionalKey(
    (() => {
      const M0 = WirelessGatewayTaskNameSchema
      const M1 = Schema.Unknown.annotate({ description: 'The name of the new resource.' })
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
  Update: Schema.optionalKey(
    (() => {
      const M0 = UpdateWirelessGatewayTaskCreateSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Information about the gateways to update.',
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
  ClientRequestToken: Schema.optionalKey(
    (() => {
      const M0 = ClientRequestTokenSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request. ',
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
  Tags: Schema.optionalKey(
    (() => {
      const M0 = TagListSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The tags to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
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
}).annotate({ identifier: 'CreateWirelessGatewayTaskDefinitionRequest' })

export type CreateWirelessGatewayTaskDefinitionRequest = Schema.Schema.Type<
  typeof CreateWirelessGatewayTaskDefinitionRequestSchema
>

export const CreateWirelessGatewayTaskRequestSchema = Schema.Struct({
  WirelessGatewayTaskDefinitionId: (() => {
    const M0 = WirelessGatewayTaskDefinitionIdSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The ID of the WirelessGatewayTaskDefinition.',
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
}).annotate({ identifier: 'CreateWirelessGatewayTaskRequest' })

export type CreateWirelessGatewayTaskRequest = Schema.Schema.Type<
  typeof CreateWirelessGatewayTaskRequestSchema
>

export const CreationDateSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({ identifier: 'CreationDate' })

export type CreationDate = Schema.Schema.Type<typeof CreationDateSchema>

export const DeleteDestinationRequestSchema = Schema.Struct({}).annotate({
  identifier: 'DeleteDestinationRequest',
})

export type DeleteDestinationRequest = Schema.Schema.Type<typeof DeleteDestinationRequestSchema>

export const DeleteDeviceProfileRequestSchema = Schema.Struct({}).annotate({
  identifier: 'DeleteDeviceProfileRequest',
})

export type DeleteDeviceProfileRequest = Schema.Schema.Type<typeof DeleteDeviceProfileRequestSchema>

export const DeleteFuotaTaskRequestSchema = Schema.Struct({}).annotate({
  identifier: 'DeleteFuotaTaskRequest',
})

export type DeleteFuotaTaskRequest = Schema.Schema.Type<typeof DeleteFuotaTaskRequestSchema>

export const DeleteMulticastGroupRequestSchema = Schema.Struct({}).annotate({
  identifier: 'DeleteMulticastGroupRequest',
})

export type DeleteMulticastGroupRequest = Schema.Schema.Type<
  typeof DeleteMulticastGroupRequestSchema
>

export const DeleteNetworkAnalyzerConfigurationRequestSchema = Schema.Struct({}).annotate({
  identifier: 'DeleteNetworkAnalyzerConfigurationRequest',
})

export type DeleteNetworkAnalyzerConfigurationRequest = Schema.Schema.Type<
  typeof DeleteNetworkAnalyzerConfigurationRequestSchema
>

export const DeleteQueuedMessagesRequestSchema = Schema.Struct({}).annotate({
  identifier: 'DeleteQueuedMessagesRequest',
})

export type DeleteQueuedMessagesRequest = Schema.Schema.Type<
  typeof DeleteQueuedMessagesRequestSchema
>

export const DeleteServiceProfileRequestSchema = Schema.Struct({}).annotate({
  identifier: 'DeleteServiceProfileRequest',
})

export type DeleteServiceProfileRequest = Schema.Schema.Type<
  typeof DeleteServiceProfileRequestSchema
>

export const DeleteWirelessDeviceImportTaskRequestSchema = Schema.Struct({}).annotate({
  identifier: 'DeleteWirelessDeviceImportTaskRequest',
})

export type DeleteWirelessDeviceImportTaskRequest = Schema.Schema.Type<
  typeof DeleteWirelessDeviceImportTaskRequestSchema
>

export const DeleteWirelessDeviceRequestSchema = Schema.Struct({}).annotate({
  identifier: 'DeleteWirelessDeviceRequest',
})

export type DeleteWirelessDeviceRequest = Schema.Schema.Type<
  typeof DeleteWirelessDeviceRequestSchema
>

export const DeleteWirelessGatewayRequestSchema = Schema.Struct({}).annotate({
  identifier: 'DeleteWirelessGatewayRequest',
})

export type DeleteWirelessGatewayRequest = Schema.Schema.Type<
  typeof DeleteWirelessGatewayRequestSchema
>

export const DeleteWirelessGatewayTaskDefinitionRequestSchema = Schema.Struct({}).annotate({
  identifier: 'DeleteWirelessGatewayTaskDefinitionRequest',
})

export type DeleteWirelessGatewayTaskDefinitionRequest = Schema.Schema.Type<
  typeof DeleteWirelessGatewayTaskDefinitionRequestSchema
>

export const DeleteWirelessGatewayTaskRequestSchema = Schema.Struct({}).annotate({
  identifier: 'DeleteWirelessGatewayTaskRequest',
})

export type DeleteWirelessGatewayTaskRequest = Schema.Schema.Type<
  typeof DeleteWirelessGatewayTaskRequestSchema
>

export const DeregisterWirelessDeviceRequestSchema = Schema.Struct({}).annotate({
  identifier: 'DeregisterWirelessDeviceRequest',
})

export type DeregisterWirelessDeviceRequest = Schema.Schema.Type<
  typeof DeregisterWirelessDeviceRequestSchema
>

export const DeviceNameSchema = Schema.String.annotate({ identifier: 'DeviceName' })

export type DeviceName = Schema.Schema.Type<typeof DeviceNameSchema>

export const DeviceProfileTypeSchema = Schema.Literals(['Sidewalk', 'LoRaWAN']).annotate({
  identifier: 'DeviceProfileType',
})

export type DeviceProfileType = Schema.Schema.Type<typeof DeviceProfileTypeSchema>

export const PartnerAccountIdSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 256, {
    expected: 'a string of at most 256 characters',
  }),
).annotate({ identifier: 'PartnerAccountId' })

export type PartnerAccountId = Schema.Schema.Type<typeof PartnerAccountIdSchema>

export const PartnerTypeSchema = Schema.Literal('Sidewalk').annotate({ identifier: 'PartnerType' })

export type PartnerType = Schema.Schema.Type<typeof PartnerTypeSchema>

export const DisassociateAwsAccountFromPartnerAccountRequestSchema = Schema.Struct({}).annotate({
  identifier: 'DisassociateAwsAccountFromPartnerAccountRequest',
})

export type DisassociateAwsAccountFromPartnerAccountRequest = Schema.Schema.Type<
  typeof DisassociateAwsAccountFromPartnerAccountRequestSchema
>

export const DisassociateMulticastGroupFromFuotaTaskRequestSchema = Schema.Struct({}).annotate({
  identifier: 'DisassociateMulticastGroupFromFuotaTaskRequest',
})

export type DisassociateMulticastGroupFromFuotaTaskRequest = Schema.Schema.Type<
  typeof DisassociateMulticastGroupFromFuotaTaskRequestSchema
>

export const DisassociateWirelessDeviceFromFuotaTaskRequestSchema = Schema.Struct({}).annotate({
  identifier: 'DisassociateWirelessDeviceFromFuotaTaskRequest',
})

export type DisassociateWirelessDeviceFromFuotaTaskRequest = Schema.Schema.Type<
  typeof DisassociateWirelessDeviceFromFuotaTaskRequestSchema
>

export const DisassociateWirelessDeviceFromMulticastGroupRequestSchema = Schema.Struct({}).annotate(
  { identifier: 'DisassociateWirelessDeviceFromMulticastGroupRequest' },
)

export type DisassociateWirelessDeviceFromMulticastGroupRequest = Schema.Schema.Type<
  typeof DisassociateWirelessDeviceFromMulticastGroupRequestSchema
>

export const DisassociateWirelessDeviceFromThingRequestSchema = Schema.Struct({}).annotate({
  identifier: 'DisassociateWirelessDeviceFromThingRequest',
})

export type DisassociateWirelessDeviceFromThingRequest = Schema.Schema.Type<
  typeof DisassociateWirelessDeviceFromThingRequestSchema
>

export const DisassociateWirelessGatewayFromCertificateRequestSchema = Schema.Struct({}).annotate({
  identifier: 'DisassociateWirelessGatewayFromCertificateRequest',
})

export type DisassociateWirelessGatewayFromCertificateRequest = Schema.Schema.Type<
  typeof DisassociateWirelessGatewayFromCertificateRequestSchema
>

export const DisassociateWirelessGatewayFromThingRequestSchema = Schema.Struct({}).annotate({
  identifier: 'DisassociateWirelessGatewayFromThingRequest',
})

export type DisassociateWirelessGatewayFromThingRequest = Schema.Schema.Type<
  typeof DisassociateWirelessGatewayFromThingRequestSchema
>

export const EventNotificationResourceTypeSchema = Schema.Literals([
  'SidewalkAccount',
  'WirelessDevice',
  'WirelessGateway',
]).annotate({ identifier: 'EventNotificationResourceType' })

export type EventNotificationResourceType = Schema.Schema.Type<
  typeof EventNotificationResourceTypeSchema
>

export const GetDestinationRequestSchema = Schema.Struct({}).annotate({
  identifier: 'GetDestinationRequest',
})

export type GetDestinationRequest = Schema.Schema.Type<typeof GetDestinationRequestSchema>

export const GetDeviceProfileRequestSchema = Schema.Struct({}).annotate({
  identifier: 'GetDeviceProfileRequest',
})

export type GetDeviceProfileRequest = Schema.Schema.Type<typeof GetDeviceProfileRequestSchema>

export const GetEventConfigurationByResourceTypesRequestSchema = Schema.Struct({}).annotate({
  identifier: 'GetEventConfigurationByResourceTypesRequest',
})

export type GetEventConfigurationByResourceTypesRequest = Schema.Schema.Type<
  typeof GetEventConfigurationByResourceTypesRequestSchema
>

export const GetFuotaTaskRequestSchema = Schema.Struct({}).annotate({
  identifier: 'GetFuotaTaskRequest',
})

export type GetFuotaTaskRequest = Schema.Schema.Type<typeof GetFuotaTaskRequestSchema>

export const GetLogLevelsByResourceTypesRequestSchema = Schema.Struct({}).annotate({
  identifier: 'GetLogLevelsByResourceTypesRequest',
})

export type GetLogLevelsByResourceTypesRequest = Schema.Schema.Type<
  typeof GetLogLevelsByResourceTypesRequestSchema
>

export const GetMulticastGroupRequestSchema = Schema.Struct({}).annotate({
  identifier: 'GetMulticastGroupRequest',
})

export type GetMulticastGroupRequest = Schema.Schema.Type<typeof GetMulticastGroupRequestSchema>

export const GetMulticastGroupSessionRequestSchema = Schema.Struct({}).annotate({
  identifier: 'GetMulticastGroupSessionRequest',
})

export type GetMulticastGroupSessionRequest = Schema.Schema.Type<
  typeof GetMulticastGroupSessionRequestSchema
>

export const GetNetworkAnalyzerConfigurationRequestSchema = Schema.Struct({}).annotate({
  identifier: 'GetNetworkAnalyzerConfigurationRequest',
})

export type GetNetworkAnalyzerConfigurationRequest = Schema.Schema.Type<
  typeof GetNetworkAnalyzerConfigurationRequestSchema
>

export const GetPartnerAccountRequestSchema = Schema.Struct({}).annotate({
  identifier: 'GetPartnerAccountRequest',
})

export type GetPartnerAccountRequest = Schema.Schema.Type<typeof GetPartnerAccountRequestSchema>

export const GetPositionConfigurationRequestSchema = Schema.Struct({})
  .annotate({ description: 'This operation is no longer supported.', jsonSchemaDeprecated: true })
  .annotate({ identifier: 'GetPositionConfigurationRequest' })

export type GetPositionConfigurationRequest = Schema.Schema.Type<
  typeof GetPositionConfigurationRequestSchema
>

export const WiFiAccessPointsSchema = Schema.Array(WiFiAccessPointSchema).annotate({
  identifier: 'WiFiAccessPoints',
})

export type WiFiAccessPoints = Schema.Schema.Type<typeof WiFiAccessPointsSchema>

export const IpSchema = Schema.Struct({
  IpAddress: (() => {
    const M0 = IPAddressSchema
    const M1 = Schema.Unknown.annotate({ description: 'IP address information.' })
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
  .annotate({ description: 'IP address used for resolving device location.' })
  .annotate({ identifier: 'Ip' })

export type Ip = Schema.Schema.Type<typeof IpSchema>

export const GnssSchema = Schema.Struct({
  Payload: (() => {
    const M0 = GnssNavSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'Payload that contains the GNSS scan result, or NAV message, in hexadecimal notation.',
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
  CaptureTime: Schema.optionalKey(
    (() => {
      const M0 = GPSTSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Optional parameter that gives an estimate of the time when the GNSS scan information is taken, in seconds GPS time (GPST). If capture time is not specified, the local server time is used.',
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
  CaptureTimeAccuracy: Schema.optionalKey(
    (() => {
      const M0 = CaptureTimeAccuracySchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Optional value that gives the capture time estimate accuracy, in seconds. If capture time accuracy is not specified, default value of 300 is used.',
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
  AssistPosition: Schema.optionalKey(
    (() => {
      const M0 = AssistPositionSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Optional assistance position information, specified using latitude and longitude values in degrees. The coordinates are inside the WGS84 reference frame.',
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
  AssistAltitude: Schema.optionalKey(
    (() => {
      const M0 = CoordinateSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Optional assistance altitude, which is the altitude of the device at capture time, specified in meters above the WGS84 reference ellipsoid.',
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
  Use2DSolver: Schema.optionalKey(
    (() => {
      const M0 = Use2DSolverSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Optional parameter that forces 2D solve, which modifies the positioning algorithm to a 2D solution problem. When this parameter is specified, the assistance altitude should have an accuracy of at least 10 meters.',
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
  .annotate({
    description: 'Global navigation satellite system (GNSS) object used for positioning.',
  })
  .annotate({ identifier: 'Gnss' })

export type Gnss = Schema.Schema.Type<typeof GnssSchema>

export const GetPositionEstimateRequestSchema = Schema.Struct({
  WiFiAccessPoints: Schema.optionalKey(
    (() => {
      const M0 = WiFiAccessPointsSchema
      const M1 = Schema.Unknown.annotate({
        description:
          "Retrieves an estimated device position by resolving WLAN measurement data. The position is resolved using HERE's Wi-Fi based solver.",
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
  CellTowers: Schema.optionalKey(
    (() => {
      const M0 = CellTowersSchema
      const M1 = Schema.Unknown.annotate({
        description:
          "Retrieves an estimated device position by resolving measurement data from cellular radio towers. The position is resolved using HERE's cellular-based solver.",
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
  Ip: Schema.optionalKey(
    (() => {
      const M0 = IpSchema
      const M1 = Schema.Unknown.annotate({
        description:
          "Retrieves an estimated device position by resolving the IP address information from the device. The position is resolved using MaxMind's IP-based solver.",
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
  Gnss: Schema.optionalKey(
    (() => {
      const M0 = GnssSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Retrieves an estimated device position by resolving the global navigation satellite system (GNSS) scan data. The position is resolved using the GNSS solver powered by LoRa Cloud.',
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
  Timestamp: Schema.optionalKey(
    (() => {
      const M0 = CreationDateSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Optional information that specifies the time when the position information will be resolved. It uses the Unix timestamp format. If not specified, the time at which the request was received will be used.',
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
}).annotate({ identifier: 'GetPositionEstimateRequest' })

export type GetPositionEstimateRequest = Schema.Schema.Type<typeof GetPositionEstimateRequestSchema>

export const GetPositionRequestSchema = Schema.Struct({})
  .annotate({ description: 'This operation is no longer supported.', jsonSchemaDeprecated: true })
  .annotate({ identifier: 'GetPositionRequest' })

export type GetPositionRequest = Schema.Schema.Type<typeof GetPositionRequestSchema>

export const GetResourceEventConfigurationRequestSchema = Schema.Struct({}).annotate({
  identifier: 'GetResourceEventConfigurationRequest',
})

export type GetResourceEventConfigurationRequest = Schema.Schema.Type<
  typeof GetResourceEventConfigurationRequestSchema
>

export const ResourceIdentifierSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 256, {
    expected: 'a string of at most 256 characters',
  }),
)
  .annotate({
    description:
      'The identifier of the resource. For a Wireless Device, it is the wireless device ID. For a wireless gateway, it is the wireless gateway ID.',
  })
  .annotate({ identifier: 'ResourceIdentifier' })

export type ResourceIdentifier = Schema.Schema.Type<typeof ResourceIdentifierSchema>

export const ResourceTypeSchema = Schema.String.annotate({ identifier: 'ResourceType' })

export type ResourceType = Schema.Schema.Type<typeof ResourceTypeSchema>

export const GetResourceLogLevelRequestSchema = Schema.Struct({}).annotate({
  identifier: 'GetResourceLogLevelRequest',
})

export type GetResourceLogLevelRequest = Schema.Schema.Type<typeof GetResourceLogLevelRequestSchema>

export const GetResourcePositionRequestSchema = Schema.Struct({}).annotate({
  identifier: 'GetResourcePositionRequest',
})

export type GetResourcePositionRequest = Schema.Schema.Type<typeof GetResourcePositionRequestSchema>

export const GetServiceEndpointRequestSchema = Schema.Struct({}).annotate({
  identifier: 'GetServiceEndpointRequest',
})

export type GetServiceEndpointRequest = Schema.Schema.Type<typeof GetServiceEndpointRequestSchema>

export const GetServiceProfileRequestSchema = Schema.Struct({}).annotate({
  identifier: 'GetServiceProfileRequest',
})

export type GetServiceProfileRequest = Schema.Schema.Type<typeof GetServiceProfileRequestSchema>

export const GetWirelessDeviceImportTaskRequestSchema = Schema.Struct({}).annotate({
  identifier: 'GetWirelessDeviceImportTaskRequest',
})

export type GetWirelessDeviceImportTaskRequest = Schema.Schema.Type<
  typeof GetWirelessDeviceImportTaskRequestSchema
>

export const WirelessDeviceIdTypeSchema = Schema.Literals([
  'WirelessDeviceId',
  'DevEui',
  'ThingName',
  'SidewalkManufacturingSn',
]).annotate({ identifier: 'WirelessDeviceIdType' })

export type WirelessDeviceIdType = Schema.Schema.Type<typeof WirelessDeviceIdTypeSchema>

export const GetWirelessDeviceRequestSchema = Schema.Struct({}).annotate({
  identifier: 'GetWirelessDeviceRequest',
})

export type GetWirelessDeviceRequest = Schema.Schema.Type<typeof GetWirelessDeviceRequestSchema>

export const GetWirelessDeviceStatisticsRequestSchema = Schema.Struct({}).annotate({
  identifier: 'GetWirelessDeviceStatisticsRequest',
})

export type GetWirelessDeviceStatisticsRequest = Schema.Schema.Type<
  typeof GetWirelessDeviceStatisticsRequestSchema
>

export const GetWirelessGatewayCertificateRequestSchema = Schema.Struct({}).annotate({
  identifier: 'GetWirelessGatewayCertificateRequest',
})

export type GetWirelessGatewayCertificateRequest = Schema.Schema.Type<
  typeof GetWirelessGatewayCertificateRequestSchema
>

export const GetWirelessGatewayFirmwareInformationRequestSchema = Schema.Struct({}).annotate({
  identifier: 'GetWirelessGatewayFirmwareInformationRequest',
})

export type GetWirelessGatewayFirmwareInformationRequest = Schema.Schema.Type<
  typeof GetWirelessGatewayFirmwareInformationRequestSchema
>

export const WirelessGatewayIdTypeSchema = Schema.Literals([
  'GatewayEui',
  'WirelessGatewayId',
  'ThingName',
]).annotate({ identifier: 'WirelessGatewayIdType' })

export type WirelessGatewayIdType = Schema.Schema.Type<typeof WirelessGatewayIdTypeSchema>

export const GetWirelessGatewayRequestSchema = Schema.Struct({}).annotate({
  identifier: 'GetWirelessGatewayRequest',
})

export type GetWirelessGatewayRequest = Schema.Schema.Type<typeof GetWirelessGatewayRequestSchema>

export const GetWirelessGatewayStatisticsRequestSchema = Schema.Struct({}).annotate({
  identifier: 'GetWirelessGatewayStatisticsRequest',
})

export type GetWirelessGatewayStatisticsRequest = Schema.Schema.Type<
  typeof GetWirelessGatewayStatisticsRequestSchema
>

export const GetWirelessGatewayTaskDefinitionRequestSchema = Schema.Struct({}).annotate({
  identifier: 'GetWirelessGatewayTaskDefinitionRequest',
})

export type GetWirelessGatewayTaskDefinitionRequest = Schema.Schema.Type<
  typeof GetWirelessGatewayTaskDefinitionRequestSchema
>

export const GetWirelessGatewayTaskRequestSchema = Schema.Struct({}).annotate({
  identifier: 'GetWirelessGatewayTaskRequest',
})

export type GetWirelessGatewayTaskRequest = Schema.Schema.Type<
  typeof GetWirelessGatewayTaskRequestSchema
>

export const MaxResultsSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(250),
)
  .annotate({ description: 'The maximum number of results to return in this operation.' })
  .annotate({ identifier: 'MaxResults' })

export type MaxResults = Schema.Schema.Type<typeof MaxResultsSchema>

export const ListDestinationsRequestSchema = Schema.Struct({}).annotate({
  identifier: 'ListDestinationsRequest',
})

export type ListDestinationsRequest = Schema.Schema.Type<typeof ListDestinationsRequestSchema>

export const ListDeviceProfilesRequestSchema = Schema.Struct({}).annotate({
  identifier: 'ListDeviceProfilesRequest',
})

export type ListDeviceProfilesRequest = Schema.Schema.Type<typeof ListDeviceProfilesRequestSchema>

export const ListDevicesForWirelessDeviceImportTaskRequestSchema = Schema.Struct({}).annotate({
  identifier: 'ListDevicesForWirelessDeviceImportTaskRequest',
})

export type ListDevicesForWirelessDeviceImportTaskRequest = Schema.Schema.Type<
  typeof ListDevicesForWirelessDeviceImportTaskRequestSchema
>

export const ListEventConfigurationsRequestSchema = Schema.Struct({}).annotate({
  identifier: 'ListEventConfigurationsRequest',
})

export type ListEventConfigurationsRequest = Schema.Schema.Type<
  typeof ListEventConfigurationsRequestSchema
>

export const ListFuotaTasksRequestSchema = Schema.Struct({}).annotate({
  identifier: 'ListFuotaTasksRequest',
})

export type ListFuotaTasksRequest = Schema.Schema.Type<typeof ListFuotaTasksRequestSchema>

export const ListMulticastGroupsByFuotaTaskRequestSchema = Schema.Struct({}).annotate({
  identifier: 'ListMulticastGroupsByFuotaTaskRequest',
})

export type ListMulticastGroupsByFuotaTaskRequest = Schema.Schema.Type<
  typeof ListMulticastGroupsByFuotaTaskRequestSchema
>

export const ListMulticastGroupsRequestSchema = Schema.Struct({}).annotate({
  identifier: 'ListMulticastGroupsRequest',
})

export type ListMulticastGroupsRequest = Schema.Schema.Type<typeof ListMulticastGroupsRequestSchema>

export const ListNetworkAnalyzerConfigurationsRequestSchema = Schema.Struct({}).annotate({
  identifier: 'ListNetworkAnalyzerConfigurationsRequest',
})

export type ListNetworkAnalyzerConfigurationsRequest = Schema.Schema.Type<
  typeof ListNetworkAnalyzerConfigurationsRequestSchema
>

export const ListPartnerAccountsRequestSchema = Schema.Struct({}).annotate({
  identifier: 'ListPartnerAccountsRequest',
})

export type ListPartnerAccountsRequest = Schema.Schema.Type<typeof ListPartnerAccountsRequestSchema>

export const ListPositionConfigurationsRequestSchema = Schema.Struct({})
  .annotate({ description: 'This operation is no longer supported.', jsonSchemaDeprecated: true })
  .annotate({ identifier: 'ListPositionConfigurationsRequest' })

export type ListPositionConfigurationsRequest = Schema.Schema.Type<
  typeof ListPositionConfigurationsRequestSchema
>

export const ListQueuedMessagesRequestSchema = Schema.Struct({}).annotate({
  identifier: 'ListQueuedMessagesRequest',
})

export type ListQueuedMessagesRequest = Schema.Schema.Type<typeof ListQueuedMessagesRequestSchema>

export const ListServiceProfilesRequestSchema = Schema.Struct({}).annotate({
  identifier: 'ListServiceProfilesRequest',
})

export type ListServiceProfilesRequest = Schema.Schema.Type<typeof ListServiceProfilesRequestSchema>

export const ListTagsForResourceRequestSchema = Schema.Struct({}).annotate({
  identifier: 'ListTagsForResourceRequest',
})

export type ListTagsForResourceRequest = Schema.Schema.Type<typeof ListTagsForResourceRequestSchema>

export const ListWirelessDeviceImportTasksRequestSchema = Schema.Struct({}).annotate({
  identifier: 'ListWirelessDeviceImportTasksRequest',
})

export type ListWirelessDeviceImportTasksRequest = Schema.Schema.Type<
  typeof ListWirelessDeviceImportTasksRequestSchema
>

export const ListWirelessDevicesRequestSchema = Schema.Struct({}).annotate({
  identifier: 'ListWirelessDevicesRequest',
})

export type ListWirelessDevicesRequest = Schema.Schema.Type<typeof ListWirelessDevicesRequestSchema>

export const WirelessGatewayTaskDefinitionTypeSchema = Schema.Literal('UPDATE').annotate({
  identifier: 'WirelessGatewayTaskDefinitionType',
})

export type WirelessGatewayTaskDefinitionType = Schema.Schema.Type<
  typeof WirelessGatewayTaskDefinitionTypeSchema
>

export const ListWirelessGatewayTaskDefinitionsRequestSchema = Schema.Struct({}).annotate({
  identifier: 'ListWirelessGatewayTaskDefinitionsRequest',
})

export type ListWirelessGatewayTaskDefinitionsRequest = Schema.Schema.Type<
  typeof ListWirelessGatewayTaskDefinitionsRequestSchema
>

export const ListWirelessGatewaysRequestSchema = Schema.Struct({}).annotate({
  identifier: 'ListWirelessGatewaysRequest',
})

export type ListWirelessGatewaysRequest = Schema.Schema.Type<
  typeof ListWirelessGatewaysRequestSchema
>

export const LoRaWANStartFuotaTaskSchema = Schema.Struct({
  StartTime: Schema.optionalKey(StartTimeSchema),
})
  .annotate({ description: 'The LoRaWAN information used to start a FUOTA task.' })
  .annotate({ identifier: 'LoRaWANStartFuotaTask' })

export type LoRaWANStartFuotaTask = Schema.Schema.Type<typeof LoRaWANStartFuotaTaskSchema>

export const LoRaWANUpdateDeviceSchema = Schema.Struct({
  DeviceProfileId: Schema.optionalKey(
    (() => {
      const M0 = DeviceProfileIdSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The ID of the device profile for the wireless device.',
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
  ServiceProfileId: Schema.optionalKey(
    (() => {
      const M0 = ServiceProfileIdSchema
      const M1 = Schema.Unknown.annotate({ description: 'The ID of the service profile.' })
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
  AbpV1_1: Schema.optionalKey(
    (() => {
      const M0 = UpdateAbpV11Schema
      const M1 = Schema.Unknown.annotate({
        description: 'ABP device object for update APIs for v1.1',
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
  AbpV1_0_x: Schema.optionalKey(
    (() => {
      const M0 = UpdateAbpV10XSchema
      const M1 = Schema.Unknown.annotate({
        description: 'ABP device object for update APIs for v1.0.x',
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
  FPorts: Schema.optionalKey(
    (() => {
      const M0 = UpdateFPortsSchema
      const M1 = Schema.Unknown.annotate({
        description: 'FPorts object for the positioning information of the device.',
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
  .annotate({ description: 'LoRaWAN object for update functions.' })
  .annotate({ identifier: 'LoRaWANUpdateDevice' })

export type LoRaWANUpdateDevice = Schema.Schema.Type<typeof LoRaWANUpdateDeviceSchema>

export const MulticastWirelessMetadataSchema = Schema.Struct({
  LoRaWAN: Schema.optionalKey(LoRaWANMulticastMetadataSchema),
})
  .annotate({ description: 'Wireless metadata that is to be sent to multicast group.' })
  .annotate({ identifier: 'MulticastWirelessMetadata' })

export type MulticastWirelessMetadata = Schema.Schema.Type<typeof MulticastWirelessMetadataSchema>

export const PayloadDataSchema = Schema.String.check(
  Schema.isPattern(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/),
  Schema.makeFilter((input) => [...input].length <= 2048, {
    expected: 'a string of at most 2048 characters',
  }),
)
  .annotate({ description: 'The binary to be sent to the end device, encoded in base64.' })
  .annotate({ identifier: 'PayloadData' })

export type PayloadData = Schema.Schema.Type<typeof PayloadDataSchema>

export const PositionSolverConfigurationsSchema = Schema.Struct({
  SemtechGnss: Schema.optionalKey(
    (() => {
      const M0 = SemtechGnssConfigurationSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The Semtech GNSS solver configuration object.',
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
  .annotate({ description: 'The wrapper for position solver configurations.' })
  .annotate({ identifier: 'PositionSolverConfigurations' })

export type PositionSolverConfigurations = Schema.Schema.Type<
  typeof PositionSolverConfigurationsSchema
>

export const PutPositionConfigurationRequestSchema = Schema.Struct({
  Solvers: Schema.optionalKey(
    (() => {
      const M0 = PositionSolverConfigurationsSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The positioning solvers used to update the position configuration of the resource.',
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
  Destination: Schema.optionalKey(
    (() => {
      const M0 = DestinationNameSchema
      const M1 = Schema.Unknown.annotate({
        description:
          "The position data destination that describes the AWS IoT rule that processes the device's position data for use by AWS IoT Core for LoRaWAN.",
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
  .annotate({ description: 'This operation is no longer supported.', jsonSchemaDeprecated: true })
  .annotate({ identifier: 'PutPositionConfigurationRequest' })

export type PutPositionConfigurationRequest = Schema.Schema.Type<
  typeof PutPositionConfigurationRequestSchema
>

export const PutResourceLogLevelRequestSchema = Schema.Struct({
  LogLevel: LogLevelSchema,
}).annotate({ identifier: 'PutResourceLogLevelRequest' })

export type PutResourceLogLevelRequest = Schema.Schema.Type<typeof PutResourceLogLevelRequestSchema>

export const QueryStringSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 4096, {
    expected: 'a string of at most 4096 characters',
  }),
)
  .annotate({
    description:
      'Query string used to search for wireless devices as part of the bulk associate and disassociate process.',
  })
  .annotate({ identifier: 'QueryString' })

export type QueryString = Schema.Schema.Type<typeof QueryStringSchema>

export const ResetAllResourceLogLevelsRequestSchema = Schema.Struct({}).annotate({
  identifier: 'ResetAllResourceLogLevelsRequest',
})

export type ResetAllResourceLogLevelsRequest = Schema.Schema.Type<
  typeof ResetAllResourceLogLevelsRequestSchema
>

export const ResetResourceLogLevelRequestSchema = Schema.Struct({}).annotate({
  identifier: 'ResetResourceLogLevelRequest',
})

export type ResetResourceLogLevelRequest = Schema.Schema.Type<
  typeof ResetResourceLogLevelRequestSchema
>

export const SendDataToMulticastGroupRequestSchema = Schema.Struct({
  PayloadData: PayloadDataSchema,
  WirelessMetadata: MulticastWirelessMetadataSchema,
}).annotate({ identifier: 'SendDataToMulticastGroupRequest' })

export type SendDataToMulticastGroupRequest = Schema.Schema.Type<
  typeof SendDataToMulticastGroupRequestSchema
>

export const WirelessMetadataSchema = Schema.Struct({
  LoRaWAN: Schema.optionalKey(
    (() => {
      const M0 = LoRaWANSendDataToDeviceSchema
      const M1 = Schema.Unknown.annotate({ description: 'LoRaWAN device info.' })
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
  Sidewalk: Schema.optionalKey(
    (() => {
      const M0 = SidewalkSendDataToDeviceSchema
      const M1 = Schema.Unknown.annotate({ description: 'The Sidewalk account credentials.' })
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
  .annotate({ description: 'WirelessMetadata object.' })
  .annotate({ identifier: 'WirelessMetadata' })

export type WirelessMetadata = Schema.Schema.Type<typeof WirelessMetadataSchema>

export const SendDataToWirelessDeviceRequestSchema = Schema.Struct({
  TransmitMode: (() => {
    const M0 = TransmitModeSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'The transmit mode to use to send data to the wireless device. Can be: <code>0</code> for UM (unacknowledge mode) or <code>1</code> for AM (acknowledge mode).',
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
  PayloadData: PayloadDataSchema,
  WirelessMetadata: Schema.optionalKey(
    (() => {
      const M0 = WirelessMetadataSchema
      const M1 = Schema.Unknown.annotate({ description: 'Metadata about the message request.' })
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
}).annotate({ identifier: 'SendDataToWirelessDeviceRequest' })

export type SendDataToWirelessDeviceRequest = Schema.Schema.Type<
  typeof SendDataToWirelessDeviceRequestSchema
>

export const SidewalkSingleStartImportInfoSchema = Schema.Struct({
  SidewalkManufacturingSn: Schema.optionalKey(
    (() => {
      const M0 = SidewalkManufacturingSnSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The Sidewalk manufacturing serial number (SMSN) of the device added to the import task.',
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
  .annotate({
    description: 'Information about an import task created for an individual Sidewalk device.',
  })
  .annotate({ identifier: 'SidewalkSingleStartImportInfo' })

export type SidewalkSingleStartImportInfo = Schema.Schema.Type<
  typeof SidewalkSingleStartImportInfoSchema
>

export const SidewalkStartImportInfoSchema = Schema.Struct({
  DeviceCreationFile: Schema.optionalKey(
    (() => {
      const M0 = DeviceCreationFileSchema
      const M1 = Schema.Unknown.annotate({
        description:
          "The CSV file contained in an S3 bucket that's used for adding devices to an import task.",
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
  Role: Schema.optionalKey(
    (() => {
      const M0 = RoleSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The IAM role that allows AWS IoT Wireless to access the CSV file in the S3 bucket.',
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
  .annotate({ description: 'Information about an import task created for bulk provisioning.' })
  .annotate({ identifier: 'SidewalkStartImportInfo' })

export type SidewalkStartImportInfo = Schema.Schema.Type<typeof SidewalkStartImportInfoSchema>

export const SidewalkUpdateAccountSchema = Schema.Struct({
  AppServerPrivateKey: Schema.optionalKey(
    (() => {
      const M0 = AppServerPrivateKeySchema
      const M1 = Schema.Unknown.annotate({
        description: 'The new Sidewalk application server private key.',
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
  .annotate({ description: 'Sidewalk update.' })
  .annotate({ identifier: 'SidewalkUpdateAccount' })

export type SidewalkUpdateAccount = Schema.Schema.Type<typeof SidewalkUpdateAccountSchema>

export const SidewalkUpdateImportInfoSchema = Schema.Struct({
  DeviceCreationFile: Schema.optionalKey(
    (() => {
      const M0 = DeviceCreationFileSchema
      const M1 = Schema.Unknown.annotate({
        description:
          "The CSV file contained in an S3 bucket that's used for appending devices to an existing import task.",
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
  .annotate({ description: 'Sidewalk object information for updating an import task.' })
  .annotate({ identifier: 'SidewalkUpdateImportInfo' })

export type SidewalkUpdateImportInfo = Schema.Schema.Type<typeof SidewalkUpdateImportInfoSchema>

export const StartBulkAssociateWirelessDeviceWithMulticastGroupRequestSchema = Schema.Struct({
  QueryString: Schema.optionalKey(QueryStringSchema),
  Tags: Schema.optionalKey(TagListSchema),
}).annotate({ identifier: 'StartBulkAssociateWirelessDeviceWithMulticastGroupRequest' })

export type StartBulkAssociateWirelessDeviceWithMulticastGroupRequest = Schema.Schema.Type<
  typeof StartBulkAssociateWirelessDeviceWithMulticastGroupRequestSchema
>

export const StartBulkDisassociateWirelessDeviceFromMulticastGroupRequestSchema = Schema.Struct({
  QueryString: Schema.optionalKey(QueryStringSchema),
  Tags: Schema.optionalKey(TagListSchema),
}).annotate({ identifier: 'StartBulkDisassociateWirelessDeviceFromMulticastGroupRequest' })

export type StartBulkDisassociateWirelessDeviceFromMulticastGroupRequest = Schema.Schema.Type<
  typeof StartBulkDisassociateWirelessDeviceFromMulticastGroupRequestSchema
>

export const StartFuotaTaskRequestSchema = Schema.Struct({
  LoRaWAN: Schema.optionalKey(LoRaWANStartFuotaTaskSchema),
}).annotate({ identifier: 'StartFuotaTaskRequest' })

export type StartFuotaTaskRequest = Schema.Schema.Type<typeof StartFuotaTaskRequestSchema>

export const StartMulticastGroupSessionRequestSchema = Schema.Struct({
  LoRaWAN: LoRaWANMulticastSessionSchema,
}).annotate({ identifier: 'StartMulticastGroupSessionRequest' })

export type StartMulticastGroupSessionRequest = Schema.Schema.Type<
  typeof StartMulticastGroupSessionRequestSchema
>

export const StartSingleWirelessDeviceImportTaskRequestSchema = Schema.Struct({
  DestinationName: (() => {
    const M0 = DestinationNameSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'The name of the Sidewalk destination that describes the IoT rule to route messages from the device in the import task that will be onboarded to AWS IoT Wireless.',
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
  ClientRequestToken: Schema.optionalKey(ClientRequestTokenSchema),
  DeviceName: Schema.optionalKey(
    (() => {
      const M0 = DeviceNameSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The name of the wireless device for which an import task is being started.',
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
  Tags: Schema.optionalKey(TagListSchema),
  Sidewalk: (() => {
    const M0 = SidewalkSingleStartImportInfoSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The Sidewalk-related parameters for importing a single wireless device.',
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
}).annotate({ identifier: 'StartSingleWirelessDeviceImportTaskRequest' })

export type StartSingleWirelessDeviceImportTaskRequest = Schema.Schema.Type<
  typeof StartSingleWirelessDeviceImportTaskRequestSchema
>

export const StartWirelessDeviceImportTaskRequestSchema = Schema.Struct({
  DestinationName: (() => {
    const M0 = DestinationNameSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'The name of the Sidewalk destination that describes the IoT rule to route messages from the devices in the import task that are onboarded to AWS IoT Wireless.',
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
  ClientRequestToken: Schema.optionalKey(ClientRequestTokenSchema),
  Tags: Schema.optionalKey(TagListSchema),
  Sidewalk: (() => {
    const M0 = SidewalkStartImportInfoSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'The Sidewalk-related parameters for importing wireless devices that need to be provisioned in bulk.',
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
}).annotate({ identifier: 'StartWirelessDeviceImportTaskRequest' })

export type StartWirelessDeviceImportTaskRequest = Schema.Schema.Type<
  typeof StartWirelessDeviceImportTaskRequestSchema
>

export const TagKeyListSchema = Schema.Array(TagKeySchema)
  .check(Schema.isMinLength(0), Schema.isMaxLength(200))
  .annotate({ identifier: 'TagKeyList' })

export type TagKeyList = Schema.Schema.Type<typeof TagKeyListSchema>

export const TagResourceRequestSchema = Schema.Struct({
  Tags: (() => {
    const M0 = TagListSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'Adds to or modifies the tags of the given resource. Tags are metadata that you can use to manage a resource.',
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
}).annotate({ identifier: 'TagResourceRequest' })

export type TagResourceRequest = Schema.Schema.Type<typeof TagResourceRequestSchema>

export const TestWirelessDeviceRequestSchema = Schema.Struct({}).annotate({
  identifier: 'TestWirelessDeviceRequest',
})

export type TestWirelessDeviceRequest = Schema.Schema.Type<typeof TestWirelessDeviceRequestSchema>

export const UntagResourceRequestSchema = Schema.Struct({}).annotate({
  identifier: 'UntagResourceRequest',
})

export type UntagResourceRequest = Schema.Schema.Type<typeof UntagResourceRequestSchema>

export const UpdateDestinationRequestSchema = Schema.Struct({
  ExpressionType: Schema.optionalKey(
    (() => {
      const M0 = ExpressionTypeSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The type of value in <code>Expression</code>.',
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
  Expression: Schema.optionalKey(
    (() => {
      const M0 = ExpressionSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The new rule name or topic rule to send messages to.',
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
  Description: Schema.optionalKey(
    (() => {
      const M0 = DescriptionSchema
      const M1 = Schema.Unknown.annotate({ description: 'A new description of the resource.' })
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
  RoleArn: Schema.optionalKey(
    (() => {
      const M0 = RoleArnSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The ARN of the IAM Role that authorizes the destination.',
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
}).annotate({ identifier: 'UpdateDestinationRequest' })

export type UpdateDestinationRequest = Schema.Schema.Type<typeof UpdateDestinationRequestSchema>

export const UpdateEventConfigurationByResourceTypesRequestSchema = Schema.Struct({
  DeviceRegistrationState: Schema.optionalKey(
    (() => {
      const M0 = DeviceRegistrationStateResourceTypeEventConfigurationSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Device registration state resource type event configuration object for enabling and disabling wireless gateway topic.',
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
  Proximity: Schema.optionalKey(
    (() => {
      const M0 = ProximityResourceTypeEventConfigurationSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Proximity resource type event configuration object for enabling and disabling wireless gateway topic.',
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
  Join: Schema.optionalKey(
    (() => {
      const M0 = JoinResourceTypeEventConfigurationSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Join resource type event configuration object for enabling and disabling wireless device topic.',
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
  ConnectionStatus: Schema.optionalKey(
    (() => {
      const M0 = ConnectionStatusResourceTypeEventConfigurationSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Connection status resource type event configuration object for enabling and disabling wireless gateway topic.',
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
  MessageDeliveryStatus: Schema.optionalKey(
    (() => {
      const M0 = MessageDeliveryStatusResourceTypeEventConfigurationSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Message delivery status resource type event configuration object for enabling and disabling wireless device topic.',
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
}).annotate({ identifier: 'UpdateEventConfigurationByResourceTypesRequest' })

export type UpdateEventConfigurationByResourceTypesRequest = Schema.Schema.Type<
  typeof UpdateEventConfigurationByResourceTypesRequestSchema
>

export const UpdateFuotaTaskRequestSchema = Schema.Struct({
  Name: Schema.optionalKey(FuotaTaskNameSchema),
  Description: Schema.optionalKey(DescriptionSchema),
  LoRaWAN: Schema.optionalKey(LoRaWANFuotaTaskSchema),
  FirmwareUpdateImage: Schema.optionalKey(FirmwareUpdateImageSchema),
  FirmwareUpdateRole: Schema.optionalKey(FirmwareUpdateRoleSchema),
  RedundancyPercent: Schema.optionalKey(RedundancyPercentSchema),
  FragmentSizeBytes: Schema.optionalKey(FragmentSizeBytesSchema),
  FragmentIntervalMS: Schema.optionalKey(FragmentIntervalMSSchema),
}).annotate({ identifier: 'UpdateFuotaTaskRequest' })

export type UpdateFuotaTaskRequest = Schema.Schema.Type<typeof UpdateFuotaTaskRequestSchema>

export const UpdateLogLevelsByResourceTypesRequestSchema = Schema.Struct({
  DefaultLogLevel: Schema.optionalKey(LogLevelSchema),
  WirelessDeviceLogOptions: Schema.optionalKey(WirelessDeviceLogOptionListSchema),
  WirelessGatewayLogOptions: Schema.optionalKey(WirelessGatewayLogOptionListSchema),
}).annotate({ identifier: 'UpdateLogLevelsByResourceTypesRequest' })

export type UpdateLogLevelsByResourceTypesRequest = Schema.Schema.Type<
  typeof UpdateLogLevelsByResourceTypesRequestSchema
>

export const UpdateMulticastGroupRequestSchema = Schema.Struct({
  Name: Schema.optionalKey(MulticastGroupNameSchema),
  Description: Schema.optionalKey(DescriptionSchema),
  LoRaWAN: Schema.optionalKey(LoRaWANMulticastSchema),
}).annotate({ identifier: 'UpdateMulticastGroupRequest' })

export type UpdateMulticastGroupRequest = Schema.Schema.Type<
  typeof UpdateMulticastGroupRequestSchema
>

export const UpdateNetworkAnalyzerConfigurationRequestSchema = Schema.Struct({
  TraceContent: Schema.optionalKey(TraceContentSchema),
  WirelessDevicesToAdd: Schema.optionalKey(
    (() => {
      const M0 = WirelessDeviceListSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Wireless device resources to add to the network analyzer configuration. Provide the <code>WirelessDeviceId</code> of the resource to add in the input array.',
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
  WirelessDevicesToRemove: Schema.optionalKey(
    (() => {
      const M0 = WirelessDeviceListSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Wireless device resources to remove from the network analyzer configuration. Provide the <code>WirelessDeviceId</code> of the resources to remove in the input array.',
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
  WirelessGatewaysToAdd: Schema.optionalKey(
    (() => {
      const M0 = WirelessGatewayListSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Wireless gateway resources to add to the network analyzer configuration. Provide the <code>WirelessGatewayId</code> of the resource to add in the input array.',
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
  WirelessGatewaysToRemove: Schema.optionalKey(
    (() => {
      const M0 = WirelessGatewayListSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Wireless gateway resources to remove from the network analyzer configuration. Provide the <code>WirelessGatewayId</code> of the resources to remove in the input array.',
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
  Description: Schema.optionalKey(DescriptionSchema),
}).annotate({ identifier: 'UpdateNetworkAnalyzerConfigurationRequest' })

export type UpdateNetworkAnalyzerConfigurationRequest = Schema.Schema.Type<
  typeof UpdateNetworkAnalyzerConfigurationRequestSchema
>

export const UpdatePartnerAccountRequestSchema = Schema.Struct({
  Sidewalk: (() => {
    const M0 = SidewalkUpdateAccountSchema
    const M1 = Schema.Unknown.annotate({ description: 'The Sidewalk account credentials.' })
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
}).annotate({ identifier: 'UpdatePartnerAccountRequest' })

export type UpdatePartnerAccountRequest = Schema.Schema.Type<
  typeof UpdatePartnerAccountRequestSchema
>

export const UpdatePositionRequestSchema = Schema.Struct({
  Position: (() => {
    const M0 = PositionCoordinateSchema
    const M1 = Schema.Unknown.annotate({ description: 'The position information of the resource.' })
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
  .annotate({ description: 'This operation is no longer supported.', jsonSchemaDeprecated: true })
  .annotate({ identifier: 'UpdatePositionRequest' })

export type UpdatePositionRequest = Schema.Schema.Type<typeof UpdatePositionRequestSchema>

export const UpdateResourceEventConfigurationRequestSchema = Schema.Struct({
  DeviceRegistrationState: Schema.optionalKey(
    (() => {
      const M0 = DeviceRegistrationStateEventConfigurationSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Event configuration for the device registration state event.',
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
  Proximity: Schema.optionalKey(
    (() => {
      const M0 = ProximityEventConfigurationSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Event configuration for the proximity event.',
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
  Join: Schema.optionalKey(
    (() => {
      const M0 = JoinEventConfigurationSchema
      const M1 = Schema.Unknown.annotate({ description: 'Event configuration for the join event.' })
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
  ConnectionStatus: Schema.optionalKey(
    (() => {
      const M0 = ConnectionStatusEventConfigurationSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Event configuration for the connection status event.',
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
  MessageDeliveryStatus: Schema.optionalKey(
    (() => {
      const M0 = MessageDeliveryStatusEventConfigurationSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Event configuration for the message delivery status event.',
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
}).annotate({ identifier: 'UpdateResourceEventConfigurationRequest' })

export type UpdateResourceEventConfigurationRequest = Schema.Schema.Type<
  typeof UpdateResourceEventConfigurationRequestSchema
>

export const UpdateResourcePositionRequestSchema = Schema.Struct({
  GeoJsonPayload: Schema.optionalKey(
    (() => {
      const M0 = GeoJsonPayloadSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The position information of the resource, displayed as a JSON payload. The payload uses the GeoJSON format, which a format that\'s used to encode geographic data structures. For more information, see <a href="https://geojson.org/">GeoJSON</a>.',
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
}).annotate({ identifier: 'UpdateResourcePositionRequest' })

export type UpdateResourcePositionRequest = Schema.Schema.Type<
  typeof UpdateResourcePositionRequestSchema
>

export const UpdateWirelessDeviceImportTaskRequestSchema = Schema.Struct({
  Sidewalk: (() => {
    const M0 = SidewalkUpdateImportInfoSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The Sidewalk-related parameters of the import task to be updated.',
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
}).annotate({ identifier: 'UpdateWirelessDeviceImportTaskRequest' })

export type UpdateWirelessDeviceImportTaskRequest = Schema.Schema.Type<
  typeof UpdateWirelessDeviceImportTaskRequestSchema
>

export const UpdateWirelessDeviceRequestSchema = Schema.Struct({
  DestinationName: Schema.optionalKey(
    (() => {
      const M0 = DestinationNameSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The name of the new destination for the device.',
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
  Name: Schema.optionalKey(
    (() => {
      const M0 = WirelessDeviceNameSchema
      const M1 = Schema.Unknown.annotate({ description: 'The new name of the resource.' })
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
  Description: Schema.optionalKey(
    (() => {
      const M0 = DescriptionSchema
      const M1 = Schema.Unknown.annotate({ description: 'A new description of the resource.' })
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
  LoRaWAN: Schema.optionalKey(
    (() => {
      const M0 = LoRaWANUpdateDeviceSchema
      const M1 = Schema.Unknown.annotate({
        description: "The updated wireless device's configuration.",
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
  Positioning: Schema.optionalKey(
    (() => {
      const M0 = PositioningConfigStatusSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'FPort values for the GNSS, stream, and ClockSync functions of the positioning information.',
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
}).annotate({ identifier: 'UpdateWirelessDeviceRequest' })

export type UpdateWirelessDeviceRequest = Schema.Schema.Type<
  typeof UpdateWirelessDeviceRequestSchema
>

export const UpdateWirelessGatewayRequestSchema = Schema.Struct({
  Name: Schema.optionalKey(
    (() => {
      const M0 = WirelessGatewayNameSchema
      const M1 = Schema.Unknown.annotate({ description: 'The new name of the resource.' })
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
  Description: Schema.optionalKey(
    (() => {
      const M0 = DescriptionSchema
      const M1 = Schema.Unknown.annotate({ description: 'A new description of the resource.' })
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
  JoinEuiFilters: Schema.optionalKey(JoinEuiFiltersSchema),
  NetIdFilters: Schema.optionalKey(NetIdFiltersSchema),
  MaxEirp: Schema.optionalKey(
    (() => {
      const M0 = GatewayMaxEirpSchema
      const M1 = Schema.Unknown.annotate({ description: 'The MaxEIRP value.' })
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
}).annotate({ identifier: 'UpdateWirelessGatewayRequest' })

export type UpdateWirelessGatewayRequest = Schema.Schema.Type<
  typeof UpdateWirelessGatewayRequestSchema
>

export const XAmzContentSha256ParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const XAmzDateParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const XAmzAlgorithmParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const XAmzCredentialParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const XAmzSecurityTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const XAmzSignatureParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const XAmzSignedHeadersParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
