import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TypesAcknowledgedResponseBaseSchema,
  TypesEpochTimeUnitMillisSchema,
  TypesDateTimeSchema,
  TypesIndicesSchema,
  IndicesGetMigrateReindexStatusStatusInProgressSchema,
  IndicesGetMigrateReindexStatusStatusErrorSchema,
  IndicesMigrateReindexMigrateReindexSchema,
  MigrationGetFeatureUpgradeStatusMigrationFeatureSchema,
  MigrationGetFeatureUpgradeStatusMigrationStatusSchema,
  MigrationPostFeatureUpgradeMigrationFeatureSchema,
  MigrationDeprecations200Response,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const migrationHandler = new Hono()
  .post(
    '/_migration/reindex/:index/_cancel',
    describeRoute({
      tags: ['migration'],
      summary: 'Cancel a migration reindex operation',
      description:
        'Cancel a migration reindex attempt for a data stream or index.\n\n## Required authorization\n\n* Index privileges: `manage`\n',
      operationId: 'indices-cancel-migrate-reindex',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ index: TypesIndicesSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_migration/reindex/:index/_status',
    describeRoute({
      tags: ['migration'],
      summary: 'Get the migration reindexing status',
      description:
        'Get the status of a migration reindex attempt for a data stream or index.\n\n## Required authorization\n\n* Index privileges: `manage`\n',
      operationId: 'indices-get-migrate-reindex-status',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    start_time: Type.Optional(TypesDateTimeSchema),
                    start_time_millis: TypesEpochTimeUnitMillisSchema,
                    complete: Type.Boolean(),
                    total_indices_in_data_stream: Type.Number(),
                    total_indices_requiring_upgrade: Type.Number(),
                    successes: Type.Number(),
                    in_progress: Type.Array(IndicesGetMigrateReindexStatusStatusInProgressSchema),
                    pending: Type.Number(),
                    errors: Type.Array(IndicesGetMigrateReindexStatusStatusErrorSchema),
                    exception: Type.Optional(Type.String()),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ index: TypesIndicesSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_migration/reindex',
    describeRoute({
      tags: ['migration'],
      summary: 'Reindex legacy backing indices',
      description:
        'Reindex all legacy backing indices for a data stream.\nThis operation occurs in a persistent task.\nThe persistent task ID is returned immediately and the reindexing work is completed in that task.\n\n## Required authorization\n\n* Index privileges: `manage`\n',
      externalDocs: {
        description: 'About reindexing data streams',
        url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/reindex-data-stream',
      },
      operationId: 'indices-migrate-reindex',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema)),
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(IndicesMigrateReindexMigrateReindexSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_migration/deprecations',
    describeRoute({
      tags: ['migration'],
      summary: 'Get deprecation information',
      description:
        'Returns information about deprecated features which are in use in the cluster.\nThe reported features include cluster, node, and index level settings that will be removed or changed in the next major version.\nYou must address the reported issues before upgrading to the next major version.\nHowever, no action is required when upgrading within the current major version.\nDeprecated features remain fully supported and will continue to work in the current version, and when upgrading to a newer minor or patch release in the same major version.\nUse this API to review your usage of these features and migrate away from them at your own pace, before upgrading to a new major version.\n\n> info\n> This API is designed for indirect use by the [Upgrade Assistant](https://www.elastic.co/docs/deploy-manage/upgrade/prepare-to-upgrade/upgrade-assistant).\n> We recommend learning about deprecated features using the Upgrade Assistant rather than calling this API directly.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
      operationId: 'migration-deprecations',
      responses: { '200': MigrationDeprecations200Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_migration/system_features',
    describeRoute({
      tags: ['migration'],
      summary: 'Get feature migration information',
      description:
        'Version upgrades sometimes require changes to how features store configuration information and data in system indices.\nCheck which features need to be migrated and the status of any migrations that are in progress.\n\nTIP: This API is designed for indirect use by the Upgrade Assistant.\nYou are strongly recommended to use the Upgrade Assistant.\n\n## Required authorization\n\n* Index privileges: `manage`\n* Cluster privileges: `manage`\n',
      operationId: 'migration-get-feature-upgrade-status',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    features: Type.Array(MigrationGetFeatureUpgradeStatusMigrationFeatureSchema),
                    migration_status: MigrationGetFeatureUpgradeStatusMigrationStatusSchema,
                  }),
                ),
              ),
              examples: {
                GetFeatureUpgradeStatusResponseExample1: {
                  description: 'A successful response from `GET /_migration/system_features`.',
                  value:
                    '{\n  "features" : [\n    {\n      "feature_name" : "async_search",\n      "minimum_index_version" : "8100099",\n      "migration_status" : "NO_MIGRATION_NEEDED",\n      "indices" : [ ]\n    },\n    {\n      "feature_name" : "enrich",\n      "minimum_index_version" : "8100099",\n      "migration_status" : "NO_MIGRATION_NEEDED",\n      "indices" : [ ]\n    },\n    {\n      "feature_name" : "ent_search",\n      "minimum_index_version" : "8100099",\n      "migration_status" : "NO_MIGRATION_NEEDED",\n      "indices" : [ ]\n    },\n    {\n      "feature_name" : "fleet",\n      "minimum_index_version" : "8100099",\n      "migration_status" : "NO_MIGRATION_NEEDED",\n      "indices" : [ ]\n    },\n    {\n      "feature_name" : "geoip",\n      "minimum_index_version" : "8100099",\n      "migration_status" : "NO_MIGRATION_NEEDED",\n      "indices" : [ ]\n    },\n    {\n      "feature_name" : "kibana",\n      "minimum_index_version" : "8100099",\n      "migration_status" : "NO_MIGRATION_NEEDED",\n      "indices" : [ ]\n    },\n    {\n      "feature_name" : "logstash_management",\n      "minimum_index_version" : "8100099",\n      "migration_status" : "NO_MIGRATION_NEEDED",\n      "indices" : [ ]\n    },\n    {\n      "feature_name" : "machine_learning",\n      "minimum_index_version" : "8100099",\n      "migration_status" : "NO_MIGRATION_NEEDED",\n      "indices" : [ ]\n    },\n    {\n      "feature_name" : "searchable_snapshots",\n      "minimum_index_version" : "8100099",\n      "migration_status" : "NO_MIGRATION_NEEDED",\n      "indices" : [ ]\n    },\n    {\n      "feature_name" : "security",\n      "minimum_index_version" : "8100099",\n      "migration_status" : "NO_MIGRATION_NEEDED",\n      "indices" : [ ]\n    },\n    {\n      "feature_name" : "synonyms",\n      "minimum_index_version" : "8100099",\n      "migration_status" : "NO_MIGRATION_NEEDED",\n      "indices" : [ ]\n    },\n    {\n      "feature_name" : "tasks",\n      "minimum_index_version" : "8100099",\n      "migration_status" : "NO_MIGRATION_NEEDED",\n      "indices" : [ ]\n    },\n    {\n      "feature_name" : "transform",\n      "minimum_index_version" : "8100099",\n      "migration_status" : "NO_MIGRATION_NEEDED",\n      "indices" : [ ]\n    },\n    {\n      "feature_name" : "watcher",\n      "minimum_index_version" : "8100099",\n      "migration_status" : "NO_MIGRATION_NEEDED",\n      "indices" : [ ]\n    }\n  ],\n  "migration_status" : "NO_MIGRATION_NEEDED"\n}',
                },
              },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_migration/system_features',
    describeRoute({
      tags: ['migration'],
      summary: 'Start the feature migration',
      description:
        'Version upgrades sometimes require changes to how features store configuration information and data in system indices.\nThis API starts the automatic migration process.\n\nSome functionality might be temporarily unavailable during the migration process.\n\nTIP: The API is designed for indirect use by the Upgrade Assistant. We strongly recommend you use the Upgrade Assistant.\n\n## Required authorization\n\n* Index privileges: `manage`\n* Cluster privileges: `manage`\n',
      operationId: 'migration-post-feature-upgrade',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    accepted: Type.Boolean(),
                    features: Type.Optional(
                      Type.Array(MigrationPostFeatureUpgradeMigrationFeatureSchema),
                    ),
                    reason: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                PostFeatureUpgradeResponseExample1: {
                  description:
                    'When you run `POST /_migration/system_features` to start the migration process, the response lists the features that will be migrated.\n',
                  value:
                    '{\n  "accepted" : true,\n  "features" : [\n    {\n      "feature_name" : "security"\n    }\n  ]\n}',
                },
              },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
