import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
                type({ ocs: type({ meta: OCSMetaSchema, data: type({ apps: 'string[]' }) }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator('query', type({ 'filter?': "'enabled' | 'disabled' | null" })),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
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
                type({
                  ocs: type({
                    meta: OCSMetaSchema,
                    data: type({ '[string]': type(type({})).or('null') }),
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
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator('param', type({ app: 'string' })),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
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
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator('param', type({ app: 'string' })),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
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
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator('param', type({ app: 'string' })),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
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
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'string[]' }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator('param', type({ groupId: type('string').and(/^.+$/) })),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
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
                type({ ocs: type({ meta: OCSMetaSchema, data: type({ groups: 'string[]' }) }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'search?': 'string',
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ).or('null'),
        ),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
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
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'json',
      type({
        groupid: type('string').describe('ID of the group'),
        'displayname?': type('string').describe('Display name of the group'),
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
                type({ ocs: type({ meta: OCSMetaSchema, data: type({ users: 'string[]' }) }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator('param', type({ groupId: type('string').and(/^.+$/) })),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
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
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator('param', type({ groupId: type('string').and(/^.+$/) })),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'json',
      type({
        key: type('string').describe("Key to update, only 'displayname'"),
        value: type('string').describe('New value for the key'),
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
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator('param', type({ groupId: type('string').and(/^.+$/) })),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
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
                type({
                  ocs: type({
                    meta: OCSMetaSchema,
                    data: type({
                      users: type({
                        '[string]': type(UserDetailsSchema).or(type({ id: 'string' })),
                      }),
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
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'search?': 'string',
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ).or('null'),
        ),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'enabled?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).or('null'),
        ),
      }),
    ),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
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
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'string[]' }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator('param', type({ userId: 'string' })),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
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
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator('param', type({ userId: 'string' })),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('json', type({ groupid: type('string').describe('ID of the group') })),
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
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator('param', type({ userId: 'string' })),
    validator('query', type({ groupid: 'string' })),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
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
                type({ ocs: type({ meta: OCSMetaSchema, data: type({ data: 'string[]' }) }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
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
                type({ ocs: type({ meta: OCSMetaSchema, data: type({ data: 'string[]' }) }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '403': {
          description: 'App is not allowed',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    ocs: type({
                      meta: OCSMetaSchema,
                      data: type({ data: type({ message: 'string' }) }),
                    }),
                  }),
                ).or(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ app: 'string' })),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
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
                type({ ocs: type({ meta: OCSMetaSchema, data: type({ data: 'string' }) }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '403': {
          description: 'App is not allowed',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    ocs: type({
                      meta: OCSMetaSchema,
                      data: type({ data: type({ message: 'string' }) }),
                    }),
                  }),
                ).or(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ app: 'string', key: 'string' })),
    validator('query', type({ 'defaultValue?': 'string' })),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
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
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '400': {
          description: 'Value rejected',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  ocs: type({
                    meta: OCSMetaSchema,
                    data: type({ data: type({ message: 'string' }) }),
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
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '403': {
          description: 'App or key is not allowed',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  ocs: type({
                    meta: OCSMetaSchema,
                    data: type({ data: type({ message: 'string' }) }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ app: 'string', key: 'string' })),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('json', type({ value: type('string').describe('New value for the key') })),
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
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '400': {
          description: 'Deletion rejected',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  ocs: type({
                    meta: OCSMetaSchema,
                    data: type({ data: type({ message: 'string' }) }),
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
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '403': {
          description: 'App or key is not allowed',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    ocs: type({
                      meta: OCSMetaSchema,
                      data: type({ data: type({ message: 'string' }) }),
                    }),
                  }),
                ).or(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ app: 'string', key: 'string' })),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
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
                type({
                  ocs: type({
                    meta: OCSMetaSchema,
                    data: type({ groups: type(GroupDetailsSchema).array() }),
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
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'search?': 'string',
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ).or('null'),
        ),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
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
                type({ ocs: type({ meta: OCSMetaSchema, data: type({ users: 'string[]' }) }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '403': {
          description: 'Missing permissions to get users in the group',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '404': {
          description: 'Group not found',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator('param', type({ groupId: type('string').and(/^.+$/) })),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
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
                type({
                  ocs: type({
                    meta: OCSMetaSchema,
                    data: type({
                      users: type({
                        '[string]': type(UserDetailsSchema).or(type({ id: 'string' })),
                      }),
                      groups: type(UserDetailsGroupDisplaynameSchema).array(),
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
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator('param', type({ groupId: type('string').and(/^.+$/) })),
    validator(
      'query',
      type({
        'search?': 'string',
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ).or('null'),
        ),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'enabled?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).or('null'),
        ),
      }),
    ),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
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
                type({ ocs: type({ meta: OCSMetaSchema, data: type({ users: 'string[]' }) }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'search?': 'string',
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ).or('null'),
        ),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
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
                type({ ocs: type({ meta: OCSMetaSchema, data: type({ id: 'string' }) }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '403': {
          description: 'Missing permissions to make user subadmin',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'json',
      type({
        userid: type('string').describe('ID of the user'),
        'password?': type('string').describe('Password of the user'),
        'displayName?': type('string').describe('Display name of the user'),
        'email?': type('string').describe('Email of the user'),
        'groups?': type('string[]').describe('Groups of the user'),
        'subadmin?': type('string[]').describe('Groups where the user is subadmin'),
        'quota?': type('string').describe('Quota of the user'),
        'language?': type('string').describe('Language of the user'),
        'manager?': type('string | null').describe('Manager of the user'),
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
                type({
                  ocs: type({
                    meta: OCSMetaSchema,
                    data: type({
                      users: type({
                        '[string]': type(UserDetailsSchema).or(type({ id: 'string' })),
                      }),
                      groups: type(UserDetailsGroupDisplaynameSchema).array(),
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
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'search?': 'string',
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ).or('null'),
        ),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'enabled?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).or('null'),
        ),
      }),
    ),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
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
                type({
                  ocs: type({
                    meta: OCSMetaSchema,
                    data: type({
                      users: type({
                        '[string]': type(UserDetailsSchema).or(type({ id: 'string' })),
                      }),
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
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'search?': 'string',
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ).or('null'),
        ),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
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
                type({ ocs: type({ meta: OCSMetaSchema, data: type({ '[string]': 'string' }) }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid location',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'json',
      type({
        location: type('string').describe('Location of the phone number (for country code)'),
        search: type({ '[string]': 'string[]' }).describe('Phone numbers to search for'),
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
                type({ ocs: type({ meta: OCSMetaSchema, data: UserDetailsSchema }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator('param', type({ userId: 'string' })),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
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
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator('param', type({ userId: 'string' })),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'json',
      type({
        key: type('string').describe('Key that will be updated'),
        value: type('string').describe('New value for the key'),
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
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator('param', type({ userId: 'string' })),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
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
                type({ ocs: type({ meta: OCSMetaSchema, data: UserDetailsSchema }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '422': {
          description: 'One or more submitted fields failed validation',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  ocs: type({
                    meta: OCSMetaSchema,
                    data: type({ errors: type({ '[string]': 'string' }) }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ userId: 'string' })),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'json',
      type({
        'displayName?': type('string | null').describe('New display name (null = no change)'),
        'password?': type('string | null').describe('New password (null = no change)'),
        'email?': type('string | null').describe(
          "New primary email (null = no change, '' = clear)",
        ),
        'quota?': type('string | null').describe('New quota e.g. "5 GB" (null = no change)'),
        'language?': type('string | null').describe('Language code e.g. "de" (null = no change)'),
        'manager?': type('string | null').describe(
          "Manager user ID (null = no change, '' = clear)",
        ),
        'groups?': type('string[] | null').describe(
          'Group IDs to assign (null = no change, [] = remove all)',
        ),
        'subadminGroups?': type('string[] | null').describe(
          'Subadmin group IDs (null = no change, [] = remove all)',
        ),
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
                type({ ocs: type({ meta: OCSMetaSchema, data: UserDetailsSchema }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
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
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'string[]' }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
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
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'string[]' }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator('param', type({ userId: 'string' })),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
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
                type({ ocs: type({ meta: OCSMetaSchema, data: type({ apps: 'string[]' }) }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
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
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        userId: 'string',
        collectionName: type('string').and(/^(?!enable$|disable$)[a-zA-Z0-9_]*$/),
      }),
    ),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'json',
      type({
        key: type('string').describe('Key that will be updated'),
        value: type('string').describe('New value for the key'),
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
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator('param', type({ userId: 'string' })),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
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
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator('param', type({ userId: 'string' })),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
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
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator('param', type({ userId: 'string' })),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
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
                type({ ocs: type({ meta: OCSMetaSchema, data: type({ groups: 'string[]' }) }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator('param', type({ userId: 'string' })),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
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
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator('param', type({ userId: 'string' })),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('json', type({ 'groupid?': type('string').describe('ID of the group') })),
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
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator('param', type({ userId: 'string' })),
    validator('query', type({ groupid: 'string' })),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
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
                type({
                  ocs: type({
                    meta: OCSMetaSchema,
                    data: type({ groups: type(GroupDetailsSchema).array() }),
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
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator('param', type({ userId: 'string' })),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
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
                type({
                  ocs: type({
                    meta: OCSMetaSchema,
                    data: type({ groups: type(GroupDetailsSchema).array() }),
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
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator('param', type({ userId: 'string' })),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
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
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator('param', type({ userId: 'string' })),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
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
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '400': {
          description: 'Preference invalid',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator('param', type({ appId: 'string', configKey: 'string' })),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('json', type({ configValue: type('string').describe('New value') })),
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
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '400': {
          description: 'Preference invalid',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator('param', type({ appId: 'string', configKey: 'string' })),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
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
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '400': {
          description: 'Preference invalid',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator('param', type({ appId: 'string' })),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'json',
      type({
        configs: type({ '[string]': 'string' }).describe('Key-value pairs of the preferences'),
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
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '400': {
          description: 'Preference invalid',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator('param', type({ appId: 'string' })),
    validator(
      'query',
      type({
        'configKeys[]': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
