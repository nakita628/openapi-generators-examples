import { t, type UnwrapSchema } from 'elysia'
import {
  DbaasServiceNameSchema,
  DbaasUserPasswordSchema,
  DbaasUserUsernameSchema,
  JsonSchemaOpensearchSchema,
} from '../../components/schemas'

export const DbaasOpensearchModel = {
  getDbaasOpensearchAclConfigParams: t.Object({ name: t.String({ minLength: 0, maxLength: 63 }) }),
  updateDbaasOpensearchAclConfigParams: t.Object({
    name: t.String({ minLength: 0, maxLength: 63 }),
  }),
  deleteDbaasOpensearchUserParams: t.Object({
    'service-name': t.String({ minLength: 0, maxLength: 63 }),
    username: t.String({ minLength: 1, maxLength: 64 }),
  }),
  createDbaasOpensearchUserParams: t.Object({
    'service-name': t.String({ minLength: 0, maxLength: 63 }),
  }),
  createDbaasOpensearchUserBody: t.Object({ username: DbaasUserUsernameSchema }),
  resetDbaasOpensearchUserPasswordParams: t.Object({
    'service-name': t.String({ minLength: 0, maxLength: 63 }),
    username: t.String({ minLength: 1, maxLength: 64 }),
  }),
  resetDbaasOpensearchUserPasswordBody: t.Object({ password: t.Optional(DbaasUserPasswordSchema) }),
  startDbaasOpensearchMaintenanceParams: t.Object({
    name: t.String({ minLength: 0, maxLength: 63 }),
  }),
  revealDbaasOpensearchUserPasswordParams: t.Object({
    'service-name': t.String({ minLength: 0, maxLength: 63 }),
    username: t.String({ minLength: 1, maxLength: 64 }),
  }),
  getDbaasServiceOpensearchParams: t.Object({ name: t.String({ minLength: 0, maxLength: 63 }) }),
  updateDbaasServiceOpensearchParams: t.Object({ name: t.String({ minLength: 0, maxLength: 63 }) }),
  updateDbaasServiceOpensearchBody: t.Object({
    'max-index-count': t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          minimum: 0,
          maximum: 9007199254740991,
          description: 'Maximum number of indexes to keep before deleting the oldest one',
        }),
        t.Null(),
      ]),
    ),
    'keep-index-refresh-interval': t.Optional(
      t.Boolean({
        description:
          "Aiven automation resets index.refresh_interval to default value for every index to be sure that indices are always visible to search. If it doesn't fit your case, you can disable this by setting up this flag to true.",
      }),
    ),
    'ip-filter': t.Optional(
      t.Array(t.String(), {
        description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
      }),
    ),
    'termination-protection': t.Optional(
      t.Boolean({ description: 'Service is protected against termination and powering off' }),
    ),
    'index-patterns': t.Optional(
      t.Array(
        t.Object({
          'max-index-count': t.Optional(
            t.Union([
              t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                description: 'Maximum number of indexes to keep',
              }),
              t.Null(),
            ]),
          ),
          'sorting-algorithm': t.Optional(
            t.UnionEnum(['alphabetical', 'creation_date'], {
              description: 'Deletion sorting algorithm',
              default: undefined,
            }),
          ),
          pattern: t.Optional(t.String({ maxLength: 1024, description: 'fnmatch pattern' })),
        }),
        {
          description:
            "Allows you to create glob style patterns and set a max number of indexes matching this pattern you want to keep. Creating indexes exceeding this value will cause the oldest one to get deleted. You could for example create a pattern looking like 'logs.?' and then create index logs.1, logs.2 etc, it will delete logs.1 once you create logs.6. Do note 'logs.?' does not apply to logs.10. Note: Setting max_index_count to 0 will do nothing and the pattern gets ignored.",
        },
      ),
    ),
    maintenance: t.Optional(
      t.Object(
        {
          dow: t.UnionEnum(
            ['saturday', 'tuesday', 'never', 'wednesday', 'sunday', 'friday', 'monday', 'thursday'],
            { description: 'Day of week for installing updates', default: undefined },
          ),
          time: t.String({
            minLength: 8,
            maxLength: 8,
            description: 'Time for installing updates, UTC',
          }),
        },
        { description: 'Automatic maintenance settings' },
      ),
    ),
    'index-template': t.Optional(
      t.Object(
        {
          'mapping-nested-objects-limit': t.Optional(
            t.Union([
              t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 100000,
                description:
                  'The maximum number of nested JSON objects that a single document can contain across all nested types. This limit helps to prevent out of memory errors when a document contains too many nested objects. Default is 10000.',
              }),
              t.Null(),
            ]),
          ),
          'number-of-replicas': t.Optional(
            t.Union([
              t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 29,
                description: 'The number of replicas each primary shard has.',
              }),
              t.Null(),
            ]),
          ),
          'number-of-shards': t.Optional(
            t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 1024,
              description: 'The number of primary shards that an index should have.',
            }),
          ),
        },
        { description: 'Template settings for all new indexes' },
      ),
    ),
    'opensearch-settings': t.Optional(JsonSchemaOpensearchSchema),
    version: t.Optional(t.String({ description: 'Version' })),
    plan: t.Optional(t.String({ minLength: 1, maxLength: 128, description: 'Subscription plan' })),
    'opensearch-dashboards': t.Optional(
      t.Object(
        {
          'opensearch-request-timeout': t.Optional(
            t.Integer({
              format: 'int64',
              minimum: 5000,
              maximum: 120000,
              description:
                'Timeout in milliseconds for requests made by OpenSearch Dashboards towards OpenSearch (default: 30000)',
            }),
          ),
          enabled: t.Optional(
            t.Boolean({ description: 'Enable or disable OpenSearch Dashboards (default: true)' }),
          ),
          'max-old-space-size': t.Optional(
            t.Integer({
              format: 'int64',
              minimum: 64,
              maximum: 1024,
              description:
                'Limits the maximum amount of memory (in MiB) the OpenSearch Dashboards process can use. This sets the max_old_space_size option of the nodejs running the OpenSearch Dashboards. Note: the memory reserved by OpenSearch Dashboards is not available for OpenSearch. (default: 128)',
            }),
          ),
        },
        { description: 'OpenSearch Dashboards settings' },
      ),
    ),
  }),
  createDbaasServiceOpensearchParams: t.Object({ name: t.String({ minLength: 0, maxLength: 63 }) }),
  createDbaasServiceOpensearchBody: t.Object({
    'max-index-count': t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          minimum: 0,
          maximum: 9007199254740991,
          description: 'Maximum number of indexes to keep before deleting the oldest one',
        }),
        t.Null(),
      ]),
    ),
    'keep-index-refresh-interval': t.Optional(
      t.Boolean({
        description:
          "Aiven automation resets index.refresh_interval to default value for every index to be sure that indices are always visible to search. If it doesn't fit your case, you can disable this by setting up this flag to true.",
      }),
    ),
    'ip-filter': t.Optional(
      t.Array(t.String(), {
        description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
      }),
    ),
    'termination-protection': t.Optional(
      t.Boolean({ description: 'Service is protected against termination and powering off' }),
    ),
    'fork-from-service': t.Optional(DbaasServiceNameSchema),
    'index-patterns': t.Optional(
      t.Array(
        t.Object({
          'max-index-count': t.Optional(
            t.Union([
              t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                description: 'Maximum number of indexes to keep',
              }),
              t.Null(),
            ]),
          ),
          'sorting-algorithm': t.Optional(
            t.UnionEnum(['alphabetical', 'creation_date'], {
              description: 'Deletion sorting algorithm',
              default: undefined,
            }),
          ),
          pattern: t.Optional(t.String({ maxLength: 1024, description: 'fnmatch pattern' })),
        }),
        {
          description:
            "Allows you to create glob style patterns and set a max number of indexes matching this pattern you want to keep. Creating indexes exceeding this value will cause the oldest one to get deleted. You could for example create a pattern looking like 'logs.?' and then create index logs.1, logs.2 etc, it will delete logs.1 once you create logs.6. Do note 'logs.?' does not apply to logs.10. Note: Setting max_index_count to 0 will do nothing and the pattern gets ignored.",
        },
      ),
    ),
    maintenance: t.Optional(
      t.Object(
        {
          dow: t.UnionEnum(
            ['saturday', 'tuesday', 'never', 'wednesday', 'sunday', 'friday', 'monday', 'thursday'],
            { description: 'Day of week for installing updates', default: undefined },
          ),
          time: t.String({
            minLength: 8,
            maxLength: 8,
            description: 'Time for installing updates, UTC',
          }),
        },
        { description: 'Automatic maintenance settings' },
      ),
    ),
    'index-template': t.Optional(
      t.Object(
        {
          'mapping-nested-objects-limit': t.Optional(
            t.Union([
              t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 100000,
                description:
                  'The maximum number of nested JSON objects that a single document can contain across all nested types. This limit helps to prevent out of memory errors when a document contains too many nested objects. Default is 10000.',
              }),
              t.Null(),
            ]),
          ),
          'number-of-replicas': t.Optional(
            t.Union([
              t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 29,
                description: 'The number of replicas each primary shard has.',
              }),
              t.Null(),
            ]),
          ),
          'number-of-shards': t.Optional(
            t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 1024,
              description: 'The number of primary shards that an index should have.',
            }),
          ),
        },
        { description: 'Template settings for all new indexes' },
      ),
    ),
    'opensearch-settings': t.Optional(JsonSchemaOpensearchSchema),
    version: t.Optional(t.String({ minLength: 1, description: 'OpenSearch major version' })),
    'recovery-backup-name': t.Optional(
      t.String({
        minLength: 1,
        description: 'Name of a backup to recover from for services that support backup names',
      }),
    ),
    plan: t.String({ minLength: 1, maxLength: 128, description: 'Subscription plan' }),
    'opensearch-dashboards': t.Optional(
      t.Object(
        {
          'opensearch-request-timeout': t.Optional(
            t.Integer({
              format: 'int64',
              minimum: 5000,
              maximum: 120000,
              description:
                'Timeout in milliseconds for requests made by OpenSearch Dashboards towards OpenSearch (default: 30000)',
            }),
          ),
          enabled: t.Optional(
            t.Boolean({ description: 'Enable or disable OpenSearch Dashboards (default: true)' }),
          ),
          'max-old-space-size': t.Optional(
            t.Integer({
              format: 'int64',
              minimum: 64,
              maximum: 1024,
              description:
                'Limits the maximum amount of memory (in MiB) the OpenSearch Dashboards process can use. This sets the max_old_space_size option of the nodejs running the OpenSearch Dashboards. Note: the memory reserved by OpenSearch Dashboards is not available for OpenSearch. (default: 128)',
            }),
          ),
        },
        { description: 'OpenSearch Dashboards settings' },
      ),
    ),
  }),
  deleteDbaasServiceOpensearchParams: t.Object({ name: t.String() }),
} as const

export type DbaasOpensearchModel = {
  [k in keyof typeof DbaasOpensearchModel]: UnwrapSchema<(typeof DbaasOpensearchModel)[k]>
}
