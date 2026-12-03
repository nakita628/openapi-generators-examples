import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ResourceMetadataSchema = Schema.Struct({
  self: Schema.String,
  resource_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type ResourceMetadata = Schema.Schema.Type<typeof ResourceMetadataSchema>

export const ResourceSchema = Schema.Struct({
  kind: Schema.String,
  metadata: ResourceMetadataSchema,
})

export type Resource = Schema.Schema.Type<typeof ResourceSchema>

export const ConfigSourceSchema = Schema.String

export type ConfigSource = Schema.Schema.Type<typeof ConfigSourceSchema>

export const ConfigSynonymDataSchema = Schema.Struct({
  name: Schema.String,
  value: Schema.optionalKey(Schema.NullOr(Schema.String)),
  source: ConfigSourceSchema,
})

export type ConfigSynonymData = Schema.Schema.Type<typeof ConfigSynonymDataSchema>

export const AbstractConfigDataSchema = (() => {
  const M0 = ResourceSchema
  const M1 = Schema.Struct({
    cluster_id: Schema.String,
    name: Schema.String,
    value: Schema.optionalKey(Schema.NullOr(Schema.String)),
    is_default: Schema.Boolean,
    is_read_only: Schema.Boolean,
    is_sensitive: Schema.Boolean,
    source: ConfigSourceSchema,
    synonyms: Schema.Array(ConfigSynonymDataSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type AbstractConfigData = Schema.Schema.Type<typeof AbstractConfigDataSchema>

export const AclResourceTypeSchema = Schema.Literals([
  'UNKNOWN',
  'ANY',
  'TOPIC',
  'GROUP',
  'CLUSTER',
  'TRANSACTIONAL_ID',
  'DELEGATION_TOKEN',
])

export type AclResourceType = Schema.Schema.Type<typeof AclResourceTypeSchema>

export const AclPatternTypeSchema = Schema.String

export type AclPatternType = Schema.Schema.Type<typeof AclPatternTypeSchema>

export const AclOperationSchema = Schema.String

export type AclOperation = Schema.Schema.Type<typeof AclOperationSchema>

export const AclPermissionSchema = Schema.String

export type AclPermission = Schema.Schema.Type<typeof AclPermissionSchema>

export const AclDataSchema = (() => {
  const M0 = ResourceSchema
  const M1 = Schema.Struct({
    cluster_id: Schema.String,
    resource_type: AclResourceTypeSchema,
    resource_name: Schema.String,
    pattern_type: AclPatternTypeSchema,
    principal: Schema.String,
    host: Schema.String,
    operation: AclOperationSchema,
    permission: AclPermissionSchema,
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type AclData = Schema.Schema.Type<typeof AclDataSchema>

export const ResourceCollectionMetadataSchema = Schema.Struct({
  self: Schema.String,
  next: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type ResourceCollectionMetadata = Schema.Schema.Type<typeof ResourceCollectionMetadataSchema>

export const ResourceCollectionSchema = Schema.Struct({
  kind: Schema.String,
  metadata: ResourceCollectionMetadataSchema,
})

export type ResourceCollection = Schema.Schema.Type<typeof ResourceCollectionSchema>

export const AclDataListSchema = (() => {
  const M0 = ResourceCollectionSchema
  const M1 = Schema.Struct({ data: Schema.Array(AclDataSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type AclDataList = Schema.Schema.Type<typeof AclDataListSchema>

export const AlterConfigBatchRequestDataSchema = Schema.Struct({
  data: Schema.Array(
    Schema.Struct({
      name: Schema.String,
      value: Schema.optionalKey(Schema.NullOr(Schema.String)),
      operation: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
  ),
  validate_only: Schema.optionalKey(Schema.Boolean),
})

export type AlterConfigBatchRequestData = Schema.Schema.Type<
  typeof AlterConfigBatchRequestDataSchema
>

export const AnyValueSchema = Schema.NullOr(Schema.Unknown)

export type AnyValue = Schema.Schema.Type<typeof AnyValueSchema>

export const AuthorizedOperationsSchema = Schema.Array(Schema.String)

export type AuthorizedOperations = Schema.Schema.Type<typeof AuthorizedOperationsSchema>

export const BrokerConfigDataSchema = (() => {
  const M0 = AbstractConfigDataSchema
  const M1 = Schema.Struct({ broker_id: Schema.Number.check(Schema.isInt()) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type BrokerConfigData = Schema.Schema.Type<typeof BrokerConfigDataSchema>

export const BrokerConfigDataListSchema = (() => {
  const M0 = ResourceCollectionSchema
  const M1 = Schema.Struct({ data: Schema.Array(BrokerConfigDataSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type BrokerConfigDataList = Schema.Schema.Type<typeof BrokerConfigDataListSchema>

export const RelationshipSchema = Schema.Struct({ related: Schema.String })

export type Relationship = Schema.Schema.Type<typeof RelationshipSchema>

export const BrokerDataSchema = (() => {
  const M0 = ResourceSchema
  const M1 = Schema.Struct({
    cluster_id: Schema.String,
    broker_id: Schema.Number.check(Schema.isInt()),
    host: Schema.optionalKey(Schema.NullOr(Schema.String)),
    port: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    rack: Schema.optionalKey(Schema.NullOr(Schema.String)),
    configs: RelationshipSchema,
    partition_replicas: RelationshipSchema,
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type BrokerData = Schema.Schema.Type<typeof BrokerDataSchema>

export const BrokerDataListSchema = (() => {
  const M0 = ResourceCollectionSchema
  const M1 = Schema.Struct({ data: Schema.Array(BrokerDataSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type BrokerDataList = Schema.Schema.Type<typeof BrokerDataListSchema>

export const ClusterConfigTypeSchema = Schema.String

export type ClusterConfigType = Schema.Schema.Type<typeof ClusterConfigTypeSchema>

export const ClusterConfigDataSchema = (() => {
  const M0 = AbstractConfigDataSchema
  const M1 = Schema.Struct({ config_type: ClusterConfigTypeSchema })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ClusterConfigData = Schema.Schema.Type<typeof ClusterConfigDataSchema>

export const ClusterConfigDataListSchema = (() => {
  const M0 = ResourceCollectionSchema
  const M1 = Schema.Struct({ data: Schema.Array(ClusterConfigDataSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ClusterConfigDataList = Schema.Schema.Type<typeof ClusterConfigDataListSchema>

export const ClusterDataSchema = (() => {
  const M0 = ResourceSchema
  const M1 = Schema.Struct({
    cluster_id: Schema.String,
    controller: Schema.optionalKey(RelationshipSchema),
    acls: RelationshipSchema,
    brokers: RelationshipSchema,
    broker_configs: RelationshipSchema,
    consumer_groups: RelationshipSchema,
    topics: RelationshipSchema,
    partition_reassignments: RelationshipSchema,
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ClusterData = Schema.Schema.Type<typeof ClusterDataSchema>

export const ClusterDataListSchema = (() => {
  const M0 = ResourceCollectionSchema
  const M1 = Schema.Struct({ data: Schema.Array(ClusterDataSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ClusterDataList = Schema.Schema.Type<typeof ClusterDataListSchema>

export const CreateAclRequestDataSchema = Schema.Struct({
  resource_type: AclResourceTypeSchema,
  resource_name: Schema.String,
  pattern_type: AclPatternTypeSchema,
  principal: Schema.String,
  host: Schema.String,
  operation: AclOperationSchema,
  permission: AclPermissionSchema,
})

export type CreateAclRequestData = Schema.Schema.Type<typeof CreateAclRequestDataSchema>

export const CreateAclRequestDataListSchema = Schema.Struct({
  data: Schema.Array(CreateAclRequestDataSchema),
})

export type CreateAclRequestDataList = Schema.Schema.Type<typeof CreateAclRequestDataListSchema>

export const CreateTopicRequestDataSchema = Schema.Struct({
  topic_name: Schema.String,
  partitions_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  replication_factor: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  replicas_assignments: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Array(Schema.Number.check(Schema.isInt()))),
  ),
  configs: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        name: Schema.String,
        value: Schema.optionalKey(Schema.NullOr(Schema.String)),
      }),
    ),
  ),
  validate_only: Schema.optionalKey(Schema.Boolean),
})

export type CreateTopicRequestData = Schema.Schema.Type<typeof CreateTopicRequestDataSchema>

export const ConsumerAssignmentDataSchema = (() => {
  const M0 = ResourceSchema
  const M1 = Schema.Struct({
    cluster_id: Schema.String,
    consumer_group_id: Schema.String,
    consumer_id: Schema.String,
    topic_name: Schema.String,
    partition_id: Schema.Number.check(Schema.isInt()),
    partition: RelationshipSchema,
    lag: RelationshipSchema,
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ConsumerAssignmentData = Schema.Schema.Type<typeof ConsumerAssignmentDataSchema>

export const ConsumerAssignmentDataListSchema = (() => {
  const M0 = ResourceCollectionSchema
  const M1 = Schema.Struct({ data: Schema.Array(ConsumerAssignmentDataSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ConsumerAssignmentDataList = Schema.Schema.Type<typeof ConsumerAssignmentDataListSchema>

export const ConsumerDataSchema = (() => {
  const M0 = ResourceSchema
  const M1 = Schema.Struct({
    cluster_id: Schema.String,
    consumer_group_id: Schema.String,
    consumer_id: Schema.String,
    instance_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    client_id: Schema.String,
    assignments: RelationshipSchema,
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ConsumerData = Schema.Schema.Type<typeof ConsumerDataSchema>

export const ConsumerDataListSchema = (() => {
  const M0 = ResourceCollectionSchema
  const M1 = Schema.Struct({ data: Schema.Array(ConsumerDataSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ConsumerDataList = Schema.Schema.Type<typeof ConsumerDataListSchema>

export const ConsumerGroupStateSchema = Schema.String

export type ConsumerGroupState = Schema.Schema.Type<typeof ConsumerGroupStateSchema>

export const ConsumerGroupTypeSchema = Schema.String

export type ConsumerGroupType = Schema.Schema.Type<typeof ConsumerGroupTypeSchema>

export const ConsumerGroupDataSchema = (() => {
  const M0 = ResourceSchema
  const M1 = Schema.Struct({
    cluster_id: Schema.String,
    consumer_group_id: Schema.String,
    is_simple: Schema.Boolean,
    partition_assignor: Schema.String,
    state: ConsumerGroupStateSchema,
    type: ConsumerGroupTypeSchema,
    is_mixed_consumer_group: Schema.Boolean,
    coordinator: RelationshipSchema,
    consumers: RelationshipSchema,
    lag_summary: RelationshipSchema,
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ConsumerGroupData = Schema.Schema.Type<typeof ConsumerGroupDataSchema>

export const ConsumerGroupDataListSchema = (() => {
  const M0 = ResourceCollectionSchema
  const M1 = Schema.Struct({ data: Schema.Array(ConsumerGroupDataSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ConsumerGroupDataList = Schema.Schema.Type<typeof ConsumerGroupDataListSchema>

export const ConsumerLagDataSchema = (() => {
  const M0 = ResourceSchema
  const M1 = Schema.Struct({
    cluster_id: Schema.String,
    consumer_group_id: Schema.String,
    topic_name: Schema.String,
    partition_id: Schema.Number.check(Schema.isInt()),
    current_offset: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    log_end_offset: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    lag: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    consumer_id: Schema.String,
    instance_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    client_id: Schema.String,
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ConsumerLagData = Schema.Schema.Type<typeof ConsumerLagDataSchema>

export const ConsumerLagDataListSchema = (() => {
  const M0 = ResourceCollectionSchema
  const M1 = Schema.Struct({ data: Schema.Array(ConsumerLagDataSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ConsumerLagDataList = Schema.Schema.Type<typeof ConsumerLagDataListSchema>

export const ConsumerGroupLagSummaryDataSchema = (() => {
  const M0 = ResourceSchema
  const M1 = Schema.Struct({
    cluster_id: Schema.String,
    consumer_group_id: Schema.String,
    max_lag_consumer_id: Schema.String,
    max_lag_instance_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    max_lag_client_id: Schema.String,
    max_lag_topic_name: Schema.String,
    max_lag_partition_id: Schema.Number.check(Schema.isInt()),
    max_lag: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    total_lag: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    max_lag_consumer: RelationshipSchema,
    max_lag_partition: RelationshipSchema,
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ConsumerGroupLagSummaryData = Schema.Schema.Type<
  typeof ConsumerGroupLagSummaryDataSchema
>

export const ErrorSchema = Schema.Struct({
  error_code: Schema.Number.check(Schema.isInt32()),
  message: Schema.NullOr(Schema.String),
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const PartitionDataSchema = (() => {
  const M0 = ResourceSchema
  const M1 = Schema.Struct({
    cluster_id: Schema.String,
    topic_name: Schema.String,
    partition_id: Schema.Number.check(Schema.isInt()),
    leader: Schema.optionalKey(RelationshipSchema),
    replicas: RelationshipSchema,
    reassignment: RelationshipSchema,
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type PartitionData = Schema.Schema.Type<typeof PartitionDataSchema>

export const PartitionDataListSchema = (() => {
  const M0 = ResourceCollectionSchema
  const M1 = Schema.Struct({ data: Schema.Array(PartitionDataSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type PartitionDataList = Schema.Schema.Type<typeof PartitionDataListSchema>

export const PartitionWithOffsetsDataSchema = (() => {
  const M0 = ResourceSchema
  const M1 = Schema.Struct({
    cluster_id: Schema.String,
    topic_name: Schema.String,
    partition_id: Schema.Number.check(Schema.isInt()),
    earliest_offset: Schema.Unknown,
    latest_offset: Schema.Unknown,
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type PartitionWithOffsetsData = Schema.Schema.Type<typeof PartitionWithOffsetsDataSchema>

export const ProduceResponseDataSchema = Schema.NullOr(
  Schema.Struct({
    size: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    type: Schema.NullOr(Schema.String),
    subject: Schema.optionalKey(Schema.NullOr(Schema.String)),
    schema_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    schema_version: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  }),
)

export type ProduceResponseData = Schema.Schema.Type<typeof ProduceResponseDataSchema>

export const ProduceBatchResponseSuccessEntrySchema = Schema.Struct({
  id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 80, {
      expected: 'a string of at most 80 characters',
    }),
  ).annotate({ description: 'Batch entry ID.' }),
  cluster_id: Schema.optionalKey(Schema.String),
  topic_name: Schema.optionalKey(Schema.String),
  partition_id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  offset: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  timestamp: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  key: Schema.optionalKey(ProduceResponseDataSchema),
  value: Schema.optionalKey(ProduceResponseDataSchema),
})

export type ProduceBatchResponseSuccessEntry = Schema.Schema.Type<
  typeof ProduceBatchResponseSuccessEntrySchema
>

export const ProduceBatchResponseFailureEntrySchema = Schema.Struct({
  id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 80, {
      expected: 'a string of at most 80 characters',
    }),
  ).annotate({ description: 'Batch entry ID.' }),
  error_code: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Error code.' }),
  message: Schema.optionalKey(Schema.String.annotate({ description: 'Error message.' })),
})

export type ProduceBatchResponseFailureEntry = Schema.Schema.Type<
  typeof ProduceBatchResponseFailureEntrySchema
>

export const ProduceBatchResponseSchema = Schema.Struct({
  successes: Schema.optionalKey(
    Schema.Array(ProduceBatchResponseSuccessEntrySchema).annotate({
      description: 'Successful batch results.',
    }),
  ),
  failures: Schema.optionalKey(
    Schema.Array(ProduceBatchResponseFailureEntrySchema).annotate({
      description: 'Failed batch results.',
    }),
  ),
}).annotate({ description: 'Response for producing a batch of records.' })

export type ProduceBatchResponse = Schema.Schema.Type<typeof ProduceBatchResponseSchema>

export const ProduceResponseSchema = Schema.Struct({
  error_code: Schema.Number.check(Schema.isInt32()),
  message: Schema.optionalKey(Schema.String),
  cluster_id: Schema.optionalKey(Schema.String),
  topic_name: Schema.optionalKey(Schema.String),
  partition_id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  offset: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  timestamp: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  key: Schema.optionalKey(ProduceResponseDataSchema),
  value: Schema.optionalKey(ProduceResponseDataSchema),
})

export type ProduceResponse = Schema.Schema.Type<typeof ProduceResponseSchema>

export const ProduceRequestHeaderSchema = Schema.Struct({
  name: Schema.String,
  value: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type ProduceRequestHeader = Schema.Schema.Type<typeof ProduceRequestHeaderSchema>

export const ProduceRequestDataSchema = Schema.NullOr(
  Schema.Struct({
    type: Schema.optionalKey(Schema.String),
    subject: Schema.optionalKey(Schema.NullOr(Schema.String)),
    subject_name_strategy: Schema.optionalKey(Schema.NullOr(Schema.String)),
    schema_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    schema_version: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    schema: Schema.optionalKey(Schema.NullOr(Schema.String)),
    data: Schema.optionalKey(AnyValueSchema),
  }),
)

export type ProduceRequestData = Schema.Schema.Type<typeof ProduceRequestDataSchema>

export const ProduceBatchRequestEntrySchema = Schema.Struct({
  id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 80, {
      expected: 'a string of at most 80 characters',
    }),
  ).annotate({ description: 'Batch entry ID.' }),
  partition_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  headers: Schema.optionalKey(Schema.Array(ProduceRequestHeaderSchema)),
  key: Schema.optionalKey(ProduceRequestDataSchema),
  value: Schema.optionalKey(ProduceRequestDataSchema),
  timestamp: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
})

export type ProduceBatchRequestEntry = Schema.Schema.Type<typeof ProduceBatchRequestEntrySchema>

export const ProduceBatchRequestSchema = Schema.Struct({
  entries: Schema.Array(ProduceBatchRequestEntrySchema),
}).annotate({ description: 'Request for producing a batch of records.' })

export type ProduceBatchRequest = Schema.Schema.Type<typeof ProduceBatchRequestSchema>

export const ProduceRequestSchema = Schema.Struct({
  partition_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  headers: Schema.optionalKey(Schema.Array(ProduceRequestHeaderSchema)),
  key: Schema.optionalKey(ProduceRequestDataSchema),
  value: Schema.optionalKey(ProduceRequestDataSchema),
  timestamp: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
})

export type ProduceRequest = Schema.Schema.Type<typeof ProduceRequestSchema>

export const ReassignmentDataSchema = (() => {
  const M0 = ResourceSchema
  const M1 = Schema.Struct({
    cluster_id: Schema.String,
    topic_name: Schema.String,
    partition_id: Schema.Number.check(Schema.isInt()),
    adding_replicas: Schema.Array(Schema.Number.check(Schema.isInt())),
    removing_replicas: Schema.Array(Schema.Number.check(Schema.isInt())),
    replicas: RelationshipSchema,
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ReassignmentData = Schema.Schema.Type<typeof ReassignmentDataSchema>

export const ReassignmentDataListSchema = (() => {
  const M0 = ResourceCollectionSchema
  const M1 = Schema.Struct({ data: Schema.Array(ReassignmentDataSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ReassignmentDataList = Schema.Schema.Type<typeof ReassignmentDataListSchema>

export const ReplicaDataSchema = (() => {
  const M0 = ResourceSchema
  const M1 = Schema.Struct({
    cluster_id: Schema.String,
    topic_name: Schema.String,
    partition_id: Schema.Number.check(Schema.isInt()),
    broker_id: Schema.Number.check(Schema.isInt()),
    is_leader: Schema.Boolean,
    is_in_sync: Schema.Boolean,
    broker: RelationshipSchema,
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ReplicaData = Schema.Schema.Type<typeof ReplicaDataSchema>

export const ReplicaDataListSchema = (() => {
  const M0 = ResourceCollectionSchema
  const M1 = Schema.Struct({ data: Schema.Array(ReplicaDataSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ReplicaDataList = Schema.Schema.Type<typeof ReplicaDataListSchema>

export const TopicConfigDataSchema = (() => {
  const M0 = AbstractConfigDataSchema
  const M1 = Schema.Struct({ topic_name: Schema.String })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type TopicConfigData = Schema.Schema.Type<typeof TopicConfigDataSchema>

export const TopicConfigDataListSchema = (() => {
  const M0 = ResourceCollectionSchema
  const M1 = Schema.Struct({ data: Schema.Array(TopicConfigDataSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type TopicConfigDataList = Schema.Schema.Type<typeof TopicConfigDataListSchema>

export const TopicDataSchema = (() => {
  const M0 = ResourceSchema
  const M1 = Schema.Struct({
    cluster_id: Schema.String,
    topic_name: Schema.String,
    is_internal: Schema.Boolean,
    replication_factor: Schema.Number.check(Schema.isInt()),
    partitions_count: Schema.Number.check(Schema.isInt()),
    partitions: RelationshipSchema,
    configs: RelationshipSchema,
    partition_reassignments: RelationshipSchema,
    authorized_operations: Schema.optionalKey(AuthorizedOperationsSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type TopicData = Schema.Schema.Type<typeof TopicDataSchema>

export const TopicDataListSchema = (() => {
  const M0 = ResourceCollectionSchema
  const M1 = Schema.Struct({ data: Schema.Array(TopicDataSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type TopicDataList = Schema.Schema.Type<typeof TopicDataListSchema>

export const UpdateConfigRequestDataSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type UpdateConfigRequestData = Schema.Schema.Type<typeof UpdateConfigRequestDataSchema>

export const UpdatePartitionCountRequestDataSchema = Schema.Struct({
  partitions_count: Schema.Number.check(Schema.isInt32()),
})

export type UpdatePartitionCountRequestData = Schema.Schema.Type<
  typeof UpdatePartitionCountRequestDataSchema
>

export const AclHostParamsSchema = Schema.String
export const AclOperationParamsSchema = AclOperationSchema
export const AclOperationRequiredParamsSchema = AclOperationSchema
export const AclPatternTypeParamsSchema = AclPatternTypeSchema
export const AclPatternTypeRequiredParamsSchema = AclPatternTypeSchema
export const AclPermissionParamsSchema = AclPermissionSchema
export const AclPermissionRequiredParamsSchema = AclPermissionSchema
export const AclPrincipalParamsSchema = Schema.String
export const AclResourceNameParamsSchema = Schema.String
export const AclResourceTypeParamsSchema = AclResourceTypeSchema
export const AclResourceTypeRequiredParamsSchema = AclResourceTypeSchema
export const BrokerIdParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const ClusterIdParamsSchema = Schema.String
export const ConfigNameParamsSchema = Schema.String
export const ConsumerGroupIdParamsSchema = Schema.String
export const ConsumerIdParamsSchema = Schema.String
export const IncludeAuthorizedOperationsParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const OffsetTypeParamsSchema = Schema.String
export const PartitionIdParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const TopicNameParamsSchema = Schema.String

export const AlterBrokerConfigBatchRequestRequestBody = {
  description: 'The alter broker configuration parameter batch request.',
  content: {
    'application/json': {
      schema: AlterConfigBatchRequestDataSchema,
      example: {
        data: [
          { name: 'max.connections', operation: 'DELETE' },
          { name: 'compression.type', value: 'gzip' },
        ],
      },
    },
  },
}
export const AlterClusterConfigBatchRequestRequestBody = {
  description: 'The alter cluster configuration parameter batch request.',
  content: {
    'application/json': {
      schema: AlterConfigBatchRequestDataSchema,
      example: {
        data: [
          { name: 'max.connections', operation: 'DELETE' },
          { name: 'compression.type', value: 'gzip' },
        ],
      },
    },
  },
}
export const AlterTopicConfigBatchRequestRequestBody = {
  description: 'The alter topic configuration parameter batch request.',
  content: {
    'application/json': {
      schema: AlterConfigBatchRequestDataSchema,
      examples: {
        batch_alter_topic_configs: {
          value: {
            data: [
              { name: 'cleanup.policy', operation: 'DELETE' },
              { name: 'compression.type', value: 'gzip' },
            ],
          },
        },
        validate_only_batch_alter_topic_configs: {
          value: {
            data: [
              { name: 'cleanup.policy', operation: 'DELETE' },
              { name: 'compression.type', value: 'gzip' },
            ],
            validate_only: true,
          },
        },
      },
    },
  },
}
export const CreateAclRequestRequestBody = {
  description: 'The ACL creation request.',
  content: {
    'application/json': {
      schema: CreateAclRequestDataSchema,
      example: {
        resource_type: 'CLUSTER',
        resource_name: 'kafka-cluster',
        pattern_type: 'LITERAL',
        principal: 'principalType:principalName',
        host: '*',
        operation: 'DESCRIBE',
        permission: 'DENY',
      },
    },
  },
}
export const BatchCreateAclRequestRequestBody = {
  description: 'The batch ACL creation request.',
  content: {
    'application/json': {
      schema: CreateAclRequestDataListSchema,
      example: {
        data: [
          {
            resource_type: 'CLUSTER',
            resource_name: 'kafka-cluster',
            pattern_type: 'LITERAL',
            principal: 'principalType:principalName',
            host: '*',
            operation: 'DESCRIBE',
            permission: 'DENY',
          },
          {
            resource_type: 'TOPIC',
            resource_name: 'kafka-cluster',
            pattern_type: 'LITERAL',
            principal: 'principalType:principalName',
            host: '*',
            operation: 'READ',
            permission: 'ALLOW',
          },
        ],
      },
    },
  },
}
export const CreateTopicRequestRequestBody = {
  description: 'The topic creation request.',
  content: {
    'application/json': {
      schema: CreateTopicRequestDataSchema,
      examples: {
        uniform_replication: {
          value: {
            topic_name: 'topic-X',
            partitions_count: 64,
            replication_factor: 3,
            configs: [
              { name: 'cleanup.policy', value: 'compact' },
              { name: 'compression.type', value: 'gzip' },
            ],
          },
        },
        explicit_replicas_assignments: {
          value: {
            topic_name: 'topic-X',
            replicas_assignments: { '0': [1, 2], '1': [2, 3], '2': [3, 1] },
            configs: [
              { name: 'cleanup.policy', value: 'compact' },
              { name: 'compression.type', value: 'gzip' },
            ],
          },
        },
        dry_run_create_topic: {
          value: {
            topic_name: 'topic-X',
            partitions_count: 64,
            replication_factor: 3,
            validate_only: true,
          },
        },
      },
    },
  },
}
export const ProduceBatchRequestRequestBody = {
  description:
    'A batch of records to be produced to Kafka. The delivery reports are sent in the response in the same order as the records in the request.',
  content: {
    'application/json': {
      schema: ProduceBatchRequestSchema,
      examples: {
        string_batch: {
          description: 'If using type, one of "BINARY", "JSON" or "STRING" is required.',
          value: {
            entries: [
              { id: '1', value: { type: 'STRING', data: 'My first message' } },
              { id: '2', value: { type: 'STRING', data: 'My second message' } },
            ],
          },
        },
      },
    },
  },
}
export const ProduceRequestRequestBody = {
  description:
    'A single record to be produced to Kafka. To produce multiple records in the same request, simply concatenate the records. The delivery reports are concatenated in the same order as the records are sent.',
  content: {
    'application/json': {
      schema: ProduceRequestSchema,
      examples: {
        binary_and_json: {
          description: 'If using type, one of "BINARY", "JSON" or "STRING" is required.',
          value: {
            partition_id: 1,
            headers: [
              { name: 'Header-1', value: 'SGVhZGVyLTE=' },
              { name: 'Header-2', value: 'SGVhZGVyLTI=' },
            ],
            key: { type: 'BINARY', data: 'Zm9vYmFy' },
            value: { type: 'JSON', data: { foo: 'bar' } },
            timestamp: '2021-02-05T19:14:42Z',
          },
        },
        binary_and_avro_with_subject_and_raw_schema: {
          description:
            'If using type, one of "BINARY", "JSON", "STRING", or using the schema field is required.',
          value: {
            partition_id: 1,
            headers: [
              { name: 'Header-1', value: 'SGVhZGVyLTE=' },
              { name: 'Header-2', value: 'SGVhZGVyLTI=' },
            ],
            key: { type: 'BINARY', data: 'Zm9vYmFy' },
            value: {
              type: 'AVRO',
              subject: 'topic-1-key',
              schema: '{\\"type\\":\\"string\\"}',
              data: 'foobar',
            },
            timestamp: '2021-02-05T19:14:42Z',
          },
        },
        string: {
          description: 'If using type, one of "BINARY", "JSON" or "STRING" is required.',
          value: { value: { type: 'STRING', data: 'My message' } },
        },
        schema_id_and_schema_version: {
          description:
            'If not setting type, the record is assumed to use a schema. The actual schema is queried from Schema Registry based on the subject, schema_id and schema_version. You can specify the subject directly or you can use subject_name_strategy. If neither is specified, subject_name_strategy is assumed to be TOPIC_NAME. You can use either schema_id or schema_version to identify the actual schema in the subject.',
          value: {
            key: { subject_name_strategy: 'TOPIC_NAME', schema_id: 1, data: 1000 },
            value: { schema_version: 1, data: { foo: 'bar' } },
          },
        },
        latest_schema: {
          description:
            'If neither schema_id or schema_version are specified, the latest schema for the subject is used. This should be the preferred way of using the API. You should register the schema with Schema Registry directly, then on Kafka REST you do not need to say anything about the schema and we will fetch the latest one for you.',
          value: { key: { data: 1000 }, value: { data: 'foobar' } },
        },
        null_and_empty_data: {
          description: 'data can be omitted or can be null.',
          value: { key: { schema_id: 1 }, value: { schema_version: 1, data: null } },
        },
        empty_value: {
          description: 'key or value can be omitted entirely.',
          value: { key: { data: 1000 } },
        },
      },
    },
  },
}
export const UpdateBrokerConfigRequestRequestBody = {
  description: 'The broker configuration parameter update request.',
  content: {
    'application/json': { schema: UpdateConfigRequestDataSchema, example: { value: 'gzip' } },
  },
}
export const UpdateClusterConfigRequestRequestBody = {
  description: 'The cluster configuration parameter update request.',
  content: {
    'application/json': { schema: UpdateConfigRequestDataSchema, example: { value: 'gzip' } },
  },
}
export const UpdateTopicConfigRequestRequestBody = {
  description: 'The topic configuration parameter update request.',
  content: {
    'application/json': { schema: UpdateConfigRequestDataSchema, example: { value: 'gzip' } },
  },
}
export const UpdatePartitionCountRequestRequestBody = {
  description: 'The number of partitions to increase the partition count to.',
  content: {
    'application/json': {
      schema: UpdatePartitionCountRequestDataSchema,
      example: { partitions_count: 10 },
    },
  },
}

export const CreateTopicResponseResponse = {
  description: 'The created topic.',
  content: {
    'application/json': {
      schema: TopicDataSchema,
      example: {
        kind: 'KafkaTopic',
        metadata: {
          self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-X',
          resource_name: 'crn:///kafka=cluster-1/topic=topic-X',
        },
        cluster_id: 'cluster-1',
        topic_name: 'topic-X',
        is_internal: false,
        replication_factor: 3,
        partitions_count: 1,
        partitions: {
          related:
            'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-X/partitions',
        },
        configs: {
          related:
            'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-X/configs',
        },
        partition_reassignments: {
          related:
            'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-X/partitions/-/reassignments',
        },
      },
    },
  },
}
export const DeleteAclsResponseResponse = {
  description: 'The list of deleted ACLs.',
  content: {
    'application/json': {
      schema: Schema.Struct({ data: Schema.Array(AclDataSchema) }),
      example: {
        data: [
          {
            kind: 'KafkaAcl',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/acls?resource_type=TOPIC&resource_name=topic-&pattern_type=PREFIXED&principal=User%3Aalice&host=*&operation=ALL&permission=ALLOW',
            },
            cluster_id: 'cluster-1',
            resource_type: 'TOPIC',
            resource_name: 'topic-',
            pattern_type: 'PREFIXED',
            principal: 'User:alice',
            host: '*',
            operation: 'ALL',
            permission: 'ALLOW',
          },
          {
            kind: 'KafkaAcl',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/acls?resource_type=CLUSTER&resource_name=kafka-cluster&pattern_type=LITERAL&principal=User%3Aalice&host=*&operation=DESCRIBE&permission=DENY',
            },
            cluster_id: 'cluster-1',
            resource_type: 'CLUSTER',
            resource_name: 'kafka-cluster',
            pattern_type: 'LITERAL',
            principal: 'User:alice',
            host: '*',
            operation: 'DESCRIBE',
            permission: 'DENY',
          },
        ],
      },
    },
  },
}
export const GetBrokerConfigResponseResponse = {
  description: 'The broker configuration parameter.',
  content: {
    'application/json': {
      schema: BrokerConfigDataSchema,
      example: {
        kind: 'KafkaBrokerConfig',
        metadata: {
          self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/brokers/1/configs/compression.type',
          resource_name: 'crn:///kafka=cluster-1/broker=1/config=compression.type',
        },
        cluster_id: 'cluster-1',
        broker_id: 1,
        name: 'compression.type',
        value: 'gzip',
        is_default: false,
        is_read_only: false,
        is_sensitive: false,
        source: 'DYNAMIC_BROKER_CONFIG',
        synonyms: [
          { name: 'compression.type', value: 'gzip', source: 'DYNAMIC_BROKER_CONFIG' },
          { name: 'compression.type', value: 'producer', source: 'DEFAULT_CONFIG' },
        ],
      },
    },
  },
}
export const GetBrokerResponseResponse = {
  description: 'The broker.',
  content: {
    'application/json': {
      schema: BrokerDataSchema,
      example: {
        kind: 'KafkaBroker',
        metadata: {
          self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/brokers/1',
          resource_name: 'crn:///kafka=cluster-1/broker=1',
        },
        cluster_id: 'cluster-1',
        broker_id: 1,
        host: 'localhost',
        port: 9291,
        configs: {
          related:
            'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/brokers/1/configs',
        },
        partition_replicas: {
          related:
            'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/brokers/1/partition-replicas',
        },
      },
    },
  },
}
export const GetClusterConfigResponseResponse = {
  description: 'The cluster configuration parameter.',
  content: {
    'application/json': {
      schema: ClusterConfigDataSchema,
      example: {
        kind: 'KafkaClusterConfig',
        metadata: {
          self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/broker-configs/compression.type',
          resource_name: 'crn:///kafka=cluster-1/broker-config=compression.type',
        },
        cluster_id: 'cluster-1',
        config_type: 'BROKER',
        name: 'compression.type',
        value: 'gzip',
        is_default: false,
        is_read_only: false,
        is_sensitive: false,
        source: 'DYNAMIC_DEFAULT_BROKER_CONFIG',
        synonyms: [
          { name: 'compression.type', value: 'gzip', source: 'DYNAMIC_DEFAULT_BROKER_CONFIG' },
          { name: 'compression.type', value: 'producer', source: 'DEFAULT_CONFIG' },
        ],
      },
    },
  },
}
export const GetClusterResponseResponse = {
  description: 'The Kafka cluster.',
  content: {
    'application/json': {
      schema: ClusterDataSchema,
      example: {
        kind: 'KafkaCluster',
        metadata: {
          self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1',
          resource_name: 'crn:///kafka=cluster-1',
        },
        cluster_id: 'cluster-1',
        controller: {
          related:
            'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/brokers/1',
        },
        acls: {
          related:
            'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/acls',
        },
        brokers: {
          related:
            'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/brokers',
        },
        broker_configs: {
          related:
            'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/broker-configs',
        },
        consumer_groups: {
          related:
            'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups',
        },
        topics: {
          related:
            'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics',
        },
        partition_reassignments: {
          related:
            'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/-/partitions/-/reassignment',
        },
      },
    },
  },
}
export const GetConsumerAssignmentResponseResponse = {
  description: 'The consumer group assignment.',
  content: {
    'application/json': {
      schema: ConsumerAssignmentDataSchema,
      example: {
        kind: 'KafkaConsumerAssignment',
        metadata: {
          self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-1/consumers/consumer-1/assignments/topic-1/partitions/1',
          resource_name:
            'crn:///kafka=cluster-1/consumer-group=consumer-group-1/consumer=consumer-1/assignment=topic=1/partition=1',
        },
        cluster_id: 'cluster-1',
        consumer_group_id: 'consumer-group-1',
        consumer_id: 'consumer-1',
        topic_name: 'topic-1',
        partition_id: 1,
        partition: {
          related:
            'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/1',
        },
        lag: {
          related:
            'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-1/lags/topic-1/partitions/1',
        },
      },
    },
  },
}
export const GetConsumerGroupResponseResponse = {
  description: 'The consumer group.',
  content: {
    'application/json': {
      schema: ConsumerGroupDataSchema,
      example: {
        kind: 'KafkaConsumerGroup',
        metadata: {
          self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-1',
          resource_name: 'crn:///kafka=cluster-1/consumer-group=consumer-group-1',
        },
        cluster_id: 'cluster-1',
        consumer_group_id: 'consumer-group-1',
        is_simple: false,
        partition_assignor: 'org.apache.kafka.clients.consumer.RoundRobinAssignor',
        state: 'STABLE',
        type: 'CLASSIC',
        is_mixed_consumer_group: false,
        coordinator: {
          related:
            'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/brokers/1',
        },
        consumers: {
          related:
            'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-1/consumers',
        },
        lag_summary: {
          related:
            'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-1/lag-summary',
        },
      },
    },
  },
}
export const GetConsumerGroupLagSummaryResponseResponse = {
  description: 'The max and total consumer lag in a consumer group.',
  content: {
    'application/json': {
      schema: ConsumerGroupLagSummaryDataSchema,
      example: {
        kind: 'KafkaConsumerGroupLagSummary',
        metadata: {
          self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-1/lag-summary',
          resource_name: 'crn:///kafka=cluster-1/consumer-groups=consumer-group-1/lag-summary',
        },
        cluster_id: 'cluster-1',
        consumer_group_id: 'consumer-group-1',
        max_lag_consumer_id: 'consumer-1',
        max_lag_instance_id: 'consumer-instance-1',
        max_lag_client_id: 'client-1',
        max_lag_topic_name: 'topic-1',
        max_lag_partition_id: 1,
        max_lag: 100,
        total_lag: 110,
        max_lag_consumer: {
          related:
            'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-1/consumers/consumer-1',
        },
        max_lag_partition: {
          related:
            'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/1',
        },
      },
    },
  },
}
export const GetConsumerLagResponseResponse = {
  description: 'The consumer lag.',
  content: {
    'application/json': {
      schema: ConsumerLagDataSchema,
      example: {
        kind: 'KafkaConsumerLag',
        metadata: {
          self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-1/lags/topic-1/partitions/1',
          resource_name:
            'crn:///kafka=cluster-1/consumer-group=consumer-group-1/lag=topic-1/partition=1',
        },
        cluster_id: 'cluster-1',
        consumer_group_id: 'consumer-group-1',
        topic_name: 'topic-1',
        partition_id: 1,
        consumer_id: 'consumer-1',
        instance_id: 'consumer-instance-1',
        client_id: 'client-1',
        current_offset: 1,
        log_end_offset: 101,
        lag: 100,
      },
    },
  },
}
export const GetConsumerResponseResponse = {
  description: 'The consumer.',
  content: {
    'application/json': {
      schema: ConsumerDataSchema,
      example: {
        kind: 'KafkaConsumer',
        metadata: {
          self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-1/consumers/consumer-1',
          resource_name:
            'crn:///kafka=cluster-1/consumer-group=consumer-group-1/consumer=consumer-1',
        },
        cluster_id: 'cluster-1',
        consumer_group_id: 'consumer-group-1',
        consumer_id: 'consumer-1',
        instance_id: 'consumer-instance-1',
        client_id: 'client-1',
        assignments: {
          related:
            'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-1/consumers/consumer-1/assignments',
        },
      },
    },
  },
}
export const GetPartitionResponseResponse = {
  description: 'The partition',
  content: {
    'application/json': {
      schema: PartitionDataSchema,
      example: {
        kind: 'KafkaPartition',
        metadata: {
          self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/1',
          resource_name: 'crn:///kafka=cluster-1/topic=topic-1/partition=1',
        },
        cluster_id: 'cluster-1',
        topic_name: 'topic-1',
        partition_id: 1,
        leader: {
          related:
            'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/1/replicas/1',
        },
        replicas: {
          related:
            'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/1/replicas',
        },
        reassignment: {
          related:
            'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/1/reassignment',
        },
      },
    },
  },
}
export const GetReassignmentResponseResponse = {
  description: 'The ongoing replicas reassignments.',
  content: {
    'application/json': {
      schema: ReassignmentDataSchema,
      example: {
        kind: 'KafkaReassignment',
        metadata: {
          self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/1/reassignment',
          resource_name: 'crn:///kafka=cluster-1/topic=topic-1/partition=1/reassignment',
        },
        cluster_id: 'cluster-1',
        topic_name: 'topic-1',
        partition_id: 1,
        adding_replicas: [1, 2],
        removing_replicas: [3],
        replicas: {
          related:
            'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/1/replicas',
        },
      },
    },
  },
}
export const GetReplicaResponseResponse = {
  description: 'The replica.',
  content: {
    'application/json': {
      schema: ReplicaDataSchema,
      example: {
        kind: 'KafkaReplica',
        metadata: {
          self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/1/replicas/1',
          resource_name: 'crn:///kafka=cluster-1/topic=topic-1/partition=1/replica=1',
        },
        cluster_id: 'cluster-1',
        topic_name: 'topic-1',
        partition_id: 1,
        broker_id: 1,
        is_leader: true,
        is_in_sync: true,
        broker: {
          related:
            'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/brokers/1',
        },
      },
    },
  },
}
export const GetTopicConfigResponseResponse = {
  description: 'The topic configuration parameter.',
  content: {
    'application/json': {
      schema: TopicConfigDataSchema,
      example: {
        kind: 'KafkaTopicConfig',
        metadata: {
          self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/compression.type',
          resource_name: 'crn:///kafka=cluster-1/topic=topic-1/config=compression.type',
        },
        cluster_id: 'cluster-1',
        topic_name: 'topic-1',
        name: 'compression.type',
        value: 'gzip',
        is_default: false,
        is_read_only: false,
        is_sensitive: false,
        source: 'DYNAMIC_TOPIC_CONFIG',
        synonyms: [
          { name: 'compression.type', value: 'gzip', source: 'DYNAMIC_TOPIC_CONFIG' },
          { name: 'compression.type', value: 'producer', source: 'DEFAULT_CONFIG' },
        ],
      },
    },
  },
}
export const GetTopicResponseResponse = {
  description: 'The topic.',
  content: {
    'application/json': {
      schema: TopicDataSchema,
      example: {
        kind: 'KafkaTopic',
        metadata: {
          self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1',
          resource_name: 'crn:///kafka=cluster-1/topic=topic-1',
        },
        cluster_id: 'cluster-1',
        topic_name: 'topic-1',
        is_internal: false,
        replication_factor: 3,
        partitions_count: 1,
        partitions: {
          related:
            'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions',
        },
        configs: {
          related:
            'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/configs',
        },
        partition_reassignments: {
          related:
            'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/-/reassignments',
        },
      },
    },
  },
}
export const ListAllReassignmentsResponseResponse = {
  description: 'The ongoing replicas reassignments.',
  content: {
    'application/json': {
      schema: ReassignmentDataListSchema,
      example: {
        kind: 'KafkaReassignmentList',
        metadata: {
          self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/-/partitions/-/reassignment',
          next: null,
        },
        data: [
          {
            kind: 'KafkaReassignment',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/1/reassignment',
              resource_name: 'crn:///kafka=cluster-1/topic=topic-1/partition=1/reassignment',
            },
            cluster_id: 'cluster-1',
            topic_name: 'topic-1',
            partition_id: 1,
            adding_replicas: [1, 2],
            removing_replicas: [3],
            replicas: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/1/replicas',
            },
          },
          {
            kind: 'KafkaReassignment',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-2/partitions/2/reassignment',
              resource_name: 'crn:///kafka=cluster-1/topic=topic-2/partition=2/reassignment',
            },
            cluster_id: 'cluster-1',
            topic_name: 'topic-2',
            partition_id: 2,
            adding_replicas: [1],
            removing_replicas: [2, 3],
            replicas: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-2/partitions/2/replicas',
            },
          },
          {
            kind: 'KafkaReassignment',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-3/partitions/3/reassignment',
              resource_name: 'crn:///kafka=cluster-1/topic=topic-3/partition=3/reassignment',
            },
            cluster_id: 'cluster-1',
            topic_name: 'topic-3',
            partition_id: 3,
            adding_replicas: [3],
            removing_replicas: [1, 2],
            replicas: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-3/partitions/3/replicas',
            },
          },
        ],
      },
    },
  },
}
export const ListBrokerConfigsResponseResponse = {
  description: 'The list of broker configs.',
  content: {
    'application/json': {
      schema: BrokerConfigDataListSchema,
      example: {
        kind: 'KafkaBrokerConfigList',
        metadata: {
          self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/brokers/1/configs',
          next: null,
        },
        data: [
          {
            kind: 'KafkaBrokerConfig',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/brokers/1/configs/max.connections',
              resource_name: 'crn:///kafka=cluster-1/broker=1/config=max.connections',
            },
            cluster_id: 'cluster-1',
            broker_id: 1,
            name: 'max.connections',
            value: '1000',
            is_default: false,
            is_read_only: false,
            is_sensitive: false,
            source: 'DYNAMIC_BROKER_CONFIG',
            synonyms: [
              { name: 'max.connections', value: '1000', source: 'DYNAMIC_BROKER_CONFIG' },
              { name: 'max.connections', value: '2147483647', source: 'DEFAULT_CONFIG' },
            ],
          },
          {
            kind: 'KafkaBrokerConfig',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/brokers/1/configs/compression.type',
              resource_name: 'crn:///kafka=cluster-1/broker=1/config=compression.type',
            },
            cluster_id: 'cluster-1',
            broker_id: 1,
            name: 'compression.type',
            value: 'gzip',
            is_default: false,
            is_read_only: false,
            is_sensitive: false,
            source: 'DYNAMIC_BROKER_CONFIG',
            synonyms: [
              { name: 'compression.type', value: 'gzip', source: 'DYNAMIC_BROKER_CONFIG' },
              { name: 'compression.type', value: 'producer', source: 'DEFAULT_CONFIG' },
            ],
          },
        ],
      },
    },
  },
}
export const ListBrokersResponseResponse = {
  description: 'The list of brokers.',
  content: {
    'application/json': {
      schema: BrokerDataListSchema,
      example: {
        kind: 'KafkaBrokerList',
        metadata: {
          self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/brokers',
          next: null,
        },
        data: [
          {
            kind: 'KafkaBroker',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/brokers/1',
              resource_name: 'crn:///kafka=cluster-1/broker=1',
            },
            cluster_id: 'cluster-1',
            broker_id: 1,
            host: 'localhost',
            port: 9291,
            configs: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/brokers/1/configs',
            },
            partition_replicas: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/brokers/1/partition-replicas',
            },
          },
          {
            kind: 'KafkaBroker',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/brokers/2',
              resource_name: 'crn:///kafka=cluster-1/broker=2',
            },
            cluster_id: 'cluster-1',
            broker_id: 2,
            host: 'localhost',
            port: 9292,
            configs: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/brokers/2/configs',
            },
            partition_replicas: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/brokers/2/partition-replicas',
            },
          },
          {
            kind: 'KafkaBroker',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/brokers/3',
              resource_name: 'crn:///kafka=cluster-1/broker=3',
            },
            cluster_id: 'cluster-1',
            broker_id: 3,
            host: 'localhost',
            port: 9293,
            configs: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/brokers/3/configs',
            },
            partition_replicas: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/brokers/3/partition-replicas',
            },
          },
        ],
      },
    },
  },
}
export const ListClusterConfigsResponseResponse = {
  description: 'The list of cluster configs.',
  content: {
    'application/json': {
      schema: ClusterConfigDataListSchema,
      example: {
        kind: 'KafkaClusterConfigList',
        metadata: {
          self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/broker-configs',
          next: null,
        },
        data: [
          {
            kind: 'KafkaClusterConfig',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/broker-configs/max.connections',
              resource_name: 'crn:///kafka=cluster-1/broker-config=max.connections',
            },
            cluster_id: 'cluster-1',
            config_type: 'BROKER',
            name: 'max.connections',
            value: '1000',
            is_default: false,
            is_read_only: false,
            is_sensitive: false,
            source: 'DYNAMIC_DEFAULT_BROKER_CONFIG',
            synonyms: [
              { name: 'max.connections', value: '1000', source: 'DYNAMIC_DEFAULT_BROKER_CONFIG' },
              { name: 'max.connections', value: '2147483647', source: 'DEFAULT_CONFIG' },
            ],
          },
          {
            kind: 'KafkaClusterConfig',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/broker-configs/compression.type',
              resource_name: 'crn:///kafka=cluster-1/broker-config=compression.type',
            },
            cluster_id: 'cluster-1',
            config_type: 'BROKER',
            name: 'compression.type',
            value: 'gzip',
            is_default: false,
            is_read_only: false,
            is_sensitive: false,
            source: 'DYNAMIC_DEFAULT_BROKER_CONFIG',
            synonyms: [
              { name: 'compression.type', value: 'gzip', source: 'DYNAMIC_DEFAULT_BROKER_CONFIG' },
              { name: 'compression.type', value: 'producer', source: 'DEFAULT_CONFIG' },
            ],
          },
        ],
      },
    },
  },
}
export const ListClustersResponseResponse = {
  description: 'The list of Kafka clusters.',
  content: {
    'application/json': {
      schema: ClusterDataListSchema,
      example: {
        kind: 'KafkaClusterList',
        metadata: {
          self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters',
          next: null,
        },
        data: [
          {
            kind: 'KafkaCluster',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1',
              resource_name: 'crn:///kafka=cluster-1',
            },
            cluster_id: 'cluster-1',
            controller: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/brokers/1',
            },
            acls: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/acls',
            },
            brokers: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/brokers',
            },
            broker_configs: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/broker-configs',
            },
            consumer_groups: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups',
            },
            topics: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics',
            },
            partition_reassignments: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/-/partitions/-/reassignment',
            },
          },
        ],
      },
    },
  },
}
export const ListConsumerAssignmentsResponseResponse = {
  description: 'The list of consumer group assignments.',
  content: {
    'application/json': {
      schema: ConsumerAssignmentDataListSchema,
      example: {
        kind: 'KafkaConsumerAssignmentList',
        metadata: {
          self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-1/consumers/consumer-1/assignments',
          next: null,
        },
        data: [
          {
            kind: 'KafkaConsumerAssignment',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-1/consumers/consumer-1/assignments/topic-1/partitions/1',
              resource_name:
                'crn:///kafka=cluster-1/consumer-group=consumer-group-1/consumer=consumer-1/assignment=topic=1/partition=1',
            },
            cluster_id: 'cluster-1',
            consumer_group_id: 'consumer-group-1',
            consumer_id: 'consumer-1',
            topic_name: 'topic-1',
            partition_id: 1,
            partition: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/1',
            },
            lag: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-1/lags/topic-1/partitions/1',
            },
          },
          {
            kind: 'KafkaConsumerAssignment',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-1/consumers/consumer-1/assignments/topic-2/partitions/2',
              resource_name:
                'crn:///kafka=cluster-1/consumer-group=consumer-group-1/consumer=consumer-1/assignment=topic=2/partition=2',
            },
            cluster_id: 'cluster-1',
            consumer_group_id: 'consumer-group-1',
            consumer_id: 'consumer-1',
            topic_name: 'topic-2',
            partition_id: 2,
            partition: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-2/partitions/2',
            },
            lag: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-1/lags/topic-2/partitions/2',
            },
          },
          {
            kind: 'KafkaConsumerAssignment',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-1/consumers/consumer-1/assignments/topic-3/partitions/3',
              resource_name:
                'crn:///kafka=cluster-1/consumer-group=consumer-group-1/consumer=consumer-1/assignment=topic=3/partition=3',
            },
            cluster_id: 'cluster-1',
            consumer_group_id: 'consumer-group-1',
            consumer_id: 'consumer-1',
            topic_name: 'topic-3',
            partition_id: 3,
            partition: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-3/partitions/3',
            },
            lag: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-1/lags/topic-3/partitions/3',
            },
          },
        ],
      },
    },
  },
}
export const ListConsumerGroupsResponseResponse = {
  description: 'The list of consumer groups.',
  content: {
    'application/json': {
      schema: ConsumerGroupDataListSchema,
      example: {
        kind: 'KafkaConsumerGroupList',
        metadata: {
          self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups',
          next: null,
        },
        data: [
          {
            kind: 'KafkaConsumerGroup',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-1',
              resource_name: 'crn:///kafka=cluster-1/consumer-group=consumer-group-1',
            },
            cluster_id: 'cluster-1',
            consumer_group_id: 'consumer-group-1',
            is_simple: false,
            partition_assignor: 'org.apache.kafka.clients.consumer.RoundRobinAssignor',
            state: 'STABLE',
            type: 'CLASSIC',
            is_mixed_consumer_group: false,
            coordinator: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/brokers/1',
            },
            consumers: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-1/consumers',
            },
            lag_summary: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-1/lag-summary',
            },
          },
          {
            kind: 'KafkaConsumerGroup',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-2',
              resource_name: 'crn:///kafka=cluster-1/consumer-group=consumer-group-2',
            },
            cluster_id: 'cluster-1',
            consumer_group_id: 'consumer-group-2',
            is_simple: false,
            partition_assignor: 'org.apache.kafka.clients.consumer.StickyAssignor',
            state: 'PREPARING_REBALANCE',
            type: 'CLASSIC',
            is_mixed_consumer_group: false,
            coordinator: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/brokers/2',
            },
            consumers: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-2/consumers',
            },
            lag_summary: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-2/lag-summary',
            },
          },
          {
            kind: 'KafkaConsumerGroup',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-3',
              resource_name: 'crn:///kafka=cluster-1/consumer-group=consumer-group-3',
            },
            cluster_id: 'cluster-1',
            consumer_group_id: 'consumer-group-3',
            is_simple: false,
            partition_assignor: 'org.apache.kafka.clients.consumer.RangeAssignor',
            state: 'DEAD',
            type: 'CLASSIC',
            is_mixed_consumer_group: false,
            coordinator: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/brokers/3',
            },
            consumers: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-3/consumers',
            },
            lag_summary: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-3/lag-summary',
            },
          },
        ],
      },
    },
  },
}
export const ListConsumerLagsResponseResponse = {
  description: 'The list of consumer lags.',
  content: {
    'application/json': {
      schema: ConsumerLagDataListSchema,
      example: {
        kind: 'KafkaConsumerLagList',
        metadata: {
          self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-1/lags',
          next: null,
        },
        data: [
          {
            kind: 'KafkaConsumerLag',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-1/lags/topic-1/partitions/1',
              resource_name:
                'crn:///kafka=cluster-1/consumer-group=consumer-group-1/lag=topic-1/partition=1',
            },
            cluster_id: 'cluster-1',
            consumer_group_id: 'consumer-group-1',
            topic_name: 'topic-1',
            partition_id: 1,
            consumer_id: 'consumer-1',
            instance_id: 'consumer-instance-1',
            client_id: 'client-1',
            current_offset: 1,
            log_end_offset: 101,
            lag: 100,
          },
          {
            kind: 'KafkaConsumerLag',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-1/lags/topic-1/partitions/2',
              resource_name:
                'crn:///kafka=cluster-1/consumer-group=consumer-group-1/lag=topic-1/partition=2',
            },
            cluster_id: 'cluster-1',
            consumer_group_id: 'consumer-group-1',
            topic_name: 'topic-1',
            partition_id: 2,
            consumer_id: 'consumer-2',
            instance_id: 'consumer-instance-2',
            client_id: 'client-2',
            current_offset: 1,
            log_end_offset: 11,
            lag: 10,
          },
          {
            kind: 'KafkaConsumerLag',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-1/lags/topic-1/partitions/3',
              resource_name:
                'crn:///kafka=cluster-1/consumer-group=consumer-group-1/lag=topic-1/partition=3',
            },
            cluster_id: 'cluster-1',
            consumer_group_id: 'consumer-group-1',
            topic_name: 'topic-1',
            partition_id: 3,
            consumer_id: 'consumer-3',
            instance_id: 'consumer-instance-3',
            client_id: 'client-3',
            current_offset: 1,
            log_end_offset: 1,
            lag: 0,
          },
        ],
      },
    },
  },
}
export const ListConsumersResponseResponse = {
  description: 'The list of consumers.',
  content: {
    'application/json': {
      schema: ConsumerDataListSchema,
      example: {
        kind: 'KafkaConsumerList',
        metadata: {
          self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-1/consumers',
          next: null,
        },
        data: [
          {
            kind: 'KafkaConsumer',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-1/consumers/consumer-1',
              resource_name:
                'crn:///kafka=cluster-1/consumer-group=consumer-group-1/consumer=consumer-1',
            },
            cluster_id: 'cluster-1',
            consumer_group_id: 'consumer-group-1',
            consumer_id: 'consumer-1',
            instance_id: 'consumer-instance-1',
            client_id: 'client-1',
            assignments: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-1/consumers/consumer-1/assignments',
            },
          },
          {
            kind: 'KafkaConsumer',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-1/consumers/consumer-2',
              resource_name:
                'crn:///kafka=cluster-1/consumer-group=consumer-group-1/consumer=consumer-2',
            },
            cluster_id: 'cluster-1',
            consumer_group_id: 'consumer-group-1',
            consumer_id: 'consumer-2',
            instance_id: 'consumer-instance-2',
            client_id: 'client-2',
            assignments: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-1/consumers/consumer-2/assignments',
            },
          },
          {
            kind: 'KafkaConsumer',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-1/consumers/consumer-2',
              resource_name:
                'crn:///kafka=cluster-1/consumer-group=consumer-group-1/consumer=consumer-2',
            },
            cluster_id: 'cluster-1',
            consumer_group_id: 'consumer-group-1',
            consumer_id: 'consumer-2',
            instance_id: 'consumer-instance-2',
            client_id: 'client-2',
            assignments: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/consumer-groups/consumer-group-1/consumers/consumer-2/assignments',
            },
          },
        ],
      },
    },
  },
}
export const ListPartitionOffsetsResponseResponse = {
  description: 'The earliest and latest offsets of a partition',
  content: {
    'application/json': {
      schema: PartitionWithOffsetsDataSchema,
      example: {
        kind: 'KafkaPartitionWithOffsets',
        metadata: {
          self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/1/offset',
          resource_name: 'crn:///kafka=cluster-1/topic=topic-1/partition=1/offset',
        },
        cluster_id: 'cluster-1',
        topic_name: 'topic-1',
        partition_id: 1,
        earliest_offset: '10L',
        latest_offset: '100L',
      },
    },
  },
}
export const ListPartitionsResponseResponse = {
  description: 'The list of partitions.',
  content: {
    'application/json': {
      schema: PartitionDataListSchema,
      example: {
        kind: 'KafkaPartitionList',
        metadata: {
          self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions',
          next: null,
        },
        data: [
          {
            kind: 'KafkaPartition',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/1',
              resource_name: 'crn:///kafka=cluster-1/topic=topic-1/partition=1',
            },
            cluster_id: 'cluster-1',
            topic_name: 'topic-1',
            partition_id: 1,
            leader: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/1/replicas/1',
            },
            replicas: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/1/replicas',
            },
            reassignment: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/1/reassignment',
            },
          },
          {
            kind: 'KafkaPartition',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/2',
              resource_name: 'crn:///kafka=cluster-1/topic=topic-1/partition=2',
            },
            cluster_id: 'cluster-1',
            topic_name: 'topic-1',
            partition_id: 2,
            leader: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/2/replicas/2',
            },
            replicas: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/2/replicas',
            },
            reassignment: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/2/reassignment',
            },
          },
          {
            kind: 'KafkaPartition',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/3',
              resource_name: 'crn:///kafka=cluster-1/topic=topic-1/partition=3',
            },
            cluster_id: 'cluster-1',
            topic_name: 'topic-1',
            partition_id: 3,
            leader: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/3/replicas/3',
            },
            replicas: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/3/replicas',
            },
            reassignment: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/3/reassignment',
            },
          },
        ],
      },
    },
  },
}
export const ListReplicasResponseResponse = {
  description: 'The list of replicas.',
  content: {
    'application/json': {
      schema: ReplicaDataListSchema,
      example: {
        kind: 'KafkaReplicaList',
        metadata: {
          self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/1/replicas',
          next: null,
        },
        data: [
          {
            kind: 'KafkaReplica',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/1/replicas/1',
              resource_name: 'crn:///kafka=cluster-1/topic=topic-1/partition=1/replica=1',
            },
            cluster_id: 'cluster-1',
            topic_name: 'topic-1',
            partition_id: 1,
            broker_id: 1,
            is_leader: true,
            is_in_sync: true,
            broker: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/brokers/1',
            },
          },
          {
            kind: 'KafkaReplica',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/1/replicas/2',
              resource_name: 'crn:///kafka=cluster-1/topic=topic-1/partition=1/replica=2',
            },
            cluster_id: 'cluster-1',
            topic_name: 'topic-1',
            partition_id: 1,
            broker_id: 2,
            is_leader: false,
            is_in_sync: true,
            broker: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/brokers/2',
            },
          },
          {
            kind: 'KafkaReplica',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/1/replicas/3',
              resource_name: 'crn:///kafka=cluster-1/topic=topic-1/partition=1/replica=3',
            },
            cluster_id: 'cluster-1',
            topic_name: 'topic-1',
            partition_id: 1,
            broker_id: 3,
            is_leader: false,
            is_in_sync: false,
            broker: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/brokers/3',
            },
          },
        ],
      },
    },
  },
}
export const ListTopicConfigsResponseResponse = {
  description: 'The list of cluster configs.',
  content: {
    'application/json': {
      schema: TopicConfigDataListSchema,
      example: {
        kind: 'KafkaTopicConfigList',
        metadata: {
          self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/configs',
          next: null,
        },
        data: [
          {
            kind: 'KafkaTopicConfig',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/configs/cleanup.policy',
              resource_name: 'crn:///kafka=cluster-1/topic=topic-1/config=cleanup.policy',
            },
            cluster_id: 'cluster-1',
            topic_name: 'topic-1',
            name: 'cleanup.policy',
            value: 'compact',
            is_default: false,
            is_read_only: false,
            is_sensitive: false,
            source: 'DYNAMIC_TOPIC_CONFIG',
            synonyms: [
              { name: 'cleanup.policy', value: 'compact', source: 'DYNAMIC_TOPIC_CONFIG' },
              { name: 'cleanup.policy', value: 'delete', source: 'DEFAULT_CONFIG' },
            ],
          },
          {
            kind: 'KafkaTopicConfig',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/configs/compression.type',
              resource_name: 'crn:///kafka=cluster-1/topic=topic-1/config=compression.type',
            },
            cluster_id: 'cluster-1',
            topic_name: 'topic-1',
            name: 'compression.type',
            value: 'gzip',
            is_default: false,
            is_read_only: false,
            is_sensitive: false,
            source: 'DYNAMIC_TOPIC_CONFIG',
            synonyms: [
              { name: 'compression.type', value: 'gzip', source: 'DYNAMIC_TOPIC_CONFIG' },
              { name: 'compression.type', value: 'producer', source: 'DEFAULT_CONFIG' },
            ],
          },
        ],
      },
    },
  },
}
export const ListTopicsResponseResponse = {
  description: 'The list of topics.',
  content: {
    'application/json': {
      schema: TopicDataListSchema,
      example: {
        kind: 'KafkaTopicList',
        metadata: {
          self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics',
          next: null,
        },
        data: [
          {
            kind: 'KafkaTopic',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1',
              resource_name: 'crn:///kafka=cluster-1/topic=topic-1',
            },
            cluster_id: 'cluster-1',
            topic_name: 'topic-1',
            is_internal: false,
            replication_factor: 3,
            partitions_count: 1,
            partitions: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions',
            },
            configs: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/configs',
            },
            partition_reassignments: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/-/reassignments',
            },
          },
          {
            kind: 'KafkaTopic',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-2',
              resource_name: 'crn:///kafka=cluster-1/topic=topic-2',
            },
            cluster_id: 'cluster-1',
            topic_name: 'topic-2',
            is_internal: true,
            replication_factor: 4,
            partitions_count: 1,
            partitions: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-2/partitions',
            },
            configs: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-2/configs',
            },
            partition_reassignments: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-2/partitions/-/reassignments',
            },
          },
          {
            kind: 'KafkaTopic',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-3',
              resource_name: 'crn:///kafka=cluster-1/topic=topic-3',
            },
            cluster_id: 'cluster-1',
            topic_name: 'topic-3',
            is_internal: false,
            replication_factor: 5,
            partitions_count: 1,
            partitions: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-3/partitions',
            },
            configs: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-3/configs',
            },
            partition_reassignments: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-3/partitions/-/reassignments',
            },
          },
        ],
      },
    },
  },
}
export const ProduceBatchResponseResponse = {
  description:
    'The response containing a delivery report for each record produced to a topic.\nA separate delivery report will be returned, in the same order, each with its own error_code.',
  content: {
    'application/json': {
      schema: ProduceBatchResponseSchema,
      examples: {
        produce_batch_record_success: {
          description: 'The records were successfully produced to the topic.',
          value: {
            successes: [
              {
                id: '1',
                cluster_id: 'cluster-1',
                topic_name: 'topic-1',
                partition_id: 1,
                offset: 0,
                timestamp: '2021-02-05T19:14:42Z',
                key: { type: 'BINARY', size: 7 },
                value: { type: 'JSON', size: 15 },
              },
              {
                id: '2',
                cluster_id: 'cluster-1',
                topic_name: 'topic-1',
                partition_id: 1,
                offset: 1,
                timestamp: '2021-02-05T19:14:43Z',
                key: { type: 'BINARY', size: 7 },
                value: { type: 'JSON', size: 15 },
              },
            ],
            failures: [],
          },
        },
        produce_batch_record_success_and_failure: {
          description: 'One record was produced to the topic successfully, and one failed.',
          value: {
            successes: [
              {
                id: '1',
                cluster_id: 'cluster-1',
                topic_name: 'topic-1',
                partition_id: 1,
                offset: 0,
                timestamp: '2021-02-05T19:14:42Z',
                key: { type: 'BINARY', size: 7 },
                value: { type: 'JSON', size: 15 },
              },
            ],
            failures: [
              { id: '2', error_code: 400, message: 'Bad Request: data=1 is not a base64 string.' },
            ],
          },
        },
      },
    },
  },
}
export const ProduceResponseResponse = {
  description:
    'The response containing a delivery report for a record produced to a topic. In streaming mode,\nfor each record sent, a separate delivery report will be returned, in the same order,\neach with its own error_code.',
  content: {
    'application/json': {
      schema: ProduceResponseSchema,
      examples: {
        produce_record_success: {
          description: 'The record was successfully produced to the topic.',
          value: {
            error_code: 200,
            cluster_id: 'cluster-1',
            topic_name: 'topic-1',
            partition_id: 1,
            offset: 0,
            timestamp: '2021-02-05T19:14:42Z',
            key: { type: 'BINARY', size: 7 },
            value: { type: 'JSON', size: 15 },
          },
        },
        produce_record_bad_binary_data: {
          description: 'Thrown when sending a BINARY value which is not a base64-encoded string.',
          value: { error_code: 400, message: 'Bad Request: data=1 is not a base64 string.' },
        },
      },
    },
  },
}
export const SearchAclsResponseResponse = {
  description: 'The list of ACLs.',
  content: {
    'application/json': {
      schema: AclDataListSchema,
      example: {
        kind: 'KafkaAclList',
        metadata: {
          self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/acls?principal=User%3Aalice',
        },
        data: [
          {
            kind: 'KafkaAcl',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/acls?resource_type=TOPIC&resource_name=topic-&pattern_type=PREFIXED&principal=User%3Aalice&host=*&operation=ALL&permission=ALLOW',
            },
            cluster_id: 'cluster-1',
            resource_type: 'TOPIC',
            resource_name: 'topic-',
            pattern_type: 'PREFIXED',
            principal: 'User:alice',
            host: '*',
            operation: 'ALL',
            permission: 'ALLOW',
          },
          {
            kind: 'KafkaAcl',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/acls?resource_type=CLUSTER&resource_name=kafka-cluster&pattern_type=LITERAL&principal=User%3Aalice&host=*&operation=DESCRIBE&permission=DENY',
            },
            cluster_id: 'cluster-1',
            resource_type: 'CLUSTER',
            resource_name: 'kafka-cluster',
            pattern_type: 'LITERAL',
            principal: 'User:alice',
            host: '*',
            operation: 'DESCRIBE',
            permission: 'DENY',
          },
        ],
      },
    },
  },
}
export const SearchReassignmentsByTopicResponseResponse = {
  description: 'The ongoing replicas reassignments.',
  content: {
    'application/json': {
      schema: ReassignmentDataListSchema,
      example: {
        kind: 'KafkaReassignmentList',
        metadata: {
          self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/-/partitions/-/reassignment',
          next: null,
        },
        data: [
          {
            kind: 'KafkaReassignment',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/1/reassignment',
              resource_name: 'crn:///kafka=cluster-1/topic=topic-1/partition=1/reassignment',
            },
            cluster_id: 'cluster-1',
            topic_name: 'topic-1',
            partition_id: 1,
            adding_replicas: [1, 2],
            removing_replicas: [3],
            replicas: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/1/replicas',
            },
          },
          {
            kind: 'KafkaReassignment',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/2/reassignment',
              resource_name: 'crn:///kafka=cluster-1/topic=topic-1/partition=2/reassignment',
            },
            cluster_id: 'cluster-1',
            topic_name: 'topic-1',
            partition_id: 2,
            adding_replicas: [1],
            removing_replicas: [2, 3],
            replicas: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/2/replicas',
            },
          },
          {
            kind: 'KafkaReassignment',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/3/reassignment',
              resource_name: 'crn:///kafka=cluster-1/topic=topic-1/partition=3/reassignment',
            },
            cluster_id: 'cluster-1',
            topic_name: 'topic-1',
            partition_id: 3,
            adding_replicas: [3],
            removing_replicas: [1, 2],
            replicas: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/3/replicas',
            },
          },
        ],
      },
    },
  },
}
export const SearchReplicasByBrokerResponseResponse = {
  description: 'The list of replicas.',
  content: {
    'application/json': {
      schema: ReplicaDataListSchema,
      example: {
        kind: 'KafkaReplicaList',
        metadata: {
          self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/brokers/1/partition-replicas',
          next: null,
        },
        data: [
          {
            kind: 'KafkaReplica',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-1/partitions/2/replicas/1',
              resource_name: 'crn:///kafka=cluster-1/topic=topic-1/partition=2/replica=1',
            },
            cluster_id: 'cluster-1',
            topic_name: 'topic-1',
            partition_id: 2,
            broker_id: 1,
            is_leader: true,
            is_in_sync: true,
            broker: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/brokers/1',
            },
          },
          {
            kind: 'KafkaReplica',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-2/partitions/3/replicas/1',
              resource_name: 'crn:///kafka=cluster-1/topic=topic-3/partition=3/replica=1',
            },
            cluster_id: 'cluster-1',
            topic_name: 'topic-2',
            partition_id: 3,
            broker_id: 1,
            is_leader: false,
            is_in_sync: true,
            broker: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/brokers/1',
            },
          },
          {
            kind: 'KafkaReplica',
            metadata: {
              self: 'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/topics/topic-3/partitions/1/replicas/1',
              resource_name: 'crn:///kafka=cluster-1/topic=topic-3/partition=1/replica=1',
            },
            cluster_id: 'cluster-1',
            topic_name: 'topic-3',
            partition_id: 1,
            broker_id: 1,
            is_leader: false,
            is_in_sync: false,
            broker: {
              related:
                'https://pkc-00000.region.provider.confluent.cloud/kafka/v3/clusters/cluster-1/brokers/1',
            },
          },
        ],
      },
    },
  },
}
export const BadRequestErrorResponseResponse = {
  description:
    'Indicates a bad request error. It could be caused by an unexpected request body format or other forms of request validation failure.',
  content: {
    'application/json': {
      schema: ErrorSchema,
      examples: {
        bad_request_cannot_deserialize: {
          description: 'Thrown when trying to deserialize an integer from non-integer data.',
          value: {
            error_code: 400,
            message:
              'Cannot deserialize value of type `java.lang.Integer` from String "A": not a valid `java.lang.Integer` value',
          },
        },
      },
    },
  },
}
export const BadRequestErrorResponseCreateAclsResponse = {
  description:
    'Indicates a bad request error. It could be caused by an unexpected request body format or other forms of request validation failure.',
  content: {
    'application/json': {
      schema: ErrorSchema,
      examples: {
        create_acls_cluster_name_invalid: {
          description:
            'Thrown when creating an ACL for a CLUSTER resource specifying the wrong resource name.',
          value: {
            error_code: 40002,
            message: 'The only valid name for the CLUSTER resource is kafka-cluster"',
          },
        },
      },
    },
  },
}
export const BadRequestErrorResponseCreateTopicResponse = {
  description:
    'Indicates a bad request error. It could be caused by an unexpected request body format or other forms of request validation failure.',
  content: {
    'application/json': {
      schema: ErrorSchema,
      examples: {
        create_topic_already_exists: {
          description:
            'Thrown when trying to create a topic with a name already used by an existing topic.',
          value: { error_code: 40002, message: "Topic 'my-topic' already exists." },
        },
        create_topic_replication_factor_too_large: {
          description:
            'Thrown when trying to create a topic with a replication factor larger than the number of brokers.',
          value: {
            error_code: 40002,
            message: 'Replication factor: 2 larger than available brokers: 1.',
          },
        },
      },
    },
  },
}
export const BadRequestErrorResponseDeleteAclsResponse = {
  description:
    'Indicates a bad request error. It could be caused by an unexpected request body format or other forms of request validation failure.',
  content: {
    'application/json': {
      schema: ErrorSchema,
      examples: {
        delete_acls_unspecified_resource_type: {
          description:
            'Thrown when trying to delete ACLs without specifying a valid resource type.',
          value: { error_code: 400, message: 'resource_type cannot be unspecified or UNKNOWN' },
        },
      },
    },
  },
}
export const BadRequestErrorResponseProduceRecordsResponse = {
  description:
    'Indicates a bad request error. It could be caused by an unexpected request body format or other forms of request validation failure.',
  content: {
    'application/json': {
      schema: ErrorSchema,
      examples: {
        header_not_base64_encoded: {
          description: 'Thrown when headers in the produce-record are not base64 encoded.',
          value: {
            error_code: 400,
            message:
              "Cannot deserialize value of type `byte[]` from String \"\": Unexpected end of base64-encoded String: base64 variant 'MIME-NO-LINEFEEDS' expects padding (one or more '=' characters) at the end. This Base64Variant might have been incorrectly configured",
          },
        },
      },
    },
  },
}
export const UnprocessableEntityProduceRecordResponse = {
  description:
    'Indicates a bad request error. It could be caused by an unexpected request body format or other forms of request validation failure.',
  content: {
    'application/json': {
      schema: ErrorSchema,
      examples: {
        produce_record_empty_request_body: {
          description: 'Thrown when the request body is empty.',
          value: {
            error_code: 422,
            message: 'Payload error. Request body is empty. Data is required.',
          },
        },
      },
    },
  },
}
export const BadRequestErrorResponseUpdatePartitionCountTopicResponse = {
  description:
    'Indicates a bad request error. It could be caused by an unexpected request body format or other forms of request validation failure.',
  content: {
    'application/json': {
      schema: ErrorSchema,
      examples: {
        topic_update_partitions_invalid: {
          description: 'Thrown when trying to update the number of partitions incorrectly.',
          value: { error_code: 40002, message: 'Topic already has 1 partitions.' },
        },
      },
    },
  },
}
export const UnauthorizedErrorResponseResponse = {
  description:
    'Indicates a client authentication error. Kafka authentication failures will contain error code 40101 in the response body.',
  content: {
    'application/json': {
      schema: ErrorSchema,
      examples: {
        kafka_authentication_failed: {
          description: 'Thrown when using Basic authentication with wrong Kafka credentials.',
          value: { error_code: 40101, message: 'Authentication failed' },
        },
      },
    },
  },
}
export const ForbiddenErrorResponseResponse = {
  description:
    'Indicates a client authorization error. Kafka authorization failures will contain error code 40301 in the response body.',
  content: {
    'application/json': {
      schema: ErrorSchema,
      examples: {
        kafka_authorization_failed: {
          description:
            'Thrown when the caller is not authorized to perform the underlying operation.',
          value: { error_code: 40301, message: 'Request is not authorized' },
        },
      },
    },
  },
}
export const NotFoundErrorResponseResponse = {
  description:
    'Indicates attempted access to an unreachable or non-existing resource like e.g. an unknown topic or partition. GET requests to endpoints not allowed in the accesslists will also result in this response.',
  content: {
    'application/json': {
      schema: ErrorSchema,
      examples: {
        endpoint_not_found: {
          description: 'Thrown for generic HTTP 404 errors.',
          value: { error_code: 404, message: 'HTTP 404 Not Found' },
        },
        cluster_not_found: {
          description: 'Thrown when using a non-existing cluster ID.',
          value: { error_code: 404, message: 'Cluster my-cluster cannot be found.' },
        },
        unknown_topic_or_partition: {
          description: 'Thrown when using a non-existing topic name or partition ID.',
          value: { error_code: 40403, message: 'This server does not host this topic-partition.' },
        },
      },
    },
  },
}
export const TooManyRequestsErrorResponseResponse = {
  description:
    'Indicates that a rate limit threshold has been reached, and the client should retry again later.',
  content: {
    'text/html': {
      schema: Schema.String,
      example: {
        description: "A sample response from Jetty's DoSFilter.",
        value:
          '<html> <head> <meta http-equiv="Content-Type" content="text/html;charset=utf-8"/> <title>Error 429 Too Many Requests</title> </head> <body> <h2>HTTP ERROR 429 Too Many Requests</h2> <table> <tr> <th>URI:</th> <td>/v3/clusters/my-cluster</td> </tr> <tr> <th>STATUS:</th> <td>429</td> </tr> <tr> <th>MESSAGE:</th> <td>Too Many Requests</td> </tr> <tr> <th>SERVLET:</th> <td>default</td> </tr> </table> </body> </html>',
      },
    },
  },
}
export const RequestEntityTooLargeErrorResponseResponse = {
  description:
    'This implies the client is sending a request payload that is larger than the maximum message size the server can accept.',
  content: {
    'application/json': {
      schema: ErrorSchema,
      examples: {
        produce_records_expects_json: {
          description: 'Thrown by /records API if payload size exceeds the message max size',
          value: {
            error_code: 413,
            message:
              'The request included a message larger than the maximum message size the server can accept.',
          },
        },
      },
    },
  },
}
export const UnsupportedMediaTypeErrorResponseResponse = {
  description:
    'This implies the client is sending the request payload format in an unsupported format.',
  content: {
    'application/json': {
      schema: ErrorSchema,
      examples: {
        produce_records_expects_json: {
          description:
            "Thrown by /records API if payload format content-type doesn't match expected application/json",
          value: { error_code: 415, message: 'HTTP 415 Unsupported Media Type' },
        },
      },
    },
  },
}
export const ServerErrorResponseResponse = {
  description:
    'A server-side problem that might not be addressable from the client side. Retriable Kafka errors will contain error code 50003 in the response body.',
  content: {
    'application/json': {
      schema: ErrorSchema,
      examples: {
        generic_internal_server_error: {
          description: 'Thrown for generic HTTP 500 errors.',
          value: { error_code: 500, message: 'Internal Server Error' },
        },
      },
    },
  },
}

export const getClustersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ClusterDataListSchema),
})

export const getClustersClusterIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.String })),
  response: Schema.toStandardSchemaV1(ClusterDataSchema),
})

export const postClustersClusterIdAclsBatchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateAclRequestDataListSchema),
})

export const getClustersClusterIdAclsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      resource_type: Schema.optionalKey(AclResourceTypeSchema),
      resource_name: Schema.optionalKey(Schema.String),
      pattern_type: Schema.optionalKey(AclPatternTypeSchema),
      principal: Schema.optionalKey(Schema.String),
      host: Schema.optionalKey(Schema.String),
      operation: Schema.optionalKey(AclOperationSchema),
      permission: Schema.optionalKey(AclPermissionSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(AclDataListSchema),
})

export const postClustersClusterIdAclsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateAclRequestDataSchema),
})

export const deleteClustersClusterIdAclsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      resource_type: AclResourceTypeSchema,
      resource_name: Schema.optionalKey(Schema.String),
      pattern_type: AclPatternTypeSchema,
      principal: Schema.optionalKey(Schema.String),
      host: Schema.optionalKey(Schema.String),
      operation: AclOperationSchema,
      permission: AclPermissionSchema,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.Array(AclDataSchema) })),
})

export const getClustersClusterIdBrokerConfigsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.String })),
  response: Schema.toStandardSchemaV1(ClusterConfigDataListSchema),
})

export const postClustersClusterIdBrokerConfigsAlterHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.String })),
  json: Schema.toStandardSchemaV1(AlterConfigBatchRequestDataSchema),
})

export const getClustersClusterIdBrokerConfigsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ cluster_id: Schema.String, name: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(ClusterConfigDataSchema),
})

export const putClustersClusterIdBrokerConfigsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ cluster_id: Schema.String, name: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(UpdateConfigRequestDataSchema),
})

export const deleteClustersClusterIdBrokerConfigsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ cluster_id: Schema.String, name: Schema.String }),
  ),
})

export const getClustersClusterIdBrokersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.String })),
  response: Schema.toStandardSchemaV1(BrokerDataListSchema),
})

export const getClustersClusterIdBrokersBrokerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      cluster_id: Schema.String,
      broker_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(BrokerDataSchema),
})

export const getClustersClusterIdBrokersConfigsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.String })),
  response: Schema.toStandardSchemaV1(BrokerConfigDataListSchema),
})

export const getClustersClusterIdBrokersBrokerIdConfigsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      cluster_id: Schema.String,
      broker_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(BrokerConfigDataListSchema),
})

export const postClustersClusterIdBrokersBrokerIdConfigsAlterHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      cluster_id: Schema.String,
      broker_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(AlterConfigBatchRequestDataSchema),
})

export const getClustersClusterIdBrokersBrokerIdConfigsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      cluster_id: Schema.String,
      broker_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      name: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(BrokerConfigDataSchema),
})

export const putClustersClusterIdBrokersBrokerIdConfigsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      cluster_id: Schema.String,
      broker_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      name: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateConfigRequestDataSchema),
})

export const deleteClustersClusterIdBrokersBrokerIdConfigsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      cluster_id: Schema.String,
      broker_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      name: Schema.String,
    }),
  ),
})

export const getClustersClusterIdBrokersBrokerIdPartitionReplicasHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      cluster_id: Schema.String,
      broker_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ReplicaDataListSchema),
})

export const getClustersClusterIdConsumerGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.String })),
  response: Schema.toStandardSchemaV1(ConsumerGroupDataListSchema),
})

export const getClustersClusterIdConsumerGroupsConsumerGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ cluster_id: Schema.String, consumer_group_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(ConsumerGroupDataSchema),
})

export const getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ cluster_id: Schema.String, consumer_group_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(ConsumerDataListSchema),
})

export const getClustersClusterIdConsumerGroupsConsumerGroupIdLagSummaryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ cluster_id: Schema.String, consumer_group_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(ConsumerGroupLagSummaryDataSchema),
})

export const getClustersClusterIdConsumerGroupsConsumerGroupIdLagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ cluster_id: Schema.String, consumer_group_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(ConsumerLagDataListSchema),
})

export const getClustersClusterIdConsumerGroupsConsumerGroupIdLagsTopicNamePartitionsPartitionIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        cluster_id: Schema.String,
        consumer_group_id: Schema.String,
        topic_name: Schema.String,
        partition_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      }),
    ),
    response: Schema.toStandardSchemaV1(ConsumerLagDataSchema),
  })

export const getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        cluster_id: Schema.String,
        consumer_group_id: Schema.String,
        consumer_id: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(ConsumerDataSchema),
  })

export const getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdAssignmentsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        cluster_id: Schema.String,
        consumer_group_id: Schema.String,
        consumer_id: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(ConsumerAssignmentDataListSchema),
  })

export const getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdAssignmentsTopicNamePartitionsPartitionIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        cluster_id: Schema.String,
        consumer_group_id: Schema.String,
        consumer_id: Schema.String,
        topic_name: Schema.String,
        partition_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      }),
    ),
    response: Schema.toStandardSchemaV1(ConsumerAssignmentDataSchema),
  })

export const getClustersClusterIdTopicsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.String })),
  response: Schema.toStandardSchemaV1(TopicDataListSchema),
})

export const postClustersClusterIdTopicsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateTopicRequestDataSchema),
  response: Schema.toStandardSchemaV1(TopicDataSchema),
})

export const getClustersClusterIdTopicsTopicNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ cluster_id: Schema.String, topic_name: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include_authorized_operations: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TopicDataSchema),
})

export const deleteClustersClusterIdTopicsTopicNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ cluster_id: Schema.String, topic_name: Schema.String }),
  ),
})

export const patchClustersClusterIdTopicsTopicNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ cluster_id: Schema.String, topic_name: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(UpdatePartitionCountRequestDataSchema),
  response: Schema.toStandardSchemaV1(TopicDataSchema),
})

export const getClustersClusterIdTopicsTopicNameConfigsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ cluster_id: Schema.String, topic_name: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(TopicConfigDataListSchema),
})

export const postClustersClusterIdTopicsTopicNameConfigsAlterHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ cluster_id: Schema.String, topic_name: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(AlterConfigBatchRequestDataSchema),
})

export const getClustersClusterIdTopicsTopicNameConfigsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ cluster_id: Schema.String, topic_name: Schema.String, name: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(TopicConfigDataSchema),
})

export const putClustersClusterIdTopicsTopicNameConfigsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ cluster_id: Schema.String, topic_name: Schema.String, name: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(UpdateConfigRequestDataSchema),
})

export const deleteClustersClusterIdTopicsTopicNameConfigsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ cluster_id: Schema.String, topic_name: Schema.String, name: Schema.String }),
  ),
})

export const getClustersClusterIdTopicsTopicNamePartitionsPartitionIdOffsetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      cluster_id: Schema.String,
      topic_name: Schema.String,
      partition_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ offset_type: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(PartitionWithOffsetsDataSchema),
})

export const getClustersClusterIdTopicsTopicNamePartitionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ cluster_id: Schema.String, topic_name: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(PartitionDataListSchema),
})

export const getClustersClusterIdTopicsTopicNamePartitionsPartitionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      cluster_id: Schema.String,
      topic_name: Schema.String,
      partition_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(PartitionDataSchema),
})

export const getClustersClusterIdTopicsPartitionsReassignmentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.String })),
  response: Schema.toStandardSchemaV1(ReassignmentDataListSchema),
})

export const getClustersClusterIdTopicsTopicNamePartitionsReassignmentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ cluster_id: Schema.String, topic_name: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(ReassignmentDataListSchema),
})

export const getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReassignmentHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        cluster_id: Schema.String,
        topic_name: Schema.String,
        partition_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      }),
    ),
    response: Schema.toStandardSchemaV1(ReassignmentDataSchema),
  })

export const getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReplicasHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        cluster_id: Schema.String,
        topic_name: Schema.String,
        partition_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      }),
    ),
    response: Schema.toStandardSchemaV1(ReplicaDataListSchema),
  })

export const getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReplicasBrokerIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        cluster_id: Schema.String,
        topic_name: Schema.String,
        partition_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
        broker_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      }),
    ),
    response: Schema.toStandardSchemaV1(ReplicaDataSchema),
  })

export const getClustersClusterIdTopicsConfigsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.String })),
  response: Schema.toStandardSchemaV1(TopicConfigDataListSchema),
})

export const postClustersClusterIdTopicsTopicNameRecordsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ cluster_id: Schema.String, topic_name: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(ProduceRequestSchema),
  response: Schema.toStandardSchemaV1(ProduceResponseSchema),
})

export const postClustersClusterIdTopicsTopicNameRecordsBatchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ cluster_id: Schema.String, topic_name: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(ProduceBatchRequestSchema),
  response: Schema.toStandardSchemaV1(ProduceBatchResponseSchema),
})
