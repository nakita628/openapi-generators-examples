import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  TypesAcknowledgedResponseBaseSchema,
  TypesEpochTimeUnitMillisSchema,
  TypesIndexNameSchema,
  TypesDateTimeSchema,
  IndicesGetMigrateReindexStatusStatusInProgressSchema,
  IndicesGetMigrateReindexStatusStatusErrorSchema,
  IndicesMigrateReindexMigrateReindexSchema,
  MigrationGetFeatureUpgradeStatusMigrationFeatureSchema,
  MigrationGetFeatureUpgradeStatusMigrationStatusSchema,
  MigrationPostFeatureUpgradeMigrationFeatureSchema,
  MigrationDeprecations200Response,
} from '../components'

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
              schema: resolver(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Union([
            TypesIndexNameSchema,
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(TypesIndexNameSchema)),
            ),
          ]),
        }),
      ),
    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    start_time: Schema.optionalKey(TypesDateTimeSchema),
                    start_time_millis: TypesEpochTimeUnitMillisSchema,
                    complete: Schema.Boolean,
                    total_indices_in_data_stream: Schema.Number,
                    total_indices_requiring_upgrade: Schema.Number,
                    successes: Schema.Number,
                    in_progress: Schema.Array(IndicesGetMigrateReindexStatusStatusInProgressSchema),
                    pending: Schema.Number,
                    errors: Schema.Array(IndicesGetMigrateReindexStatusStatusErrorSchema),
                    exception: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Union([
            TypesIndexNameSchema,
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(TypesIndexNameSchema)),
            ),
          ]),
        }),
      ),
    ),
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
              schema: resolver(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(IndicesMigrateReindexMigrateReindexSchema)),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    features: Schema.Array(MigrationGetFeatureUpgradeStatusMigrationFeatureSchema),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    accepted: Schema.Boolean,
                    features: Schema.optionalKey(
                      Schema.Array(MigrationPostFeatureUpgradeMigrationFeatureSchema),
                    ),
                    reason: Schema.optionalKey(Schema.String),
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
