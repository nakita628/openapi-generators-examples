import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
              schema: resolver(toStandardSchemaV1(DbaasOpensearchAclConfigSchema)),
            },
          },
        },
      },
      description: null,
      summary: 'Get DBaaS OpenSearch ACL configuration',
      operationId: 'get-dbaas-opensearch-acl-config',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: DbaasServiceNameSchema }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: null,
      summary: 'Create a DBaaS OpenSearch ACL configuration',
      operationId: 'update-dbaas-opensearch-acl-config',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: DbaasServiceNameSchema }))),
    validator('json', toStandardSchemaV1(DbaasOpensearchAclConfigSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: null,
      summary: 'Delete a DBaaS OpenSearch user',
      operationId: 'delete-dbaas-opensearch-user',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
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
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: null,
      summary: 'Create a DBaaS OpenSearch user',
      operationId: 'create-dbaas-opensearch-user',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ 'service-name': DbaasServiceNameSchema }))),
    validator('json', toStandardSchemaV1(Type.Object({ username: DbaasUserUsernameSchema }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: 'If no password is provided one will be generated automatically.',
      summary: 'Reset the credentials of a DBaaS OpenSearch user',
      operationId: 'reset-dbaas-opensearch-user-password',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ password: Type.Optional(DbaasUserPasswordSchema) })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: null,
      summary: 'Initiate OpenSearch maintenance update',
      operationId: 'start-dbaas-opensearch-maintenance',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: DbaasServiceNameSchema }))),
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
              schema: resolver(toStandardSchemaV1(DbaasUserOpensearchSecretsSchema)),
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
      toStandardSchemaV1(
        Type.Object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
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
              schema: resolver(toStandardSchemaV1(DbaasServiceOpensearchSchema)),
            },
          },
        },
      },
      description: 'Get a DBaaS OpenSearch service',
      summary: 'Get a DBaaS OpenSearch service',
      operationId: 'get-dbaas-service-opensearch',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: DbaasServiceNameSchema }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: 'Update a DBaaS OpenSearch service',
      summary: 'Update a DBaaS OpenSearch service',
      operationId: 'update-dbaas-service-opensearch',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: DbaasServiceNameSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          'max-index-count': Type.Optional(
            Type.Union([
              Type.Integer({
                minimum: 0,
                description: 'Maximum number of indexes to keep before deleting the oldest one',
              }),
              Type.Null(),
            ]),
          ),
          'keep-index-refresh-interval': Type.Optional(
            Type.Boolean({
              description:
                "Aiven automation resets index.refresh_interval to default value for every index to be sure that indices are always visible to search. If it doesn't fit your case, you can disable this by setting up this flag to true.",
            }),
          ),
          'ip-filter': Type.Optional(
            Type.Array(Type.String(), {
              description:
                "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
            }),
          ),
          'termination-protection': Type.Optional(
            Type.Boolean({
              description: 'Service is protected against termination and powering off',
            }),
          ),
          'index-patterns': Type.Optional(
            Type.Array(
              Type.Object({
                'max-index-count': Type.Optional(
                  Type.Union([
                    Type.Integer({ minimum: 0, description: 'Maximum number of indexes to keep' }),
                    Type.Null(),
                  ]),
                ),
                'sorting-algorithm': Type.Optional(
                  Type.Union([Type.Literal('alphabetical'), Type.Literal('creation_date')], {
                    description: 'Deletion sorting algorithm',
                  }),
                ),
                pattern: Type.Optional(
                  Type.String({ maxLength: 1024, description: 'fnmatch pattern' }),
                ),
              }),
              {
                description:
                  "Allows you to create glob style patterns and set a max number of indexes matching this pattern you want to keep. Creating indexes exceeding this value will cause the oldest one to get deleted. You could for example create a pattern looking like 'logs.?' and then create index logs.1, logs.2 etc, it will delete logs.1 once you create logs.6. Do note 'logs.?' does not apply to logs.10. Note: Setting max_index_count to 0 will do nothing and the pattern gets ignored.",
              },
            ),
          ),
          maintenance: Type.Optional(
            Type.Object(
              {
                dow: Type.Union(
                  [
                    Type.Literal('saturday'),
                    Type.Literal('tuesday'),
                    Type.Literal('never'),
                    Type.Literal('wednesday'),
                    Type.Literal('sunday'),
                    Type.Literal('friday'),
                    Type.Literal('monday'),
                    Type.Literal('thursday'),
                  ],
                  { description: 'Day of week for installing updates' },
                ),
                time: Type.String({
                  minLength: 8,
                  maxLength: 8,
                  description: 'Time for installing updates, UTC',
                }),
              },
              { description: 'Automatic maintenance settings' },
            ),
          ),
          'index-template': Type.Optional(
            Type.Object(
              {
                'mapping-nested-objects-limit': Type.Optional(
                  Type.Union([
                    Type.Integer({
                      minimum: 0,
                      maximum: 100000,
                      description:
                        'The maximum number of nested JSON objects that a single document can contain across all nested types. This limit helps to prevent out of memory errors when a document contains too many nested objects. Default is 10000.',
                    }),
                    Type.Null(),
                  ]),
                ),
                'number-of-replicas': Type.Optional(
                  Type.Union([
                    Type.Integer({
                      minimum: 0,
                      maximum: 29,
                      description: 'The number of replicas each primary shard has.',
                    }),
                    Type.Null(),
                  ]),
                ),
                'number-of-shards': Type.Optional(
                  Type.Integer({
                    minimum: 1,
                    maximum: 1024,
                    description: 'The number of primary shards that an index should have.',
                  }),
                ),
              },
              { description: 'Template settings for all new indexes' },
            ),
          ),
          'opensearch-settings': Type.Optional(JsonSchemaOpensearchSchema),
          version: Type.Optional(Type.String({ description: 'Version' })),
          plan: Type.Optional(
            Type.String({ minLength: 1, maxLength: 128, description: 'Subscription plan' }),
          ),
          'opensearch-dashboards': Type.Optional(
            Type.Object(
              {
                'opensearch-request-timeout': Type.Optional(
                  Type.Integer({
                    minimum: 5000,
                    maximum: 120000,
                    description:
                      'Timeout in milliseconds for requests made by OpenSearch Dashboards towards OpenSearch (default: 30000)',
                  }),
                ),
                enabled: Type.Optional(
                  Type.Boolean({
                    description: 'Enable or disable OpenSearch Dashboards (default: true)',
                  }),
                ),
                'max-old-space-size': Type.Optional(
                  Type.Integer({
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
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: 'Create a DBaaS OpenSearch service',
      summary: 'Create a DBaaS OpenSearch service',
      operationId: 'create-dbaas-service-opensearch',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: DbaasServiceNameSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          'max-index-count': Type.Optional(
            Type.Union([
              Type.Integer({
                minimum: 0,
                description: 'Maximum number of indexes to keep before deleting the oldest one',
              }),
              Type.Null(),
            ]),
          ),
          'keep-index-refresh-interval': Type.Optional(
            Type.Boolean({
              description:
                "Aiven automation resets index.refresh_interval to default value for every index to be sure that indices are always visible to search. If it doesn't fit your case, you can disable this by setting up this flag to true.",
            }),
          ),
          'ip-filter': Type.Optional(
            Type.Array(Type.String(), {
              description:
                "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
            }),
          ),
          'termination-protection': Type.Optional(
            Type.Boolean({
              description: 'Service is protected against termination and powering off',
            }),
          ),
          'fork-from-service': Type.Optional(DbaasServiceNameSchema),
          'index-patterns': Type.Optional(
            Type.Array(
              Type.Object({
                'max-index-count': Type.Optional(
                  Type.Union([
                    Type.Integer({ minimum: 0, description: 'Maximum number of indexes to keep' }),
                    Type.Null(),
                  ]),
                ),
                'sorting-algorithm': Type.Optional(
                  Type.Union([Type.Literal('alphabetical'), Type.Literal('creation_date')], {
                    description: 'Deletion sorting algorithm',
                  }),
                ),
                pattern: Type.Optional(
                  Type.String({ maxLength: 1024, description: 'fnmatch pattern' }),
                ),
              }),
              {
                description:
                  "Allows you to create glob style patterns and set a max number of indexes matching this pattern you want to keep. Creating indexes exceeding this value will cause the oldest one to get deleted. You could for example create a pattern looking like 'logs.?' and then create index logs.1, logs.2 etc, it will delete logs.1 once you create logs.6. Do note 'logs.?' does not apply to logs.10. Note: Setting max_index_count to 0 will do nothing and the pattern gets ignored.",
              },
            ),
          ),
          maintenance: Type.Optional(
            Type.Object(
              {
                dow: Type.Union(
                  [
                    Type.Literal('saturday'),
                    Type.Literal('tuesday'),
                    Type.Literal('never'),
                    Type.Literal('wednesday'),
                    Type.Literal('sunday'),
                    Type.Literal('friday'),
                    Type.Literal('monday'),
                    Type.Literal('thursday'),
                  ],
                  { description: 'Day of week for installing updates' },
                ),
                time: Type.String({
                  minLength: 8,
                  maxLength: 8,
                  description: 'Time for installing updates, UTC',
                }),
              },
              { description: 'Automatic maintenance settings' },
            ),
          ),
          'index-template': Type.Optional(
            Type.Object(
              {
                'mapping-nested-objects-limit': Type.Optional(
                  Type.Union([
                    Type.Integer({
                      minimum: 0,
                      maximum: 100000,
                      description:
                        'The maximum number of nested JSON objects that a single document can contain across all nested types. This limit helps to prevent out of memory errors when a document contains too many nested objects. Default is 10000.',
                    }),
                    Type.Null(),
                  ]),
                ),
                'number-of-replicas': Type.Optional(
                  Type.Union([
                    Type.Integer({
                      minimum: 0,
                      maximum: 29,
                      description: 'The number of replicas each primary shard has.',
                    }),
                    Type.Null(),
                  ]),
                ),
                'number-of-shards': Type.Optional(
                  Type.Integer({
                    minimum: 1,
                    maximum: 1024,
                    description: 'The number of primary shards that an index should have.',
                  }),
                ),
              },
              { description: 'Template settings for all new indexes' },
            ),
          ),
          'opensearch-settings': Type.Optional(JsonSchemaOpensearchSchema),
          version: Type.Optional(
            Type.String({ minLength: 1, description: 'OpenSearch major version' }),
          ),
          'recovery-backup-name': Type.Optional(
            Type.String({
              minLength: 1,
              description:
                'Name of a backup to recover from for services that support backup names',
            }),
          ),
          plan: Type.String({ minLength: 1, maxLength: 128, description: 'Subscription plan' }),
          'opensearch-dashboards': Type.Optional(
            Type.Object(
              {
                'opensearch-request-timeout': Type.Optional(
                  Type.Integer({
                    minimum: 5000,
                    maximum: 120000,
                    description:
                      'Timeout in milliseconds for requests made by OpenSearch Dashboards towards OpenSearch (default: 30000)',
                  }),
                ),
                enabled: Type.Optional(
                  Type.Boolean({
                    description: 'Enable or disable OpenSearch Dashboards (default: true)',
                  }),
                ),
                'max-old-space-size': Type.Optional(
                  Type.Integer({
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
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: null,
      summary: 'Delete a OpenSearch service',
      operationId: 'delete-dbaas-service-opensearch',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
