import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { OCSMetaSchema } from '../components'

export const ocsHandler = new Hono()
  .get(
    '/ocs/v2.php/apps/appstore/api/v1/apps/categories',
    describeRoute({
      operationId: 'api-list-categories',
      summary: 'Get all available categories',
      description: 'This endpoint requires admin access',
      tags: ['api'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'The categories were found successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.array(v.object({ id: v.string(), displayName: v.string() })),
                  }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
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
    '/ocs/v2.php/apps/appstore/api/v1/apps',
    describeRoute({
      operationId: 'api-list-apps',
      summary: 'Get all available apps',
      description: 'This endpoint requires admin access',
      tags: ['api'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'The apps were found successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.array(
                      v.object({
                        id: v.string(),
                        name: v.string(),
                        groups: v.array(v.string()),
                        internal: v.boolean(),
                        isCompatible: v.boolean(),
                        missingDependencies: v.optional(v.array(v.string())),
                      }),
                    ),
                  }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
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
        details: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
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
    '/ocs/v2.php/apps/appstore/api/v1/apps/enable',
    describeRoute({
      operationId: 'api-enable-app',
      summary: 'Enable one apps',
      description:
        'App will be enabled for specific groups only if $groups is defined\nThis endpoint requires admin access\nThis endpoint requires password confirmation',
      tags: ['api'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'App successfully enabled',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ update_required: v.boolean() }),
                  }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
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
        appId: v.pipe(v.string(), v.description('- The app to enable')),
        groups: v.pipe(
          v.optional(v.array(v.string()), []),
          v.description('- The groups to enable the app for'),
        ),
        force: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            '- Whether to force enable the app even if Nextcloud version requirements are not met',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/appstore/api/v1/apps/disable',
    describeRoute({
      operationId: 'api-disable-app',
      summary: 'Disable an app',
      description:
        'This endpoint requires admin access\nThis endpoint requires password confirmation',
      tags: ['api'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'App successfully disabled',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.object({}) }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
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
      v.object({ appId: v.pipe(v.string(), v.description('- The app to disable')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/appstore/api/v1/apps/uninstall',
    describeRoute({
      operationId: 'api-uninstall-app',
      summary: 'Uninstall an app.',
      description:
        'This endpoint requires admin access\nThis endpoint requires password confirmation',
      tags: ['api'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'App successfully uninstalled',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.object({}) }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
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
      v.object({ appId: v.pipe(v.string(), v.description('- The app to uninstall')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/appstore/api/v1/apps/update',
    describeRoute({
      operationId: 'api-update-app',
      summary: 'Update an app',
      description:
        'This endpoint requires admin access\nThis endpoint requires password confirmation',
      tags: ['api'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'App successfully updated',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.object({}) }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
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
      v.object({ appId: v.pipe(v.string(), v.description('- The app to update')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/appstore/api/v1/bundles/enable',
    describeRoute({
      operationId: 'api-enable-bundle',
      summary: 'Enable all apps of a bundle',
      description:
        'This endpoint requires admin access\nThis endpoint requires password confirmation',
      tags: ['api'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Bundle successfully enabled',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.object({}) }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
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
      v.object({ bundleId: v.pipe(v.string(), v.description('- The bundle to enable')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
