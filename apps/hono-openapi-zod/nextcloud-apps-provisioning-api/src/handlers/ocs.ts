import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  GroupDetailsSchema,
  OCSMetaSchema,
  UserDetailsSchema,
  UserDetailsGroupDisplaynameSchema,
} from '../components'

export const ocsHandler = new Hono()
  .get(
    '/ocs/v2.php/cloud/apps',
    describeRoute({
      operationId: 'apps-get-apps',
      summary: 'Get a list of installed apps',
      description: 'This endpoint requires admin access',
      tags: ['apps'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Installed apps returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({ apps: z.array(z.string()) }),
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
    validator(
      'query',
      z.object({
        filter: z.enum(['enabled', 'disabled']).nullable().default(null).exactOptional(),
      }),
    ),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/cloud/apps/:app',
    describeRoute({
      operationId: 'apps-get-app-info',
      summary: 'Get the app info for an app',
      description: 'This endpoint requires admin access',
      tags: ['apps'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'App info returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.record(z.string(), z.object({}).nullable()),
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
    validator('param', z.object({ app: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/cloud/apps/:app',
    describeRoute({
      operationId: 'apps-enable',
      summary: 'Enable an app',
      description:
        'This endpoint requires admin access\nThis endpoint requires password confirmation',
      tags: ['apps'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'App enabled successfully',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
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
    validator('param', z.object({ app: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/cloud/apps/:app',
    describeRoute({
      operationId: 'apps-disable',
      summary: 'Disable an app',
      description:
        'This endpoint requires admin access\nThis endpoint requires password confirmation',
      tags: ['apps'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'App disabled successfully',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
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
    validator('param', z.object({ app: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/cloud/groups/:groupId/subadmins',
    describeRoute({
      operationId: 'groups-get-sub-admins-of-group',
      summary: 'Get the list of user IDs that are a subadmin of the group',
      description: 'This endpoint requires admin access',
      tags: ['groups'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Sub admins returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(z.string()) }) }),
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
    validator('param', z.object({ groupId: z.string().regex(/^.+$/) })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/cloud/groups',
    describeRoute({
      operationId: 'groups-get-groups',
      summary: 'Get a list of groups',
      tags: ['groups'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Groups returned',
          headers: { Link: { schema: { type: 'string' } } },
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({ groups: z.array(z.string()) }),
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
      },
    }),
    validator(
      'query',
      z.object({
        search: z.string().default('').exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce.bigint().pipe(z.int64()).nullable().default(null),
          )
          .exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
      }),
    ),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/cloud/groups',
    describeRoute({
      operationId: 'groups-add-group',
      summary: 'Create a new group',
      description:
        'This endpoint requires admin access\nThis endpoint requires password confirmation',
      tags: ['groups'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Group created successfully',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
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
        groupid: z.string().meta({ description: 'ID of the group' }),
        displayname: z
          .string()
          .default('')
          .meta({ description: 'Display name of the group' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/cloud/groups/:groupId',
    describeRoute({
      operationId: 'groups-get-group',
      summary: 'Get a list of users in the specified group',
      deprecated: true,
      tags: ['groups'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Group users returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({ users: z.array(z.string()) }),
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
      },
    }),
    validator('param', z.object({ groupId: z.string().regex(/^.+$/) })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/cloud/groups/:groupId',
    describeRoute({
      operationId: 'groups-update-group',
      summary: 'Update a group',
      description:
        'This endpoint requires admin access\nThis endpoint requires password confirmation',
      tags: ['groups'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Group updated successfully',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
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
    validator('param', z.object({ groupId: z.string().regex(/^.+$/) })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({
        key: z.string().meta({ description: "Key to update, only 'displayname'" }),
        value: z.string().meta({ description: 'New value for the key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/cloud/groups/:groupId',
    describeRoute({
      operationId: 'groups-delete-group',
      summary: 'Delete a group',
      description:
        'This endpoint requires admin access\nThis endpoint requires password confirmation',
      tags: ['groups'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Group deleted successfully',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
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
    validator('param', z.object({ groupId: z.string().regex(/^.+$/) })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/cloud/users/recent',
    describeRoute({
      operationId: 'users-get-last-logged-in-users',
      summary: 'Gets the list of users sorted by lastLogin, from most recent to least recent',
      description: 'This endpoint requires admin access',
      tags: ['users'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Users details returned based on last logged in information',
          headers: { Link: { schema: { type: 'string' } } },
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({
                      users: z.record(
                        z.string(),
                        z.union([UserDetailsSchema, z.object({ id: z.string() })]),
                      ),
                    }),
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
    validator(
      'query',
      z.object({
        search: z.string().default('').exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce.bigint().pipe(z.int64()).nullable().default(null),
          )
          .exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        enabled: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().default(null),
          )
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/cloud/users/:userId/subadmins',
    describeRoute({
      operationId: 'users-get-user-sub-admin-groups',
      summary: 'Get the groups a user is a subadmin of',
      description: 'This endpoint requires admin access',
      tags: ['users'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'User subadmin groups returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(z.string()) }) }),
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
    validator('param', z.object({ userId: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/cloud/users/:userId/subadmins',
    describeRoute({
      operationId: 'users-add-sub-admin',
      summary: 'Make a user a subadmin of a group',
      description:
        'This endpoint requires admin access\nThis endpoint requires password confirmation',
      tags: ['users'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'User added as group subadmin successfully',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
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
    validator('param', z.object({ userId: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator('json', z.object({ groupid: z.string().meta({ description: 'ID of the group' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/cloud/users/:userId/subadmins',
    describeRoute({
      operationId: 'users-remove-sub-admin',
      summary: 'Remove a user from the subadmins of a group',
      description:
        'This endpoint requires admin access\nThis endpoint requires password confirmation',
      tags: ['users'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'User removed as group subadmin successfully',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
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
    validator('param', z.object({ userId: z.string() })),
    validator('query', z.object({ groupid: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/provisioning_api/api/v1/config/apps',
    describeRoute({
      operationId: 'app_config-get-apps',
      summary: 'Get a list of apps',
      description: 'This endpoint requires admin access',
      tags: ['app_config'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Apps returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({ data: z.array(z.string()) }),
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
    '/ocs/v2.php/apps/provisioning_api/api/v1/config/apps/:app',
    describeRoute({
      operationId: 'app_config-get-keys',
      summary: 'Get the config keys of an app',
      description: 'This endpoint requires admin access',
      tags: ['app_config'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Keys returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({ data: z.array(z.string()) }),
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
          description: 'App is not allowed',
          content: {
            'application/json': {
              schema: resolver(
                z.union([
                  z.object({
                    ocs: z.object({
                      meta: OCSMetaSchema,
                      data: z.object({ data: z.object({ message: z.string() }) }),
                    }),
                  }),
                  z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
                ]),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ app: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/provisioning_api/api/v1/config/apps/:app/:key',
    describeRoute({
      operationId: 'app_config-get-value',
      summary: 'Get a the config value of an app',
      description: 'This endpoint requires admin access',
      tags: ['app_config'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Value returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.object({ data: z.string() }) }),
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
          description: 'App is not allowed',
          content: {
            'application/json': {
              schema: resolver(
                z.union([
                  z.object({
                    ocs: z.object({
                      meta: OCSMetaSchema,
                      data: z.object({ data: z.object({ message: z.string() }) }),
                    }),
                  }),
                  z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
                ]),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ app: z.string(), key: z.string() })),
    validator('query', z.object({ defaultValue: z.string().default('').exactOptional() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/provisioning_api/api/v1/config/apps/:app/:key',
    describeRoute({
      operationId: 'app_config-set-value',
      summary: 'Update the config value of an app',
      description: 'This endpoint requires password confirmation',
      tags: ['app_config'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Value updated successfully',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '400': {
          description: 'Value rejected',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({ data: z.object({ message: z.string() }) }),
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
          description: 'App or key is not allowed',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({ data: z.object({ message: z.string() }) }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ app: z.string(), key: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({ value: z.string().meta({ description: 'New value for the key' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/provisioning_api/api/v1/config/apps/:app/:key',
    describeRoute({
      operationId: 'app_config-delete-key',
      summary: 'Delete a config key of an app',
      description:
        'This endpoint requires admin access\nThis endpoint requires password confirmation',
      tags: ['app_config'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Key deleted successfully',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '400': {
          description: 'Deletion rejected',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({ data: z.object({ message: z.string() }) }),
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
          description: 'App or key is not allowed',
          content: {
            'application/json': {
              schema: resolver(
                z.union([
                  z.object({
                    ocs: z.object({
                      meta: OCSMetaSchema,
                      data: z.object({ data: z.object({ message: z.string() }) }),
                    }),
                  }),
                  z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
                ]),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ app: z.string(), key: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/cloud/groups/details',
    describeRoute({
      operationId: 'groups-get-groups-details',
      summary: 'Get a list of groups details',
      tags: ['groups'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Groups details returned',
          headers: { Link: { schema: { type: 'string' } } },
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({ groups: z.array(GroupDetailsSchema) }),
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
      },
    }),
    validator(
      'query',
      z.object({
        search: z.string().default('').exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce.bigint().pipe(z.int64()).nullable().default(null),
          )
          .exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
      }),
    ),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/cloud/groups/:groupId/users',
    describeRoute({
      operationId: 'groups-get-group-users',
      summary: 'Get a list of users in the specified group',
      tags: ['groups'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'User IDs returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({ users: z.array(z.string()) }),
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
          description: 'Missing permissions to get users in the group',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '404': {
          description: 'Group not found',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
      },
    }),
    validator('param', z.object({ groupId: z.string().regex(/^.+$/) })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/cloud/groups/:groupId/users/details',
    describeRoute({
      operationId: 'groups-get-group-users-details',
      summary: 'Get a list of users details in the specified group',
      tags: ['groups'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Group users details returned',
          headers: { Link: { schema: { type: 'string' } } },
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({
                      users: z.record(
                        z.string(),
                        z.union([UserDetailsSchema, z.object({ id: z.string() })]),
                      ),
                      groups: z.array(UserDetailsGroupDisplaynameSchema),
                    }),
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
      },
    }),
    validator('param', z.object({ groupId: z.string().regex(/^.+$/) })),
    validator(
      'query',
      z.object({
        search: z.string().default('').exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce.bigint().pipe(z.int64()).nullable().default(null),
          )
          .exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        enabled: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().default(null),
          )
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/cloud/users',
    describeRoute({
      operationId: 'users-get-users',
      summary: 'Get a list of users',
      tags: ['users'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Users returned',
          headers: { Link: { schema: { type: 'string' } } },
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({ users: z.array(z.string()) }),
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
      },
    }),
    validator(
      'query',
      z.object({
        search: z.string().default('').exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce.bigint().pipe(z.int64()).nullable().default(null),
          )
          .exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
      }),
    ),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/cloud/users',
    describeRoute({
      operationId: 'users-add-user',
      summary: 'Create a new user',
      description: 'This endpoint requires password confirmation',
      tags: ['users'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'User added successfully',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.object({ id: z.string() }) }),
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
          description: 'Missing permissions to make user subadmin',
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
        userid: z.string().meta({ description: 'ID of the user' }),
        password: z
          .string()
          .default('')
          .meta({ description: 'Password of the user' })
          .exactOptional(),
        displayName: z
          .string()
          .default('')
          .meta({ description: 'Display name of the user' })
          .exactOptional(),
        email: z.string().default('').meta({ description: 'Email of the user' }).exactOptional(),
        groups: z
          .array(z.string())
          .default([])
          .meta({ description: 'Groups of the user' })
          .exactOptional(),
        subadmin: z
          .array(z.string())
          .default([])
          .meta({ description: 'Groups where the user is subadmin' })
          .exactOptional(),
        quota: z.string().default('').meta({ description: 'Quota of the user' }).exactOptional(),
        language: z
          .string()
          .default('')
          .meta({ description: 'Language of the user' })
          .exactOptional(),
        manager: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Manager of the user' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/cloud/users/details',
    describeRoute({
      operationId: 'users-get-users-details',
      summary: 'Get a list of users and their details',
      tags: ['users'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Users details returned',
          headers: { Link: { schema: { type: 'string' } } },
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({
                      users: z.record(
                        z.string(),
                        z.union([UserDetailsSchema, z.object({ id: z.string() })]),
                      ),
                      groups: z.array(UserDetailsGroupDisplaynameSchema),
                    }),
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
      },
    }),
    validator(
      'query',
      z.object({
        search: z.string().default('').exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce.bigint().pipe(z.int64()).nullable().default(null),
          )
          .exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        enabled: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().default(null),
          )
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/cloud/users/disabled',
    describeRoute({
      operationId: 'users-get-disabled-users-details',
      summary: 'Get the list of disabled users and their details',
      tags: ['users'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Disabled users details returned',
          headers: { Link: { schema: { type: 'string' } } },
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({
                      users: z.record(
                        z.string(),
                        z.union([UserDetailsSchema, z.object({ id: z.string() })]),
                      ),
                    }),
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
      },
    }),
    validator(
      'query',
      z.object({
        search: z.string().default('').exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce.bigint().pipe(z.int64()).nullable().default(null),
          )
          .exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
      }),
    ),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/cloud/users/search/by-phone',
    describeRoute({
      operationId: 'users-search-by-phone-numbers',
      summary: 'Search users by their phone numbers',
      tags: ['users'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Users returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.record(z.string(), z.string()) }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid location',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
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
      },
    }),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({
        location: z
          .string()
          .meta({ description: 'Location of the phone number (for country code)' }),
        search: z
          .record(z.string(), z.array(z.string()))
          .meta({ description: 'Phone numbers to search for' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/cloud/users/:userId',
    describeRoute({
      operationId: 'users-get-user',
      summary: 'Get the details of a user',
      tags: ['users'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'User returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: UserDetailsSchema }) }),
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
      },
    }),
    validator('param', z.object({ userId: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/cloud/users/:userId',
    describeRoute({
      operationId: 'users-edit-user',
      summary: "Update a value of the user's details",
      description: 'This endpoint requires password confirmation',
      tags: ['users'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'User value edited successfully',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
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
      },
    }),
    validator('param', z.object({ userId: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({
        key: z.string().meta({ description: 'Key that will be updated' }),
        value: z.string().meta({ description: 'New value for the key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/cloud/users/:userId',
    describeRoute({
      operationId: 'users-delete-user',
      summary: 'Delete a user',
      description: 'This endpoint requires password confirmation',
      tags: ['users'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'User deleted successfully',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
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
      },
    }),
    validator('param', z.object({ userId: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ocs/v2.php/cloud/users/:userId',
    describeRoute({
      operationId: 'users-edit-user-multi-field',
      summary:
        'Update multiple user account fields atomically. All submitted fields are validated first; if any fail, no changes are applied.',
      description:
        'Unlike editUser (which updates one field at a time via key/value), this method accepts named fields and applies them all in a single request.\nThis endpoint requires password confirmation',
      tags: ['users'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'User updated successfully',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: UserDetailsSchema }) }),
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
        '422': {
          description: 'One or more submitted fields failed validation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({ errors: z.record(z.string(), z.string()) }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ userId: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({
        displayName: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'New display name (null = no change)' })
          .exactOptional(),
        password: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'New password (null = no change)' })
          .exactOptional(),
        email: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: "New primary email (null = no change, '' = clear)" })
          .exactOptional(),
        quota: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'New quota e.g. "5 GB" (null = no change)' })
          .exactOptional(),
        language: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Language code e.g. "de" (null = no change)' })
          .exactOptional(),
        manager: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: "Manager user ID (null = no change, '' = clear)" })
          .exactOptional(),
        groups: z
          .array(z.string())
          .nullable()
          .default(null)
          .meta({ description: 'Group IDs to assign (null = no change, [] = remove all)' })
          .exactOptional(),
        subadminGroups: z
          .array(z.string())
          .nullable()
          .default(null)
          .meta({ description: 'Subadmin group IDs (null = no change, [] = remove all)' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/cloud/user',
    describeRoute({
      operationId: 'users-get-current-user',
      summary: 'Get the details of the current user',
      tags: ['users'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Current user returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: UserDetailsSchema }) }),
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
      },
    }),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/cloud/user/fields',
    describeRoute({
      operationId: 'users-get-editable-fields',
      summary: 'Get a list of fields that are editable for the current user',
      tags: ['users'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Editable fields returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(z.string()) }) }),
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
      },
    }),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/cloud/user/fields/:userId',
    describeRoute({
      operationId: 'users-get-editable-fields-for-user',
      summary: 'Get a list of fields that are editable for a user',
      tags: ['users'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Editable fields for user returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(z.string()) }) }),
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
      },
    }),
    validator('param', z.object({ userId: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/cloud/user/apps',
    describeRoute({
      operationId: 'users-get-enabled-apps',
      summary: 'Get a list of enabled apps for the current user',
      tags: ['users'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Enabled apps returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({ apps: z.array(z.string()) }),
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
      },
    }),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/cloud/users/:userId/:collectionName',
    describeRoute({
      operationId: 'users-edit-user-multi-value',
      summary: "Update multiple values of the user's details",
      description: 'This endpoint requires password confirmation',
      tags: ['users'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'User values edited successfully',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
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
      },
    }),
    validator(
      'param',
      z.object({
        userId: z.string(),
        collectionName: z.string().regex(/^(?!enable$|disable$)[a-zA-Z0-9_]*$/),
      }),
    ),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({
        key: z.string().meta({ description: 'Key that will be updated' }),
        value: z.string().meta({ description: 'New value for the key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/cloud/users/:userId/wipe',
    describeRoute({
      operationId: 'users-wipe-user-devices',
      summary: 'Wipe all devices of a user',
      description: 'This endpoint requires password confirmation',
      tags: ['users'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Wiped all user devices successfully',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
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
      },
    }),
    validator('param', z.object({ userId: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/cloud/users/:userId/enable',
    describeRoute({
      operationId: 'users-enable-user',
      summary: 'Enable a user',
      description: 'This endpoint requires password confirmation',
      tags: ['users'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'User enabled successfully',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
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
      },
    }),
    validator('param', z.object({ userId: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/cloud/users/:userId/disable',
    describeRoute({
      operationId: 'users-disable-user',
      summary: 'Disable a user',
      description: 'This endpoint requires password confirmation',
      tags: ['users'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'User disabled successfully',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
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
      },
    }),
    validator('param', z.object({ userId: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/cloud/users/:userId/groups',
    describeRoute({
      operationId: 'users-get-users-groups',
      summary: 'Get a list of groups the user belongs to',
      tags: ['users'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Users groups returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({ groups: z.array(z.string()) }),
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
      },
    }),
    validator('param', z.object({ userId: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/cloud/users/:userId/groups',
    describeRoute({
      operationId: 'users-add-to-group',
      summary: 'Add a user to a group',
      description: 'This endpoint requires password confirmation',
      tags: ['users'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'User added to group successfully',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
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
      },
    }),
    validator('param', z.object({ userId: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({
        groupid: z.string().default('').meta({ description: 'ID of the group' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/cloud/users/:userId/groups',
    describeRoute({
      operationId: 'users-remove-from-group',
      summary: 'Remove a user from a group',
      description: 'This endpoint requires password confirmation',
      tags: ['users'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'User removed from group successfully',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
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
      },
    }),
    validator('param', z.object({ userId: z.string() })),
    validator('query', z.object({ groupid: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/cloud/users/:userId/groups/details',
    describeRoute({
      operationId: 'users-get-users-groups-details',
      summary: 'Get a list of groups with details',
      tags: ['users'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Users groups returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({ groups: z.array(GroupDetailsSchema) }),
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
      },
    }),
    validator('param', z.object({ userId: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/cloud/users/:userId/subadmins/details',
    describeRoute({
      operationId: 'users-get-user-sub-admin-groups-details',
      summary: 'Get a list of the groups the user is a subadmin of, with details',
      tags: ['users'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Users subadmin groups returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({ groups: z.array(GroupDetailsSchema) }),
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
      },
    }),
    validator('param', z.object({ userId: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/cloud/users/:userId/welcome',
    describeRoute({
      operationId: 'users-resend-welcome-message',
      summary: 'Resend the welcome message',
      description: 'This endpoint requires password confirmation',
      tags: ['users'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Resent welcome message successfully',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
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
      },
    }),
    validator('param', z.object({ userId: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/provisioning_api/api/v1/config/users/:appId/:configKey',
    describeRoute({
      operationId: 'preferences-set-preference',
      summary: 'Update a preference value of an app',
      tags: ['preferences'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Preference updated successfully',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '400': {
          description: 'Preference invalid',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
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
      },
    }),
    validator('param', z.object({ appId: z.string(), configKey: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator('json', z.object({ configValue: z.string().meta({ description: 'New value' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/provisioning_api/api/v1/config/users/:appId/:configKey',
    describeRoute({
      operationId: 'preferences-delete-preference',
      summary: 'Delete a preference for an app',
      tags: ['preferences'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Preference deleted successfully',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '400': {
          description: 'Preference invalid',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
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
      },
    }),
    validator('param', z.object({ appId: z.string(), configKey: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/provisioning_api/api/v1/config/users/:appId',
    describeRoute({
      operationId: 'preferences-set-multiple-preferences',
      summary: 'Update multiple preference values of an app',
      tags: ['preferences'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Preferences updated successfully',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '400': {
          description: 'Preference invalid',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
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
      },
    }),
    validator('param', z.object({ appId: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({
        configs: z
          .record(z.string(), z.string())
          .meta({ description: 'Key-value pairs of the preferences' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/provisioning_api/api/v1/config/users/:appId',
    describeRoute({
      operationId: 'preferences-delete-multiple-preference',
      summary: 'Delete multiple preferences for an app',
      tags: ['preferences'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Preferences deleted successfully',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '400': {
          description: 'Preference invalid',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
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
      },
    }),
    validator('param', z.object({ appId: z.string() })),
    validator(
      'query',
      z.object({
        'configKeys[]': z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
