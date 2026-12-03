import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  DbaasUserPasswordSchema,
  DbaasServiceNameSchema,
  DbaasOpensearchAclConfigSchema,
  JsonSchemaOpensearchSchema,
  DbaasUserUsernameSchema,
} from '../components'

export const dbaasOpensearchHandler = new Hono()
  .get(
    '/dbaas-opensearch/:name/acl-config',
    tbValidator('param', Type.Object({ name: DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-opensearch/:name/acl-config',
    tbValidator('param', Type.Object({ name: DbaasServiceNameSchema })),
    tbValidator('json', DbaasOpensearchAclConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-opensearch/:service-name/user/:username',
    tbValidator(
      'param',
      Type.Object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-opensearch/:service-name/user',
    tbValidator('param', Type.Object({ 'service-name': DbaasServiceNameSchema })),
    tbValidator('json', Type.Object({ username: DbaasUserUsernameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-opensearch/:service-name/user/:username/password/reset',
    tbValidator(
      'param',
      Type.Object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
    ),
    tbValidator('json', Type.Object({ password: Type.Optional(DbaasUserPasswordSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-opensearch/:name/maintenance/start',
    tbValidator('param', Type.Object({ name: DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-opensearch/:service-name/user/:username/password/reveal',
    tbValidator(
      'param',
      Type.Object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-opensearch/:name',
    tbValidator('param', Type.Object({ name: DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-opensearch/:name',
    tbValidator('param', Type.Object({ name: DbaasServiceNameSchema })),
    tbValidator(
      'json',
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
            description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-opensearch/:name',
    tbValidator('param', Type.Object({ name: DbaasServiceNameSchema })),
    tbValidator(
      'json',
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
            description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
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
            description: 'Name of a backup to recover from for services that support backup names',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-opensearch/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
