import { t, type UnwrapSchema } from 'elysia'
import {
  GlobalReindexSourceSchema,
  TypesDurationSchema,
  TypesIdSchema,
  TypesMetadataSchema,
  TypesVersionStringSchema,
  IndicesTypesIndexStateSchema,
  MlTypesTransformAuthorizationSchema,
  TransformTypesDestinationSchema,
  TransformTypesLatestSchema,
  TransformTypesPivotSchema,
  TransformTypesRetentionPolicyContainerSchema,
  TransformTypesSettingsSchema,
  TransformTypesSourceSchema,
  TransformTypesSyncContainerSchema,
  TransformGetTransformTransformSummarySchema,
  TransformGetTransformStatsTransformStatsSchema,
} from '../../components/schemas'

export const TransformModel = {
  transformGetTransformParams: t.Object({
    transform_id: t.Union([t.String(), t.Array(t.String())]),
  }),
  transformGetTransformQuery: t.Object({
    allow_no_match: t.Optional(t.Boolean({ default: true })),
    from: t.Optional(t.Number({ default: 0 })),
    size: t.Optional(t.Number({ default: 100 })),
    exclude_generated: t.Optional(t.Boolean({ default: false })),
  }),
  transformGetTransformResponse200: t.Object({
    count: t.Number(),
    transforms: t.Array(TransformGetTransformTransformSummarySchema),
  }),
  transformPutTransformParams: t.Object({ transform_id: t.String() }),
  transformPutTransformQuery: t.Object({
    defer_validation: t.Optional(t.Boolean({ default: false })),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  transformPutTransformBody: t.Object({
    dest: TransformTypesDestinationSchema,
    description: t.Optional(t.String({ description: 'Free text description of the transform.' })),
    frequency: t.Optional(TypesDurationSchema),
    latest: t.Optional(TransformTypesLatestSchema),
    _meta: t.Optional(TypesMetadataSchema),
    pivot: t.Optional(TransformTypesPivotSchema),
    retention_policy: t.Optional(TransformTypesRetentionPolicyContainerSchema),
    settings: t.Optional(TransformTypesSettingsSchema),
    source: TransformTypesSourceSchema,
    sync: t.Optional(TransformTypesSyncContainerSchema),
  }),
  transformDeleteTransformParams: t.Object({ transform_id: t.String() }),
  transformDeleteTransformQuery: t.Object({
    force: t.Optional(t.Boolean({ default: false })),
    delete_dest_index: t.Optional(t.Boolean({ default: false })),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  transformGetTransform1Query: t.Object({
    allow_no_match: t.Optional(t.Boolean({ default: true })),
    from: t.Optional(t.Number({ default: 0 })),
    size: t.Optional(t.Number({ default: 100 })),
    exclude_generated: t.Optional(t.Boolean({ default: false })),
  }),
  transformGetTransform1Response200: t.Object({
    count: t.Number(),
    transforms: t.Array(TransformGetTransformTransformSummarySchema),
  }),
  transformGetTransformStatsParams: t.Object({
    transform_id: t.Union([t.String(), t.Array(t.String())]),
  }),
  transformGetTransformStatsQuery: t.Object({
    allow_no_match: t.Optional(t.Boolean({ default: true })),
    basic: t.Optional(t.Boolean({ default: false })),
    from: t.Optional(t.Number({ default: 0 })),
    size: t.Optional(t.Number({ default: 100 })),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  transformGetTransformStatsResponse200: t.Object({
    count: t.Number(),
    transforms: t.Array(TransformGetTransformStatsTransformStatsSchema),
  }),
  transformPreviewTransformParams: t.Object({ transform_id: t.String() }),
  transformPreviewTransformQuery: t.Object({
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  transformPreviewTransformBody: t.Object({
    dest: t.Optional(TransformTypesDestinationSchema),
    description: t.Optional(t.String({ description: 'Free text description of the transform.' })),
    frequency: t.Optional(TypesDurationSchema),
    pivot: t.Optional(TransformTypesPivotSchema),
    source: t.Optional(TransformTypesSourceSchema),
    settings: t.Optional(TransformTypesSettingsSchema),
    sync: t.Optional(TransformTypesSyncContainerSchema),
    retention_policy: t.Optional(TransformTypesRetentionPolicyContainerSchema),
    latest: t.Optional(TransformTypesLatestSchema),
  }),
  transformPreviewTransformResponse200: t.Object({
    generated_dest_index: IndicesTypesIndexStateSchema,
    preview: t.Array(t.Object({})),
  }),
  transformPreviewTransform1Params: t.Object({ transform_id: t.String() }),
  transformPreviewTransform1Query: t.Object({
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  transformPreviewTransform1Body: t.Object({
    dest: t.Optional(TransformTypesDestinationSchema),
    description: t.Optional(t.String({ description: 'Free text description of the transform.' })),
    frequency: t.Optional(TypesDurationSchema),
    pivot: t.Optional(TransformTypesPivotSchema),
    source: t.Optional(TransformTypesSourceSchema),
    settings: t.Optional(TransformTypesSettingsSchema),
    sync: t.Optional(TransformTypesSyncContainerSchema),
    retention_policy: t.Optional(TransformTypesRetentionPolicyContainerSchema),
    latest: t.Optional(TransformTypesLatestSchema),
  }),
  transformPreviewTransform1Response200: t.Object({
    generated_dest_index: IndicesTypesIndexStateSchema,
    preview: t.Array(t.Object({})),
  }),
  transformPreviewTransform2Query: t.Object({
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  transformPreviewTransform2Body: t.Object({
    dest: t.Optional(TransformTypesDestinationSchema),
    description: t.Optional(t.String({ description: 'Free text description of the transform.' })),
    frequency: t.Optional(TypesDurationSchema),
    pivot: t.Optional(TransformTypesPivotSchema),
    source: t.Optional(TransformTypesSourceSchema),
    settings: t.Optional(TransformTypesSettingsSchema),
    sync: t.Optional(TransformTypesSyncContainerSchema),
    retention_policy: t.Optional(TransformTypesRetentionPolicyContainerSchema),
    latest: t.Optional(TransformTypesLatestSchema),
  }),
  transformPreviewTransform2Response200: t.Object({
    generated_dest_index: IndicesTypesIndexStateSchema,
    preview: t.Array(t.Object({})),
  }),
  transformPreviewTransform3Query: t.Object({
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  transformPreviewTransform3Body: t.Object({
    dest: t.Optional(TransformTypesDestinationSchema),
    description: t.Optional(t.String({ description: 'Free text description of the transform.' })),
    frequency: t.Optional(TypesDurationSchema),
    pivot: t.Optional(TransformTypesPivotSchema),
    source: t.Optional(TransformTypesSourceSchema),
    settings: t.Optional(TransformTypesSettingsSchema),
    sync: t.Optional(TransformTypesSyncContainerSchema),
    retention_policy: t.Optional(TransformTypesRetentionPolicyContainerSchema),
    latest: t.Optional(TransformTypesLatestSchema),
  }),
  transformPreviewTransform3Response200: t.Object({
    generated_dest_index: IndicesTypesIndexStateSchema,
    preview: t.Array(t.Object({})),
  }),
  transformResetTransformParams: t.Object({ transform_id: t.String() }),
  transformResetTransformQuery: t.Object({
    force: t.Optional(t.Boolean({ default: false })),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  transformScheduleNowTransformParams: t.Object({ transform_id: t.String() }),
  transformScheduleNowTransformQuery: t.Object({
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    defer: t.Optional(t.Boolean({ default: false })),
  }),
  transformSetUpgradeModeQuery: t.Object({
    enabled: t.Optional(t.Boolean({ default: false })),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  transformStartTransformParams: t.Object({ transform_id: t.String() }),
  transformStartTransformQuery: t.Object({
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    from: t.Optional(t.String()),
    initial_delay: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  transformStopTransformParams: t.Object({ transform_id: t.String() }),
  transformStopTransformQuery: t.Object({
    allow_no_match: t.Optional(t.Boolean({ default: true })),
    force: t.Optional(t.Boolean({ default: false })),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    wait_for_checkpoint: t.Optional(t.Boolean({ default: false })),
    wait_for_completion: t.Optional(t.Boolean({ default: false })),
  }),
  transformUpdateTransformParams: t.Object({ transform_id: t.String() }),
  transformUpdateTransformQuery: t.Object({
    defer_validation: t.Optional(t.Boolean()),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  transformUpdateTransformBody: t.Object({
    dest: t.Optional(TransformTypesDestinationSchema),
    description: t.Optional(t.String({ description: 'Free text description of the transform.' })),
    frequency: t.Optional(TypesDurationSchema),
    _meta: t.Optional(TypesMetadataSchema),
    source: t.Optional(TransformTypesSourceSchema),
    settings: t.Optional(TransformTypesSettingsSchema),
    sync: t.Optional(TransformTypesSyncContainerSchema),
    retention_policy: t.Optional(
      t.Union([TransformTypesRetentionPolicyContainerSchema, t.Union([t.String(), t.Null()])], {
        description:
          'Defines a retention policy for the transform. Data that meets the defined\ncriteria is deleted from the destination index.',
      }),
    ),
  }),
  transformUpdateTransformResponse200: t.Object({
    authorization: t.Optional(MlTypesTransformAuthorizationSchema),
    create_time: t.Number(),
    description: t.Optional(t.String()),
    dest: TransformTypesDestinationSchema,
    frequency: t.Optional(TypesDurationSchema),
    id: TypesIdSchema,
    latest: t.Optional(TransformTypesLatestSchema),
    pivot: t.Optional(TransformTypesPivotSchema),
    retention_policy: t.Optional(TransformTypesRetentionPolicyContainerSchema),
    settings: TransformTypesSettingsSchema,
    source: GlobalReindexSourceSchema,
    sync: t.Optional(TransformTypesSyncContainerSchema),
    version: TypesVersionStringSchema,
    _meta: t.Optional(TypesMetadataSchema),
  }),
  transformUpgradeTransformsQuery: t.Object({
    dry_run: t.Optional(t.Boolean({ default: false })),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  transformUpgradeTransformsResponse200: t.Object({
    needs_update: t.Number({ description: 'The number of transforms that need to be upgraded.' }),
    no_action: t.Number({ description: 'The number of transforms that don’t require upgrading.' }),
    updated: t.Number({ description: 'The number of transforms that have been upgraded.' }),
  }),
} as const

export type TransformModel = {
  [k in keyof typeof TransformModel]: UnwrapSchema<(typeof TransformModel)[k]>
}
