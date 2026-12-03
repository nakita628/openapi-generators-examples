import { Elysia } from 'elysia'
import {
  TypesAcknowledgedResponseBaseSchema,
  TypesDateTimeSchema,
  TypesEpochTimeUnitMillisSchema,
  TypesErrorCauseSchema,
  TypesIndexNameSchema,
  TypesUnitMillisSchema,
  TypesVersionStringSchema,
  IndicesGetMigrateReindexStatusStatusErrorSchema,
  IndicesGetMigrateReindexStatusStatusInProgressSchema,
  IndicesMigrateReindexMigrateReindexSchema,
  IndicesMigrateReindexModeEnumSchema,
  IndicesMigrateReindexSourceIndexSchema,
  MigrationDeprecationsDeprecationSchema,
  MigrationDeprecationsDeprecationLevelSchema,
  MigrationGetFeatureUpgradeStatusMigrationFeatureSchema,
  MigrationGetFeatureUpgradeStatusMigrationFeatureIndexInfoSchema,
  MigrationGetFeatureUpgradeStatusMigrationStatusSchema,
  MigrationPostFeatureUpgradeMigrationFeatureSchema,
} from '../../components/schemas'
import { MigrationModel } from './model'

export const migration = new Elysia()
  .model({
    TypesAcknowledgedResponseBase: TypesAcknowledgedResponseBaseSchema,
    TypesDateTime: TypesDateTimeSchema,
    TypesEpochTimeUnitMillis: TypesEpochTimeUnitMillisSchema,
    TypesErrorCause: TypesErrorCauseSchema,
    TypesIndexName: TypesIndexNameSchema,
    TypesUnitMillis: TypesUnitMillisSchema,
    TypesVersionString: TypesVersionStringSchema,
    IndicesGetMigrateReindexStatusStatusError: IndicesGetMigrateReindexStatusStatusErrorSchema,
    IndicesGetMigrateReindexStatusStatusInProgress:
      IndicesGetMigrateReindexStatusStatusInProgressSchema,
    IndicesMigrateReindexMigrateReindex: IndicesMigrateReindexMigrateReindexSchema,
    IndicesMigrateReindexModeEnum: IndicesMigrateReindexModeEnumSchema,
    IndicesMigrateReindexSourceIndex: IndicesMigrateReindexSourceIndexSchema,
    MigrationDeprecationsDeprecation: MigrationDeprecationsDeprecationSchema,
    MigrationDeprecationsDeprecationLevel: MigrationDeprecationsDeprecationLevelSchema,
    MigrationGetFeatureUpgradeStatusMigrationFeature:
      MigrationGetFeatureUpgradeStatusMigrationFeatureSchema,
    MigrationGetFeatureUpgradeStatusMigrationFeatureIndexInfo:
      MigrationGetFeatureUpgradeStatusMigrationFeatureIndexInfoSchema,
    MigrationGetFeatureUpgradeStatusMigrationStatus:
      MigrationGetFeatureUpgradeStatusMigrationStatusSchema,
    MigrationPostFeatureUpgradeMigrationFeature: MigrationPostFeatureUpgradeMigrationFeatureSchema,
  })
  .post('/_migration/reindex/:index/_cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: MigrationModel.indicesCancelMigrateReindexParams,
    response: { 200: 'TypesAcknowledgedResponseBase' },
    detail: {
      tags: ['migration'],
      summary: 'Cancel a migration reindex operation',
      description:
        'Cancel a migration reindex attempt for a data stream or index.\n\n## Required authorization\n\n* Index privileges: `manage`\n',
      operationId: 'indices-cancel-migrate-reindex',
    },
  })
  .get('/_migration/reindex/:index/_status', ({ params }) => { throw new Error('Not implemented') }, {
    params: MigrationModel.indicesGetMigrateReindexStatusParams,
    response: { 200: MigrationModel.indicesGetMigrateReindexStatusResponse200 },
    detail: {
      tags: ['migration'],
      summary: 'Get the migration reindexing status',
      description:
        'Get the status of a migration reindex attempt for a data stream or index.\n\n## Required authorization\n\n* Index privileges: `manage`\n',
      operationId: 'indices-get-migrate-reindex-status',
    },
  })
  .post('/_migration/reindex', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IndicesMigrateReindexMigrateReindex',
    response: { 200: 'TypesAcknowledgedResponseBase' },
    detail: {
      tags: ['migration'],
      summary: 'Reindex legacy backing indices',
      description:
        'Reindex all legacy backing indices for a data stream.\nThis operation occurs in a persistent task.\nThe persistent task ID is returned immediately and the reindexing work is completed in that task.\n\n## Required authorization\n\n* Index privileges: `manage`\n',
      operationId: 'indices-migrate-reindex',
    },
  })
  .get('/_migration/deprecations', () => { throw new Error('Not implemented') }, {
    response: { 200: MigrationModel.migrationDeprecationsResponse200 },
    detail: {
      tags: ['migration'],
      summary: 'Get deprecation information',
      description:
        'Returns information about deprecated features which are in use in the cluster.\nThe reported features include cluster, node, and index level settings that will be removed or changed in the next major version.\nYou must address the reported issues before upgrading to the next major version.\nHowever, no action is required when upgrading within the current major version.\nDeprecated features remain fully supported and will continue to work in the current version, and when upgrading to a newer minor or patch release in the same major version.\nUse this API to review your usage of these features and migrate away from them at your own pace, before upgrading to a new major version.\n\n> info\n> This API is designed for indirect use by the [Upgrade Assistant](https://www.elastic.co/docs/deploy-manage/upgrade/prepare-to-upgrade/upgrade-assistant).\n> We recommend learning about deprecated features using the Upgrade Assistant rather than calling this API directly.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
      operationId: 'migration-deprecations',
    },
  })
  .get('/:alias/_migration/deprecations', ({ params }) => { throw new Error('Not implemented') }, {
    params: MigrationModel.migrationDeprecations1Params,
    response: { 200: MigrationModel.migrationDeprecations1Response200 },
    detail: {
      tags: ['migration'],
      summary: 'Get deprecation information',
      description:
        'Returns information about deprecated features which are in use in the cluster.\nThe reported features include cluster, node, and index level settings that will be removed or changed in the next major version.\nYou must address the reported issues before upgrading to the next major version.\nHowever, no action is required when upgrading within the current major version.\nDeprecated features remain fully supported and will continue to work in the current version, and when upgrading to a newer minor or patch release in the same major version.\nUse this API to review your usage of these features and migrate away from them at your own pace, before upgrading to a new major version.\n\n> info\n> This API is designed for indirect use by the [Upgrade Assistant](https://www.elastic.co/docs/deploy-manage/upgrade/prepare-to-upgrade/upgrade-assistant).\n> We recommend learning about deprecated features using the Upgrade Assistant rather than calling this API directly.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
      operationId: 'migration-deprecations-1',
    },
  })
  .get('/_migration/system_features', () => { throw new Error('Not implemented') }, {
    response: { 200: MigrationModel.migrationGetFeatureUpgradeStatusResponse200 },
    detail: {
      tags: ['migration'],
      summary: 'Get feature migration information',
      description:
        'Version upgrades sometimes require changes to how features store configuration information and data in system indices.\nCheck which features need to be migrated and the status of any migrations that are in progress.\n\nTIP: This API is designed for indirect use by the Upgrade Assistant.\nYou are strongly recommended to use the Upgrade Assistant.\n\n## Required authorization\n\n* Index privileges: `manage`\n* Cluster privileges: `manage`\n',
      operationId: 'migration-get-feature-upgrade-status',
    },
  })
  .post('/_migration/system_features', () => { throw new Error('Not implemented') }, {
    response: { 200: MigrationModel.migrationPostFeatureUpgradeResponse200 },
    detail: {
      tags: ['migration'],
      summary: 'Start the feature migration',
      description:
        'Version upgrades sometimes require changes to how features store configuration information and data in system indices.\nThis API starts the automatic migration process.\n\nSome functionality might be temporarily unavailable during the migration process.\n\nTIP: The API is designed for indirect use by the Upgrade Assistant. We strongly recommend you use the Upgrade Assistant.\n\n## Required authorization\n\n* Index privileges: `manage`\n* Cluster privileges: `manage`\n',
      operationId: 'migration-post-feature-upgrade',
    },
  })
