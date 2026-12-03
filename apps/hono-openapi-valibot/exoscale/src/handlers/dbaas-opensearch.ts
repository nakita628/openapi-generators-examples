import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('param', v.object({ name: DbaasServiceNameSchema })),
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
    validator('param', v.object({ name: DbaasServiceNameSchema })),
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
      v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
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
    validator('param', v.object({ 'service-name': DbaasServiceNameSchema })),
    validator(
      'json',
      v.object({ username: v.pipe(DbaasUserUsernameSchema, v.description('Username')) }),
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
      v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
    ),
    validator(
      'json',
      v.partial(
        v.object({ password: v.pipe(DbaasUserPasswordSchema, v.description('New password')) }),
      ),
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
    validator('param', v.object({ name: DbaasServiceNameSchema })),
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
      v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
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
    validator('param', v.object({ name: DbaasServiceNameSchema })),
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
    validator('param', v.object({ name: DbaasServiceNameSchema })),
    validator(
      'json',
      v.partial(
        v.object({
          'max-index-count': v.pipe(
            v.nullable(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(0n),
              ),
            ),
            v.description('Maximum number of indexes to keep before deleting the oldest one'),
          ),
          'keep-index-refresh-interval': v.pipe(
            v.boolean(),
            v.description(
              "Aiven automation resets index.refresh_interval to default value for every index to be sure that indices are always visible to search. If it doesn't fit your case, you can disable this by setting up this flag to true.",
            ),
          ),
          'ip-filter': v.pipe(
            v.array(v.string()),
            v.description(
              "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
            ),
          ),
          'termination-protection': v.pipe(
            v.boolean(),
            v.description('Service is protected against termination and powering off'),
          ),
          'index-patterns': v.pipe(
            v.array(
              v.partial(
                v.object({
                  'max-index-count': v.pipe(
                    v.nullable(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                        v.minValue(0n),
                      ),
                    ),
                    v.description('Maximum number of indexes to keep'),
                  ),
                  'sorting-algorithm': v.pipe(
                    v.picklist(['alphabetical', 'creation_date']),
                    v.description('Deletion sorting algorithm'),
                  ),
                  pattern: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(1024)),
                    v.description('fnmatch pattern'),
                  ),
                }),
              ),
            ),
            v.description(
              "Allows you to create glob style patterns and set a max number of indexes matching this pattern you want to keep. Creating indexes exceeding this value will cause the oldest one to get deleted. You could for example create a pattern looking like 'logs.?' and then create index logs.1, logs.2 etc, it will delete logs.1 once you create logs.6. Do note 'logs.?' does not apply to logs.10. Note: Setting max_index_count to 0 will do nothing and the pattern gets ignored.",
            ),
          ),
          maintenance: v.pipe(
            v.object({
              dow: v.pipe(
                v.picklist([
                  'saturday',
                  'tuesday',
                  'never',
                  'wednesday',
                  'sunday',
                  'friday',
                  'monday',
                  'thursday',
                ]),
                v.description('Day of week for installing updates'),
              ),
              time: v.pipe(
                v.pipe(v.string(), v.codePoints(8)),
                v.description('Time for installing updates, UTC'),
              ),
            }),
            v.description('Automatic maintenance settings'),
          ),
          'index-template': v.pipe(
            v.partial(
              v.object({
                'mapping-nested-objects-limit': v.pipe(
                  v.nullable(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                      v.minValue(0n),
                      v.maxValue(100000n),
                    ),
                  ),
                  v.description(
                    'The maximum number of nested JSON objects that a single document can contain across all nested types. This limit helps to prevent out of memory errors when a document contains too many nested objects. Default is 10000.',
                  ),
                ),
                'number-of-replicas': v.pipe(
                  v.nullable(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                      v.minValue(0n),
                      v.maxValue(29n),
                    ),
                  ),
                  v.description('The number of replicas each primary shard has.'),
                ),
                'number-of-shards': v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(1n),
                    v.maxValue(1024n),
                  ),
                  v.description('The number of primary shards that an index should have.'),
                ),
              }),
            ),
            v.description('Template settings for all new indexes'),
          ),
          'opensearch-settings': v.pipe(
            JsonSchemaOpensearchSchema,
            v.description('OpenSearch-specific settings'),
          ),
          version: v.pipe(v.string(), v.description('Version')),
          plan: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('Subscription plan'),
          ),
          'opensearch-dashboards': v.pipe(
            v.partial(
              v.object({
                'opensearch-request-timeout': v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(5000n),
                    v.maxValue(120000n),
                  ),
                  v.description(
                    'Timeout in milliseconds for requests made by OpenSearch Dashboards towards OpenSearch (default: 30000)',
                  ),
                ),
                enabled: v.pipe(
                  v.boolean(),
                  v.description('Enable or disable OpenSearch Dashboards (default: true)'),
                ),
                'max-old-space-size': v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(64n),
                    v.maxValue(1024n),
                  ),
                  v.description(
                    'Limits the maximum amount of memory (in MiB) the OpenSearch Dashboards process can use. This sets the max_old_space_size option of the nodejs running the OpenSearch Dashboards. Note: the memory reserved by OpenSearch Dashboards is not available for OpenSearch. (default: 128)',
                  ),
                ),
              }),
            ),
            v.description('OpenSearch Dashboards settings'),
          ),
        }),
      ),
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
    validator('param', v.object({ name: DbaasServiceNameSchema })),
    validator(
      'json',
      v.object({
        'max-index-count': v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(0n),
              ),
            ),
            v.description('Maximum number of indexes to keep before deleting the oldest one'),
          ),
        ),
        'keep-index-refresh-interval': v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Aiven automation resets index.refresh_interval to default value for every index to be sure that indices are always visible to search. If it doesn't fit your case, you can disable this by setting up this flag to true.",
            ),
          ),
        ),
        'ip-filter': v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
            ),
          ),
        ),
        'termination-protection': v.optional(
          v.pipe(
            v.boolean(),
            v.description('Service is protected against termination and powering off'),
          ),
        ),
        'fork-from-service': v.optional(
          v.pipe(DbaasServiceNameSchema, v.description('Service to fork from')),
        ),
        'index-patterns': v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  'max-index-count': v.pipe(
                    v.nullable(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                        v.minValue(0n),
                      ),
                    ),
                    v.description('Maximum number of indexes to keep'),
                  ),
                  'sorting-algorithm': v.pipe(
                    v.picklist(['alphabetical', 'creation_date']),
                    v.description('Deletion sorting algorithm'),
                  ),
                  pattern: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(1024)),
                    v.description('fnmatch pattern'),
                  ),
                }),
              ),
            ),
            v.description(
              "Allows you to create glob style patterns and set a max number of indexes matching this pattern you want to keep. Creating indexes exceeding this value will cause the oldest one to get deleted. You could for example create a pattern looking like 'logs.?' and then create index logs.1, logs.2 etc, it will delete logs.1 once you create logs.6. Do note 'logs.?' does not apply to logs.10. Note: Setting max_index_count to 0 will do nothing and the pattern gets ignored.",
            ),
          ),
        ),
        maintenance: v.optional(
          v.pipe(
            v.object({
              dow: v.pipe(
                v.picklist([
                  'saturday',
                  'tuesday',
                  'never',
                  'wednesday',
                  'sunday',
                  'friday',
                  'monday',
                  'thursday',
                ]),
                v.description('Day of week for installing updates'),
              ),
              time: v.pipe(
                v.pipe(v.string(), v.codePoints(8)),
                v.description('Time for installing updates, UTC'),
              ),
            }),
            v.description('Automatic maintenance settings'),
          ),
        ),
        'index-template': v.optional(
          v.pipe(
            v.partial(
              v.object({
                'mapping-nested-objects-limit': v.pipe(
                  v.nullable(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                      v.minValue(0n),
                      v.maxValue(100000n),
                    ),
                  ),
                  v.description(
                    'The maximum number of nested JSON objects that a single document can contain across all nested types. This limit helps to prevent out of memory errors when a document contains too many nested objects. Default is 10000.',
                  ),
                ),
                'number-of-replicas': v.pipe(
                  v.nullable(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                      v.minValue(0n),
                      v.maxValue(29n),
                    ),
                  ),
                  v.description('The number of replicas each primary shard has.'),
                ),
                'number-of-shards': v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(1n),
                    v.maxValue(1024n),
                  ),
                  v.description('The number of primary shards that an index should have.'),
                ),
              }),
            ),
            v.description('Template settings for all new indexes'),
          ),
        ),
        'opensearch-settings': v.optional(
          v.pipe(JsonSchemaOpensearchSchema, v.description('OpenSearch-specific settings')),
        ),
        version: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('OpenSearch major version')),
        ),
        'recovery-backup-name': v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description(
              'Name of a backup to recover from for services that support backup names',
            ),
          ),
        ),
        plan: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('Subscription plan'),
        ),
        'opensearch-dashboards': v.optional(
          v.pipe(
            v.partial(
              v.object({
                'opensearch-request-timeout': v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(5000n),
                    v.maxValue(120000n),
                  ),
                  v.description(
                    'Timeout in milliseconds for requests made by OpenSearch Dashboards towards OpenSearch (default: 30000)',
                  ),
                ),
                enabled: v.pipe(
                  v.boolean(),
                  v.description('Enable or disable OpenSearch Dashboards (default: true)'),
                ),
                'max-old-space-size': v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(64n),
                    v.maxValue(1024n),
                  ),
                  v.description(
                    'Limits the maximum amount of memory (in MiB) the OpenSearch Dashboards process can use. This sets the max_old_space_size option of the nodejs running the OpenSearch Dashboards. Note: the memory reserved by OpenSearch Dashboards is not available for OpenSearch. (default: 128)',
                  ),
                ),
              }),
            ),
            v.description('OpenSearch Dashboards settings'),
          ),
        ),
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
    validator('param', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
