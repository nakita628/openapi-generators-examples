import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '400': {
          description: 'Invalid log level',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'ex-app-id': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        level: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Log level (0 - debug, 1 - info, 2 - warning, 3 - error, 4 - fatal)'),
        ),
        message: v.pipe(v.string(), v.description('Message to log')),
      }),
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
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(v.string()) }) }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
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
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'ExApp not found',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator('param', v.object({ appId: v.string() })),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        progress: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Initialization progress in percent (0-100)'),
        ),
        error: v.pipe(
          v.optional(v.string(), ''),
          v.description('Error message in case the initialization failed'),
        ),
      }),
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
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'ExApp not found',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'ex-app-id': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        progress: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Initialization progress in percent (0-100)'),
        ),
        error: v.pipe(
          v.optional(v.string(), ''),
          v.description('Error message in case the initialization failed'),
        ),
      }),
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
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                  }),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'ExApp not found',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'ex-app-id': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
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
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ absolute_url: v.string() }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('query', v.object({ url: v.string() })),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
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
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ExAppConfigSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Config key is empty or the value could not be set',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'ex-app-id': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        configKey: v.pipe(v.string(), v.description('Configuration key')),
        configValue: v.pipe(v.object({}), v.description('Configuration value')),
        sensitive: v.pipe(
          v.optional(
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
              ),
            ),
            null,
          ),
          v.description(
            'Whether the value is sensitive and should be stored encrypted (1) or not (0)',
          ),
        ),
      }),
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
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                  }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Failed to delete the config values',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'No matching config values were found',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        'configKeys[]': v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'ex-app-id': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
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
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.array(ExAppConfigValueSchema) }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'ex-app-id': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        configKeys: v.pipe(v.array(v.string()), v.description('Configuration keys to retrieve')),
      }),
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
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ExAppPreferenceSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Config key is empty or the value could not be set',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'ex-app-id': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        configKey: v.pipe(v.string(), v.description('Preference key')),
        configValue: v.pipe(v.object({}), v.description('Preference value')),
        sensitive: v.pipe(
          v.optional(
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
              ),
            ),
            null,
          ),
          v.description(
            'Whether the value is sensitive and should be stored encrypted (1) or not (0)',
          ),
        ),
      }),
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
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                  }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Failed to delete the preference values',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'No matching preference values were found',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        'configKeys[]': v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'ex-app-id': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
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
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.array(ExAppConfigValueSchema) }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'ex-app-id': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        configKeys: v.pipe(v.array(v.string()), v.description('Preference keys to retrieve')),
      }),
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
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: NotificationSchema }) }),
              ),
            },
          },
        },
        '404': {
          description:
            'The notifications app is not enabled, so nothing could deliver the notification',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'ex-app-id': v.optional(v.string()),
        'authorization-app-api': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        params: v.pipe(
          v.record(v.string(), v.object({})),
          v.description('Notification parameters'),
        ),
      }),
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
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: OccCommandSchema }) }),
              ),
            },
          },
        },
        '404': {
          description: 'Command not found',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator('query', v.object({ name: v.string() })),
    validator(
      'header',
      v.object({
        'ex-app-id': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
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
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '400': {
          description: 'Command could not be registered',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'ex-app-id': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        name: v.pipe(v.string(), v.description('Name of the command')),
        description: v.pipe(v.string(), v.description('Description of the command')),
        execute_handler: v.pipe(
          v.string(),
          v.description('Handler route called when the command is executed'),
        ),
        hidden: v.pipe(
          v.optional(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            0n,
          ),
          v.description('Whether the command is hidden from the command list (1) or not (0)'),
        ),
        arguments: v.pipe(
          v.optional(v.array(v.object({})), []),
          v.description('Command argument definitions'),
        ),
        options: v.pipe(
          v.optional(v.array(v.object({})), []),
          v.description('Command option definitions'),
        ),
        usages: v.pipe(
          v.optional(v.array(v.object({})), []),
          v.description('Example usages of the command'),
        ),
      }),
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
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'Command not found',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator('query', v.object({ name: v.string() })),
    validator(
      'header',
      v.object({
        'ex-app-id': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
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
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: TalkBotSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Talk bot could not be registered',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'ex-app-id': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        name: v.pipe(v.string(), v.description('Bot display name')),
        route: v.pipe(v.string(), v.description('ExApp route that receives bot messages')),
        description: v.pipe(v.string(), v.description('Description of the bot')),
      }),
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
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.boolean() }) }),
              ),
            },
          },
        },
        '404': {
          description: 'Talk bot could not be unregistered',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator('query', v.object({ route: v.string() })),
    validator(
      'header',
      v.object({
        'ex-app-id': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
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
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'Invalid signature or unknown bot',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '500': {
          description: 'The ExApp bot could not be reached',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator('param', v.object({ appId: v.string(), route: v.pipe(v.string(), v.regex(/^.+$/)) })),
    validator(
      'header',
      v.object({
        'x-nextcloud-talk-random': v.optional(v.string()),
        'x-nextcloud-talk-signature': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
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
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: FileActionSchema }) }),
              ),
            },
          },
        },
        '404': {
          description: 'File action menu entry not found',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator('query', v.object({ name: v.string() })),
    validator(
      'header',
      v.object({
        'ex-app-id': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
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
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '400': {
          description: 'File action menu entry could not be registered',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'ex-app-id': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        name: v.pipe(v.string(), v.description('Unique name of the action')),
        displayName: v.pipe(v.string(), v.description('Human-readable display name')),
        actionHandler: v.pipe(
          v.string(),
          v.description('Handler route called when the action is triggered'),
        ),
        icon: v.pipe(
          v.optional(v.string(), ''),
          v.description('Icon to display next to the action'),
        ),
        mime: v.pipe(
          v.optional(v.string(), 'file'),
          v.description('Mimetype the action applies to'),
        ),
        permissions: v.pipe(
          v.optional(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            31n,
          ),
          v.description('Required permissions on the file'),
        ),
        order: v.pipe(
          v.optional(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            0n,
          ),
          v.description('Ordering of the action in the menu'),
        ),
      }),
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
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'File action menu entry not found',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator('query', v.object({ name: v.string() })),
    validator(
      'header',
      v.object({
        'ex-app-id': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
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
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '400': {
          description: 'File action menu entry could not be registered or defaultAction is invalid',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'ex-app-id': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        name: v.pipe(v.string(), v.description('Unique name of the action')),
        displayName: v.pipe(v.string(), v.description('Human-readable display name')),
        actionHandler: v.pipe(
          v.string(),
          v.description('Handler route called when the action is triggered'),
        ),
        icon: v.pipe(
          v.optional(v.string(), ''),
          v.description('Icon to display next to the action'),
        ),
        mime: v.pipe(
          v.optional(v.string(), 'file'),
          v.description('Mimetype the action applies to'),
        ),
        permissions: v.pipe(
          v.optional(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            31n,
          ),
          v.description('Required permissions on the file'),
        ),
        order: v.pipe(
          v.optional(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            0n,
          ),
          v.description('Ordering of the action in the menu'),
        ),
        defaultAction: v.pipe(
          v.optional(v.string(), ''),
          v.description("Whether this is the default action: one of '', 'default' or 'hidden'"),
        ),
      }),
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
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: TopMenuSchema }) }),
              ),
            },
          },
        },
        '404': {
          description: 'Top menu entry not found',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator('query', v.object({ name: v.string() })),
    validator(
      'header',
      v.object({
        'ex-app-id': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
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
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '400': {
          description: 'Top menu entry could not be registered',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'ex-app-id': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        name: v.pipe(v.string(), v.description('Unique name of the menu entry')),
        displayName: v.pipe(v.string(), v.description('Human-readable display name')),
        icon: v.pipe(
          v.optional(v.string(), ''),
          v.description('Icon to display for the menu entry'),
        ),
        adminRequired: v.pipe(
          v.optional(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            0n,
          ),
          v.description('Whether the entry is only visible to admins (1) or to everyone (0)'),
        ),
      }),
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
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'Top menu entry not found',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator('query', v.object({ name: v.string() })),
    validator(
      'header',
      v.object({
        'ex-app-id': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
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
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: InitialStateSchema }) }),
              ),
            },
          },
        },
        '404': {
          description: 'Initial state not found',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator('query', v.object({ type: v.string(), name: v.string(), key: v.string() })),
    validator(
      'header',
      v.object({
        'ex-app-id': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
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
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '400': {
          description: 'Initial state could not be set',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'ex-app-id': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        type: v.pipe(v.string(), v.description('Page type the initial state belongs to')),
        name: v.pipe(v.string(), v.description('Name of the page')),
        key: v.pipe(v.string(), v.description('Initial state key')),
        value: v.pipe(v.record(v.string(), v.object({})), v.description('Initial state value')),
      }),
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
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'Initial state not found',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator('query', v.object({ type: v.string(), name: v.string(), key: v.string() })),
    validator(
      'header',
      v.object({
        'ex-app-id': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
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
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ScriptSchema }) }),
              ),
            },
          },
        },
        '404': {
          description: 'Script not found',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator('query', v.object({ type: v.string(), name: v.string(), path: v.string() })),
    validator(
      'header',
      v.object({
        'ex-app-id': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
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
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '400': {
          description: 'Script could not be set',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'ex-app-id': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        type: v.pipe(v.string(), v.description('Page type the script belongs to')),
        name: v.pipe(v.string(), v.description('Name of the page')),
        path: v.pipe(v.string(), v.description('Path to the script file inside the ExApp')),
        afterAppId: v.pipe(
          v.optional(v.string(), ''),
          v.description('Load the script after the script of this app'),
        ),
      }),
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
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'Script not found',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator('query', v.object({ type: v.string(), name: v.string(), path: v.string() })),
    validator(
      'header',
      v.object({
        'ex-app-id': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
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
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: StyleSchema }) }),
              ),
            },
          },
        },
        '404': {
          description: 'Style not found',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator('query', v.object({ type: v.string(), name: v.string(), path: v.string() })),
    validator(
      'header',
      v.object({
        'ex-app-id': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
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
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '400': {
          description: 'Style could not be set',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'ex-app-id': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        type: v.pipe(v.string(), v.description('Page type the style belongs to')),
        name: v.pipe(v.string(), v.description('Name of the page')),
        path: v.pipe(v.string(), v.description('Path to the style file inside the ExApp')),
      }),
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
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'Style not found',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator('query', v.object({ type: v.string(), name: v.string(), path: v.string() })),
    validator(
      'header',
      v.object({
        'ex-app-id': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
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
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.record(v.string(), v.object({})) }),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'Settings form not found',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator('query', v.object({ formId: v.string() })),
    validator(
      'header',
      v.object({
        'ex-app-id': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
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
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '400': {
          description: 'Settings form could not be registered',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'ex-app-id': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        formScheme: v.pipe(
          v.record(v.string(), v.object({})),
          v.description('Declarative settings form scheme'),
        ),
      }),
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
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'Settings form not found',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator('query', v.object({ formId: v.string() })),
    validator(
      'header',
      v.object({
        'ex-app-id': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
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
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: TaskProcessingProviderSchema }),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'Provider not found',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator('query', v.object({ name: v.string() })),
    validator(
      'header',
      v.object({
        'ex-app-id': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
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
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '400': {
          description: 'Provider could not be registered',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'ex-app-id': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        provider: v.pipe(
          v.record(v.string(), v.object({})),
          v.description('Task Processing provider definition'),
        ),
        customTaskType: v.optional(
          v.pipe(
            v.nullable(v.record(v.string(), v.object({}))),
            v.description('Custom task type definition, or null'),
          ),
        ),
      }),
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
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'Provider not found',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator('query', v.object({ name: v.string() })),
    validator(
      'header',
      v.object({
        'ex-app-id': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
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
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'ex-app-id': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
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
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'ex-app-id': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
