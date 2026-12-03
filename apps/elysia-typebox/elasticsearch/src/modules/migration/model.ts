import { t, type UnwrapSchema } from 'elysia'
import {
  TypesDateTimeSchema,
  TypesEpochTimeUnitMillisSchema,
  IndicesGetMigrateReindexStatusStatusErrorSchema,
  IndicesGetMigrateReindexStatusStatusInProgressSchema,
  MigrationDeprecationsDeprecationSchema,
  MigrationGetFeatureUpgradeStatusMigrationFeatureSchema,
  MigrationGetFeatureUpgradeStatusMigrationStatusSchema,
  MigrationPostFeatureUpgradeMigrationFeatureSchema,
} from '../../components/schemas'

export const MigrationModel = {
  indicesCancelMigrateReindexParams: t.Object({
    index: t.Union([t.String(), t.Array(t.String())]),
  }),
  indicesGetMigrateReindexStatusParams: t.Object({
    index: t.Union([t.String(), t.Array(t.String())]),
  }),
  indicesGetMigrateReindexStatusResponse200: t.Object({
    start_time: t.Optional(TypesDateTimeSchema),
    start_time_millis: TypesEpochTimeUnitMillisSchema,
    complete: t.Boolean(),
    total_indices_in_data_stream: t.Number(),
    total_indices_requiring_upgrade: t.Number(),
    successes: t.Number(),
    in_progress: t.Array(IndicesGetMigrateReindexStatusStatusInProgressSchema),
    pending: t.Number(),
    errors: t.Array(IndicesGetMigrateReindexStatusStatusErrorSchema),
    exception: t.Optional(t.String()),
  }),
  migrationDeprecationsResponse200: t.Object({
    cluster_settings: t.Array(MigrationDeprecationsDeprecationSchema, {
      description: 'Cluster-level deprecation warnings.',
    }),
    index_settings: t.Record(t.String(), t.Array(MigrationDeprecationsDeprecationSchema), {
      description:
        'Index warnings are sectioned off per index and can be filtered using an index-pattern in the query.\nThis section includes warnings for the backing indices of data streams specified in the request path.',
    }),
    data_streams: t.Record(t.String(), t.Array(MigrationDeprecationsDeprecationSchema)),
    node_settings: t.Array(MigrationDeprecationsDeprecationSchema, {
      description:
        'Node-level deprecation warnings.\nSince only a subset of your nodes might incorporate these settings, it is important to read the details section for more information about which nodes are affected.',
    }),
    ml_settings: t.Array(MigrationDeprecationsDeprecationSchema, {
      description: 'Machine learning-related deprecation warnings.',
    }),
    templates: t.Record(t.String(), t.Array(MigrationDeprecationsDeprecationSchema), {
      description:
        'Template warnings are sectioned off per template and include deprecations for both component templates and\nindex templates.',
    }),
    ilm_policies: t.Record(t.String(), t.Array(MigrationDeprecationsDeprecationSchema), {
      description: 'ILM policy warnings are sectioned off per policy.',
    }),
    repositories: t.Record(t.String(), t.Array(MigrationDeprecationsDeprecationSchema), {
      description: 'Snapshot repository warnings are sectioned off per repository.',
    }),
  }),
  migrationDeprecations1Params: t.Object({ alias: t.String() }),
  migrationDeprecations1Response200: t.Object({
    cluster_settings: t.Array(MigrationDeprecationsDeprecationSchema, {
      description: 'Cluster-level deprecation warnings.',
    }),
    index_settings: t.Record(t.String(), t.Array(MigrationDeprecationsDeprecationSchema), {
      description:
        'Index warnings are sectioned off per index and can be filtered using an index-pattern in the query.\nThis section includes warnings for the backing indices of data streams specified in the request path.',
    }),
    data_streams: t.Record(t.String(), t.Array(MigrationDeprecationsDeprecationSchema)),
    node_settings: t.Array(MigrationDeprecationsDeprecationSchema, {
      description:
        'Node-level deprecation warnings.\nSince only a subset of your nodes might incorporate these settings, it is important to read the details section for more information about which nodes are affected.',
    }),
    ml_settings: t.Array(MigrationDeprecationsDeprecationSchema, {
      description: 'Machine learning-related deprecation warnings.',
    }),
    templates: t.Record(t.String(), t.Array(MigrationDeprecationsDeprecationSchema), {
      description:
        'Template warnings are sectioned off per template and include deprecations for both component templates and\nindex templates.',
    }),
    ilm_policies: t.Record(t.String(), t.Array(MigrationDeprecationsDeprecationSchema), {
      description: 'ILM policy warnings are sectioned off per policy.',
    }),
    repositories: t.Record(t.String(), t.Array(MigrationDeprecationsDeprecationSchema), {
      description: 'Snapshot repository warnings are sectioned off per repository.',
    }),
  }),
  migrationGetFeatureUpgradeStatusResponse200: t.Object({
    features: t.Array(MigrationGetFeatureUpgradeStatusMigrationFeatureSchema),
    migration_status: MigrationGetFeatureUpgradeStatusMigrationStatusSchema,
  }),
  migrationPostFeatureUpgradeResponse200: t.Object({
    accepted: t.Boolean(),
    features: t.Optional(t.Array(MigrationPostFeatureUpgradeMigrationFeatureSchema)),
    reason: t.Optional(t.String()),
  }),
} as const

export type MigrationModel = {
  [k in keyof typeof MigrationModel]: UnwrapSchema<(typeof MigrationModel)[k]>
}
