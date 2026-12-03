import { t } from 'elysia'

export const ValueAsStringSchema = t.String({ pattern: '.*', maxLength: 358400 })

export const FeatureNameSchema = t.String({
  pattern: '^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}',
  minLength: 1,
  maxLength: 64,
})

export const FeatureValueSchema = t.Object(
  {
    FeatureName: t.Intersect([FeatureNameSchema, t.Unknown()]),
    ValueAsString: t.Intersect([ValueAsStringSchema, t.Unknown()]),
  },
  { description: 'The value associated with a feature.' },
)

export const RecordSchema = t.Array(FeatureValueSchema, { minItems: 1 })

export const BatchGetRecordResultDetailSchema = t.Object(
  {
    FeatureGroupName: t.Intersect([ValueAsStringSchema, t.Unknown()]),
    RecordIdentifierValueAsString: t.Intersect([ValueAsStringSchema, t.Unknown()]),
    Record: t.Intersect([RecordSchema, t.Unknown()]),
  },
  { description: 'The output of Records that have been retrieved in a batch.' },
)

export const BatchGetRecordResultDetailsSchema = t.Array(BatchGetRecordResultDetailSchema, {
  minItems: 0,
})

export const MessageSchema = t.String({ maxLength: 2048 })

export const BatchGetRecordErrorSchema = t.Object(
  {
    FeatureGroupName: t.Intersect([ValueAsStringSchema, t.Unknown()]),
    RecordIdentifierValueAsString: t.Intersect([ValueAsStringSchema, t.Unknown()]),
    ErrorCode: t.Intersect([ValueAsStringSchema, t.Unknown()]),
    ErrorMessage: t.Intersect([MessageSchema, t.Unknown()]),
  },
  { description: 'The error that has occurred when attempting to retrieve a batch of Records.' },
)

export const BatchGetRecordErrorsSchema = t.Array(BatchGetRecordErrorSchema, { minItems: 0 })

export const FeatureGroupNameSchema = t.String({
  pattern: '^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}',
  minLength: 1,
  maxLength: 64,
})

export const RecordIdentifiersSchema = t.Array(ValueAsStringSchema, { minItems: 1, maxItems: 100 })

export const FeatureNamesSchema = t.Array(FeatureNameSchema, { minItems: 1 })

export const BatchGetRecordIdentifierSchema = t.Object(
  {
    FeatureGroupName: t.Intersect([FeatureGroupNameSchema, t.Unknown()]),
    RecordIdentifiersValueAsString: t.Intersect([RecordIdentifiersSchema, t.Unknown()]),
    FeatureNames: t.Optional(t.Intersect([FeatureNamesSchema, t.Unknown()])),
  },
  {
    description:
      'The identifier that identifies the batch of Records you are retrieving in a batch.',
  },
)

export const UnprocessedIdentifiersSchema = t.Array(BatchGetRecordIdentifierSchema, { minItems: 0 })

export const BatchGetRecordResponseSchema = t.Object({
  Records: t.Intersect([BatchGetRecordResultDetailsSchema, t.Unknown()]),
  Errors: t.Intersect([BatchGetRecordErrorsSchema, t.Unknown()]),
  UnprocessedIdentifiers: t.Intersect([UnprocessedIdentifiersSchema, t.Unknown()]),
})

export const ValidationErrorSchema = t.Unknown()

export const InternalFailureSchema = t.Unknown()

export const ServiceUnavailableSchema = t.Unknown()

export const AccessForbiddenSchema = t.Unknown()

export const TargetStoreSchema = t.UnionEnum(['OnlineStore', 'OfflineStore'], {
  default: undefined,
})

export const GetRecordResponseSchema = t.Object({
  Record: t.Optional(t.Intersect([RecordSchema, t.Unknown()])),
})

export const ResourceNotFoundSchema = t.Unknown()

export const BatchGetRecordIdentifiersSchema = t.Array(BatchGetRecordIdentifierSchema, {
  minItems: 1,
  maxItems: 10,
})

export const BatchGetRecordRequestSchema = t.Object(
  { Identifiers: t.Intersect([BatchGetRecordIdentifiersSchema, t.Unknown()]) },
  { title: 'BatchGetRecordRequest' },
)

export const TargetStoresSchema = t.Array(TargetStoreSchema, { minItems: 1, maxItems: 2 })

export const DeletionModeSchema = t.UnionEnum(['SoftDelete', 'HardDelete'], { default: undefined })

export const DeleteRecordRequestSchema = t.Object({}, { title: 'DeleteRecordRequest' })

export const GetRecordRequestSchema = t.Object({}, { title: 'GetRecordRequest' })

export const PutRecordRequestSchema = t.Object(
  {
    Record: t.Intersect([RecordSchema, t.Unknown()]),
    TargetStores: t.Optional(t.Intersect([TargetStoresSchema, t.Unknown()])),
  },
  { title: 'PutRecordRequest' },
)
