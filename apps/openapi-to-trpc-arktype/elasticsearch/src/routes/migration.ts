import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  IndicesGetMigrateReindexStatusStatusErrorSchema,
  IndicesGetMigrateReindexStatusStatusInProgressSchema,
  IndicesMigrateReindexMigrateReindexSchema,
  MigrationDeprecationsDeprecationSchema,
  MigrationGetFeatureUpgradeStatusMigrationFeatureSchema,
  MigrationGetFeatureUpgradeStatusMigrationStatusSchema,
  MigrationPostFeatureUpgradeMigrationFeatureSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesDateTimeSchema,
  TypesEpochTimeUnitMillisSchema,
  TypesIndicesSchema,
} from '../components'

const t = initTRPC.create()

export const migrationRouter = t.router({
  postMigrationReindexIndexCancel: t.procedure
    .input(type({ index: TypesIndicesSchema }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMigrationReindexIndexStatus: t.procedure
    .input(type({ index: TypesIndicesSchema }))
    .output(
      type({
        'start_time?': TypesDateTimeSchema,
        start_time_millis: TypesEpochTimeUnitMillisSchema,
        complete: 'boolean',
        total_indices_in_data_stream: 'number',
        total_indices_requiring_upgrade: 'number',
        successes: 'number',
        in_progress: type(IndicesGetMigrateReindexStatusStatusInProgressSchema).array(),
        pending: 'number',
        errors: type(IndicesGetMigrateReindexStatusStatusErrorSchema).array(),
        'exception?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMigrationReindex: t.procedure
    .input(IndicesMigrateReindexMigrateReindexSchema)
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMigrationDeprecations: t.procedure
    .output(
      type({
        cluster_settings: type(MigrationDeprecationsDeprecationSchema)
          .array()
          .describe('Cluster-level deprecation warnings.'),
        index_settings: type({
          '[string]': type(MigrationDeprecationsDeprecationSchema).array(),
        }).describe(
          'Index warnings are sectioned off per index and can be filtered using an index-pattern in the query.\nThis section includes warnings for the backing indices of data streams specified in the request path.',
        ),
        data_streams: type({ '[string]': type(MigrationDeprecationsDeprecationSchema).array() }),
        node_settings: type(MigrationDeprecationsDeprecationSchema)
          .array()
          .describe(
            'Node-level deprecation warnings.\nSince only a subset of your nodes might incorporate these settings, it is important to read the details section for more information about which nodes are affected.',
          ),
        ml_settings: type(MigrationDeprecationsDeprecationSchema)
          .array()
          .describe('Machine learning-related deprecation warnings.'),
        templates: type({
          '[string]': type(MigrationDeprecationsDeprecationSchema).array(),
        }).describe(
          'Template warnings are sectioned off per template and include deprecations for both component templates and\nindex templates.',
        ),
        ilm_policies: type({
          '[string]': type(MigrationDeprecationsDeprecationSchema).array(),
        }).describe('ILM policy warnings are sectioned off per policy.'),
        repositories: type({
          '[string]': type(MigrationDeprecationsDeprecationSchema).array(),
        }).describe('Snapshot repository warnings are sectioned off per repository.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMigrationSystemFeatures: t.procedure
    .output(
      type({
        features: type(MigrationGetFeatureUpgradeStatusMigrationFeatureSchema).array(),
        migration_status: MigrationGetFeatureUpgradeStatusMigrationStatusSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMigrationSystemFeatures: t.procedure
    .output(
      type({
        accepted: 'boolean',
        'features?': type(MigrationPostFeatureUpgradeMigrationFeatureSchema).array(),
        'reason?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
