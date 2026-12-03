import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DbaasUserOpensearchSecretsSchema,
  DbaasUserPasswordSchema,
  OperationSchema,
  DbaasServiceNameSchema,
  DbaasOpensearchAclConfigSchema,
  DbaasServiceOpensearchSchema,
  JsonSchemaOpensearchSchema,
  DbaasUserUsernameSchema,
} from '../components'

export const dbaasOpensearchHandler = new Hono()
  .get(
    '/dbaas-opensearch/:name/acl-config',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(DbaasOpensearchAclConfigSchema) } },
        },
      },
      description: null,
      summary: 'Get DBaaS OpenSearch ACL configuration',
      operationId: 'get-dbaas-opensearch-acl-config',
    }),
    validator('param', z.object({ name: DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-opensearch/:name/acl-config',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: null,
      summary: 'Create a DBaaS OpenSearch ACL configuration',
      operationId: 'update-dbaas-opensearch-acl-config',
    }),
    validator('param', z.object({ name: DbaasServiceNameSchema })),
    validator('json', DbaasOpensearchAclConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-opensearch/:service-name/user/:username',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: null,
      summary: 'Delete a DBaaS OpenSearch user',
      operationId: 'delete-dbaas-opensearch-user',
    }),
    validator(
      'param',
      z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-opensearch/:service-name/user',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: null,
      summary: 'Create a DBaaS OpenSearch user',
      operationId: 'create-dbaas-opensearch-user',
    }),
    validator('param', z.object({ 'service-name': DbaasServiceNameSchema })),
    validator(
      'json',
      z.object({ username: DbaasUserUsernameSchema.meta({ description: 'Username' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-opensearch/:service-name/user/:username/password/reset',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: 'If no password is provided one will be generated automatically.',
      summary: 'Reset the credentials of a DBaaS OpenSearch user',
      operationId: 'reset-dbaas-opensearch-user-password',
    }),
    validator(
      'param',
      z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
    ),
    validator(
      'json',
      z.object({
        password: DbaasUserPasswordSchema.meta({ description: 'New password' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-opensearch/:name/maintenance/start',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: null,
      summary: 'Initiate OpenSearch maintenance update',
      operationId: 'start-dbaas-opensearch-maintenance',
    }),
    validator('param', z.object({ name: DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-opensearch/:service-name/user/:username/password/reveal',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(DbaasUserOpensearchSecretsSchema) } },
        },
      },
      description: null,
      summary: 'Reveal the secrets of a DBaaS OpenSearch user',
      operationId: 'reveal-dbaas-opensearch-user-password',
    }),
    validator(
      'param',
      z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-opensearch/:name',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(DbaasServiceOpensearchSchema) } },
        },
      },
      description: 'Get a DBaaS OpenSearch service',
      summary: 'Get a DBaaS OpenSearch service',
      operationId: 'get-dbaas-service-opensearch',
    }),
    validator('param', z.object({ name: DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-opensearch/:name',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: 'Update a DBaaS OpenSearch service',
      summary: 'Update a DBaaS OpenSearch service',
      operationId: 'update-dbaas-service-opensearch',
    }),
    validator('param', z.object({ name: DbaasServiceNameSchema })),
    validator(
      'json',
      z.object({
        'max-index-count': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().nonnegative())
          .nullable()
          .meta({ description: 'Maximum number of indexes to keep before deleting the oldest one' })
          .exactOptional(),
        'keep-index-refresh-interval': z
          .boolean()
          .meta({
            description:
              "Aiven automation resets index.refresh_interval to default value for every index to be sure that indices are always visible to search. If it doesn't fit your case, you can disable this by setting up this flag to true.",
          })
          .exactOptional(),
        'ip-filter': z
          .array(z.string())
          .meta({
            description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
          })
          .exactOptional(),
        'termination-protection': z
          .boolean()
          .meta({ description: 'Service is protected against termination and powering off' })
          .exactOptional(),
        'index-patterns': z
          .array(
            z.object({
              'max-index-count': z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64().nonnegative())
                .nullable()
                .meta({ description: 'Maximum number of indexes to keep' })
                .exactOptional(),
              'sorting-algorithm': z
                .enum(['alphabetical', 'creation_date'])
                .meta({ description: 'Deletion sorting algorithm' })
                .exactOptional(),
              pattern: z
                .string()
                .max(1024)
                .meta({ description: 'fnmatch pattern' })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              "Allows you to create glob style patterns and set a max number of indexes matching this pattern you want to keep. Creating indexes exceeding this value will cause the oldest one to get deleted. You could for example create a pattern looking like 'logs.?' and then create index logs.1, logs.2 etc, it will delete logs.1 once you create logs.6. Do note 'logs.?' does not apply to logs.10. Note: Setting max_index_count to 0 will do nothing and the pattern gets ignored.",
          })
          .exactOptional(),
        maintenance: z
          .object({
            dow: z
              .enum([
                'saturday',
                'tuesday',
                'never',
                'wednesday',
                'sunday',
                'friday',
                'monday',
                'thursday',
              ])
              .meta({ description: 'Day of week for installing updates' }),
            time: z.string().length(8).meta({ description: 'Time for installing updates, UTC' }),
          })
          .meta({ description: 'Automatic maintenance settings' })
          .exactOptional(),
        'index-template': z
          .object({
            'mapping-nested-objects-limit': z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().nonnegative().max(100000n))
              .nullable()
              .meta({
                description:
                  'The maximum number of nested JSON objects that a single document can contain across all nested types. This limit helps to prevent out of memory errors when a document contains too many nested objects. Default is 10000.',
              })
              .exactOptional(),
            'number-of-replicas': z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().nonnegative().max(29n))
              .nullable()
              .meta({ description: 'The number of replicas each primary shard has.' })
              .exactOptional(),
            'number-of-shards': z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(1n).max(1024n))
              .meta({ description: 'The number of primary shards that an index should have.' })
              .exactOptional(),
          })
          .meta({ description: 'Template settings for all new indexes' })
          .exactOptional(),
        'opensearch-settings': JsonSchemaOpensearchSchema.meta({
          description: 'OpenSearch-specific settings',
        }).exactOptional(),
        version: z.string().meta({ description: 'Version' }).exactOptional(),
        plan: z.string().min(1).max(128).meta({ description: 'Subscription plan' }).exactOptional(),
        'opensearch-dashboards': z
          .object({
            'opensearch-request-timeout': z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(5000n).max(120000n))
              .meta({
                description:
                  'Timeout in milliseconds for requests made by OpenSearch Dashboards towards OpenSearch (default: 30000)',
              })
              .exactOptional(),
            enabled: z
              .boolean()
              .meta({ description: 'Enable or disable OpenSearch Dashboards (default: true)' })
              .exactOptional(),
            'max-old-space-size': z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(64n).max(1024n))
              .meta({
                description:
                  'Limits the maximum amount of memory (in MiB) the OpenSearch Dashboards process can use. This sets the max_old_space_size option of the nodejs running the OpenSearch Dashboards. Note: the memory reserved by OpenSearch Dashboards is not available for OpenSearch. (default: 128)',
              })
              .exactOptional(),
          })
          .meta({ description: 'OpenSearch Dashboards settings' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-opensearch/:name',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: 'Create a DBaaS OpenSearch service',
      summary: 'Create a DBaaS OpenSearch service',
      operationId: 'create-dbaas-service-opensearch',
    }),
    validator('param', z.object({ name: DbaasServiceNameSchema })),
    validator(
      'json',
      z.object({
        'max-index-count': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().nonnegative())
          .nullable()
          .meta({ description: 'Maximum number of indexes to keep before deleting the oldest one' })
          .exactOptional(),
        'keep-index-refresh-interval': z
          .boolean()
          .meta({
            description:
              "Aiven automation resets index.refresh_interval to default value for every index to be sure that indices are always visible to search. If it doesn't fit your case, you can disable this by setting up this flag to true.",
          })
          .exactOptional(),
        'ip-filter': z
          .array(z.string())
          .meta({
            description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
          })
          .exactOptional(),
        'termination-protection': z
          .boolean()
          .meta({ description: 'Service is protected against termination and powering off' })
          .exactOptional(),
        'fork-from-service': DbaasServiceNameSchema.meta({
          description: 'Service to fork from',
        }).exactOptional(),
        'index-patterns': z
          .array(
            z.object({
              'max-index-count': z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64().nonnegative())
                .nullable()
                .meta({ description: 'Maximum number of indexes to keep' })
                .exactOptional(),
              'sorting-algorithm': z
                .enum(['alphabetical', 'creation_date'])
                .meta({ description: 'Deletion sorting algorithm' })
                .exactOptional(),
              pattern: z
                .string()
                .max(1024)
                .meta({ description: 'fnmatch pattern' })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              "Allows you to create glob style patterns and set a max number of indexes matching this pattern you want to keep. Creating indexes exceeding this value will cause the oldest one to get deleted. You could for example create a pattern looking like 'logs.?' and then create index logs.1, logs.2 etc, it will delete logs.1 once you create logs.6. Do note 'logs.?' does not apply to logs.10. Note: Setting max_index_count to 0 will do nothing and the pattern gets ignored.",
          })
          .exactOptional(),
        maintenance: z
          .object({
            dow: z
              .enum([
                'saturday',
                'tuesday',
                'never',
                'wednesday',
                'sunday',
                'friday',
                'monday',
                'thursday',
              ])
              .meta({ description: 'Day of week for installing updates' }),
            time: z.string().length(8).meta({ description: 'Time for installing updates, UTC' }),
          })
          .meta({ description: 'Automatic maintenance settings' })
          .exactOptional(),
        'index-template': z
          .object({
            'mapping-nested-objects-limit': z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().nonnegative().max(100000n))
              .nullable()
              .meta({
                description:
                  'The maximum number of nested JSON objects that a single document can contain across all nested types. This limit helps to prevent out of memory errors when a document contains too many nested objects. Default is 10000.',
              })
              .exactOptional(),
            'number-of-replicas': z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().nonnegative().max(29n))
              .nullable()
              .meta({ description: 'The number of replicas each primary shard has.' })
              .exactOptional(),
            'number-of-shards': z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(1n).max(1024n))
              .meta({ description: 'The number of primary shards that an index should have.' })
              .exactOptional(),
          })
          .meta({ description: 'Template settings for all new indexes' })
          .exactOptional(),
        'opensearch-settings': JsonSchemaOpensearchSchema.meta({
          description: 'OpenSearch-specific settings',
        }).exactOptional(),
        version: z
          .string()
          .min(1)
          .meta({ description: 'OpenSearch major version' })
          .exactOptional(),
        'recovery-backup-name': z
          .string()
          .min(1)
          .meta({
            description: 'Name of a backup to recover from for services that support backup names',
          })
          .exactOptional(),
        plan: z.string().min(1).max(128).meta({ description: 'Subscription plan' }),
        'opensearch-dashboards': z
          .object({
            'opensearch-request-timeout': z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(5000n).max(120000n))
              .meta({
                description:
                  'Timeout in milliseconds for requests made by OpenSearch Dashboards towards OpenSearch (default: 30000)',
              })
              .exactOptional(),
            enabled: z
              .boolean()
              .meta({ description: 'Enable or disable OpenSearch Dashboards (default: true)' })
              .exactOptional(),
            'max-old-space-size': z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(64n).max(1024n))
              .meta({
                description:
                  'Limits the maximum amount of memory (in MiB) the OpenSearch Dashboards process can use. This sets the max_old_space_size option of the nodejs running the OpenSearch Dashboards. Note: the memory reserved by OpenSearch Dashboards is not available for OpenSearch. (default: 128)',
              })
              .exactOptional(),
          })
          .meta({ description: 'OpenSearch Dashboards settings' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-opensearch/:name',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: null,
      summary: 'Delete a OpenSearch service',
      operationId: 'delete-dbaas-service-opensearch',
    }),
    validator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
