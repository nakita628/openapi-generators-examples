import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ValueAsStringSchema = Schema.String.check(
  Schema.isPattern(/.*/),
  Schema.makeFilter((input) => [...input].length <= 358400, {
    expected: 'a string of at most 358400 characters',
  }),
)

export type ValueAsString = Schema.Schema.Type<typeof ValueAsStringSchema>

export const FeatureNameSchema = Schema.String.check(
  Schema.isPattern(/^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 64, {
    expected: 'a string of at most 64 characters',
  }),
)

export type FeatureName = Schema.Schema.Type<typeof FeatureNameSchema>

export const FeatureValueSchema = Schema.Struct({
  FeatureName: (() => {
    const M0 = FeatureNameSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The name of a feature that a feature value corresponds to.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  ValueAsString: (() => {
    const M0 = ValueAsStringSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'The value associated with a feature, in string format. Note that features types can be String, Integral, or Fractional. This value represents all three types as a string.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
}).annotate({ description: 'The value associated with a feature.' })

export type FeatureValue = Schema.Schema.Type<typeof FeatureValueSchema>

export const RecordSchema = Schema.Array(FeatureValueSchema).check(Schema.isMinLength(1))

export type Record = Schema.Schema.Type<typeof RecordSchema>

export const BatchGetRecordResultDetailSchema = Schema.Struct({
  FeatureGroupName: (() => {
    const M0 = ValueAsStringSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The <code>FeatureGroupName</code> containing Records you retrieved in a batch.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  RecordIdentifierValueAsString: (() => {
    const M0 = ValueAsStringSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The value of the record identifier in string format.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  Record: (() => {
    const M0 = RecordSchema
    const M1 = Schema.Unknown.annotate({ description: 'The <code>Record</code> retrieved.' })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
}).annotate({ description: 'The output of Records that have been retrieved in a batch.' })

export type BatchGetRecordResultDetail = Schema.Schema.Type<typeof BatchGetRecordResultDetailSchema>

export const BatchGetRecordResultDetailsSchema = Schema.Array(
  BatchGetRecordResultDetailSchema,
).check(Schema.isMinLength(0))

export type BatchGetRecordResultDetails = Schema.Schema.Type<
  typeof BatchGetRecordResultDetailsSchema
>

export const MessageSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 2048, {
    expected: 'a string of at most 2048 characters',
  }),
)

export type Message = Schema.Schema.Type<typeof MessageSchema>

export const BatchGetRecordErrorSchema = Schema.Struct({
  FeatureGroupName: (() => {
    const M0 = ValueAsStringSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The name of the feature group that the record belongs to.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  RecordIdentifierValueAsString: (() => {
    const M0 = ValueAsStringSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'The value for the <code>RecordIdentifier</code> in string format of a Record from a <code>FeatureGroup</code> that is causing an error when attempting to be retrieved.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  ErrorCode: (() => {
    const M0 = ValueAsStringSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'The error code of an error that has occurred when attempting to retrieve a batch of Records. For more information on errors, see <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_feature_store_GetRecord.html#API_feature_store_GetRecord_Errors">Errors</a>.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  ErrorMessage: (() => {
    const M0 = MessageSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'The error message of an error that has occurred when attempting to retrieve a record in the batch.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
}).annotate({
  description: 'The error that has occurred when attempting to retrieve a batch of Records.',
})

export type BatchGetRecordError = Schema.Schema.Type<typeof BatchGetRecordErrorSchema>

export const BatchGetRecordErrorsSchema = Schema.Array(BatchGetRecordErrorSchema).check(
  Schema.isMinLength(0),
)

export type BatchGetRecordErrors = Schema.Schema.Type<typeof BatchGetRecordErrorsSchema>

export const FeatureGroupNameSchema = Schema.String.check(
  Schema.isPattern(/^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 64, {
    expected: 'a string of at most 64 characters',
  }),
)

export type FeatureGroupName = Schema.Schema.Type<typeof FeatureGroupNameSchema>

export const RecordIdentifiersSchema = Schema.Array(ValueAsStringSchema).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(100),
)

export type RecordIdentifiers = Schema.Schema.Type<typeof RecordIdentifiersSchema>

export const FeatureNamesSchema = Schema.Array(FeatureNameSchema).check(Schema.isMinLength(1))

export type FeatureNames = Schema.Schema.Type<typeof FeatureNamesSchema>

export const BatchGetRecordIdentifierSchema = Schema.Struct({
  FeatureGroupName: (() => {
    const M0 = FeatureGroupNameSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'A <code>FeatureGroupName</code> containing Records you are retrieving in a batch.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  RecordIdentifiersValueAsString: (() => {
    const M0 = RecordIdentifiersSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The value for a list of record identifiers in string format.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  FeatureNames: Schema.optionalKey(
    (() => {
      const M0 = FeatureNamesSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'List of names of Features to be retrieved. If not specified, the latest value for all the Features are returned.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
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
  description: 'The identifier that identifies the batch of Records you are retrieving in a batch.',
})

export type BatchGetRecordIdentifier = Schema.Schema.Type<typeof BatchGetRecordIdentifierSchema>

export const UnprocessedIdentifiersSchema = Schema.Array(BatchGetRecordIdentifierSchema).check(
  Schema.isMinLength(0),
)

export type UnprocessedIdentifiers = Schema.Schema.Type<typeof UnprocessedIdentifiersSchema>

export const BatchGetRecordResponseSchema = Schema.Struct({
  Records: (() => {
    const M0 = BatchGetRecordResultDetailsSchema
    const M1 = Schema.Unknown.annotate({
      description: 'A list of Records you requested to be retrieved in batch.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  Errors: (() => {
    const M0 = BatchGetRecordErrorsSchema
    const M1 = Schema.Unknown.annotate({
      description: 'A list of errors that have occurred when retrieving a batch of Records.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  UnprocessedIdentifiers: (() => {
    const M0 = UnprocessedIdentifiersSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'A unprocessed list of <code>FeatureGroup</code> names, with their corresponding <code>RecordIdentifier</code> value, and Feature name.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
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

export type BatchGetRecordResponse = Schema.Schema.Type<typeof BatchGetRecordResponseSchema>

export const ValidationErrorSchema = Schema.Unknown

export type ValidationError = Schema.Schema.Type<typeof ValidationErrorSchema>

export const InternalFailureSchema = Schema.Unknown

export type InternalFailure = Schema.Schema.Type<typeof InternalFailureSchema>

export const ServiceUnavailableSchema = Schema.Unknown

export type ServiceUnavailable = Schema.Schema.Type<typeof ServiceUnavailableSchema>

export const AccessForbiddenSchema = Schema.Unknown

export type AccessForbidden = Schema.Schema.Type<typeof AccessForbiddenSchema>

export const TargetStoreSchema = Schema.Literals(['OnlineStore', 'OfflineStore'])

export type TargetStore = Schema.Schema.Type<typeof TargetStoreSchema>

export const GetRecordResponseSchema = Schema.Struct({
  Record: Schema.optionalKey(
    (() => {
      const M0 = RecordSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The record you requested. A list of <code>FeatureValues</code>.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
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

export type GetRecordResponse = Schema.Schema.Type<typeof GetRecordResponseSchema>

export const ResourceNotFoundSchema = Schema.Unknown

export type ResourceNotFound = Schema.Schema.Type<typeof ResourceNotFoundSchema>

export const BatchGetRecordIdentifiersSchema = Schema.Array(BatchGetRecordIdentifierSchema).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(10),
)

export type BatchGetRecordIdentifiers = Schema.Schema.Type<typeof BatchGetRecordIdentifiersSchema>

export const BatchGetRecordRequestSchema = Schema.Struct({
  Identifiers: (() => {
    const M0 = BatchGetRecordIdentifiersSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'A list of <code>FeatureGroup</code> names, with their corresponding <code>RecordIdentifier</code> value, and Feature name that have been requested to be retrieved in batch.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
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

export type BatchGetRecordRequest = Schema.Schema.Type<typeof BatchGetRecordRequestSchema>

export const TargetStoresSchema = Schema.Array(TargetStoreSchema).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(2),
)

export type TargetStores = Schema.Schema.Type<typeof TargetStoresSchema>

export const DeletionModeSchema = Schema.Literals(['SoftDelete', 'HardDelete'])

export type DeletionMode = Schema.Schema.Type<typeof DeletionModeSchema>

export const DeleteRecordRequestSchema = Schema.Struct({})

export type DeleteRecordRequest = Schema.Schema.Type<typeof DeleteRecordRequestSchema>

export const GetRecordRequestSchema = Schema.Struct({})

export type GetRecordRequest = Schema.Schema.Type<typeof GetRecordRequestSchema>

export const PutRecordRequestSchema = Schema.Struct({
  Record: (() => {
    const M0 = RecordSchema
    const M1 = Schema.Unknown.annotate({
      description:
        '<p>List of FeatureValues to be inserted. This will be a full over-write. If you only want to update few of the feature values, do the following:</p> <ul> <li> <p>Use <code>GetRecord</code> to retrieve the latest record.</p> </li> <li> <p>Update the record returned from <code>GetRecord</code>. </p> </li> <li> <p>Use <code>PutRecord</code> to update feature values.</p> </li> </ul>',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  TargetStores: Schema.optionalKey(
    (() => {
      const M0 = TargetStoresSchema
      const M1 = Schema.Unknown.annotate({
        description:
          "A list of stores to which you're adding the record. By default, Feature Store adds the record to all of the stores that you're using for the <code>FeatureGroup</code>.",
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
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

export type PutRecordRequest = Schema.Schema.Type<typeof PutRecordRequestSchema>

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

export const postBatchGetRecordHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      Identifiers: Schema.Array(BatchGetRecordIdentifierSchema)
        .check(Schema.isMinLength(1), Schema.isMaxLength(10))
        .annotate({
          description:
            'A list of <code>FeatureGroup</code> names, with their corresponding <code>RecordIdentifier</code> value, and Feature name that have been requested to be retrieved in batch.',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(BatchGetRecordResponseSchema),
})

export const deleteFeatureGroupFeatureGroupNameRecordIdentifierValueAsStringEventTimeHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        FeatureGroupName: Schema.String.check(
          Schema.isPattern(/^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 64, {
            expected: 'a string of at most 64 characters',
          }),
        ),
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        RecordIdentifierValueAsString: Schema.String.check(
          Schema.isPattern(/.*/),
          Schema.makeFilter((input) => [...input].length <= 358400, {
            expected: 'a string of at most 358400 characters',
          }),
        ),
        EventTime: Schema.String.check(
          Schema.isPattern(/.*/),
          Schema.makeFilter((input) => [...input].length <= 358400, {
            expected: 'a string of at most 358400 characters',
          }),
        ),
        TargetStores: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(TargetStoreSchema).check(Schema.isMinLength(1), Schema.isMaxLength(2)),
            ),
          ),
        ),
        DeletionMode: Schema.optionalKey(Schema.Literals(['SoftDelete', 'HardDelete'])),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
      }),
    ),
  })

export const getFeatureGroupFeatureGroupNameRecordIdentifierValueAsStringHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      FeatureGroupName: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      RecordIdentifierValueAsString: Schema.String.check(
        Schema.isPattern(/.*/),
        Schema.makeFilter((input) => [...input].length <= 358400, {
          expected: 'a string of at most 358400 characters',
        }),
      ),
      FeatureName: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(FeatureNameSchema).check(Schema.isMinLength(1))),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetRecordResponseSchema),
})

export const putFeatureGroupFeatureGroupNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      FeatureGroupName: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      Record: Schema.Array(FeatureValueSchema)
        .check(Schema.isMinLength(1))
        .annotate({
          description:
            '<p>List of FeatureValues to be inserted. This will be a full over-write. If you only want to update few of the feature values, do the following:</p> <ul> <li> <p>Use <code>GetRecord</code> to retrieve the latest record.</p> </li> <li> <p>Update the record returned from <code>GetRecord</code>. </p> </li> <li> <p>Use <code>PutRecord</code> to update feature values.</p> </li> </ul>',
        }),
      TargetStores: Schema.optionalKey(
        Schema.Array(TargetStoreSchema)
          .check(Schema.isMinLength(1), Schema.isMaxLength(2))
          .annotate({
            description:
              "A list of stores to which you're adding the record. By default, Feature Store adds the record to all of the stores that you're using for the <code>FeatureGroup</code>.",
          }),
      ),
    }),
  ),
})
