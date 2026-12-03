import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.array(z.object({ id: z.string(), displayName: z.string() })),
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
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
      },
    }),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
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
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.array(
                      z.object({
                        id: z.string(),
                        name: z.string(),
                        groups: z.array(z.string()),
                        internal: z.boolean(),
                        isCompatible: z.boolean(),
                        missingDependencies: z.array(z.string()).exactOptional(),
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
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
      },
    }),
    validator('query', z.object({ details: z.stringbool().default(false).exactOptional() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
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
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({ update_required: z.boolean() }),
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
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
      },
    }),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({
        appId: z.string().meta({ description: '- The app to enable' }),
        groups: z
          .array(z.string())
          .default([])
          .meta({ description: '- The groups to enable the app for' })
          .exactOptional(),
        force: z
          .boolean()
          .default(false)
          .meta({
            description:
              '- Whether to force enable the app even if Nextcloud version requirements are not met',
          })
          .exactOptional(),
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
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.object({}) }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
      },
    }),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({ appId: z.string().meta({ description: '- The app to disable' }) }),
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
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.object({}) }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
      },
    }),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({ appId: z.string().meta({ description: '- The app to uninstall' }) }),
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
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.object({}) }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
      },
    }),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator('json', z.object({ appId: z.string().meta({ description: '- The app to update' }) })),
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
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.object({}) }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
      },
    }),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({ bundleId: z.string().meta({ description: '- The bundle to enable' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
