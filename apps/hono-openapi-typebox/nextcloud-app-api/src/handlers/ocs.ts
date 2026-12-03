import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ExAppConfigSchema,
  ExAppConfigValueSchema,
  ExAppPreferenceSchema,
  FileActionSchema,
  InitialStateSchema,
  NotificationSchema,
  OCSMetaSchema,
  OccCommandSchema,
  ScriptSchema,
  StyleSchema,
  TalkBotSchema,
  TaskProcessingProviderSchema,
  TopMenuSchema,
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

export const ocsHandler = new Hono()
  .post(
    '/ocs/v2.php/apps/app_api/api/v1/log',
    describeRoute({
      operationId: 'ocs_api-log',
      summary: 'Log a message to the Nextcloud log on behalf of an ExApp',
      tags: ['ocs_api'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Message logged successfully',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid log level',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ex-app-id': Type.Optional(Type.String()),
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          level: Type.Integer({
            description: 'Log level (0 - debug, 1 - info, 2 - warning, 3 - error, 4 - fatal)',
          }),
          message: Type.String({ description: 'Message to log' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/app_api/api/v1/users',
    describeRoute({
      operationId: 'ocs_api-getnc-users-list',
      summary: 'Get a list of all Nextcloud user IDs',
      tags: ['ocs_api'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Users list returned',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Array(Type.String()) }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/app_api/apps/status/:appId',
    describeRoute({
      operationId: 'ocs_api-set-app-init-progress-deprecated',
      summary: 'Update the initialization progress of an ExApp by its appid',
      deprecated: true,
      tags: ['ocs_api'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Initialization progress updated',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'ExApp not found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ appId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          progress: Type.Integer({ description: 'Initialization progress in percent (0-100)' }),
          error: Type.Optional(
            Type.String({
              description: 'Error message in case the initialization failed',
              default: '',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/app_api/ex-app/status',
    describeRoute({
      operationId: 'ocs_api-set-app-init-progress',
      summary: 'Update the initialization progress of the calling ExApp',
      tags: ['ocs_api'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Initialization progress updated',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'ExApp not found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ex-app-id': Type.Optional(Type.String()),
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          progress: Type.Integer({ description: 'Initialization progress in percent (0-100)' }),
          error: Type.Optional(
            Type.String({
              description: 'Error message in case the initialization failed',
              default: '',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/app_api/ex-app/state',
    describeRoute({
      operationId: 'ocs_api-get-enabled-state',
      summary: 'Get the enabled state of the calling ExApp (0 for disabled, 1 for enabled)',
      description: 'Note: This endpoint is accessible even if the ExApp itself is disabled.',
      tags: ['ocs_api'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Enabled state returned',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Integer() }) }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'ExApp not found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ex-app-id': Type.Optional(Type.String()),
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/app_api/api/v1/info/nextcloud_url/absolute',
    describeRoute({
      operationId: 'ocs_api-get-nextcloud-absolute-url',
      summary: 'Build an absolute URL from a Nextcloud-relative URL',
      tags: ['ocs_api'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Absolute URL returned',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ absolute_url: Type.String() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('query', toStandardSchemaV1(Type.Object({ url: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/app_api/api/v1/ex-app/config',
    describeRoute({
      operationId: 'app_config-set-app-config-value',
      summary: 'Set a configuration value for the calling ExApp',
      tags: ['app_config'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Config value set',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({ meta: OCSMetaSchema, data: ExAppConfigSchema }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Config key is empty or the value could not be set',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ex-app-id': Type.Optional(Type.String()),
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          configKey: Type.String({ description: 'Configuration key' }),
          configValue: Type.Object({}, { description: 'Configuration value' }),
          sensitive: Type.Optional(
            Type.Union([
              Type.Integer({
                description:
                  'Whether the value is sensitive and should be stored encrypted (1) or not (0)',
                default: null,
              }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/app_api/api/v1/ex-app/config',
    describeRoute({
      operationId: 'app_config-delete-app-config-values',
      summary: 'Delete configuration values of the calling ExApp',
      tags: ['app_config'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Number of deleted config values returned',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Integer() }) }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Failed to delete the config values',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'No matching config values were found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ 'configKeys[]': Type.Array(Type.String()) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ex-app-id': Type.Optional(Type.String()),
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/app_api/api/v1/ex-app/config/get-values',
    describeRoute({
      operationId: 'app_config-get-app-config-values',
      summary: 'Get configuration values of the calling ExApp',
      tags: ['app_config'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Config values returned',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Array(ExAppConfigValueSchema),
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ex-app-id': Type.Optional(Type.String()),
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          configKeys: Type.Array(Type.String(), { description: 'Configuration keys to retrieve' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/app_api/api/v1/ex-app/preference',
    describeRoute({
      operationId: 'preferences-set-user-config-value',
      summary: 'Set a preference value for the current user and the calling ExApp',
      tags: ['preferences'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Preference value set',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({ meta: OCSMetaSchema, data: ExAppPreferenceSchema }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Config key is empty or the value could not be set',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ex-app-id': Type.Optional(Type.String()),
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          configKey: Type.String({ description: 'Preference key' }),
          configValue: Type.Object({}, { description: 'Preference value' }),
          sensitive: Type.Optional(
            Type.Union([
              Type.Integer({
                description:
                  'Whether the value is sensitive and should be stored encrypted (1) or not (0)',
                default: null,
              }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/app_api/api/v1/ex-app/preference',
    describeRoute({
      operationId: 'preferences-delete-user-config-values',
      summary: 'Delete preference values of the current user for the calling ExApp',
      tags: ['preferences'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Number of deleted preference values returned',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Integer() }) }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Failed to delete the preference values',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'No matching preference values were found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ 'configKeys[]': Type.Array(Type.String()) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ex-app-id': Type.Optional(Type.String()),
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/app_api/api/v1/ex-app/preference/get-values',
    describeRoute({
      operationId: 'preferences-get-user-config-values',
      summary: 'Get preference values of the current user for the calling ExApp',
      tags: ['preferences'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Preference values returned',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Array(ExAppConfigValueSchema),
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ex-app-id': Type.Optional(Type.String()),
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          configKeys: Type.Array(Type.String(), { description: 'Preference keys to retrieve' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/app_api/api/v1/notification',
    describeRoute({
      operationId: 'notifications-send-notification',
      summary: 'Send a notification to a user on behalf of the calling ExApp',
      tags: ['notifications'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Notification sent',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({ meta: OCSMetaSchema, data: NotificationSchema }),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description:
            'The notifications app is not enabled, so nothing could deliver the notification',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ex-app-id': Type.Optional(Type.String()),
          'authorization-app-api': Type.Optional(Type.String()),
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          params: Type.Record(Type.String(), Type.Object({}), {
            description: 'Notification parameters',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/app_api/api/v1/occ_command',
    describeRoute({
      operationId: 'occ_command-get-command',
      summary: 'Get an occ command of the calling ExApp',
      tags: ['occ_command'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Command returned',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({ meta: OCSMetaSchema, data: OccCommandSchema }),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Command not found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('query', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ex-app-id': Type.Optional(Type.String()),
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/app_api/api/v1/occ_command',
    describeRoute({
      operationId: 'occ_command-register-command',
      summary: 'Register an occ command for the calling ExApp',
      tags: ['occ_command'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Command registered',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Command could not be registered',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ex-app-id': Type.Optional(Type.String()),
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({ description: 'Name of the command' }),
          description: Type.String({ description: 'Description of the command' }),
          execute_handler: Type.String({
            description: 'Handler route called when the command is executed',
          }),
          hidden: Type.Optional(
            Type.Integer({
              description: 'Whether the command is hidden from the command list (1) or not (0)',
              default: 0,
            }),
          ),
          arguments: Type.Optional(
            Type.Array(Type.Object({}), {
              description: 'Command argument definitions',
              default: [],
            }),
          ),
          options: Type.Optional(
            Type.Array(Type.Object({}), { description: 'Command option definitions', default: [] }),
          ),
          usages: Type.Optional(
            Type.Array(Type.Object({}), {
              description: 'Example usages of the command',
              default: [],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/app_api/api/v1/occ_command',
    describeRoute({
      operationId: 'occ_command-unregister-command',
      summary: 'Unregister an occ command of the calling ExApp',
      tags: ['occ_command'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Command unregistered',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Command not found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('query', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ex-app-id': Type.Optional(Type.String()),
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/app_api/api/v1/talk_bot',
    describeRoute({
      operationId: 'talk_bot-register-ex-app-talk-bot',
      summary: 'Register a Talk bot for the calling ExApp',
      tags: ['talk_bot'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Talk bot registered',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: TalkBotSchema }) }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Talk bot could not be registered',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ex-app-id': Type.Optional(Type.String()),
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({ description: 'Bot display name' }),
          route: Type.String({ description: 'ExApp route that receives bot messages' }),
          description: Type.String({ description: 'Description of the bot' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/app_api/api/v1/talk_bot',
    describeRoute({
      operationId: 'talk_bot-unregister-ex-app-talk-bot',
      summary: 'Unregister a Talk bot of the calling ExApp',
      tags: ['talk_bot'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Talk bot unregistered',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Boolean() }) }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Talk bot could not be unregistered',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('query', toStandardSchemaV1(Type.Object({ route: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ex-app-id': Type.Optional(Type.String()),
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/app_api/api/v1/talk_proxy/:appId/:route',
    describeRoute({
      operationId: 'talk_bot-proxy-talk-message',
      summary: 'Proxy a Talk chat message to the bot of a registered ExApp',
      tags: ['talk_bot'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Message proxied to the ExApp bot',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Invalid signature or unknown bot',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '500': {
          description: 'The ExApp bot could not be reached',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ appId: Type.String(), route: Type.String({ pattern: '^.+$' }) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-nextcloud-talk-random': Type.Optional(Type.String()),
          'x-nextcloud-talk-signature': Type.Optional(Type.String()),
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/app_api/api/v1/ui/files-actions-menu',
    describeRoute({
      operationId: 'ocs_ui-get-file-action-menu',
      summary: 'Get a files action menu entry of the calling ExApp',
      tags: ['ocs_ui'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'File action menu entry returned',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({ meta: OCSMetaSchema, data: FileActionSchema }),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'File action menu entry not found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('query', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ex-app-id': Type.Optional(Type.String()),
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/app_api/api/v1/ui/files-actions-menu',
    describeRoute({
      operationId: 'ocs_ui-register-file-action-menu',
      summary: 'Register a files action menu entry for the calling ExApp',
      deprecated: true,
      tags: ['ocs_ui'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'File action menu entry registered',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'File action menu entry could not be registered',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ex-app-id': Type.Optional(Type.String()),
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({ description: 'Unique name of the action' }),
          displayName: Type.String({ description: 'Human-readable display name' }),
          actionHandler: Type.String({
            description: 'Handler route called when the action is triggered',
          }),
          icon: Type.Optional(
            Type.String({ description: 'Icon to display next to the action', default: '' }),
          ),
          mime: Type.Optional(
            Type.String({ description: 'Mimetype the action applies to', default: 'file' }),
          ),
          permissions: Type.Optional(
            Type.Integer({ description: 'Required permissions on the file', default: 31 }),
          ),
          order: Type.Optional(
            Type.Integer({ description: 'Ordering of the action in the menu', default: 0 }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/app_api/api/v1/ui/files-actions-menu',
    describeRoute({
      operationId: 'ocs_ui-unregister-file-action-menu',
      summary: 'Unregister a files action menu entry of the calling ExApp',
      tags: ['ocs_ui'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'File action menu entry unregistered',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'File action menu entry not found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('query', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ex-app-id': Type.Optional(Type.String()),
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/app_api/api/v2/ui/files-actions-menu',
    describeRoute({
      operationId: 'ocs_ui-register-file-action-menu-v2',
      summary: 'Register a files action menu entry (v2) for the calling ExApp',
      tags: ['ocs_ui'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'File action menu entry registered',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'File action menu entry could not be registered or defaultAction is invalid',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ex-app-id': Type.Optional(Type.String()),
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({ description: 'Unique name of the action' }),
          displayName: Type.String({ description: 'Human-readable display name' }),
          actionHandler: Type.String({
            description: 'Handler route called when the action is triggered',
          }),
          icon: Type.Optional(
            Type.String({ description: 'Icon to display next to the action', default: '' }),
          ),
          mime: Type.Optional(
            Type.String({ description: 'Mimetype the action applies to', default: 'file' }),
          ),
          permissions: Type.Optional(
            Type.Integer({ description: 'Required permissions on the file', default: 31 }),
          ),
          order: Type.Optional(
            Type.Integer({ description: 'Ordering of the action in the menu', default: 0 }),
          ),
          defaultAction: Type.Optional(
            Type.String({
              description: "Whether this is the default action: one of '', 'default' or 'hidden'",
              default: '',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/app_api/api/v1/ui/top-menu',
    describeRoute({
      operationId: 'ocs_ui-get-ex-app-menu-entry',
      summary: 'Get a top menu entry of the calling ExApp',
      tags: ['ocs_ui'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Top menu entry returned',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: TopMenuSchema }) }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Top menu entry not found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('query', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ex-app-id': Type.Optional(Type.String()),
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/app_api/api/v1/ui/top-menu',
    describeRoute({
      operationId: 'ocs_ui-register-ex-app-menu-entry',
      summary: 'Register a top menu entry for the calling ExApp',
      tags: ['ocs_ui'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Top menu entry registered',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Top menu entry could not be registered',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ex-app-id': Type.Optional(Type.String()),
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({ description: 'Unique name of the menu entry' }),
          displayName: Type.String({ description: 'Human-readable display name' }),
          icon: Type.Optional(
            Type.String({ description: 'Icon to display for the menu entry', default: '' }),
          ),
          adminRequired: Type.Optional(
            Type.Integer({
              description: 'Whether the entry is only visible to admins (1) or to everyone (0)',
              default: 0,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/app_api/api/v1/ui/top-menu',
    describeRoute({
      operationId: 'ocs_ui-unregister-ex-app-menu-entry',
      summary: 'Unregister a top menu entry of the calling ExApp',
      tags: ['ocs_ui'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Top menu entry unregistered',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Top menu entry not found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('query', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ex-app-id': Type.Optional(Type.String()),
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/app_api/api/v1/ui/initial-state',
    describeRoute({
      operationId: 'ocs_ui-get-ex-app-initial-state',
      summary: 'Get an initial state of the calling ExApp',
      tags: ['ocs_ui'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Initial state returned',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({ meta: OCSMetaSchema, data: InitialStateSchema }),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Initial state not found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ type: Type.String(), name: Type.String(), key: Type.String() }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ex-app-id': Type.Optional(Type.String()),
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/app_api/api/v1/ui/initial-state',
    describeRoute({
      operationId: 'ocs_ui-set-ex-app-initial-state',
      summary: 'Set an initial state for a page of the calling ExApp',
      tags: ['ocs_ui'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Initial state set',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Initial state could not be set',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ex-app-id': Type.Optional(Type.String()),
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          type: Type.String({ description: 'Page type the initial state belongs to' }),
          name: Type.String({ description: 'Name of the page' }),
          key: Type.String({ description: 'Initial state key' }),
          value: Type.Record(Type.String(), Type.Object({}), {
            description: 'Initial state value',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/app_api/api/v1/ui/initial-state',
    describeRoute({
      operationId: 'ocs_ui-delete-ex-app-initial-state',
      summary: 'Delete an initial state of the calling ExApp',
      tags: ['ocs_ui'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Initial state deleted',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Initial state not found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ type: Type.String(), name: Type.String(), key: Type.String() }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ex-app-id': Type.Optional(Type.String()),
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/app_api/api/v1/ui/script',
    describeRoute({
      operationId: 'ocs_ui-get-ex-app-script',
      summary: 'Get a script of the calling ExApp',
      tags: ['ocs_ui'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Script returned',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: ScriptSchema }) }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Script not found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ type: Type.String(), name: Type.String(), path: Type.String() }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ex-app-id': Type.Optional(Type.String()),
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/app_api/api/v1/ui/script',
    describeRoute({
      operationId: 'ocs_ui-set-ex-app-script',
      summary: 'Register a script for a page of the calling ExApp',
      tags: ['ocs_ui'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Script registered',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Script could not be set',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ex-app-id': Type.Optional(Type.String()),
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          type: Type.String({ description: 'Page type the script belongs to' }),
          name: Type.String({ description: 'Name of the page' }),
          path: Type.String({ description: 'Path to the script file inside the ExApp' }),
          afterAppId: Type.Optional(
            Type.String({
              description: 'Load the script after the script of this app',
              default: '',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/app_api/api/v1/ui/script',
    describeRoute({
      operationId: 'ocs_ui-delete-ex-app-script',
      summary: 'Delete a script of the calling ExApp',
      tags: ['ocs_ui'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Script deleted',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Script not found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ type: Type.String(), name: Type.String(), path: Type.String() }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ex-app-id': Type.Optional(Type.String()),
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/app_api/api/v1/ui/style',
    describeRoute({
      operationId: 'ocs_ui-get-ex-app-style',
      summary: 'Get a style of the calling ExApp',
      tags: ['ocs_ui'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Style returned',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: StyleSchema }) }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Style not found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ type: Type.String(), name: Type.String(), path: Type.String() }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ex-app-id': Type.Optional(Type.String()),
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/app_api/api/v1/ui/style',
    describeRoute({
      operationId: 'ocs_ui-set-ex-app-style',
      summary: 'Register a style for a page of the calling ExApp',
      tags: ['ocs_ui'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Style registered',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Style could not be set',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ex-app-id': Type.Optional(Type.String()),
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          type: Type.String({ description: 'Page type the style belongs to' }),
          name: Type.String({ description: 'Name of the page' }),
          path: Type.String({ description: 'Path to the style file inside the ExApp' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/app_api/api/v1/ui/style',
    describeRoute({
      operationId: 'ocs_ui-delete-ex-app-style',
      summary: 'Delete a style of the calling ExApp',
      tags: ['ocs_ui'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Style deleted',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Style not found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ type: Type.String(), name: Type.String(), path: Type.String() }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ex-app-id': Type.Optional(Type.String()),
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/app_api/api/v1/ui/settings',
    describeRoute({
      operationId: 'ocs_settings-get-form',
      summary: 'Get a declarative settings form of the calling ExApp',
      tags: ['ocs_settings'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Settings form returned',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Record(Type.String(), Type.Object({})),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Settings form not found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('query', toStandardSchemaV1(Type.Object({ formId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ex-app-id': Type.Optional(Type.String()),
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/app_api/api/v1/ui/settings',
    describeRoute({
      operationId: 'ocs_settings-register-form',
      summary: 'Register a declarative settings form for the calling ExApp',
      tags: ['ocs_settings'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Settings form registered',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Settings form could not be registered',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ex-app-id': Type.Optional(Type.String()),
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          formScheme: Type.Record(Type.String(), Type.Object({}), {
            description: 'Declarative settings form scheme',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/app_api/api/v1/ui/settings',
    describeRoute({
      operationId: 'ocs_settings-unregister-form',
      summary: 'Unregister a declarative settings form of the calling ExApp',
      tags: ['ocs_settings'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Settings form unregistered',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Settings form not found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('query', toStandardSchemaV1(Type.Object({ formId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ex-app-id': Type.Optional(Type.String()),
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/app_api/api/v1/ai_provider/task_processing',
    describeRoute({
      operationId: 'task_processing-get-provider',
      summary: 'Get a Task Processing provider of the calling ExApp',
      tags: ['task_processing'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Provider returned',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({ meta: OCSMetaSchema, data: TaskProcessingProviderSchema }),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Provider not found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('query', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ex-app-id': Type.Optional(Type.String()),
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/app_api/api/v1/ai_provider/task_processing',
    describeRoute({
      operationId: 'task_processing-register-provider',
      summary: 'Register a Task Processing provider for the calling ExApp',
      tags: ['task_processing'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Provider registered',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Provider could not be registered',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ex-app-id': Type.Optional(Type.String()),
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          provider: Type.Record(Type.String(), Type.Object({}), {
            description: 'Task Processing provider definition',
          }),
          customTaskType: Type.Optional(
            Type.Union([
              Type.Record(Type.String(), Type.Object({}), {
                description: 'Custom task type definition, or null',
              }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/app_api/api/v1/ai_provider/task_processing',
    describeRoute({
      operationId: 'task_processing-unregister-provider',
      summary: 'Unregister a Task Processing provider of the calling ExApp',
      tags: ['task_processing'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Provider unregistered',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Provider not found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('query', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ex-app-id': Type.Optional(Type.String()),
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/app_api/api/v1/setup_check',
    describeRoute({
      operationId: 'setup_check-register-checks',
      summary: 'Opt the calling ExApp in to setup checks',
      description:
        'The ExApp is identified from the authenticated `ex-app-id` header, so it can only ever opt itself in. Its live results are then fetched from the ExApp\'s `/setup_checks` endpoint by a background job and surfaced in the admin "Security & setup warnings" panel.',
      tags: ['setup_check'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'ExApp opted in to setup checks',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ex-app-id': Type.Optional(Type.String()),
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/app_api/api/v1/setup_check',
    describeRoute({
      operationId: 'setup_check-unregister-checks',
      summary: 'Opt the calling ExApp out of setup checks',
      tags: ['setup_check'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'ExApp opted out of setup checks',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ex-app-id': Type.Optional(Type.String()),
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
