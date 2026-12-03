import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DbaasOpensearchAclConfigSchema)),
            },
          },
        },
      },
      description: null,
      summary: 'Get DBaaS OpenSearch ACL configuration',
      operationId: 'get-dbaas-opensearch-acl-config',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-opensearch/:name/acl-config',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: null,
      summary: 'Create a DBaaS OpenSearch ACL configuration',
      operationId: 'update-dbaas-opensearch-acl-config',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema }))),
    validator('json', Schema.toStandardSchemaV1(DbaasOpensearchAclConfigSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-opensearch/:service-name/user/:username',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: null,
      summary: 'Delete a DBaaS OpenSearch user',
      operationId: 'delete-dbaas-opensearch-user',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'service-name': DbaasServiceNameSchema,
          username: DbaasUserUsernameSchema,
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: null,
      summary: 'Create a DBaaS OpenSearch user',
      operationId: 'create-dbaas-opensearch-user',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ 'service-name': DbaasServiceNameSchema })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ username: DbaasUserUsernameSchema.annotate({ description: 'Username' }) }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: 'If no password is provided one will be generated automatically.',
      summary: 'Reset the credentials of a DBaaS OpenSearch user',
      operationId: 'reset-dbaas-opensearch-user-password',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'service-name': DbaasServiceNameSchema,
          username: DbaasUserUsernameSchema,
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          password: Schema.optionalKey(
            DbaasUserPasswordSchema.annotate({ description: 'New password' }),
          ),
        }),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: null,
      summary: 'Initiate OpenSearch maintenance update',
      operationId: 'start-dbaas-opensearch-maintenance',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-opensearch/:service-name/user/:username/password/reveal',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DbaasUserOpensearchSecretsSchema)),
            },
          },
        },
      },
      description: null,
      summary: 'Reveal the secrets of a DBaaS OpenSearch user',
      operationId: 'reveal-dbaas-opensearch-user-password',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'service-name': DbaasServiceNameSchema,
          username: DbaasUserUsernameSchema,
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DbaasServiceOpensearchSchema)),
            },
          },
        },
      },
      description: 'Get a DBaaS OpenSearch service',
      summary: 'Get a DBaaS OpenSearch service',
      operationId: 'get-dbaas-service-opensearch',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-opensearch/:name',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: 'Update a DBaaS OpenSearch service',
      summary: 'Update a DBaaS OpenSearch service',
      operationId: 'update-dbaas-service-opensearch',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'max-index-count': Schema.optionalKey(
            Schema.NullOr(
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
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                  Schema.isGreaterThanOrEqualToBigInt(0n),
                ),
            ).annotate({
              description: 'Maximum number of indexes to keep before deleting the oldest one',
            }),
          ),
          'keep-index-refresh-interval': Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Aiven automation resets index.refresh_interval to default value for every index to be sure that indices are always visible to search. If it doesn't fit your case, you can disable this by setting up this flag to true.",
            }),
          ),
          'ip-filter': Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
            }),
          ),
          'termination-protection': Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Service is protected against termination and powering off',
            }),
          ),
          'index-patterns': Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                'max-index-count': Schema.optionalKey(
                  Schema.NullOr(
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
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                        Schema.isGreaterThanOrEqualToBigInt(0n),
                      ),
                  ).annotate({ description: 'Maximum number of indexes to keep' }),
                ),
                'sorting-algorithm': Schema.optionalKey(
                  Schema.Literals(['alphabetical', 'creation_date']).annotate({
                    description: 'Deletion sorting algorithm',
                  }),
                ),
                pattern: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 1024, {
                      expected: 'a string of at most 1024 characters',
                    }),
                  ).annotate({ description: 'fnmatch pattern' }),
                ),
              }),
            ).annotate({
              description:
                "Allows you to create glob style patterns and set a max number of indexes matching this pattern you want to keep. Creating indexes exceeding this value will cause the oldest one to get deleted. You could for example create a pattern looking like 'logs.?' and then create index logs.1, logs.2 etc, it will delete logs.1 once you create logs.6. Do note 'logs.?' does not apply to logs.10. Note: Setting max_index_count to 0 will do nothing and the pattern gets ignored.",
            }),
          ),
          maintenance: Schema.optionalKey(
            Schema.Struct({
              dow: Schema.Literals([
                'saturday',
                'tuesday',
                'never',
                'wednesday',
                'sunday',
                'friday',
                'monday',
                'thursday',
              ]).annotate({ description: 'Day of week for installing updates' }),
              time: Schema.String.check(
                Schema.makeFilter((input) => [...input].length === 8, {
                  expected: 'a string of 8 characters',
                }),
              ).annotate({ description: 'Time for installing updates, UTC' }),
            }).annotate({ description: 'Automatic maintenance settings' }),
          ),
          'index-template': Schema.optionalKey(
            Schema.Struct({
              'mapping-nested-objects-limit': Schema.optionalKey(
                Schema.NullOr(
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
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                      Schema.isGreaterThanOrEqualToBigInt(0n),
                      Schema.isLessThanOrEqualToBigInt(100000n),
                    ),
                ).annotate({
                  description:
                    'The maximum number of nested JSON objects that a single document can contain across all nested types. This limit helps to prevent out of memory errors when a document contains too many nested objects. Default is 10000.',
                }),
              ),
              'number-of-replicas': Schema.optionalKey(
                Schema.NullOr(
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
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                      Schema.isGreaterThanOrEqualToBigInt(0n),
                      Schema.isLessThanOrEqualToBigInt(29n),
                    ),
                ).annotate({ description: 'The number of replicas each primary shard has.' }),
              ),
              'number-of-shards': Schema.optionalKey(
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
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                    Schema.isGreaterThanOrEqualToBigInt(1n),
                    Schema.isLessThanOrEqualToBigInt(1024n),
                  )
                  .annotate({
                    description: 'The number of primary shards that an index should have.',
                  }),
              ),
            }).annotate({ description: 'Template settings for all new indexes' }),
          ),
          'opensearch-settings': Schema.optionalKey(
            JsonSchemaOpensearchSchema.annotate({ description: 'OpenSearch-specific settings' }),
          ),
          version: Schema.optionalKey(Schema.String.annotate({ description: 'Version' })),
          plan: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'Subscription plan' }),
          ),
          'opensearch-dashboards': Schema.optionalKey(
            Schema.Struct({
              'opensearch-request-timeout': Schema.optionalKey(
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
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                    Schema.isGreaterThanOrEqualToBigInt(5000n),
                    Schema.isLessThanOrEqualToBigInt(120000n),
                  )
                  .annotate({
                    description:
                      'Timeout in milliseconds for requests made by OpenSearch Dashboards towards OpenSearch (default: 30000)',
                  }),
              ),
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Enable or disable OpenSearch Dashboards (default: true)',
                }),
              ),
              'max-old-space-size': Schema.optionalKey(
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
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                    Schema.isGreaterThanOrEqualToBigInt(64n),
                    Schema.isLessThanOrEqualToBigInt(1024n),
                  )
                  .annotate({
                    description:
                      'Limits the maximum amount of memory (in MiB) the OpenSearch Dashboards process can use. This sets the max_old_space_size option of the nodejs running the OpenSearch Dashboards. Note: the memory reserved by OpenSearch Dashboards is not available for OpenSearch. (default: 128)',
                  }),
              ),
            }).annotate({ description: 'OpenSearch Dashboards settings' }),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: 'Create a DBaaS OpenSearch service',
      summary: 'Create a DBaaS OpenSearch service',
      operationId: 'create-dbaas-service-opensearch',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'max-index-count': Schema.optionalKey(
            Schema.NullOr(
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
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                  Schema.isGreaterThanOrEqualToBigInt(0n),
                ),
            ).annotate({
              description: 'Maximum number of indexes to keep before deleting the oldest one',
            }),
          ),
          'keep-index-refresh-interval': Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Aiven automation resets index.refresh_interval to default value for every index to be sure that indices are always visible to search. If it doesn't fit your case, you can disable this by setting up this flag to true.",
            }),
          ),
          'ip-filter': Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
            }),
          ),
          'termination-protection': Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Service is protected against termination and powering off',
            }),
          ),
          'fork-from-service': Schema.optionalKey(
            DbaasServiceNameSchema.annotate({ description: 'Service to fork from' }),
          ),
          'index-patterns': Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                'max-index-count': Schema.optionalKey(
                  Schema.NullOr(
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
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                        Schema.isGreaterThanOrEqualToBigInt(0n),
                      ),
                  ).annotate({ description: 'Maximum number of indexes to keep' }),
                ),
                'sorting-algorithm': Schema.optionalKey(
                  Schema.Literals(['alphabetical', 'creation_date']).annotate({
                    description: 'Deletion sorting algorithm',
                  }),
                ),
                pattern: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 1024, {
                      expected: 'a string of at most 1024 characters',
                    }),
                  ).annotate({ description: 'fnmatch pattern' }),
                ),
              }),
            ).annotate({
              description:
                "Allows you to create glob style patterns and set a max number of indexes matching this pattern you want to keep. Creating indexes exceeding this value will cause the oldest one to get deleted. You could for example create a pattern looking like 'logs.?' and then create index logs.1, logs.2 etc, it will delete logs.1 once you create logs.6. Do note 'logs.?' does not apply to logs.10. Note: Setting max_index_count to 0 will do nothing and the pattern gets ignored.",
            }),
          ),
          maintenance: Schema.optionalKey(
            Schema.Struct({
              dow: Schema.Literals([
                'saturday',
                'tuesday',
                'never',
                'wednesday',
                'sunday',
                'friday',
                'monday',
                'thursday',
              ]).annotate({ description: 'Day of week for installing updates' }),
              time: Schema.String.check(
                Schema.makeFilter((input) => [...input].length === 8, {
                  expected: 'a string of 8 characters',
                }),
              ).annotate({ description: 'Time for installing updates, UTC' }),
            }).annotate({ description: 'Automatic maintenance settings' }),
          ),
          'index-template': Schema.optionalKey(
            Schema.Struct({
              'mapping-nested-objects-limit': Schema.optionalKey(
                Schema.NullOr(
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
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                      Schema.isGreaterThanOrEqualToBigInt(0n),
                      Schema.isLessThanOrEqualToBigInt(100000n),
                    ),
                ).annotate({
                  description:
                    'The maximum number of nested JSON objects that a single document can contain across all nested types. This limit helps to prevent out of memory errors when a document contains too many nested objects. Default is 10000.',
                }),
              ),
              'number-of-replicas': Schema.optionalKey(
                Schema.NullOr(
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
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                      Schema.isGreaterThanOrEqualToBigInt(0n),
                      Schema.isLessThanOrEqualToBigInt(29n),
                    ),
                ).annotate({ description: 'The number of replicas each primary shard has.' }),
              ),
              'number-of-shards': Schema.optionalKey(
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
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                    Schema.isGreaterThanOrEqualToBigInt(1n),
                    Schema.isLessThanOrEqualToBigInt(1024n),
                  )
                  .annotate({
                    description: 'The number of primary shards that an index should have.',
                  }),
              ),
            }).annotate({ description: 'Template settings for all new indexes' }),
          ),
          'opensearch-settings': Schema.optionalKey(
            JsonSchemaOpensearchSchema.annotate({ description: 'OpenSearch-specific settings' }),
          ),
          version: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'OpenSearch major version' }),
          ),
          'recovery-backup-name': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                'Name of a backup to recover from for services that support backup names',
            }),
          ),
          plan: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({ description: 'Subscription plan' }),
          'opensearch-dashboards': Schema.optionalKey(
            Schema.Struct({
              'opensearch-request-timeout': Schema.optionalKey(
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
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                    Schema.isGreaterThanOrEqualToBigInt(5000n),
                    Schema.isLessThanOrEqualToBigInt(120000n),
                  )
                  .annotate({
                    description:
                      'Timeout in milliseconds for requests made by OpenSearch Dashboards towards OpenSearch (default: 30000)',
                  }),
              ),
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Enable or disable OpenSearch Dashboards (default: true)',
                }),
              ),
              'max-old-space-size': Schema.optionalKey(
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
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                    Schema.isGreaterThanOrEqualToBigInt(64n),
                    Schema.isLessThanOrEqualToBigInt(1024n),
                  )
                  .annotate({
                    description:
                      'Limits the maximum amount of memory (in MiB) the OpenSearch Dashboards process can use. This sets the max_old_space_size option of the nodejs running the OpenSearch Dashboards. Note: the memory reserved by OpenSearch Dashboards is not available for OpenSearch. (default: 128)',
                  }),
              ),
            }).annotate({ description: 'OpenSearch Dashboards settings' }),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: null,
      summary: 'Delete a OpenSearch service',
      operationId: 'delete-dbaas-service-opensearch',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
