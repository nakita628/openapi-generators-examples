import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const apiHandler = new Hono()
  .post(
    '/api/auth',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  permissions: type({ cephfs: type('string[]').describe('') }).describe(
                    'List of permissions acquired',
                  ),
                  pwdExpirationDate: type('string').describe('Password expiration date'),
                  pwdUpdateRequired: type('boolean').describe('Is password update required?'),
                  sso: type('boolean').describe('Uses single sign on?'),
                  token: type('string').describe('Authentication Token'),
                  username: type('string').describe('Username'),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                type({
                  permissions: type({ cephfs: type('string[]').describe('') }).describe(
                    'List of permissions acquired',
                  ),
                  pwdExpirationDate: type('string').describe('Password expiration date'),
                  pwdUpdateRequired: type('boolean').describe('Is password update required?'),
                  sso: type('boolean').describe('Uses single sign on?'),
                  token: type('string').describe('Authentication Token'),
                  username: type('string').describe('Username'),
                }),
              ),
            },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      summary: 'Dashboard Authentication',
      tags: ['Auth'],
    }),
    validator(
      'json',
      type({
        password: type('string').describe('Password'),
        'ttl?': type('number.integer').describe('Token Time to Live (in hours)'),
        username: type('string').describe('Username'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/auth/check',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  permissions: type({ cephfs: type('string[]').describe('') }).describe(
                    'List of permissions acquired',
                  ),
                  pwdUpdateRequired: type('boolean').describe('Is password update required?'),
                  sso: type('boolean').describe('Uses single sign on?'),
                  username: type('string').describe('Username'),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                type({
                  permissions: type({ cephfs: type('string[]').describe('') }).describe(
                    'List of permissions acquired',
                  ),
                  pwdUpdateRequired: type('boolean').describe('Is password update required?'),
                  sso: type('boolean').describe('Uses single sign on?'),
                  username: type('string').describe('Username'),
                }),
              ),
            },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      summary: 'Check token Authentication',
      tags: ['Auth'],
    }),
    validator('query', type({ token: 'string' })),
    validator('json', type({ token: type('string').describe('Authentication Token') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/auth/logout',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      tags: ['Auth'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/block/image',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'pool_name?': type('string').describe('pool name'),
                    'value?': type('string[]').describe(''),
                  }),
                ).array(),
              ),
            },
            'application/vnd.ceph.api.v2.0+json': {
              schema: resolver(
                type(
                  type({
                    'pool_name?': type('string').describe('pool name'),
                    'value?': type('string[]').describe(''),
                  }),
                ).array(),
              ),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Display Rbd Images',
      tags: ['Rbd'],
    }),
    validator(
      'query',
      type({
        'pool_name?': 'string',
        'namespace?': 'string',
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
        'sort?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/image',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Rbd'],
    }),
    validator(
      'json',
      type({
        'configuration?': 'string',
        'data_pool?': 'string',
        'features?': 'string',
        'metadata?': 'string',
        'mirror_mode?': 'string',
        name: 'string',
        'namespace?': 'string',
        'obj_size?': 'number.integer',
        pool_name: 'string',
        'schedule_interval?': 'string',
        size: 'number.integer',
        'stripe_count?': 'number.integer',
        'stripe_unit?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/block/image/clone_format_version',
    describeRoute({
      description: 'Return the RBD clone format version.\n        ',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Rbd'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/block/image/default_features',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Rbd'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/block/image/trash',
    describeRoute({
      description: 'List all entries from trash.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'pool_name?': type('string').describe('pool name'),
                    'status?': type('number.integer').describe(''),
                    'value?': type('string[]').describe(''),
                  }),
                ).array(),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                type(
                  type({
                    'pool_name?': type('string').describe('pool name'),
                    'status?': type('number.integer').describe(''),
                    'value?': type('string[]').describe(''),
                  }),
                ).array(),
              ),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Get RBD Trash Details by pool name',
      tags: ['RbdTrash'],
    }),
    validator('query', type({ 'pool_name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/image/trash/purge',
    describeRoute({
      description: 'Remove all expired images from trash.',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RbdTrash'],
    }),
    validator('query', type({ 'pool_name?': 'string' })),
    validator('json', type({ 'pool_name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/block/image/trash/:image_id_spec',
    describeRoute({
      description:
        'Delete an image from trash.\n        If image deferment time has not expired you can not removed it unless use force.\n        But an actively in-use by clones or has snapshots can not be removed.\n        ',
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource deleted.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RbdTrash'],
    }),
    validator('param', type({ image_id_spec: 'string' })),
    validator(
      'query',
      type({
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/image/trash/:image_id_spec/restore',
    describeRoute({
      description: 'Restore an image from trash.',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RbdTrash'],
    }),
    validator('param', type({ image_id_spec: 'string' })),
    validator('json', type({ new_image_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/block/image/:image_spec',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'pool_name?': type('string').describe('pool name'),
                    'value?': type('string[]').describe(''),
                  }),
                ).array(),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                type(
                  type({
                    'pool_name?': type('string').describe('pool name'),
                    'value?': type('string[]').describe(''),
                  }),
                ).array(),
              ),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Get Rbd Image Info',
      tags: ['Rbd'],
    }),
    validator('param', type({ image_spec: 'string' })),
    validator(
      'query',
      type({
        'omit_usage?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/block/image/:image_spec',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Rbd'],
    }),
    validator('param', type({ image_spec: 'string' })),
    validator(
      'json',
      type({
        'configuration?': 'string',
        'enable_mirror?': 'string',
        'features?': 'string',
        'force?': 'boolean',
        'image_mirror_mode?': 'string',
        'metadata?': 'string',
        'mirror_mode?': 'string',
        'name?': 'string',
        'primary?': 'string',
        'remove_scheduling?': 'boolean',
        'resync?': 'boolean',
        'schedule_interval?': 'string',
        'schedule_level?': 'string',
        'size?': 'number.integer',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/block/image/:image_spec',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource deleted.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Rbd'],
    }),
    validator('param', type({ image_spec: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/image/:image_spec/copy',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Rbd'],
    }),
    validator('param', type({ image_spec: 'string' })),
    validator(
      'json',
      type({
        'configuration?': 'string',
        'data_pool?': 'string',
        dest_image_name: 'string',
        dest_namespace: 'string',
        dest_pool_name: 'string',
        'features?': 'string',
        'metadata?': 'string',
        'obj_size?': 'number.integer',
        'snapshot_name?': 'string',
        'stripe_count?': 'number.integer',
        'stripe_unit?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/image/:image_spec/flatten',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Rbd'],
    }),
    validator('param', type({ image_spec: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/image/:image_spec/move_trash',
    describeRoute({
      description:
        'Move an image to the trash.\n        Images, even ones actively in-use by clones,\n        can be moved to the trash and deleted at a later time.\n        ',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Rbd'],
    }),
    validator('param', type({ image_spec: 'string' })),
    validator('json', type({ 'delay?': 'number.integer' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/image/:image_spec/snap',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RbdSnapshot'],
    }),
    validator('param', type({ image_spec: 'string' })),
    validator('json', type({ mirrorImageSnapshot: 'string', snapshot_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/block/image/:image_spec/snap/:snapshot_name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RbdSnapshot'],
    }),
    validator('param', type({ image_spec: 'string', snapshot_name: 'string' })),
    validator('json', type({ 'is_protected?': 'boolean', 'new_snap_name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/block/image/:image_spec/snap/:snapshot_name',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource deleted.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RbdSnapshot'],
    }),
    validator('param', type({ image_spec: 'string', snapshot_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/image/:image_spec/snap/:snapshot_name/clone',
    describeRoute({
      description: '\n        Clones a snapshot to an image\n        ',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RbdSnapshot'],
    }),
    validator('param', type({ image_spec: 'string', snapshot_name: 'string' })),
    validator(
      'json',
      type({
        child_image_name: 'string',
        'child_namespace?': 'string',
        child_pool_name: 'string',
        'clone_by_snap_id?': 'boolean',
        'configuration?': 'string',
        'data_pool?': 'string',
        'features?': 'string',
        'metadata?': 'string',
        'obj_size?': 'number.integer',
        'stripe_count?': 'number.integer',
        'stripe_unit?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/image/:image_spec/snap/:snapshot_name/rollback',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RbdSnapshot'],
    }),
    validator('param', type({ image_spec: 'string', snapshot_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/block/mirroring/pool/:pool_name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type({ mirror_mode: type('string').describe('Mirror Mode') })),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(type({ mirror_mode: type('string').describe('Mirror Mode') })),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Display Rbd Mirroring Summary',
      tags: ['RbdMirroringPoolMode'],
    }),
    validator('param', type({ pool_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/block/mirroring/pool/:pool_name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RbdMirroringPoolMode'],
    }),
    validator('param', type({ pool_name: 'string' })),
    validator('json', type({ 'mirror_mode?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/mirroring/pool/:pool_name/bootstrap/peer',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RbdMirroringPoolBootstrap'],
    }),
    validator('param', type({ pool_name: 'string' })),
    validator('json', type({ direction: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/mirroring/pool/:pool_name/bootstrap/token',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RbdMirroringPoolBootstrap'],
    }),
    validator('param', type({ pool_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/block/mirroring/pool/:pool_name/peer',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RbdMirroringPoolPeer'],
    }),
    validator('param', type({ pool_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/mirroring/pool/:pool_name/peer',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RbdMirroringPoolPeer'],
    }),
    validator('param', type({ pool_name: 'string' })),
    validator(
      'json',
      type({
        client_id: 'string',
        cluster_name: 'string',
        'key?': 'string',
        'mon_host?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/block/mirroring/pool/:pool_name/peer/:peer_uuid',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RbdMirroringPoolPeer'],
    }),
    validator('param', type({ pool_name: 'string', peer_uuid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/block/mirroring/pool/:pool_name/peer/:peer_uuid',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RbdMirroringPoolPeer'],
    }),
    validator('param', type({ pool_name: 'string', peer_uuid: 'string' })),
    validator(
      'json',
      type({
        'client_id?': 'string',
        'cluster_name?': 'string',
        'key?': 'string',
        'mon_host?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/block/mirroring/pool/:pool_name/peer/:peer_uuid',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource deleted.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RbdMirroringPoolPeer'],
    }),
    validator('param', type({ pool_name: 'string', peer_uuid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/block/mirroring/site_name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type({ site_name: type('string').describe('Site Name') })),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(type({ site_name: type('string').describe('Site Name') })),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Display Rbd Mirroring sitename',
      tags: ['RbdMirroring'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/block/mirroring/site_name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RbdMirroring'],
    }),
    validator('json', type({ site_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/block/mirroring/summary',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  content_data: type({
                    daemons: type('string[]').describe(''),
                    image_error: type('string[]').describe(''),
                    image_ready: type('string[]').describe(''),
                    image_syncing: type('string[]').describe(''),
                    pools: type(
                      type({
                        health: type('string').describe('pool health'),
                        health_color: type('string').describe(''),
                        mirror_mode: type('string').describe('status'),
                        name: type('string').describe('Pool name'),
                        peer_uuids: type('string[]').describe(''),
                      }),
                    )
                      .array()
                      .describe('Pools'),
                  }).describe(''),
                  site_name: type('string').describe('site name'),
                  status: type('number.integer').describe(''),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                type({
                  content_data: type({
                    daemons: type('string[]').describe(''),
                    image_error: type('string[]').describe(''),
                    image_ready: type('string[]').describe(''),
                    image_syncing: type('string[]').describe(''),
                    pools: type(
                      type({
                        health: type('string').describe('pool health'),
                        health_color: type('string').describe(''),
                        mirror_mode: type('string').describe('status'),
                        name: type('string').describe('Pool name'),
                        peer_uuids: type('string[]').describe(''),
                      }),
                    )
                      .array()
                      .describe('Pools'),
                  }).describe(''),
                  site_name: type('string').describe('site name'),
                  status: type('number.integer').describe(''),
                }),
              ),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Display Rbd Mirroring Summary',
      tags: ['RbdMirroringSummary'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/block/mirroring/:pool_name/:image_name/summary',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RbdMirroringSummary'],
    }),
    validator('param', type({ pool_name: 'string', image_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/block/pool/:pool_name/group',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'group?': type('string').describe('group name'),
                    'num_images?': type('number.integer').describe(''),
                  }),
                ).array(),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                type(
                  type({
                    'group?': type('string').describe('group name'),
                    'num_images?': type('number.integer').describe(''),
                  }),
                ).array(),
              ),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'List all RBD groups in a pool',
      tags: ['RbdGroup'],
    }),
    validator('param', type({ pool_name: 'string' })),
    validator('query', type({ 'namespace?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/pool/:pool_name/group',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Create a new RBD group in the specified pool',
      tags: ['RbdGroup'],
    }),
    validator('param', type({ pool_name: 'string' })),
    validator(
      'json',
      type({
        name: type('string').describe('Name for the new group'),
        'namespace?': type('string').describe(
          'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/block/pool/:pool_name/group/:group_name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  images: type(type({}))
                    .array()
                    .describe('List of images in the group with their pool, namespace, and name'),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                type({
                  images: type(type({}))
                    .array()
                    .describe('List of images in the group with their pool, namespace, and name'),
                }),
              ),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Get details of a specific RBD group including its member images',
      tags: ['RbdGroup'],
    }),
    validator('param', type({ pool_name: 'string', group_name: 'string' })),
    validator('query', type({ 'namespace?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/block/pool/:pool_name/group/:group_name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Rename an existing RBD group',
      tags: ['RbdGroup'],
    }),
    validator('param', type({ pool_name: 'string', group_name: 'string' })),
    validator(
      'json',
      type({
        'namespace?': type('string').describe(
          'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
        ),
        new_name: type('string').describe('New name for the group'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/block/pool/:pool_name/group/:group_name',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource deleted.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Delete an RBD group. All images must be removed from the group first.',
      tags: ['RbdGroup'],
    }),
    validator('param', type({ pool_name: 'string', group_name: 'string' })),
    validator('query', type({ 'namespace?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/pool/:pool_name/group/:group_name/image',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Add an RBD image to a group. The image must be in the same pool and namespace.',
      tags: ['RbdGroup'],
    }),
    validator('param', type({ pool_name: 'string', group_name: 'string' })),
    validator(
      'json',
      type({
        image_name: type('string').describe('Name of the image to add to the group'),
        'namespace?': type('string').describe(
          'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/block/pool/:pool_name/group/:group_name/image',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource deleted.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Remove an RBD image from a group. The image itself is not deleted.',
      tags: ['RbdGroup'],
    }),
    validator('param', type({ pool_name: 'string', group_name: 'string' })),
    validator('query', type({ image_name: 'string', 'namespace?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/block/pool/:pool_name/group/:group_name/snap',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'id?': type('string').describe('snapshot id'),
                    'name?': type('string').describe('snapshot name'),
                    'namespace_type?': type('number.integer').describe('namespace type'),
                    'state?': type('number.integer').describe('snapshot state'),
                  }),
                ).array(),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                type(
                  type({
                    'id?': type('string').describe('snapshot id'),
                    'name?': type('string').describe('snapshot name'),
                    'namespace_type?': type('number.integer').describe('namespace type'),
                    'state?': type('number.integer').describe('snapshot state'),
                  }),
                ).array(),
              ),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'List all snapshots of an RBD group',
      tags: ['RbdGroupSnapshot'],
    }),
    validator('param', type({ pool_name: 'string', group_name: 'string' })),
    validator('query', type({ 'namespace?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/pool/:pool_name/group/:group_name/snap',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Create a crash-consistent snapshot of all images in the group',
      tags: ['RbdGroupSnapshot'],
    }),
    validator('param', type({ pool_name: 'string', group_name: 'string' })),
    validator(
      'json',
      type({
        'flags?': type('number.integer').describe('Snapshot creation flags (optional)'),
        'namespace?': type('string').describe(
          'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
        ),
        snapshot_name: type('string').describe('Name for the new snapshot'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/block/pool/:pool_name/group/:group_name/snap/:snapshot_name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  id: type('string').describe('snapshot id'),
                  image_snap_name: type('string').describe('image snapshot name'),
                  image_snaps: type(type({})).array().describe('image snapshots'),
                  name: type('string').describe('snapshot name'),
                  namespace_type: type('number.integer').describe('namespace type'),
                  state: type('number.integer').describe('snapshot state'),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                type({
                  id: type('string').describe('snapshot id'),
                  image_snap_name: type('string').describe('image snapshot name'),
                  image_snaps: type(type({})).array().describe('image snapshots'),
                  name: type('string').describe('snapshot name'),
                  namespace_type: type('number.integer').describe('namespace type'),
                  state: type('number.integer').describe('snapshot state'),
                }),
              ),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Get detailed information about a specific group snapshot',
      tags: ['RbdGroupSnapshot'],
    }),
    validator(
      'param',
      type({ pool_name: 'string', group_name: 'string', snapshot_name: 'string' }),
    ),
    validator('query', type({ 'namespace?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/block/pool/:pool_name/group/:group_name/snap/:snapshot_name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Rename a group snapshot',
      tags: ['RbdGroupSnapshot'],
    }),
    validator(
      'param',
      type({ pool_name: 'string', group_name: 'string', snapshot_name: 'string' }),
    ),
    validator(
      'json',
      type({
        'namespace?': type('string').describe(
          'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
        ),
        'new_snap_name?': type('string').describe('New name for the snapshot'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/block/pool/:pool_name/group/:group_name/snap/:snapshot_name',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource deleted.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Delete a group snapshot. This removes the snapshot for all images in the group.',
      tags: ['RbdGroupSnapshot'],
    }),
    validator(
      'param',
      type({ pool_name: 'string', group_name: 'string', snapshot_name: 'string' }),
    ),
    validator('query', type({ 'namespace?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/pool/:pool_name/group/:group_name/snap/:snapshot_name/rollback',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Rollback all images in the group to their state at the time of the snapshot',
      tags: ['RbdGroupSnapshot'],
    }),
    validator(
      'param',
      type({ pool_name: 'string', group_name: 'string', snapshot_name: 'string' }),
    ),
    validator(
      'json',
      type({
        'namespace?': type('string').describe(
          'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/block/pool/:pool_name/namespace',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RbdNamespace'],
    }),
    validator('param', type({ pool_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/pool/:pool_name/namespace',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RbdNamespace'],
    }),
    validator('param', type({ pool_name: 'string' })),
    validator('json', type({ namespace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/block/pool/:pool_name/namespace/:namespace',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource deleted.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RbdNamespace'],
    }),
    validator('param', type({ pool_name: 'string', namespace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Cephfs'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Cephfs'],
    }),
    validator(
      'json',
      type({
        'data_pool?': 'string',
        'metadata_pool?': 'string',
        name: 'string',
        service_spec: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cephfs/auth',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Set Ceph authentication capabilities for the specified user ID in the given path',
      tags: ['Cephfs'],
    }),
    validator(
      'json',
      type({
        caps: type('string').describe('Path and given capabilities'),
        client_id: type('string').describe('Cephx user ID'),
        fs_name: type('string').describe('File system name'),
        root_squash: type('string').describe('File System Identifier'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/mirror',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Create bootstrap peer',
      tags: ['CephfsMirror'],
    }),
    validator(
      'json',
      type({
        fs_name: type('string').describe('File system name'),
        token: type('string').describe('Bootstrap token'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/mirror/daemon/status',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'daemon_id?': type('number.integer').describe('Daemon ID'),
                    'filesystems?': type(
                      type({
                        directory_count: type('number.integer').describe('Directory count'),
                        filesystem_id: type('number.integer').describe('Filesystem ID'),
                        name: type('string').describe('Filesystem name'),
                        peers: type(
                          type({
                            remote: type({
                              client_name: type('string').describe('Ceph client name'),
                              cluster_name: type('string').describe('Remote site name'),
                              fs_name: type('string').describe('Remote filesystem name'),
                            }).describe('Remote peer information'),
                            stats: type({
                              failure_count:
                                type('number.integer').describe('Number of sync failures'),
                              recovery_count: type('number.integer').describe(
                                'Number of peer recoveries',
                              ),
                            }).describe('Peer statistics'),
                            uuid: type('string').describe('Peer UUID'),
                          }),
                        )
                          .array()
                          .describe('List of peer objects'),
                      }),
                    )
                      .array()
                      .describe('List of filesystems on daemon'),
                  }),
                ).array(),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                type(
                  type({
                    'daemon_id?': type('number.integer').describe('Daemon ID'),
                    'filesystems?': type(
                      type({
                        directory_count: type('number.integer').describe('Directory count'),
                        filesystem_id: type('number.integer').describe('Filesystem ID'),
                        name: type('string').describe('Filesystem name'),
                        peers: type(
                          type({
                            remote: type({
                              client_name: type('string').describe('Ceph client name'),
                              cluster_name: type('string').describe('Remote site name'),
                              fs_name: type('string').describe('Remote filesystem name'),
                            }).describe('Remote peer information'),
                            stats: type({
                              failure_count:
                                type('number.integer').describe('Number of sync failures'),
                              recovery_count: type('number.integer').describe(
                                'Number of peer recoveries',
                              ),
                            }).describe('Peer statistics'),
                            uuid: type('string').describe('Peer UUID'),
                          }),
                        )
                          .array()
                          .describe('List of peer objects'),
                      }),
                    )
                      .array()
                      .describe('List of filesystems on daemon'),
                  }),
                ).array(),
              ),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Get mirror daemon and peers information',
      tags: ['CephfsMirror'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/mirror/directory',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Add a directory path for snapshot mirroring',
      tags: ['CephfsMirror'],
    }),
    validator(
      'json',
      type({
        fs_name: type('string').describe('File system name'),
        path: type('string').describe('Directory path to mirror'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/mirror/directory',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource deleted.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Remove a directory path from snapshot mirroring',
      tags: ['CephfsMirror'],
    }),
    validator('query', type({ fs_name: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/mirror/directory/:fs_name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'List snapshot mirrored directories',
      tags: ['CephfsMirror'],
    }),
    validator('param', type({ fs_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/mirror/disable',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Disable mirroring for a filesystem',
      tags: ['CephfsMirror'],
    }),
    validator('json', type({ fs_name: type('string').describe('File system name') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/mirror/enable',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Enable mirroring for a filesystem',
      tags: ['CephfsMirror'],
    }),
    validator('json', type({ fs_name: type('string').describe('File system name') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/mirror/token',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Create bootstrap token',
      tags: ['CephfsMirror'],
    }),
    validator(
      'json',
      type({
        client_name: type('string').describe("Client entity's name"),
        fs_name: type('string').describe('File system name'),
        site_name: type('string').describe('Site name'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/mirror/:fs_name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'uuid?': type({
                      client_name: type('string').describe('Ceph client name'),
                      fs_name: type('string').describe('File system name'),
                      site_name: type('string').describe('Remote site name'),
                    }).describe('Peer ID'),
                  }),
                ).array(),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                type(
                  type({
                    'uuid?': type({
                      client_name: type('string').describe('Ceph client name'),
                      fs_name: type('string').describe('File system name'),
                      site_name: type('string').describe('Remote site name'),
                    }).describe('Peer ID'),
                  }),
                ).array(),
              ),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Get peers',
      tags: ['CephfsMirror'],
    }),
    validator('param', type({ fs_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/mirror/:fs_name/checkpoint',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  checkpoints: type(
                    type({
                      created_at: type('string').describe('Checkpoint creation time'),
                      error_msg: type('string').describe('Checkpoint error message'),
                      snap_id: type('number.integer').describe('Snapshot ID'),
                      snap_name: type('string').describe('Snapshot name'),
                      status: type('string').describe('Checkpoint status'),
                      updated_at: type('string').describe('Checkpoint last update time'),
                    }),
                  )
                    .array()
                    .describe('Checkpoints for the directory'),
                  dir_root: type('string').describe('Mirrored directory path'),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                type({
                  checkpoints: type(
                    type({
                      created_at: type('string').describe('Checkpoint creation time'),
                      error_msg: type('string').describe('Checkpoint error message'),
                      snap_id: type('number.integer').describe('Snapshot ID'),
                      snap_name: type('string').describe('Snapshot name'),
                      status: type('string').describe('Checkpoint status'),
                      updated_at: type('string').describe('Checkpoint last update time'),
                    }),
                  )
                    .array()
                    .describe('Checkpoints for the directory'),
                  dir_root: type('string').describe('Mirrored directory path'),
                }),
              ),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'List checkpoints for a mirrored directory',
      tags: ['CephfsMirror'],
    }),
    validator('param', type({ fs_name: 'string' })),
    validator('query', type({ path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/mirror/:fs_name/checkpoint',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Add a checkpoint for a snapshot',
      tags: ['CephfsMirror'],
    }),
    validator('param', type({ fs_name: 'string' })),
    validator(
      'json',
      type({
        path: type('string').describe('Mirrored directory path'),
        snap_name: type('string').describe('Snapshot name'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/mirror/:fs_name/checkpoint',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource deleted.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Remove a checkpoint from a snapshot',
      tags: ['CephfsMirror'],
    }),
    validator('param', type({ fs_name: 'string' })),
    validator('query', type({ path: 'string', snap_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/mirror/:fs_name/checkpoint/now',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Create a checkpoint on the latest snapshot',
      tags: ['CephfsMirror'],
    }),
    validator('param', type({ fs_name: 'string' })),
    validator('json', type({ path: type('string').describe('Mirrored directory path') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/mirror/:fs_name/status',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  metrics: type({
                    '/dir_path': type({
                      peer: type({
                        peer_uuid: type({
                          current_syncing_snap: type({
                            avg_read_throughput_bytes:
                              type('string').describe('Average read throughput'),
                            avg_write_throughput_bytes: type('string').describe(
                              'Average write throughput',
                            ),
                            bytes: type({
                              sync_bytes: type('string').describe('Bytes synced so far'),
                              sync_percent: type('string').describe('Sync completion percentage'),
                              total_bytes: type('string').describe('Total bytes to sync'),
                            }).describe('Byte sync progress'),
                            crawl: type({
                              duration: type('string').describe('Phase duration'),
                              state: type('string').describe(
                                'Phase state, e.g. completed, in-progress, or waiting',
                              ),
                            }).describe('Directory crawl progress'),
                            datasync_queue_wait: type({
                              duration: type('string').describe('Phase duration'),
                              state: type('string').describe(
                                'Phase state, e.g. completed, in-progress, or waiting',
                              ),
                            }).describe('Data sync queue wait progress'),
                            eta: type('string').describe(
                              'Estimated time remaining for the current sync',
                            ),
                            files: type({
                              sync_files: type('string').describe('Files synced so far'),
                              sync_percent: type('string').describe('Sync completion percentage'),
                              total_files: type('string').describe('Total files to sync'),
                            }).describe('File sync progress'),
                            id: type('number.integer').describe('Snapshot ID'),
                            name: type('string').describe('Snapshot name'),
                            'sync-mode': type('string').describe(
                              'Snapshot sync mode: full or delta',
                            ),
                          }).describe('Snapshot currently being synchronized'),
                          failure_reason: type('string').describe(
                            'Last sync failure reason when state is failed',
                          ),
                          last_synced_snap: type({
                            crawl_duration: type('string').describe('Time taken to scan directory'),
                            datasync_queue_wait_duration:
                              type('string').describe('Time in data sync queue'),
                            id: type('number.integer').describe('Snapshot ID'),
                            name: type('string').describe('Snapshot name'),
                            sync_bytes: type('string').describe('Bytes synced for the snapshot'),
                            sync_duration: type('string').describe('Snapshot sync duration'),
                            sync_files: type('number.integer').describe(
                              'Number of files synced for the snapshot',
                            ),
                            sync_time_stamp: type('string').describe(
                              'Wall-clock time when the snapshot sync finished',
                            ),
                          }).describe('Last successfully synchronized snapshot'),
                          metrics_updated_at: type('number').describe(
                            'Wall-clock time when metrics were last updated',
                          ),
                          snaps_deleted: type('number.integer').describe(
                            'Total number of snapshots deleted on the peer',
                          ),
                          snaps_renamed: type('number.integer').describe(
                            'Total number of snapshots renamed on the peer',
                          ),
                          snaps_synced: type('number.integer').describe(
                            'Total number of snapshots synchronized',
                          ),
                          state: type('string').describe(
                            'Mirror sync state: idle, syncing, stale, or failed',
                          ),
                        }).describe('Sync statistics keyed by peer UUID'),
                      }).describe('Peer sync statistics for the mirrored directory'),
                    }).describe('Mirror directory metrics keyed by absolute path'),
                  }).describe('Snapshot mirror sync metrics grouped by mirrored directory path'),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                type({
                  metrics: type({
                    '/dir_path': type({
                      peer: type({
                        peer_uuid: type({
                          current_syncing_snap: type({
                            avg_read_throughput_bytes:
                              type('string').describe('Average read throughput'),
                            avg_write_throughput_bytes: type('string').describe(
                              'Average write throughput',
                            ),
                            bytes: type({
                              sync_bytes: type('string').describe('Bytes synced so far'),
                              sync_percent: type('string').describe('Sync completion percentage'),
                              total_bytes: type('string').describe('Total bytes to sync'),
                            }).describe('Byte sync progress'),
                            crawl: type({
                              duration: type('string').describe('Phase duration'),
                              state: type('string').describe(
                                'Phase state, e.g. completed, in-progress, or waiting',
                              ),
                            }).describe('Directory crawl progress'),
                            datasync_queue_wait: type({
                              duration: type('string').describe('Phase duration'),
                              state: type('string').describe(
                                'Phase state, e.g. completed, in-progress, or waiting',
                              ),
                            }).describe('Data sync queue wait progress'),
                            eta: type('string').describe(
                              'Estimated time remaining for the current sync',
                            ),
                            files: type({
                              sync_files: type('string').describe('Files synced so far'),
                              sync_percent: type('string').describe('Sync completion percentage'),
                              total_files: type('string').describe('Total files to sync'),
                            }).describe('File sync progress'),
                            id: type('number.integer').describe('Snapshot ID'),
                            name: type('string').describe('Snapshot name'),
                            'sync-mode': type('string').describe(
                              'Snapshot sync mode: full or delta',
                            ),
                          }).describe('Snapshot currently being synchronized'),
                          failure_reason: type('string').describe(
                            'Last sync failure reason when state is failed',
                          ),
                          last_synced_snap: type({
                            crawl_duration: type('string').describe('Time taken to scan directory'),
                            datasync_queue_wait_duration:
                              type('string').describe('Time in data sync queue'),
                            id: type('number.integer').describe('Snapshot ID'),
                            name: type('string').describe('Snapshot name'),
                            sync_bytes: type('string').describe('Bytes synced for the snapshot'),
                            sync_duration: type('string').describe('Snapshot sync duration'),
                            sync_files: type('number.integer').describe(
                              'Number of files synced for the snapshot',
                            ),
                            sync_time_stamp: type('string').describe(
                              'Wall-clock time when the snapshot sync finished',
                            ),
                          }).describe('Last successfully synchronized snapshot'),
                          metrics_updated_at: type('number').describe(
                            'Wall-clock time when metrics were last updated',
                          ),
                          snaps_deleted: type('number.integer').describe(
                            'Total number of snapshots deleted on the peer',
                          ),
                          snaps_renamed: type('number.integer').describe(
                            'Total number of snapshots renamed on the peer',
                          ),
                          snaps_synced: type('number.integer').describe(
                            'Total number of snapshots synchronized',
                          ),
                          state: type('string').describe(
                            'Mirror sync state: idle, syncing, stale, or failed',
                          ),
                        }).describe('Sync statistics keyed by peer UUID'),
                      }).describe('Peer sync statistics for the mirrored directory'),
                    }).describe('Mirror directory metrics keyed by absolute path'),
                  }).describe('Snapshot mirror sync metrics grouped by mirrored directory path'),
                }),
              ),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Get snapshot mirror sync metrics',
      tags: ['CephfsMirror'],
    }),
    validator('param', type({ fs_name: 'string' })),
    validator('query', type({ 'path?': 'string', 'peer_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/mirror/:fs_name/:peer_uuid',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource deleted.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Delete peer',
      tags: ['CephfsMirror'],
    }),
    validator('param', type({ fs_name: 'string', peer_uuid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/remove/:name',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource deleted.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Remove CephFS Volume',
      tags: ['Cephfs'],
    }),
    validator('param', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cephfs/rename',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Rename CephFS Volume',
      tags: ['Cephfs'],
    }),
    validator(
      'json',
      type({
        name: type('string').describe('Existing FS Name'),
        new_name: type('string').describe('New FS Name'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/snapshot/schedule',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['CephFSSnapshotSchedule'],
    }),
    validator(
      'json',
      type({
        fs: 'string',
        'group?': 'string',
        path: 'string',
        'retention_policy?': 'string',
        snap_schedule: 'string',
        start: 'string',
        'subvol?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/snapshot/schedule/:fs',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['CephFSSnapshotSchedule'],
    }),
    validator('param', type({ fs: 'string' })),
    validator(
      'query',
      type({
        'path?': 'string',
        'recursive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cephfs/snapshot/schedule/:fs/:path',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['CephFSSnapshotSchedule'],
    }),
    validator('param', type({ fs: 'string', path: 'string' })),
    validator(
      'json',
      type({
        'group?': 'string',
        'retention_to_add?': 'string',
        'retention_to_remove?': 'string',
        'subvol?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/snapshot/schedule/:fs/:path/activate',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['CephFSSnapshotSchedule'],
    }),
    validator('param', type({ fs: 'string', path: 'string' })),
    validator(
      'json',
      type({ 'group?': 'string', schedule: 'string', start: 'string', 'subvol?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/snapshot/schedule/:fs/:path/deactivate',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['CephFSSnapshotSchedule'],
    }),
    validator('param', type({ fs: 'string', path: 'string' })),
    validator(
      'json',
      type({ 'group?': 'string', schedule: 'string', start: 'string', 'subvol?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/snapshot/schedule/:fs/:path/delete_snapshot',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource deleted.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['CephFSSnapshotSchedule'],
    }),
    validator('param', type({ fs: 'string', path: 'string' })),
    validator(
      'query',
      type({
        schedule: 'string',
        start: 'string',
        'retention_policy?': 'string',
        'subvol?': 'string',
        'group?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/subvolume',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['CephFSSubvolume'],
    }),
    validator('json', type({ subvol_name: 'string', vol_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/subvolume/group',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['CephfsSubvolumeGroup'],
    }),
    validator('json', type({ group_name: 'string', vol_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/subvolume/group/:vol_name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['CephfsSubvolumeGroup'],
    }),
    validator('param', type({ vol_name: 'string' })),
    validator(
      'query',
      type({
        'info?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cephfs/subvolume/group/:vol_name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['CephfsSubvolumeGroup'],
    }),
    validator('param', type({ vol_name: 'string' })),
    validator('json', type({ group_name: 'string', size: 'number.integer' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/subvolume/group/:vol_name',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource deleted.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['CephfsSubvolumeGroup'],
    }),
    validator('param', type({ vol_name: 'string' })),
    validator('query', type({ group_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/subvolume/group/:vol_name/info',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['CephfsSubvolumeGroup'],
    }),
    validator('param', type({ vol_name: 'string' })),
    validator('query', type({ group_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/subvolume/snapshot',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['CephfsSubvolumeSnapshot'],
    }),
    validator(
      'json',
      type({
        'group_name?': 'string',
        snap_name: 'string',
        subvol_name: 'string',
        vol_name: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/subvolume/snapshot/clone',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Create a clone of a subvolume snapshot',
      tags: ['CephfsSnapshotClone'],
    }),
    validator(
      'json',
      type({
        clone_name: 'string',
        'group_name?': 'string',
        snap_name: 'string',
        subvol_name: 'string',
        'target_group_name?': 'string',
        vol_name: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/subvolume/snapshot/:vol_name/:subvol_name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['CephfsSubvolumeSnapshot'],
    }),
    validator('param', type({ vol_name: 'string', subvol_name: 'string' })),
    validator(
      'query',
      type({
        'group_name?': 'string',
        'info?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/subvolume/snapshot/:vol_name/:subvol_name',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource deleted.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['CephfsSubvolumeSnapshot'],
    }),
    validator('param', type({ vol_name: 'string', subvol_name: 'string' })),
    validator(
      'query',
      type({
        snap_name: 'string',
        'group_name?': 'string',
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/subvolume/snapshot/:vol_name/:subvol_name/info',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['CephfsSubvolumeSnapshot'],
    }),
    validator('param', type({ vol_name: 'string', subvol_name: 'string' })),
    validator('query', type({ snap_name: 'string', 'group_name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/subvolume/:vol_name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['CephFSSubvolume'],
    }),
    validator('param', type({ vol_name: 'string' })),
    validator(
      'query',
      type({
        'group_name?': 'string',
        'info?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cephfs/subvolume/:vol_name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['CephFSSubvolume'],
    }),
    validator('param', type({ vol_name: 'string' })),
    validator(
      'json',
      type({ 'group_name?': 'string', size: 'number.integer', subvol_name: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/subvolume/:vol_name',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource deleted.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['CephFSSubvolume'],
    }),
    validator('param', type({ vol_name: 'string' })),
    validator(
      'query',
      type({
        subvol_name: 'string',
        'group_name?': 'string',
        'retain_snapshots?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/subvolume/:vol_name/exists',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['CephFSSubvolume'],
    }),
    validator('param', type({ vol_name: 'string' })),
    validator('query', type({ 'group_name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/subvolume/:vol_name/info',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['CephFSSubvolume'],
    }),
    validator('param', type({ vol_name: 'string' })),
    validator('query', type({ subvol_name: 'string', 'group_name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/subvolume/:vol_name/snapshot-visibility',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['CephFSSubvolume'],
    }),
    validator('param', type({ vol_name: 'string' })),
    validator('query', type({ subvol_name: 'string', 'group_name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cephfs/subvolume/:vol_name/snapshot-visibility',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['CephFSSubvolume'],
    }),
    validator('param', type({ vol_name: 'string' })),
    validator('json', type({ 'group_name?': 'string', subvol_name: 'string', value: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/:fs_id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Cephfs'],
    }),
    validator('param', type({ fs_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/:fs_id/client/:client_id',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource deleted.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Cephfs'],
    }),
    validator('param', type({ fs_id: 'string', client_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/:fs_id/clients',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Cephfs'],
    }),
    validator('param', type({ fs_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/:fs_id/get_root_directory',
    describeRoute({
      description:
        "\n        The root directory that can't be fetched using ls_dir (api).\n        :param fs_id: The filesystem identifier.\n        :return: The root directory\n        :rtype: dict\n        ",
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Cephfs'],
    }),
    validator('param', type({ fs_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/:fs_id/ls_dir',
    describeRoute({
      description:
        "\n        List directories of specified path.\n        :param fs_id: The filesystem identifier.\n        :param path: The path where to start listing the directory content.\n        Defaults to '/' if not set.\n        :type path: str | bytes\n        :param depth: The number of steps to go down the directory tree.\n        :type depth: int | str\n        :return: The names of the directories below the specified path.\n        :rtype: list\n        ",
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Cephfs'],
    }),
    validator('param', type({ fs_id: 'string' })),
    validator(
      'query',
      type({
        'path?': 'string',
        'depth?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/:fs_id/mds_counters',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Cephfs'],
    }),
    validator('param', type({ fs_id: 'string' })),
    validator(
      'query',
      type({
        'counters?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/:fs_id/quota',
    describeRoute({
      description:
        "\n        Get the quotas of the specified path.\n        :param fs_id: The filesystem identifier.\n        :param path: The path of the directory/file.\n        :return: Returns a dictionary containing 'max_bytes'\n        and 'max_files'.\n        :rtype: dict\n        ",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  max_bytes: type('number.integer').describe(''),
                  max_files: type('number.integer').describe(''),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                type({
                  max_bytes: type('number.integer').describe(''),
                  max_files: type('number.integer').describe(''),
                }),
              ),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Get Cephfs Quotas of the specified path',
      tags: ['Cephfs'],
    }),
    validator('param', type({ fs_id: 'string' })),
    validator('query', type({ path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cephfs/:fs_id/quota',
    describeRoute({
      description:
        '\n        Set the quotas of the specified path.\n        :param fs_id: The filesystem identifier.\n        :param path: The path of the directory/file.\n        :param max_bytes: The byte limit.\n        :param max_files: The file limit.\n        ',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Cephfs'],
    }),
    validator('param', type({ fs_id: 'string' })),
    validator('json', type({ 'max_bytes?': 'string', 'max_files?': 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cephfs/:fs_id/rename-path',
    describeRoute({
      description:
        '\n        Rename a file or directory.\n        :param fs_id: The filesystem identifier.\n        :param src_path: The path to the existing file or directory.\n        :param dst_path: The new name of the file or directory.\n        ',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Cephfs'],
    }),
    validator('param', type({ fs_id: 'string' })),
    validator('json', type({ dst_path: 'string', src_path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/:fs_id/snapshot',
    describeRoute({
      description:
        '\n        Create a snapshot.\n        :param fs_id: The filesystem identifier.\n        :param path: The path of the directory.\n        :param name: The name of the snapshot. If not specified, a name using the\n        current time in RFC3339 UTC format will be generated.\n        :return: The name of the snapshot.\n        :rtype: str\n        ',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Cephfs'],
    }),
    validator('param', type({ fs_id: 'string' })),
    validator('json', type({ 'name?': 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/:fs_id/snapshot',
    describeRoute({
      description:
        '\n        Remove a snapshot.\n        :param fs_id: The filesystem identifier.\n        :param path: The path of the directory.\n        :param name: The name of the snapshot.\n        ',
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource deleted.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Cephfs'],
    }),
    validator('param', type({ fs_id: 'string' })),
    validator('query', type({ path: 'string', name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/:fs_id/statfs',
    describeRoute({
      description:
        "\n        Get the statfs of the specified path.\n        :param fs_id: The filesystem identifier.\n        :param path: The path of the directory/file.\n        :return: Returns a dictionary containing 'bytes',\n        'files' and 'subdirs'.\n        :rtype: dict\n        ",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  bytes: type('number.integer').describe(''),
                  files: type('number.integer').describe(''),
                  subdirs: type('number.integer').describe(''),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                type({
                  bytes: type('number.integer').describe(''),
                  files: type('number.integer').describe(''),
                  subdirs: type('number.integer').describe(''),
                }),
              ),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Get Cephfs statfs of the specified path',
      tags: ['Cephfs'],
    }),
    validator('param', type({ fs_id: 'string' })),
    validator('query', type({ path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/:fs_id/tree',
    describeRoute({
      description:
        '\n        Create a directory.\n        :param fs_id: The filesystem identifier.\n        :param path: The path of the directory.\n        ',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Cephfs'],
    }),
    validator('param', type({ fs_id: 'string' })),
    validator('json', type({ path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/:fs_id/tree',
    describeRoute({
      description:
        '\n        Remove a directory.\n        :param fs_id: The filesystem identifier.\n        :param path: The path of the directory.\n        ',
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource deleted.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Cephfs'],
    }),
    validator('param', type({ fs_id: 'string' })),
    validator('query', type({ path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/:fs_id/unlink',
    describeRoute({
      description:
        '\n        Removes a file, link, or symbolic link.\n        :param fs_id: The filesystem identifier.\n        :param path: The path of the file or link to unlink.\n        ',
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource deleted.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Cephfs'],
    }),
    validator('param', type({ fs_id: 'string' })),
    validator('query', type({ path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/:fs_id/write_to_file',
    describeRoute({
      description:
        '\n        Write some data to the specified path.\n        :param fs_id: The filesystem identifier.\n        :param path: The path of the file to write.\n        :param buf: The str to write to the buf.\n        ',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Cephfs'],
    }),
    validator('param', type({ fs_id: 'string' })),
    validator('json', type({ buf: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cluster',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v0.1+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Get the cluster status',
      tags: ['Cluster'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cluster',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v0.1+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v0.1+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Update the cluster status',
      tags: ['Cluster'],
    }),
    validator('json', type({ status: type('string').describe('Cluster Status') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cluster/upgrade',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Get the available versions to upgrade',
      tags: ['Upgrade'],
    }),
    validator(
      'query',
      type({
        'tags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'image?': 'string',
        'show_all_versions?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cluster/upgrade/pause',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Pause the cluster upgrade',
      tags: ['Upgrade'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cluster/upgrade/resume',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Resume the cluster upgrade',
      tags: ['Upgrade'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cluster/upgrade/start',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Start the cluster upgrade',
      tags: ['Upgrade'],
    }),
    validator(
      'json',
      type({
        'daemon_types?': 'string',
        'host_placement?': 'string',
        'image?': 'string',
        'limit?': 'string',
        'services?': 'string',
        'version?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cluster/upgrade/status',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Get the cluster upgrade status',
      tags: ['Upgrade'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cluster/upgrade/stop',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Stop the cluster upgrade',
      tags: ['Upgrade'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cluster/user',
    describeRoute({
      description: '\n        Get list of ceph users and its associated data\n        ',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Get list of ceph users',
      tags: ['Cluster'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cluster/user',
    describeRoute({
      description:
        '\n        Change the ceph user capabilities.\n        Setting new capabilities will overwrite current ones.\n        ',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Edit Ceph User Capabilities',
      tags: ['Cluster'],
    }),
    validator(
      'json',
      type({
        'capabilities?': type(
          type({
            cap: type('string').describe('Capability to edit; eg. allow *'),
            entity: type('string').describe('Entity to edit'),
          }),
        )
          .array()
          .describe('List of updated capabilities to user_entity'),
        'user_entity?': type('string').describe('Entity to edit'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cluster/user',
    describeRoute({
      description: '\n        Add a Ceph user, with its defined capabilities.\n        ',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Create Ceph User',
      tags: ['Cluster'],
    }),
    validator(
      'json',
      type({
        'capabilities?': type(
          type({
            cap: type('string').describe('Capability to add; eg. allow *'),
            entity: type('string').describe('Entity to add'),
          }),
        )
          .array()
          .describe('List of capabilities to add to user_entity'),
        'import_data?': 'string',
        'user_entity?': type('string').describe('Entity to add'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cluster/user/export',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Export Ceph Users',
      tags: ['Cluster'],
    }),
    validator('json', type({ entities: type('string[]').describe('List of entities to export') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cluster/user/:user_entities',
    describeRoute({
      description:
        '\n        Delete one or more ceph users and their defined capabilities.\n        user_entities: comma-separated string of users to delete\n        ',
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource deleted.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Delete one or more Ceph Users',
      tags: ['Cluster'],
    }),
    validator('param', type({ user_entities: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cluster_conf',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['ClusterConfiguration'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cluster_conf',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['ClusterConfiguration'],
    }),
    validator('json', type({ options: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cluster_conf',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Create/Update Cluster Configuration',
      tags: ['ClusterConfiguration'],
    }),
    validator(
      'json',
      type({
        'force_update?': type('boolean').describe('Force update the config option'),
        name: type('string').describe('Config option name'),
        value: type(
          type({
            section: type('string').describe('Section/Client where config needs to be updated'),
            value: type('string').describe('Value of the config option'),
          }),
        )
          .array()
          .describe('Section and Value of the config option'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cluster_conf/filter',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'can_update_at_runtime?': type('boolean').describe(
                      'Check if can update at runtime',
                    ),
                    'daemon_default?': type('string').describe('Daemon specific default value'),
                    'default?': type('string').describe('Default value for the config option'),
                    'desc?': type('string').describe('Description of the configuration'),
                    'enum_values?': type('string[]').describe('List of enums allowed'),
                    'flags?': type('string[]').describe('List of flags associated'),
                    'level?': type('string').describe('Config option level'),
                    'long_desc?': type('string').describe('Elaborated description'),
                    'max?': type('string').describe('Maximum value'),
                    'min?': type('string').describe('Minimum value'),
                    'name?': type('string').describe('Name of the config option'),
                    'see_also?': type('string[]').describe('Related config options'),
                    'services?': type('string[]').describe(
                      'Services associated with the config option',
                    ),
                    'tags?': type('string[]').describe('Tags associated with the cluster'),
                    'type?': type('string').describe('Config option type'),
                  }),
                ).array(),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                type(
                  type({
                    'can_update_at_runtime?': type('boolean').describe(
                      'Check if can update at runtime',
                    ),
                    'daemon_default?': type('string').describe('Daemon specific default value'),
                    'default?': type('string').describe('Default value for the config option'),
                    'desc?': type('string').describe('Description of the configuration'),
                    'enum_values?': type('string[]').describe('List of enums allowed'),
                    'flags?': type('string[]').describe('List of flags associated'),
                    'level?': type('string').describe('Config option level'),
                    'long_desc?': type('string').describe('Elaborated description'),
                    'max?': type('string').describe('Maximum value'),
                    'min?': type('string').describe('Minimum value'),
                    'name?': type('string').describe('Name of the config option'),
                    'see_also?': type('string[]').describe('Related config options'),
                    'services?': type('string[]').describe(
                      'Services associated with the config option',
                    ),
                    'tags?': type('string[]').describe('Tags associated with the cluster'),
                    'type?': type('string').describe('Config option type'),
                  }),
                ).array(),
              ),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Get Cluster Configuration by name',
      tags: ['ClusterConfiguration'],
    }),
    validator('query', type({ 'names?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cluster_conf/:name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['ClusterConfiguration'],
    }),
    validator('param', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cluster_conf/:name',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource deleted.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['ClusterConfiguration'],
    }),
    validator('param', type({ name: 'string' })),
    validator('query', type({ section: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/crush_rule',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  max_size: type('number.integer').describe('Maximum size of Rule'),
                  min_size: type('number.integer').describe('Minimum size of Rule'),
                  rule_id: type('number.integer').describe('Rule ID'),
                  rule_name: type('string').describe('Rule Name'),
                  ruleset: type('number.integer').describe('RuleSet related to the rule'),
                  steps: type(type({})).array().describe('Steps included in the rule'),
                  type: type('number.integer').describe('Type of Rule'),
                }),
              ),
            },
            'application/vnd.ceph.api.v2.0+json': {
              schema: resolver(
                type({
                  max_size: type('number.integer').describe('Maximum size of Rule'),
                  min_size: type('number.integer').describe('Minimum size of Rule'),
                  rule_id: type('number.integer').describe('Rule ID'),
                  rule_name: type('string').describe('Rule Name'),
                  ruleset: type('number.integer').describe('RuleSet related to the rule'),
                  steps: type(type({})).array().describe('Steps included in the rule'),
                  type: type('number.integer').describe('Type of Rule'),
                }),
              ),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'List Crush Rule Configuration',
      tags: ['CrushRule'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/crush_rule',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['CrushRule'],
    }),
    validator(
      'json',
      type({
        'device_class?': 'string',
        failure_domain: 'string',
        name: 'string',
        'pool_type?': 'string',
        'profile?': 'string',
        'root?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/crush_rule/:name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v2.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['CrushRule'],
    }),
    validator('param', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/crush_rule/:name',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource deleted.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['CrushRule'],
    }),
    validator('param', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/daemon',
    describeRoute({
      description:
        'List all daemons in the cluster. Also filter by the daemon types specified\n\n        :param daemon_types: List of daemon types to filter by.\n        :return: Returns list of daemons.\n        :rtype: list\n        ',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Daemon'],
    }),
    validator('query', type({ 'daemon_types?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/daemon/:daemon_name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v0.1+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v0.1+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Daemon'],
    }),
    validator('param', type({ daemon_name: 'string' })),
    validator(
      'json',
      type({
        'action?': 'string',
        'container_image?': 'string',
        'force?': type('boolean').describe(
          'When true, force stops/restarts (bypasses ok-to-stop warnings; e.g. RGW, NFS, SMB, NVMe-oF, monitoring daemons).',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/erasure_code_profile',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'crush-failure-domain?': type('string').describe(''),
                    'k?': type('number.integer').describe('Number of data chunks'),
                    'm?': type('number.integer').describe('Number of coding chunks'),
                    'name?': type('string').describe('Name of the profile'),
                    'plugin?': type('string').describe('Plugin Info'),
                    'technique?': type('string').describe(''),
                  }),
                ).array(),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                type(
                  type({
                    'crush-failure-domain?': type('string').describe(''),
                    'k?': type('number.integer').describe('Number of data chunks'),
                    'm?': type('number.integer').describe('Number of coding chunks'),
                    'name?': type('string').describe('Name of the profile'),
                    'plugin?': type('string').describe('Plugin Info'),
                    'technique?': type('string').describe(''),
                  }),
                ).array(),
              ),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'List Erasure Code Profile Information',
      tags: ['ErasureCodeProfile'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/erasure_code_profile',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['ErasureCodeProfile'],
    }),
    validator('json', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/erasure_code_profile/:name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['ErasureCodeProfile'],
    }),
    validator('param', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/erasure_code_profile/:name',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource deleted.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['ErasureCodeProfile'],
    }),
    validator('param', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/feature_toggles',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  cephfs: type('boolean').describe(''),
                  iscsi: type('boolean').describe(''),
                  mirroring: type('boolean').describe(''),
                  nfs: type('boolean').describe(''),
                  rbd: type('boolean').describe(''),
                  rgw: type('boolean').describe(''),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                type({
                  cephfs: type('boolean').describe(''),
                  iscsi: type('boolean').describe(''),
                  mirroring: type('boolean').describe(''),
                  nfs: type('boolean').describe(''),
                  rbd: type('boolean').describe(''),
                  rgw: type('boolean').describe(''),
                }),
              ),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Get List Of Features',
      tags: ['FeatureTogglesEndpoint'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/feedback',
    describeRoute({
      description: '\n        List all issues details.\n        ',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v0.1+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Report'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/feedback',
    describeRoute({
      description:
        '\n        Create an issue.\n        :param project: The affected ceph component.\n        :param tracker: The tracker type.\n        :param subject: The title of the issue.\n        :param description: The description of the issue.\n        :param api_key: Ceph tracker api key.\n        ',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v0.1+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v0.1+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Report'],
    }),
    validator(
      'json',
      type({
        'api_key?': 'string',
        description: 'string',
        project: 'string',
        subject: 'string',
        tracker: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/feedback/api_key',
    describeRoute({
      description: '\n        Returns Ceph tracker API key.\n        ',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v0.1+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Report'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/feedback/api_key',
    describeRoute({
      description:
        '\n        Sets Ceph tracker API key.\n        :param api_key: The Ceph tracker API key.\n        ',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v0.1+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v0.1+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Report'],
    }),
    validator('json', type({ api_key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/feedback/api_key',
    describeRoute({
      description: '\n        Deletes Ceph tracker API key.\n        ',
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v0.1+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v0.1+json': { schema: resolver(type({})) },
          },
          description: 'Resource deleted.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Report'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/grafana/dashboards',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Grafana'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/grafana/url',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type({ instance: type('string').describe('grafana instance') })),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(type({ instance: type('string').describe('grafana instance') })),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'List Grafana URL Instance',
      tags: ['Grafana'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/grafana/validation/:params',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Grafana'],
    }),
    validator('param', type({ params: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/hardware/compression',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Retrieve cluster-wide FCM hardware compression statistics',
      tags: ['Hardware'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/hardware/hosts',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'compression?': type({
                      compression_ratio: type('number').describe('Logical / physical bytes used'),
                      efficiency_percent: type('number').describe('Space saved, in percent'),
                      fcm_drive_count: type('number.integer').describe('Number of FCM drives'),
                      log_util_percent: type('number').describe('Logical space used, in percent'),
                      phy_util_percent: type('number').describe('Physical space used, in percent'),
                      savings_bytes: type('number.integer').describe(
                        'Logical minus physical bytes used',
                      ),
                    }).describe(
                      'FCM compression of the host; null when it has no FCM drives. Ratio, savings, efficiency and logical use are null below 100 GiB of physical use',
                    ),
                    'firmware?': type(type({}))
                      .array()
                      .describe('Installed firmware: name -> version'),
                    'health?': type('string').describe(
                      'Worst health of the categories that have components',
                    ),
                    'hostname?': type('string').describe('Host name'),
                    'sn?': type('string').describe('Serial number'),
                    'status?': type({
                      fans: type({
                        components: type(
                          type({
                            chassis_id: type('string').describe('Chassis id'),
                            health: type('string').describe('OK, Unknown, Warning or Critical'),
                            id: type('string').describe('Component id'),
                            state: type('string').describe('Redfish state, e.g. Enabled'),
                          }),
                        )
                          .array()
                          .describe(
                            'Components; each also carries the fields its category reports',
                          ),
                        critical: type('number.integer').describe(
                          'Components with health Critical',
                        ),
                        health: type('string').describe(
                          'Worst health of the components: OK, Unknown, Warning or Critical',
                        ),
                        ok: type('number.integer').describe('Components with health OK'),
                        total: type('number.integer').describe('Number of components'),
                        unknown: type('number.integer').describe(
                          'Components whose health is not reported',
                        ),
                        warning: type('number.integer').describe('Components with health Warning'),
                      }).describe('fans components'),
                      memory: type({
                        components: type(
                          type({
                            chassis_id: type('string').describe('Chassis id'),
                            health: type('string').describe('OK, Unknown, Warning or Critical'),
                            id: type('string').describe('Component id'),
                            state: type('string').describe('Redfish state, e.g. Enabled'),
                          }),
                        )
                          .array()
                          .describe(
                            'Components; each also carries the fields its category reports',
                          ),
                        critical: type('number.integer').describe(
                          'Components with health Critical',
                        ),
                        health: type('string').describe(
                          'Worst health of the components: OK, Unknown, Warning or Critical',
                        ),
                        ok: type('number.integer').describe('Components with health OK'),
                        total: type('number.integer').describe('Number of components'),
                        unknown: type('number.integer').describe(
                          'Components whose health is not reported',
                        ),
                        warning: type('number.integer').describe('Components with health Warning'),
                      }).describe('memory components'),
                      network: type({
                        components: type(
                          type({
                            chassis_id: type('string').describe('Chassis id'),
                            health: type('string').describe('OK, Unknown, Warning or Critical'),
                            id: type('string').describe('Component id'),
                            state: type('string').describe('Redfish state, e.g. Enabled'),
                          }),
                        )
                          .array()
                          .describe(
                            'Components; each also carries the fields its category reports',
                          ),
                        critical: type('number.integer').describe(
                          'Components with health Critical',
                        ),
                        health: type('string').describe(
                          'Worst health of the components: OK, Unknown, Warning or Critical',
                        ),
                        ok: type('number.integer').describe('Components with health OK'),
                        total: type('number.integer').describe('Number of components'),
                        unknown: type('number.integer').describe(
                          'Components whose health is not reported',
                        ),
                        warning: type('number.integer').describe('Components with health Warning'),
                      }).describe('network components'),
                      power: type({
                        components: type(
                          type({
                            chassis_id: type('string').describe('Chassis id'),
                            health: type('string').describe('OK, Unknown, Warning or Critical'),
                            id: type('string').describe('Component id'),
                            state: type('string').describe('Redfish state, e.g. Enabled'),
                          }),
                        )
                          .array()
                          .describe(
                            'Components; each also carries the fields its category reports',
                          ),
                        critical: type('number.integer').describe(
                          'Components with health Critical',
                        ),
                        health: type('string').describe(
                          'Worst health of the components: OK, Unknown, Warning or Critical',
                        ),
                        ok: type('number.integer').describe('Components with health OK'),
                        total: type('number.integer').describe('Number of components'),
                        unknown: type('number.integer').describe(
                          'Components whose health is not reported',
                        ),
                        warning: type('number.integer').describe('Components with health Warning'),
                      }).describe('power components'),
                      processors: type({
                        components: type(
                          type({
                            chassis_id: type('string').describe('Chassis id'),
                            health: type('string').describe('OK, Unknown, Warning or Critical'),
                            id: type('string').describe('Component id'),
                            state: type('string').describe('Redfish state, e.g. Enabled'),
                          }),
                        )
                          .array()
                          .describe(
                            'Components; each also carries the fields its category reports',
                          ),
                        critical: type('number.integer').describe(
                          'Components with health Critical',
                        ),
                        health: type('string').describe(
                          'Worst health of the components: OK, Unknown, Warning or Critical',
                        ),
                        ok: type('number.integer').describe('Components with health OK'),
                        total: type('number.integer').describe('Number of components'),
                        unknown: type('number.integer').describe(
                          'Components whose health is not reported',
                        ),
                        warning: type('number.integer').describe('Components with health Warning'),
                      }).describe('processors components'),
                      storage: type({
                        components: type(
                          type({
                            chassis_id: type('string').describe('Chassis id'),
                            health: type('string').describe('OK, Unknown, Warning or Critical'),
                            id: type('string').describe('Component id'),
                            state: type('string').describe('Redfish state, e.g. Enabled'),
                          }),
                        )
                          .array()
                          .describe(
                            'Components; each also carries the fields its category reports',
                          ),
                        critical: type('number.integer').describe(
                          'Components with health Critical',
                        ),
                        health: type('string').describe(
                          'Worst health of the components: OK, Unknown, Warning or Critical',
                        ),
                        ok: type('number.integer').describe('Components with health OK'),
                        total: type('number.integer').describe('Number of components'),
                        unknown: type('number.integer').describe(
                          'Components whose health is not reported',
                        ),
                        warning: type('number.integer').describe('Components with health Warning'),
                      }).describe('storage components'),
                      temperatures: type({
                        components: type(
                          type({
                            chassis_id: type('string').describe('Chassis id'),
                            health: type('string').describe('OK, Unknown, Warning or Critical'),
                            id: type('string').describe('Component id'),
                            state: type('string').describe('Redfish state, e.g. Enabled'),
                          }),
                        )
                          .array()
                          .describe(
                            'Components; each also carries the fields its category reports',
                          ),
                        critical: type('number.integer').describe(
                          'Components with health Critical',
                        ),
                        health: type('string').describe(
                          'Worst health of the components: OK, Unknown, Warning or Critical',
                        ),
                        ok: type('number.integer').describe('Components with health OK'),
                        total: type('number.integer').describe('Number of components'),
                        unknown: type('number.integer').describe(
                          'Components whose health is not reported',
                        ),
                        warning: type('number.integer').describe('Components with health Warning'),
                      }).describe('temperatures components'),
                    }).describe('Hardware per category'),
                  }),
                ).array(),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                type(
                  type({
                    'compression?': type({
                      compression_ratio: type('number').describe('Logical / physical bytes used'),
                      efficiency_percent: type('number').describe('Space saved, in percent'),
                      fcm_drive_count: type('number.integer').describe('Number of FCM drives'),
                      log_util_percent: type('number').describe('Logical space used, in percent'),
                      phy_util_percent: type('number').describe('Physical space used, in percent'),
                      savings_bytes: type('number.integer').describe(
                        'Logical minus physical bytes used',
                      ),
                    }).describe(
                      'FCM compression of the host; null when it has no FCM drives. Ratio, savings, efficiency and logical use are null below 100 GiB of physical use',
                    ),
                    'firmware?': type(type({}))
                      .array()
                      .describe('Installed firmware: name -> version'),
                    'health?': type('string').describe(
                      'Worst health of the categories that have components',
                    ),
                    'hostname?': type('string').describe('Host name'),
                    'sn?': type('string').describe('Serial number'),
                    'status?': type({
                      fans: type({
                        components: type(
                          type({
                            chassis_id: type('string').describe('Chassis id'),
                            health: type('string').describe('OK, Unknown, Warning or Critical'),
                            id: type('string').describe('Component id'),
                            state: type('string').describe('Redfish state, e.g. Enabled'),
                          }),
                        )
                          .array()
                          .describe(
                            'Components; each also carries the fields its category reports',
                          ),
                        critical: type('number.integer').describe(
                          'Components with health Critical',
                        ),
                        health: type('string').describe(
                          'Worst health of the components: OK, Unknown, Warning or Critical',
                        ),
                        ok: type('number.integer').describe('Components with health OK'),
                        total: type('number.integer').describe('Number of components'),
                        unknown: type('number.integer').describe(
                          'Components whose health is not reported',
                        ),
                        warning: type('number.integer').describe('Components with health Warning'),
                      }).describe('fans components'),
                      memory: type({
                        components: type(
                          type({
                            chassis_id: type('string').describe('Chassis id'),
                            health: type('string').describe('OK, Unknown, Warning or Critical'),
                            id: type('string').describe('Component id'),
                            state: type('string').describe('Redfish state, e.g. Enabled'),
                          }),
                        )
                          .array()
                          .describe(
                            'Components; each also carries the fields its category reports',
                          ),
                        critical: type('number.integer').describe(
                          'Components with health Critical',
                        ),
                        health: type('string').describe(
                          'Worst health of the components: OK, Unknown, Warning or Critical',
                        ),
                        ok: type('number.integer').describe('Components with health OK'),
                        total: type('number.integer').describe('Number of components'),
                        unknown: type('number.integer').describe(
                          'Components whose health is not reported',
                        ),
                        warning: type('number.integer').describe('Components with health Warning'),
                      }).describe('memory components'),
                      network: type({
                        components: type(
                          type({
                            chassis_id: type('string').describe('Chassis id'),
                            health: type('string').describe('OK, Unknown, Warning or Critical'),
                            id: type('string').describe('Component id'),
                            state: type('string').describe('Redfish state, e.g. Enabled'),
                          }),
                        )
                          .array()
                          .describe(
                            'Components; each also carries the fields its category reports',
                          ),
                        critical: type('number.integer').describe(
                          'Components with health Critical',
                        ),
                        health: type('string').describe(
                          'Worst health of the components: OK, Unknown, Warning or Critical',
                        ),
                        ok: type('number.integer').describe('Components with health OK'),
                        total: type('number.integer').describe('Number of components'),
                        unknown: type('number.integer').describe(
                          'Components whose health is not reported',
                        ),
                        warning: type('number.integer').describe('Components with health Warning'),
                      }).describe('network components'),
                      power: type({
                        components: type(
                          type({
                            chassis_id: type('string').describe('Chassis id'),
                            health: type('string').describe('OK, Unknown, Warning or Critical'),
                            id: type('string').describe('Component id'),
                            state: type('string').describe('Redfish state, e.g. Enabled'),
                          }),
                        )
                          .array()
                          .describe(
                            'Components; each also carries the fields its category reports',
                          ),
                        critical: type('number.integer').describe(
                          'Components with health Critical',
                        ),
                        health: type('string').describe(
                          'Worst health of the components: OK, Unknown, Warning or Critical',
                        ),
                        ok: type('number.integer').describe('Components with health OK'),
                        total: type('number.integer').describe('Number of components'),
                        unknown: type('number.integer').describe(
                          'Components whose health is not reported',
                        ),
                        warning: type('number.integer').describe('Components with health Warning'),
                      }).describe('power components'),
                      processors: type({
                        components: type(
                          type({
                            chassis_id: type('string').describe('Chassis id'),
                            health: type('string').describe('OK, Unknown, Warning or Critical'),
                            id: type('string').describe('Component id'),
                            state: type('string').describe('Redfish state, e.g. Enabled'),
                          }),
                        )
                          .array()
                          .describe(
                            'Components; each also carries the fields its category reports',
                          ),
                        critical: type('number.integer').describe(
                          'Components with health Critical',
                        ),
                        health: type('string').describe(
                          'Worst health of the components: OK, Unknown, Warning or Critical',
                        ),
                        ok: type('number.integer').describe('Components with health OK'),
                        total: type('number.integer').describe('Number of components'),
                        unknown: type('number.integer').describe(
                          'Components whose health is not reported',
                        ),
                        warning: type('number.integer').describe('Components with health Warning'),
                      }).describe('processors components'),
                      storage: type({
                        components: type(
                          type({
                            chassis_id: type('string').describe('Chassis id'),
                            health: type('string').describe('OK, Unknown, Warning or Critical'),
                            id: type('string').describe('Component id'),
                            state: type('string').describe('Redfish state, e.g. Enabled'),
                          }),
                        )
                          .array()
                          .describe(
                            'Components; each also carries the fields its category reports',
                          ),
                        critical: type('number.integer').describe(
                          'Components with health Critical',
                        ),
                        health: type('string').describe(
                          'Worst health of the components: OK, Unknown, Warning or Critical',
                        ),
                        ok: type('number.integer').describe('Components with health OK'),
                        total: type('number.integer').describe('Number of components'),
                        unknown: type('number.integer').describe(
                          'Components whose health is not reported',
                        ),
                        warning: type('number.integer').describe('Components with health Warning'),
                      }).describe('storage components'),
                      temperatures: type({
                        components: type(
                          type({
                            chassis_id: type('string').describe('Chassis id'),
                            health: type('string').describe('OK, Unknown, Warning or Critical'),
                            id: type('string').describe('Component id'),
                            state: type('string').describe('Redfish state, e.g. Enabled'),
                          }),
                        )
                          .array()
                          .describe(
                            'Components; each also carries the fields its category reports',
                          ),
                        critical: type('number.integer').describe(
                          'Components with health Critical',
                        ),
                        health: type('string').describe(
                          'Worst health of the components: OK, Unknown, Warning or Critical',
                        ),
                        ok: type('number.integer').describe('Components with health OK'),
                        total: type('number.integer').describe('Number of components'),
                        unknown: type('number.integer').describe(
                          'Components whose health is not reported',
                        ),
                        warning: type('number.integer').describe('Components with health Warning'),
                      }).describe('temperatures components'),
                    }).describe('Hardware per category'),
                  }),
                ).array(),
              ),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'List the hardware of all hosts with node-proxy data, paginated.',
      tags: ['Hardware'],
    }),
    validator(
      'query',
      type({
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': 'string',
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/hardware/hosts/:hostname',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  compression: type({
                    compression_ratio: type('number').describe('Logical / physical bytes used'),
                    efficiency_percent: type('number').describe('Space saved, in percent'),
                    fcm_drive_count: type('number.integer').describe('Number of FCM drives'),
                    log_util_percent: type('number').describe('Logical space used, in percent'),
                    phy_util_percent: type('number').describe('Physical space used, in percent'),
                    savings_bytes: type('number.integer').describe(
                      'Logical minus physical bytes used',
                    ),
                  }).describe(
                    'FCM compression of the host; null when it has no FCM drives. Ratio, savings, efficiency and logical use are null below 100 GiB of physical use',
                  ),
                  firmware: type(type({})).array().describe('Installed firmware: name -> version'),
                  health: type('string').describe(
                    'Worst health of the categories that have components',
                  ),
                  hostname: type('string').describe('Host name'),
                  sn: type('string').describe('Serial number'),
                  status: type({
                    fans: type({
                      components: type(
                        type({
                          chassis_id: type('string').describe('Chassis id'),
                          health: type('string').describe('OK, Unknown, Warning or Critical'),
                          id: type('string').describe('Component id'),
                          state: type('string').describe('Redfish state, e.g. Enabled'),
                        }),
                      )
                        .array()
                        .describe('Components; each also carries the fields its category reports'),
                      critical: type('number.integer').describe('Components with health Critical'),
                      health: type('string').describe(
                        'Worst health of the components: OK, Unknown, Warning or Critical',
                      ),
                      ok: type('number.integer').describe('Components with health OK'),
                      total: type('number.integer').describe('Number of components'),
                      unknown: type('number.integer').describe(
                        'Components whose health is not reported',
                      ),
                      warning: type('number.integer').describe('Components with health Warning'),
                    }).describe('fans components'),
                    memory: type({
                      components: type(
                        type({
                          chassis_id: type('string').describe('Chassis id'),
                          health: type('string').describe('OK, Unknown, Warning or Critical'),
                          id: type('string').describe('Component id'),
                          state: type('string').describe('Redfish state, e.g. Enabled'),
                        }),
                      )
                        .array()
                        .describe('Components; each also carries the fields its category reports'),
                      critical: type('number.integer').describe('Components with health Critical'),
                      health: type('string').describe(
                        'Worst health of the components: OK, Unknown, Warning or Critical',
                      ),
                      ok: type('number.integer').describe('Components with health OK'),
                      total: type('number.integer').describe('Number of components'),
                      unknown: type('number.integer').describe(
                        'Components whose health is not reported',
                      ),
                      warning: type('number.integer').describe('Components with health Warning'),
                    }).describe('memory components'),
                    network: type({
                      components: type(
                        type({
                          chassis_id: type('string').describe('Chassis id'),
                          health: type('string').describe('OK, Unknown, Warning or Critical'),
                          id: type('string').describe('Component id'),
                          state: type('string').describe('Redfish state, e.g. Enabled'),
                        }),
                      )
                        .array()
                        .describe('Components; each also carries the fields its category reports'),
                      critical: type('number.integer').describe('Components with health Critical'),
                      health: type('string').describe(
                        'Worst health of the components: OK, Unknown, Warning or Critical',
                      ),
                      ok: type('number.integer').describe('Components with health OK'),
                      total: type('number.integer').describe('Number of components'),
                      unknown: type('number.integer').describe(
                        'Components whose health is not reported',
                      ),
                      warning: type('number.integer').describe('Components with health Warning'),
                    }).describe('network components'),
                    power: type({
                      components: type(
                        type({
                          chassis_id: type('string').describe('Chassis id'),
                          health: type('string').describe('OK, Unknown, Warning or Critical'),
                          id: type('string').describe('Component id'),
                          state: type('string').describe('Redfish state, e.g. Enabled'),
                        }),
                      )
                        .array()
                        .describe('Components; each also carries the fields its category reports'),
                      critical: type('number.integer').describe('Components with health Critical'),
                      health: type('string').describe(
                        'Worst health of the components: OK, Unknown, Warning or Critical',
                      ),
                      ok: type('number.integer').describe('Components with health OK'),
                      total: type('number.integer').describe('Number of components'),
                      unknown: type('number.integer').describe(
                        'Components whose health is not reported',
                      ),
                      warning: type('number.integer').describe('Components with health Warning'),
                    }).describe('power components'),
                    processors: type({
                      components: type(
                        type({
                          chassis_id: type('string').describe('Chassis id'),
                          health: type('string').describe('OK, Unknown, Warning or Critical'),
                          id: type('string').describe('Component id'),
                          state: type('string').describe('Redfish state, e.g. Enabled'),
                        }),
                      )
                        .array()
                        .describe('Components; each also carries the fields its category reports'),
                      critical: type('number.integer').describe('Components with health Critical'),
                      health: type('string').describe(
                        'Worst health of the components: OK, Unknown, Warning or Critical',
                      ),
                      ok: type('number.integer').describe('Components with health OK'),
                      total: type('number.integer').describe('Number of components'),
                      unknown: type('number.integer').describe(
                        'Components whose health is not reported',
                      ),
                      warning: type('number.integer').describe('Components with health Warning'),
                    }).describe('processors components'),
                    storage: type({
                      components: type(
                        type({
                          chassis_id: type('string').describe('Chassis id'),
                          health: type('string').describe('OK, Unknown, Warning or Critical'),
                          id: type('string').describe('Component id'),
                          state: type('string').describe('Redfish state, e.g. Enabled'),
                        }),
                      )
                        .array()
                        .describe('Components; each also carries the fields its category reports'),
                      critical: type('number.integer').describe('Components with health Critical'),
                      health: type('string').describe(
                        'Worst health of the components: OK, Unknown, Warning or Critical',
                      ),
                      ok: type('number.integer').describe('Components with health OK'),
                      total: type('number.integer').describe('Number of components'),
                      unknown: type('number.integer').describe(
                        'Components whose health is not reported',
                      ),
                      warning: type('number.integer').describe('Components with health Warning'),
                    }).describe('storage components'),
                    temperatures: type({
                      components: type(
                        type({
                          chassis_id: type('string').describe('Chassis id'),
                          health: type('string').describe('OK, Unknown, Warning or Critical'),
                          id: type('string').describe('Component id'),
                          state: type('string').describe('Redfish state, e.g. Enabled'),
                        }),
                      )
                        .array()
                        .describe('Components; each also carries the fields its category reports'),
                      critical: type('number.integer').describe('Components with health Critical'),
                      health: type('string').describe(
                        'Worst health of the components: OK, Unknown, Warning or Critical',
                      ),
                      ok: type('number.integer').describe('Components with health OK'),
                      total: type('number.integer').describe('Number of components'),
                      unknown: type('number.integer').describe(
                        'Components whose health is not reported',
                      ),
                      warning: type('number.integer').describe('Components with health Warning'),
                    }).describe('temperatures components'),
                  }).describe('Hardware per category'),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                type({
                  compression: type({
                    compression_ratio: type('number').describe('Logical / physical bytes used'),
                    efficiency_percent: type('number').describe('Space saved, in percent'),
                    fcm_drive_count: type('number.integer').describe('Number of FCM drives'),
                    log_util_percent: type('number').describe('Logical space used, in percent'),
                    phy_util_percent: type('number').describe('Physical space used, in percent'),
                    savings_bytes: type('number.integer').describe(
                      'Logical minus physical bytes used',
                    ),
                  }).describe(
                    'FCM compression of the host; null when it has no FCM drives. Ratio, savings, efficiency and logical use are null below 100 GiB of physical use',
                  ),
                  firmware: type(type({})).array().describe('Installed firmware: name -> version'),
                  health: type('string').describe(
                    'Worst health of the categories that have components',
                  ),
                  hostname: type('string').describe('Host name'),
                  sn: type('string').describe('Serial number'),
                  status: type({
                    fans: type({
                      components: type(
                        type({
                          chassis_id: type('string').describe('Chassis id'),
                          health: type('string').describe('OK, Unknown, Warning or Critical'),
                          id: type('string').describe('Component id'),
                          state: type('string').describe('Redfish state, e.g. Enabled'),
                        }),
                      )
                        .array()
                        .describe('Components; each also carries the fields its category reports'),
                      critical: type('number.integer').describe('Components with health Critical'),
                      health: type('string').describe(
                        'Worst health of the components: OK, Unknown, Warning or Critical',
                      ),
                      ok: type('number.integer').describe('Components with health OK'),
                      total: type('number.integer').describe('Number of components'),
                      unknown: type('number.integer').describe(
                        'Components whose health is not reported',
                      ),
                      warning: type('number.integer').describe('Components with health Warning'),
                    }).describe('fans components'),
                    memory: type({
                      components: type(
                        type({
                          chassis_id: type('string').describe('Chassis id'),
                          health: type('string').describe('OK, Unknown, Warning or Critical'),
                          id: type('string').describe('Component id'),
                          state: type('string').describe('Redfish state, e.g. Enabled'),
                        }),
                      )
                        .array()
                        .describe('Components; each also carries the fields its category reports'),
                      critical: type('number.integer').describe('Components with health Critical'),
                      health: type('string').describe(
                        'Worst health of the components: OK, Unknown, Warning or Critical',
                      ),
                      ok: type('number.integer').describe('Components with health OK'),
                      total: type('number.integer').describe('Number of components'),
                      unknown: type('number.integer').describe(
                        'Components whose health is not reported',
                      ),
                      warning: type('number.integer').describe('Components with health Warning'),
                    }).describe('memory components'),
                    network: type({
                      components: type(
                        type({
                          chassis_id: type('string').describe('Chassis id'),
                          health: type('string').describe('OK, Unknown, Warning or Critical'),
                          id: type('string').describe('Component id'),
                          state: type('string').describe('Redfish state, e.g. Enabled'),
                        }),
                      )
                        .array()
                        .describe('Components; each also carries the fields its category reports'),
                      critical: type('number.integer').describe('Components with health Critical'),
                      health: type('string').describe(
                        'Worst health of the components: OK, Unknown, Warning or Critical',
                      ),
                      ok: type('number.integer').describe('Components with health OK'),
                      total: type('number.integer').describe('Number of components'),
                      unknown: type('number.integer').describe(
                        'Components whose health is not reported',
                      ),
                      warning: type('number.integer').describe('Components with health Warning'),
                    }).describe('network components'),
                    power: type({
                      components: type(
                        type({
                          chassis_id: type('string').describe('Chassis id'),
                          health: type('string').describe('OK, Unknown, Warning or Critical'),
                          id: type('string').describe('Component id'),
                          state: type('string').describe('Redfish state, e.g. Enabled'),
                        }),
                      )
                        .array()
                        .describe('Components; each also carries the fields its category reports'),
                      critical: type('number.integer').describe('Components with health Critical'),
                      health: type('string').describe(
                        'Worst health of the components: OK, Unknown, Warning or Critical',
                      ),
                      ok: type('number.integer').describe('Components with health OK'),
                      total: type('number.integer').describe('Number of components'),
                      unknown: type('number.integer').describe(
                        'Components whose health is not reported',
                      ),
                      warning: type('number.integer').describe('Components with health Warning'),
                    }).describe('power components'),
                    processors: type({
                      components: type(
                        type({
                          chassis_id: type('string').describe('Chassis id'),
                          health: type('string').describe('OK, Unknown, Warning or Critical'),
                          id: type('string').describe('Component id'),
                          state: type('string').describe('Redfish state, e.g. Enabled'),
                        }),
                      )
                        .array()
                        .describe('Components; each also carries the fields its category reports'),
                      critical: type('number.integer').describe('Components with health Critical'),
                      health: type('string').describe(
                        'Worst health of the components: OK, Unknown, Warning or Critical',
                      ),
                      ok: type('number.integer').describe('Components with health OK'),
                      total: type('number.integer').describe('Number of components'),
                      unknown: type('number.integer').describe(
                        'Components whose health is not reported',
                      ),
                      warning: type('number.integer').describe('Components with health Warning'),
                    }).describe('processors components'),
                    storage: type({
                      components: type(
                        type({
                          chassis_id: type('string').describe('Chassis id'),
                          health: type('string').describe('OK, Unknown, Warning or Critical'),
                          id: type('string').describe('Component id'),
                          state: type('string').describe('Redfish state, e.g. Enabled'),
                        }),
                      )
                        .array()
                        .describe('Components; each also carries the fields its category reports'),
                      critical: type('number.integer').describe('Components with health Critical'),
                      health: type('string').describe(
                        'Worst health of the components: OK, Unknown, Warning or Critical',
                      ),
                      ok: type('number.integer').describe('Components with health OK'),
                      total: type('number.integer').describe('Number of components'),
                      unknown: type('number.integer').describe(
                        'Components whose health is not reported',
                      ),
                      warning: type('number.integer').describe('Components with health Warning'),
                    }).describe('storage components'),
                    temperatures: type({
                      components: type(
                        type({
                          chassis_id: type('string').describe('Chassis id'),
                          health: type('string').describe('OK, Unknown, Warning or Critical'),
                          id: type('string').describe('Component id'),
                          state: type('string').describe('Redfish state, e.g. Enabled'),
                        }),
                      )
                        .array()
                        .describe('Components; each also carries the fields its category reports'),
                      critical: type('number.integer').describe('Components with health Critical'),
                      health: type('string').describe(
                        'Worst health of the components: OK, Unknown, Warning or Critical',
                      ),
                      ok: type('number.integer').describe('Components with health OK'),
                      total: type('number.integer').describe('Number of components'),
                      unknown: type('number.integer').describe(
                        'Components whose health is not reported',
                      ),
                      warning: type('number.integer').describe('Components with health Warning'),
                    }).describe('temperatures components'),
                  }).describe('Hardware per category'),
                }),
              ),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Get the hardware of a single host, with per-component data for all categories.',
      tags: ['Hardware'],
    }),
    validator('param', type({ hostname: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/hardware/summary',
    describeRoute({
      description:
        '\n        Get the health status of as many hardware categories, or all of them if none is given\n        :param categories: The hardware type, all of them by default\n        :param hostname: The host to retrieve from, all of them by default\n        ',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v0.1+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Retrieve a summary of the hardware health status',
      tags: ['Hardware'],
    }),
    validator('query', type({ 'categories?': 'string', 'hostname?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/health/full',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: "Get Cluster's detailed health report",
      tags: ['Health'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/health/get_cluster_capacity',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Health'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/health/get_cluster_fsid',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Health'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/health/get_telemetry_status',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Health'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/health/minimal',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  client_perf: type({
                    read_bytes_sec: type('number.integer').describe(''),
                    read_op_per_sec: type('number.integer').describe(''),
                    recovering_bytes_per_sec: type('number.integer').describe(''),
                    write_bytes_sec: type('number.integer').describe(''),
                    write_op_per_sec: type('number.integer').describe(''),
                  }).describe(''),
                  df: type({
                    stats: type({
                      total_avail_bytes: type('number.integer').describe(''),
                      total_bytes: type('number.integer').describe(''),
                      total_used_raw_bytes: type('number.integer').describe(''),
                    }).describe(''),
                  }).describe(''),
                  fs_map: type({
                    filesystems: type(
                      type({
                        mdsmap: type({
                          balancer: type('string').describe(''),
                          btime: type('string').describe(''),
                          compat: type({
                            compat: type('string').describe(''),
                            incompat: type('string').describe(''),
                            ro_compat: type('string').describe(''),
                          }).describe(''),
                          created: type('string').describe(''),
                          damaged: type('number.integer[]').describe(''),
                          data_pools: type('number.integer[]').describe(''),
                          enabled: type('boolean').describe(''),
                          epoch: type('number.integer').describe(''),
                          ever_allowed_features: type('number.integer').describe(''),
                          explicitly_allowed_features: type('number.integer').describe(''),
                          failed: type('number.integer[]').describe(''),
                          flags: type('number.integer').describe(''),
                          fs_name: type('string').describe(''),
                          in: type('number.integer[]').describe(''),
                          info: type('string').describe(''),
                          last_failure: type('number.integer').describe(''),
                          last_failure_osd_epoch: type('number.integer').describe(''),
                          max_file_size: type('number.integer').describe(''),
                          max_mds: type('number.integer').describe(''),
                          metadata_pool: type('number.integer').describe(''),
                          modified: type('string').describe(''),
                          required_client_features: type('string').describe(''),
                          root: type('number.integer').describe(''),
                          session_autoclose: type('number.integer').describe(''),
                          session_timeout: type('number.integer').describe(''),
                          standby_count_wanted: type('number.integer').describe(''),
                          stopped: type('number.integer[]').describe(''),
                          tableserver: type('number.integer').describe(''),
                          up: type('string').describe(''),
                        }).describe(''),
                        standbys: type('string').describe(''),
                      }),
                    )
                      .array()
                      .describe(''),
                  }).describe(''),
                  health: type({
                    checks: type('string').describe(''),
                    mutes: type('string').describe(''),
                    status: type('string').describe(''),
                  }).describe(''),
                  hosts: type('number.integer').describe(''),
                  iscsi_daemons: type({
                    down: type('number.integer').describe(''),
                    up: type('number.integer').describe(''),
                  }).describe(''),
                  mgr_map: type({
                    active_name: type('string').describe(''),
                    standbys: type('string').describe(''),
                  }).describe(''),
                  mon_status: type({
                    monmap: type({ mons: type('string').describe('') }).describe(''),
                    quorum: type('number.integer[]').describe(''),
                  }).describe(''),
                  osd_map: type({
                    osds: type(
                      type({
                        in: type('number.integer').describe(''),
                        up: type('number.integer').describe(''),
                      }),
                    )
                      .array()
                      .describe(''),
                  }).describe(''),
                  pg_info: type({
                    object_stats: type({
                      num_object_copies: type('number.integer').describe(''),
                      num_objects: type('number.integer').describe(''),
                      num_objects_degraded: type('number.integer').describe(''),
                      num_objects_misplaced: type('number.integer').describe(''),
                      num_objects_unfound: type('number.integer').describe(''),
                    }).describe(''),
                    pgs_per_osd: type('number.integer').describe(''),
                    statuses: type('string').describe(''),
                  }).describe(''),
                  pools: type('string').describe(''),
                  rgw: type('number.integer').describe(''),
                  scrub_status: type('string').describe(''),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                type({
                  client_perf: type({
                    read_bytes_sec: type('number.integer').describe(''),
                    read_op_per_sec: type('number.integer').describe(''),
                    recovering_bytes_per_sec: type('number.integer').describe(''),
                    write_bytes_sec: type('number.integer').describe(''),
                    write_op_per_sec: type('number.integer').describe(''),
                  }).describe(''),
                  df: type({
                    stats: type({
                      total_avail_bytes: type('number.integer').describe(''),
                      total_bytes: type('number.integer').describe(''),
                      total_used_raw_bytes: type('number.integer').describe(''),
                    }).describe(''),
                  }).describe(''),
                  fs_map: type({
                    filesystems: type(
                      type({
                        mdsmap: type({
                          balancer: type('string').describe(''),
                          btime: type('string').describe(''),
                          compat: type({
                            compat: type('string').describe(''),
                            incompat: type('string').describe(''),
                            ro_compat: type('string').describe(''),
                          }).describe(''),
                          created: type('string').describe(''),
                          damaged: type('number.integer[]').describe(''),
                          data_pools: type('number.integer[]').describe(''),
                          enabled: type('boolean').describe(''),
                          epoch: type('number.integer').describe(''),
                          ever_allowed_features: type('number.integer').describe(''),
                          explicitly_allowed_features: type('number.integer').describe(''),
                          failed: type('number.integer[]').describe(''),
                          flags: type('number.integer').describe(''),
                          fs_name: type('string').describe(''),
                          in: type('number.integer[]').describe(''),
                          info: type('string').describe(''),
                          last_failure: type('number.integer').describe(''),
                          last_failure_osd_epoch: type('number.integer').describe(''),
                          max_file_size: type('number.integer').describe(''),
                          max_mds: type('number.integer').describe(''),
                          metadata_pool: type('number.integer').describe(''),
                          modified: type('string').describe(''),
                          required_client_features: type('string').describe(''),
                          root: type('number.integer').describe(''),
                          session_autoclose: type('number.integer').describe(''),
                          session_timeout: type('number.integer').describe(''),
                          standby_count_wanted: type('number.integer').describe(''),
                          stopped: type('number.integer[]').describe(''),
                          tableserver: type('number.integer').describe(''),
                          up: type('string').describe(''),
                        }).describe(''),
                        standbys: type('string').describe(''),
                      }),
                    )
                      .array()
                      .describe(''),
                  }).describe(''),
                  health: type({
                    checks: type('string').describe(''),
                    mutes: type('string').describe(''),
                    status: type('string').describe(''),
                  }).describe(''),
                  hosts: type('number.integer').describe(''),
                  iscsi_daemons: type({
                    down: type('number.integer').describe(''),
                    up: type('number.integer').describe(''),
                  }).describe(''),
                  mgr_map: type({
                    active_name: type('string').describe(''),
                    standbys: type('string').describe(''),
                  }).describe(''),
                  mon_status: type({
                    monmap: type({ mons: type('string').describe('') }).describe(''),
                    quorum: type('number.integer[]').describe(''),
                  }).describe(''),
                  osd_map: type({
                    osds: type(
                      type({
                        in: type('number.integer').describe(''),
                        up: type('number.integer').describe(''),
                      }),
                    )
                      .array()
                      .describe(''),
                  }).describe(''),
                  pg_info: type({
                    object_stats: type({
                      num_object_copies: type('number.integer').describe(''),
                      num_objects: type('number.integer').describe(''),
                      num_objects_degraded: type('number.integer').describe(''),
                      num_objects_misplaced: type('number.integer').describe(''),
                      num_objects_unfound: type('number.integer').describe(''),
                    }).describe(''),
                    pgs_per_osd: type('number.integer').describe(''),
                    statuses: type('string').describe(''),
                  }).describe(''),
                  pools: type('string').describe(''),
                  rgw: type('number.integer').describe(''),
                  scrub_status: type('string').describe(''),
                }),
              ),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: "Get Cluster's health report with lesser details",
      tags: ['Health'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/health/snapshot',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  fsid: type('string').describe('Cluster filesystem ID'),
                  fsmap: type({
                    num_active: type('number.integer').describe('Number of active mds'),
                    num_standbys: type('number.integer').describe('Standby MDS count'),
                  }).describe('Filesystem map details'),
                  health: type({
                    checks: type({
                      '<check_name>': type({
                        muted: type('boolean').describe('Whether the check is muted'),
                        severity: type('string').describe('Health severity level'),
                        summary: type({
                          count: type('number.integer').describe('Occurrence count'),
                          message: type('string').describe('Human-readable summary'),
                        }).describe('Summary details'),
                      }).describe('Individual health check object'),
                    }).describe('Health checks keyed by name'),
                    mutes: type('string[]').describe('List of muted check names'),
                    status: type('string').describe('Overall health status'),
                  }).describe('Cluster health overview'),
                  mgrmap: type({
                    num_active: type('number.integer').describe('Number of active managers'),
                    num_standbys: type('number.integer').describe('Standby manager count'),
                  }).describe('Manager map details'),
                  monmap: type({
                    num_mons: type('number.integer').describe('Number of monitors'),
                    quorum: type('number.integer[]').describe('List of monitors in quorum'),
                  }).describe('Monitor map details'),
                  num_hosts: type('number.integer').describe('Count of hosts'),
                  num_hosts_available: type('number.integer').describe('Count of available hosts'),
                  num_iscsi_gateways: type({
                    down: type('number.integer').describe('Count of iSCSI gateways not running'),
                    up: type('number.integer').describe('Count of iSCSI gateways running'),
                  }).describe('Iscsi gateways status'),
                  num_rgw_gateways: type('number.integer').describe(
                    'Count of RGW gateway daemons running',
                  ),
                  osdmap: type({
                    in: type('number.integer').describe('Number of OSDs in'),
                    num_osds: type('number.integer').describe('Total OSD count'),
                    up: type('number.integer').describe('Number of OSDs up'),
                  }).describe('OSD map details'),
                  pgmap: type({
                    bytes_total: type('number.integer').describe('Total capacity in bytes'),
                    bytes_used: type('number.integer').describe('Used capacity in bytes'),
                    num_pgs: type('number.integer').describe('Total PG count'),
                    num_pools: type('number.integer').describe('Number of pools'),
                    pgs_by_state: type(
                      type({
                        count: type('number.integer').describe('Count of PGs in this state'),
                        state_name: type('string').describe('Placement group state'),
                      }),
                    )
                      .array()
                      .describe('List of PG counts by state'),
                    recovering_bytes_per_sec:
                      type('number.integer').describe('Total recovery in bytes'),
                  }).describe('Placement group map details'),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                type({
                  fsid: type('string').describe('Cluster filesystem ID'),
                  fsmap: type({
                    num_active: type('number.integer').describe('Number of active mds'),
                    num_standbys: type('number.integer').describe('Standby MDS count'),
                  }).describe('Filesystem map details'),
                  health: type({
                    checks: type({
                      '<check_name>': type({
                        muted: type('boolean').describe('Whether the check is muted'),
                        severity: type('string').describe('Health severity level'),
                        summary: type({
                          count: type('number.integer').describe('Occurrence count'),
                          message: type('string').describe('Human-readable summary'),
                        }).describe('Summary details'),
                      }).describe('Individual health check object'),
                    }).describe('Health checks keyed by name'),
                    mutes: type('string[]').describe('List of muted check names'),
                    status: type('string').describe('Overall health status'),
                  }).describe('Cluster health overview'),
                  mgrmap: type({
                    num_active: type('number.integer').describe('Number of active managers'),
                    num_standbys: type('number.integer').describe('Standby manager count'),
                  }).describe('Manager map details'),
                  monmap: type({
                    num_mons: type('number.integer').describe('Number of monitors'),
                    quorum: type('number.integer[]').describe('List of monitors in quorum'),
                  }).describe('Monitor map details'),
                  num_hosts: type('number.integer').describe('Count of hosts'),
                  num_hosts_available: type('number.integer').describe('Count of available hosts'),
                  num_iscsi_gateways: type({
                    down: type('number.integer').describe('Count of iSCSI gateways not running'),
                    up: type('number.integer').describe('Count of iSCSI gateways running'),
                  }).describe('Iscsi gateways status'),
                  num_rgw_gateways: type('number.integer').describe(
                    'Count of RGW gateway daemons running',
                  ),
                  osdmap: type({
                    in: type('number.integer').describe('Number of OSDs in'),
                    num_osds: type('number.integer').describe('Total OSD count'),
                    up: type('number.integer').describe('Number of OSDs up'),
                  }).describe('OSD map details'),
                  pgmap: type({
                    bytes_total: type('number.integer').describe('Total capacity in bytes'),
                    bytes_used: type('number.integer').describe('Used capacity in bytes'),
                    num_pgs: type('number.integer').describe('Total PG count'),
                    num_pools: type('number.integer').describe('Number of pools'),
                    pgs_by_state: type(
                      type({
                        count: type('number.integer').describe('Count of PGs in this state'),
                        state_name: type('string').describe('Placement group state'),
                      }),
                    )
                      .array()
                      .describe('List of PG counts by state'),
                    recovering_bytes_per_sec:
                      type('number.integer').describe('Total recovery in bytes'),
                  }).describe('Placement group map details'),
                }),
              ),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary:
        'Get a quick overview of cluster health at a moment, analogous to the ceph status command in CLI.',
      tags: ['Health'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/host',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  addr: type('string').describe('Host address'),
                  ceph_version: type('string').describe('Ceph version'),
                  hostname: type('string').describe('Hostname'),
                  labels: type('string[]').describe('Labels related to the host'),
                  service_instances: type(
                    type({
                      count: type('number.integer').describe('Number of instances of the service'),
                      type: type('string').describe('type of service'),
                    }),
                  )
                    .array()
                    .describe('Service instances related to the host'),
                  service_type: type('string').describe(''),
                  services: type(
                    type({
                      id: type('string').describe('Service Id'),
                      type: type('string').describe('type of service'),
                    }),
                  )
                    .array()
                    .describe('Services related to the host'),
                  sources: type({
                    ceph: type('boolean').describe(''),
                    orchestrator: type('boolean').describe(''),
                  }).describe('Host Sources'),
                  status: type('string').describe(''),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.3+json': {
              schema: resolver(
                type({
                  addr: type('string').describe('Host address'),
                  ceph_version: type('string').describe('Ceph version'),
                  hostname: type('string').describe('Hostname'),
                  labels: type('string[]').describe('Labels related to the host'),
                  service_instances: type(
                    type({
                      count: type('number.integer').describe('Number of instances of the service'),
                      type: type('string').describe('type of service'),
                    }),
                  )
                    .array()
                    .describe('Service instances related to the host'),
                  service_type: type('string').describe(''),
                  services: type(
                    type({
                      id: type('string').describe('Service Id'),
                      type: type('string').describe('type of service'),
                    }),
                  )
                    .array()
                    .describe('Services related to the host'),
                  sources: type({
                    ceph: type('boolean').describe(''),
                    orchestrator: type('boolean').describe(''),
                  }).describe('Host Sources'),
                  status: type('string').describe(''),
                }),
              ),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'List Host Specifications',
      tags: ['Host'],
    }),
    validator(
      'query',
      type({
        'sources?': 'string',
        'facts?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
        'sort?': 'string',
        'include_service_instances?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/host',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v0.1+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v0.1+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Host'],
    }),
    validator(
      'json',
      type({
        'addr?': type('string').describe('Network Address'),
        hostname: type('string').describe('Hostname'),
        'labels?': type('string[]').describe('Host Labels'),
        'status?': type('string').describe('Host Status'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/host/:hostname',
    describeRoute({
      description:
        '\n        Get the specified host.\n        :raises: cherrypy.HTTPError: If host not found.\n        ',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.2+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Host'],
    }),
    validator('param', type({ hostname: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/host/:hostname',
    describeRoute({
      description:
        '\n        Update the specified host.\n        Note, this is only supported when Ceph Orchestrator is enabled.\n        :param hostname: The name of the host to be processed.\n        :param update_labels: To update the labels.\n        :param labels: List of labels.\n        :param maintenance: Enter/Exit maintenance mode.\n        :param force: Force enter maintenance mode.\n        :param drain: Drain host\n        ',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v0.1+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v0.1+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Host'],
    }),
    validator('param', type({ hostname: 'string' })),
    validator(
      'json',
      type({
        'drain?': type('boolean').describe('Drain Host'),
        'force?': type('boolean').describe('Force Enter Maintenance'),
        'labels?': type('string[]').describe('Host Labels'),
        'maintenance?': type('boolean').describe('Enter/Exit Maintenance'),
        'update_labels?': type('boolean').describe('Update Labels'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/host/:hostname',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource deleted.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Host'],
    }),
    validator('param', type({ hostname: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/host/:hostname/daemons',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Host'],
    }),
    validator('param', type({ hostname: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/host/:hostname/devices',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Host'],
    }),
    validator('param', type({ hostname: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/host/:hostname/identify_device',
    describeRoute({
      description:
        '\n        Identify a device by switching on the device light for N seconds.\n        :param hostname: The hostname of the device to process.\n        :param device: The device identifier to process, e.g. ``/dev/dm-0`` or\n        ``ABC1234DEF567-1R1234_ABC8DE0Q``.\n        :param duration: The duration in seconds how long the LED should flash.\n        ',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Host'],
    }),
    validator('param', type({ hostname: 'string' })),
    validator('json', type({ device: 'string', duration: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/host/:hostname/inventory',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  addr: type('string').describe('Host address'),
                  devices: type(
                    type({
                      available: type('boolean').describe(
                        'If the device can be provisioned to an OSD',
                      ),
                      device_id: type('string').describe("Device's udev ID"),
                      human_readable_type: type('string').describe('Device type. ssd or hdd'),
                      lsm_data: type({
                        errors: type('string[]').describe(''),
                        health: type('string').describe(''),
                        ledSupport: type({
                          FAILstatus: type('string').describe(''),
                          FAILsupport: type('string').describe(''),
                          IDENTstatus: type('string').describe(''),
                          IDENTsupport: type('string').describe(''),
                        }).describe(''),
                        linkSpeed: type('string').describe(''),
                        mediaType: type('string').describe(''),
                        rpm: type('string').describe(''),
                        serialNum: type('string').describe(''),
                        transport: type('string').describe(''),
                      }).describe(''),
                      lvs: type(
                        type({
                          block_uuid: type('string').describe(''),
                          cluster_fsid: type('string').describe(''),
                          cluster_name: type('string').describe(''),
                          name: type('string').describe(''),
                          osd_fsid: type('string').describe(''),
                          osd_id: type('string').describe(''),
                          osdspec_affinity: type('string').describe(''),
                          type: type('string').describe(''),
                        }),
                      )
                        .array()
                        .describe(''),
                      osd_ids: type('number.integer[]').describe('Device OSD IDs'),
                      path: type('string').describe('Device path'),
                      rejected_reasons: type('string[]').describe(''),
                      sys_api: type({
                        human_readable_size: type('string').describe(''),
                        locked: type('number.integer').describe(''),
                        model: type('string').describe(''),
                        nr_requests: type('string').describe(''),
                        partitions: type({
                          partition_name: type({
                            holders: type('string[]').describe(''),
                            human_readable_size: type('string').describe(''),
                            sectors: type('string').describe(''),
                            sectorsize: type('number.integer').describe(''),
                            size: type('number.integer').describe(''),
                            start: type('string').describe(''),
                          }).describe(''),
                        }).describe(''),
                        path: type('string').describe(''),
                        removable: type('string').describe(''),
                        rev: type('string').describe(''),
                        ro: type('string').describe(''),
                        rotational: type('string').describe(''),
                        sas_address: type('string').describe(''),
                        sas_device_handle: type('string').describe(''),
                        scheduler_mode: type('string').describe(''),
                        sectors: type('number.integer').describe(''),
                        sectorsize: type('string').describe(''),
                        size: type('number.integer').describe(''),
                        support_discard: type('string').describe(''),
                        vendor: type('string').describe(''),
                      }).describe(''),
                    }),
                  )
                    .array()
                    .describe('Host devices'),
                  labels: type('string[]').describe('Host labels'),
                  name: type('string').describe('Hostname'),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                type({
                  addr: type('string').describe('Host address'),
                  devices: type(
                    type({
                      available: type('boolean').describe(
                        'If the device can be provisioned to an OSD',
                      ),
                      device_id: type('string').describe("Device's udev ID"),
                      human_readable_type: type('string').describe('Device type. ssd or hdd'),
                      lsm_data: type({
                        errors: type('string[]').describe(''),
                        health: type('string').describe(''),
                        ledSupport: type({
                          FAILstatus: type('string').describe(''),
                          FAILsupport: type('string').describe(''),
                          IDENTstatus: type('string').describe(''),
                          IDENTsupport: type('string').describe(''),
                        }).describe(''),
                        linkSpeed: type('string').describe(''),
                        mediaType: type('string').describe(''),
                        rpm: type('string').describe(''),
                        serialNum: type('string').describe(''),
                        transport: type('string').describe(''),
                      }).describe(''),
                      lvs: type(
                        type({
                          block_uuid: type('string').describe(''),
                          cluster_fsid: type('string').describe(''),
                          cluster_name: type('string').describe(''),
                          name: type('string').describe(''),
                          osd_fsid: type('string').describe(''),
                          osd_id: type('string').describe(''),
                          osdspec_affinity: type('string').describe(''),
                          type: type('string').describe(''),
                        }),
                      )
                        .array()
                        .describe(''),
                      osd_ids: type('number.integer[]').describe('Device OSD IDs'),
                      path: type('string').describe('Device path'),
                      rejected_reasons: type('string[]').describe(''),
                      sys_api: type({
                        human_readable_size: type('string').describe(''),
                        locked: type('number.integer').describe(''),
                        model: type('string').describe(''),
                        nr_requests: type('string').describe(''),
                        partitions: type({
                          partition_name: type({
                            holders: type('string[]').describe(''),
                            human_readable_size: type('string').describe(''),
                            sectors: type('string').describe(''),
                            sectorsize: type('number.integer').describe(''),
                            size: type('number.integer').describe(''),
                            start: type('string').describe(''),
                          }).describe(''),
                        }).describe(''),
                        path: type('string').describe(''),
                        removable: type('string').describe(''),
                        rev: type('string').describe(''),
                        ro: type('string').describe(''),
                        rotational: type('string').describe(''),
                        sas_address: type('string').describe(''),
                        sas_device_handle: type('string').describe(''),
                        scheduler_mode: type('string').describe(''),
                        sectors: type('number.integer').describe(''),
                        sectorsize: type('string').describe(''),
                        size: type('number.integer').describe(''),
                        support_discard: type('string').describe(''),
                        vendor: type('string').describe(''),
                      }).describe(''),
                    }),
                  )
                    .array()
                    .describe('Host devices'),
                  labels: type('string[]').describe('Host labels'),
                  name: type('string').describe('Hostname'),
                }),
              ),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Get inventory of a host',
      tags: ['Host'],
    }),
    validator('param', type({ hostname: 'string' })),
    validator('query', type({ 'refresh?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/host/:hostname/smart',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Host'],
    }),
    validator('param', type({ hostname: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/iscsi/discoveryauth',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'mutual_password?': type('string').describe(''),
                    'mutual_user?': type('string').describe(''),
                    'password?': type('string').describe('password'),
                    'user?': type('string').describe('username'),
                  }),
                ).array(),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                type(
                  type({
                    'mutual_password?': type('string').describe(''),
                    'mutual_user?': type('string').describe(''),
                    'password?': type('string').describe('password'),
                    'user?': type('string').describe('username'),
                  }),
                ).array(),
              ),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Get Iscsi discoveryauth Details',
      tags: ['Iscsi'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/iscsi/discoveryauth',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Set Iscsi discoveryauth',
      tags: ['Iscsi'],
    }),
    validator(
      'query',
      type({
        user: 'string',
        password: 'string',
        mutual_user: 'string',
        mutual_password: 'string',
      }),
    ),
    validator(
      'json',
      type({
        mutual_password: type('string').describe('Mutual Password'),
        mutual_user: type('string').describe('Mutual UserName'),
        password: type('string').describe('Password'),
        user: type('string').describe('Username'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/iscsi/target',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['IscsiTarget'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/iscsi/target',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['IscsiTarget'],
    }),
    validator(
      'json',
      type({
        'acl_enabled?': 'string',
        'auth?': 'string',
        'clients?': 'string',
        'disks?': 'string',
        'groups?': 'string',
        'portals?': 'string',
        'target_controls?': 'string',
        'target_iqn?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/iscsi/target/:target_iqn',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['IscsiTarget'],
    }),
    validator('param', type({ target_iqn: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/iscsi/target/:target_iqn',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['IscsiTarget'],
    }),
    validator('param', type({ target_iqn: 'string' })),
    validator(
      'json',
      type({
        'acl_enabled?': 'string',
        'auth?': 'string',
        'clients?': 'string',
        'disks?': 'string',
        'groups?': 'string',
        'new_target_iqn?': 'string',
        'portals?': 'string',
        'target_controls?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/iscsi/target/:target_iqn',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource deleted.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['IscsiTarget'],
    }),
    validator('param', type({ target_iqn: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logs/all',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  audit_log: type(
                    type({
                      addrs: type({
                        addrvec: type(
                          type({
                            addr: type('string').describe('IP Address'),
                            nonce: type('number.integer').describe(''),
                            type: type('string').describe(''),
                          }),
                        )
                          .array()
                          .describe(''),
                      }).describe(''),
                      channel: type('string').describe(''),
                      message: type('string').describe(''),
                      name: type('string').describe(''),
                      priority: type('string').describe(''),
                      rank: type('string').describe(''),
                      seq: type('number.integer').describe(''),
                      stamp: type('string').describe(''),
                    }),
                  )
                    .array()
                    .describe('Audit log'),
                  clog: type('string[]').describe(''),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                type({
                  audit_log: type(
                    type({
                      addrs: type({
                        addrvec: type(
                          type({
                            addr: type('string').describe('IP Address'),
                            nonce: type('number.integer').describe(''),
                            type: type('string').describe(''),
                          }),
                        )
                          .array()
                          .describe(''),
                      }).describe(''),
                      channel: type('string').describe(''),
                      message: type('string').describe(''),
                      name: type('string').describe(''),
                      priority: type('string').describe(''),
                      rank: type('string').describe(''),
                      seq: type('number.integer').describe(''),
                      stamp: type('string').describe(''),
                    }),
                  )
                    .array()
                    .describe('Audit log'),
                  clog: type('string[]').describe(''),
                }),
              ),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Display Logs Configuration',
      tags: ['Logs'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/loki/label/:name/values',
    describeRoute({
      description:
        '\n        List known values for a label within a time span.\n\n        Accepts Loki query params: start, end, since, query.\n        ',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Loki'],
    }),
    validator('param', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/loki/labels',
    describeRoute({
      description:
        '\n        List known label names within a time span.\n\n        Accepts Loki query params: start, end, since, query.\n        ',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Loki'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/loki/query',
    describeRoute({
      description:
        '\n        Instant query against Loki.\n\n        Evaluates a LogQL query at a single point in time. Intended for metric\n        queries such as rate() or count_over_time(). Accepts Loki query params:\n        query, limit, time, direction.\n        ',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Loki'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/loki/query_range',
    describeRoute({
      description:
        '\n        Range query against Loki.\n\n        Queries logs or metrics over a time range. Accepts Loki query params:\n        query, limit, start, end, since, step, interval, direction.\n        ',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Loki'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/mgr/module',
    describeRoute({
      description:
        "\n        Get the list of managed modules.\n        :return: A list of objects with the fields 'enabled', 'name' and 'options'.\n        :rtype: list\n        ",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'always_on?': type('boolean').describe('Is it an always on module?'),
                    'enabled?': type('boolean').describe('Is Module Enabled'),
                    'name?': type('string').describe('Module Name'),
                    'options?': type({
                      Option_name: type({
                        default_value: type('number.integer').describe(
                          'Default value for the option',
                        ),
                        desc: type('string').describe('Description of the option'),
                        enum_allowed: type('string[]').describe(''),
                        flags: type('number.integer').describe('List of flags associated'),
                        level: type('string').describe('Option level'),
                        long_desc: type('string').describe('Elaborated description'),
                        max: type('string').describe('Maximum value'),
                        min: type('string').describe('Minimum value'),
                        name: type('string').describe('Name of the option'),
                        see_also: type('string[]').describe('Related options'),
                        tags: type('string[]').describe('Tags associated with the option'),
                        type: type('string').describe('Type of the option'),
                      }).describe('Options'),
                    }).describe('Module Options'),
                  }),
                ).array(),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                type(
                  type({
                    'always_on?': type('boolean').describe('Is it an always on module?'),
                    'enabled?': type('boolean').describe('Is Module Enabled'),
                    'name?': type('string').describe('Module Name'),
                    'options?': type({
                      Option_name: type({
                        default_value: type('number.integer').describe(
                          'Default value for the option',
                        ),
                        desc: type('string').describe('Description of the option'),
                        enum_allowed: type('string[]').describe(''),
                        flags: type('number.integer').describe('List of flags associated'),
                        level: type('string').describe('Option level'),
                        long_desc: type('string').describe('Elaborated description'),
                        max: type('string').describe('Maximum value'),
                        min: type('string').describe('Minimum value'),
                        name: type('string').describe('Name of the option'),
                        see_also: type('string[]').describe('Related options'),
                        tags: type('string[]').describe('Tags associated with the option'),
                        type: type('string').describe('Type of the option'),
                      }).describe('Options'),
                    }).describe('Module Options'),
                  }),
                ).array(),
              ),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'List Mgr modules',
      tags: ['MgrModule'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/mgr/module/:module_name',
    describeRoute({
      description:
        '\n        Retrieve the values of the persistent configuration settings.\n        :param module_name: The name of the Ceph Mgr module.\n        :type module_name: str\n        :return: The values of the module options.\n        :rtype: dict\n        ',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['MgrModule'],
    }),
    validator('param', type({ module_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/mgr/module/:module_name',
    describeRoute({
      description:
        '\n        Set the values of the persistent configuration settings.\n        :param module_name: The name of the Ceph Mgr module.\n        :type module_name: str\n        :param config: The values of the module options to be stored.\n        :type config: dict\n        ',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['MgrModule'],
    }),
    validator('param', type({ module_name: 'string' })),
    validator('json', type({ config: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/mgr/module/:module_name/disable',
    describeRoute({
      description:
        '\n        Disable the specified Ceph Mgr module.\n        :param module_name: The name of the Ceph Mgr module.\n        :type module_name: str\n        ',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['MgrModule'],
    }),
    validator('param', type({ module_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/mgr/module/:module_name/enable',
    describeRoute({
      description:
        '\n        Enable the specified Ceph Mgr module.\n        :param module_name: The name of the Ceph Mgr module.\n        :type module_name: str\n        :param force: Force enablement when not all mgr daemons support the module.\n        :type force: bool\n        ',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Enable Mgr module',
      tags: ['MgrModule'],
    }),
    validator('param', type({ module_name: 'string' })),
    validator(
      'json',
      type({
        'force?': type('boolean').describe(
          'Force enablement when not all mgr daemons support the module',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/mgr/module/:module_name/options',
    describeRoute({
      description:
        '\n        Get the module options of the specified Ceph Mgr module.\n        :param module_name: The name of the Ceph Mgr module.\n        :type module_name: str\n        :return: The module options as list of dicts.\n        :rtype: list\n        ',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['MgrModule'],
    }),
    validator('param', type({ module_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/monitor',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  in_quorum: type(
                    type({
                      addr: type('string').describe(''),
                      name: type('string').describe(''),
                      priority: type('number.integer').describe(''),
                      public_addr: type('string').describe(''),
                      public_addrs: type({
                        addrvec: type(
                          type({
                            addr: type('string').describe(''),
                            nonce: type('number.integer').describe(''),
                            type: type('string').describe(''),
                          }),
                        )
                          .array()
                          .describe(''),
                      }).describe(''),
                      rank: type('number.integer').describe(''),
                      stats: type({ num_sessions: type('number.integer[]').describe('') }).describe(
                        '',
                      ),
                      weight: type('number.integer').describe(''),
                    }),
                  )
                    .array()
                    .describe(''),
                  mon_status: type({
                    election_epoch: type('number.integer').describe(''),
                    extra_probe_peers: type('string[]').describe(''),
                    feature_map: type({
                      client: type(
                        type({
                          features: type('string').describe(''),
                          num: type('number.integer').describe(''),
                          release: type('string').describe(''),
                        }),
                      )
                        .array()
                        .describe(''),
                      mds: type(
                        type({
                          features: type('string').describe(''),
                          num: type('number.integer').describe(''),
                          release: type('string').describe(''),
                        }),
                      )
                        .array()
                        .describe(''),
                      mgr: type(
                        type({
                          features: type('string').describe(''),
                          num: type('number.integer').describe(''),
                          release: type('string').describe(''),
                        }),
                      )
                        .array()
                        .describe(''),
                      mon: type(
                        type({
                          features: type('string').describe(''),
                          num: type('number.integer').describe(''),
                          release: type('string').describe(''),
                        }),
                      )
                        .array()
                        .describe(''),
                    }).describe(''),
                    features: type({
                      quorum_con: type('string').describe(''),
                      quorum_mon: type('string[]').describe(''),
                      required_con: type('string').describe(''),
                      required_mon: type('number.integer[]').describe(''),
                    }).describe(''),
                    monmap: type({
                      created: type('string').describe(''),
                      epoch: type('number.integer').describe(''),
                      features: type({
                        optional: type('string[]').describe(''),
                        persistent: type('string[]').describe(''),
                      }).describe(''),
                      fsid: type('string').describe(''),
                      min_mon_release: type('number.integer').describe(''),
                      min_mon_release_name: type('string').describe(''),
                      modified: type('string').describe(''),
                      mons: type(
                        type({
                          addr: type('string').describe(''),
                          name: type('string').describe(''),
                          priority: type('number.integer').describe(''),
                          public_addr: type('string').describe(''),
                          public_addrs: type({
                            addrvec: type(
                              type({
                                addr: type('string').describe(''),
                                nonce: type('number.integer').describe(''),
                                type: type('string').describe(''),
                              }),
                            )
                              .array()
                              .describe(''),
                          }).describe(''),
                          rank: type('number.integer').describe(''),
                          stats: type({
                            num_sessions: type('number.integer[]').describe(''),
                          }).describe(''),
                          weight: type('number.integer').describe(''),
                        }),
                      )
                        .array()
                        .describe(''),
                    }).describe(''),
                    name: type('string').describe(''),
                    outside_quorum: type('string[]').describe(''),
                    quorum: type('number.integer[]').describe(''),
                    quorum_age: type('number.integer').describe(''),
                    rank: type('number.integer').describe(''),
                    state: type('string').describe(''),
                    sync_provider: type('string[]').describe(''),
                  }).describe(''),
                  out_quorum: type('number.integer[]').describe(''),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                type({
                  in_quorum: type(
                    type({
                      addr: type('string').describe(''),
                      name: type('string').describe(''),
                      priority: type('number.integer').describe(''),
                      public_addr: type('string').describe(''),
                      public_addrs: type({
                        addrvec: type(
                          type({
                            addr: type('string').describe(''),
                            nonce: type('number.integer').describe(''),
                            type: type('string').describe(''),
                          }),
                        )
                          .array()
                          .describe(''),
                      }).describe(''),
                      rank: type('number.integer').describe(''),
                      stats: type({ num_sessions: type('number.integer[]').describe('') }).describe(
                        '',
                      ),
                      weight: type('number.integer').describe(''),
                    }),
                  )
                    .array()
                    .describe(''),
                  mon_status: type({
                    election_epoch: type('number.integer').describe(''),
                    extra_probe_peers: type('string[]').describe(''),
                    feature_map: type({
                      client: type(
                        type({
                          features: type('string').describe(''),
                          num: type('number.integer').describe(''),
                          release: type('string').describe(''),
                        }),
                      )
                        .array()
                        .describe(''),
                      mds: type(
                        type({
                          features: type('string').describe(''),
                          num: type('number.integer').describe(''),
                          release: type('string').describe(''),
                        }),
                      )
                        .array()
                        .describe(''),
                      mgr: type(
                        type({
                          features: type('string').describe(''),
                          num: type('number.integer').describe(''),
                          release: type('string').describe(''),
                        }),
                      )
                        .array()
                        .describe(''),
                      mon: type(
                        type({
                          features: type('string').describe(''),
                          num: type('number.integer').describe(''),
                          release: type('string').describe(''),
                        }),
                      )
                        .array()
                        .describe(''),
                    }).describe(''),
                    features: type({
                      quorum_con: type('string').describe(''),
                      quorum_mon: type('string[]').describe(''),
                      required_con: type('string').describe(''),
                      required_mon: type('number.integer[]').describe(''),
                    }).describe(''),
                    monmap: type({
                      created: type('string').describe(''),
                      epoch: type('number.integer').describe(''),
                      features: type({
                        optional: type('string[]').describe(''),
                        persistent: type('string[]').describe(''),
                      }).describe(''),
                      fsid: type('string').describe(''),
                      min_mon_release: type('number.integer').describe(''),
                      min_mon_release_name: type('string').describe(''),
                      modified: type('string').describe(''),
                      mons: type(
                        type({
                          addr: type('string').describe(''),
                          name: type('string').describe(''),
                          priority: type('number.integer').describe(''),
                          public_addr: type('string').describe(''),
                          public_addrs: type({
                            addrvec: type(
                              type({
                                addr: type('string').describe(''),
                                nonce: type('number.integer').describe(''),
                                type: type('string').describe(''),
                              }),
                            )
                              .array()
                              .describe(''),
                          }).describe(''),
                          rank: type('number.integer').describe(''),
                          stats: type({
                            num_sessions: type('number.integer[]').describe(''),
                          }).describe(''),
                          weight: type('number.integer').describe(''),
                        }),
                      )
                        .array()
                        .describe(''),
                    }).describe(''),
                    name: type('string').describe(''),
                    outside_quorum: type('string[]').describe(''),
                    quorum: type('number.integer[]').describe(''),
                    quorum_age: type('number.integer').describe(''),
                    rank: type('number.integer').describe(''),
                    state: type('string').describe(''),
                    sync_provider: type('string[]').describe(''),
                  }).describe(''),
                  out_quorum: type('number.integer[]').describe(''),
                }),
              ),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Get Monitor Details',
      tags: ['Monitor'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/motd',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Motd'],
    }),
    validator('json', type({ expires: 'string', message: 'string', severity: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/motd/clear',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource deleted.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Motd'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/multi-cluster/auth',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Authenticate to a remote cluster',
      tags: ['Multi-cluster'],
    }),
    validator(
      'json',
      type({
        cluster_alias: 'string',
        'hub_url?': 'string',
        'password?': 'string',
        'ssl_certificate?': 'string',
        'ssl_verify?': 'boolean',
        'ttl?': 'string',
        url: 'string',
        username: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/multi-cluster/check_token_status',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Multi-cluster'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/multi-cluster/delete_cluster/:cluster_name/:cluster_user',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource deleted.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Multi-cluster'],
    }),
    validator('param', type({ cluster_name: 'string', cluster_user: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/multi-cluster/edit_cluster',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Multi-cluster'],
    }),
    validator(
      'json',
      type({
        cluster_alias: 'string',
        name: 'string',
        'ssl_certificate?': 'string',
        url: 'string',
        username: 'string',
        'verify?': 'boolean',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/multi-cluster/get_config',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Multi-cluster'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/multi-cluster/get_prometheus_api_url',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Multi-cluster'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/multi-cluster/reconnect_cluster',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Multi-cluster'],
    }),
    validator(
      'json',
      type({
        'cluster_token?': 'string',
        'password?': 'string',
        'ssl_certificate?': 'string',
        'ssl_verify?': 'boolean',
        'ttl?': 'string',
        url: 'string',
        'username?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/multi-cluster/security_config',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Multi-cluster'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/multi-cluster/set_config',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Multi-cluster'],
    }),
    validator('json', type({ config: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nfs-ganesha/cluster',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'backend?': type(
                      type({
                        hostname: type('string').describe('Backend hostname'),
                        ip: type('string').describe('Backend IP address'),
                        'port?': type('number.integer').describe('Backend port'),
                        'status?': type('string').describe('Backend daemon status'),
                      }),
                    )
                      .array()
                      .describe('List of NFS backend daemons'),
                    'deployment_type?': type('string').describe(
                      'Deployment type (standalone, active-active, or active-passive)',
                    ),
                    'enable_nfsv3?': type('boolean').describe(
                      'Whether NFSv3 is enabled for the cluster',
                    ),
                    'enable_rdma?': type('boolean').describe(
                      'Whether RDMA transport is enabled for the cluster',
                    ),
                    'error?': type('string').describe(
                      'Error encountered while fetching the cluster info',
                    ),
                    'ingress_mode?': type('string').describe('Ingress mode'),
                    'monitor_port?': type('number.integer').describe('Monitor port'),
                    'name?': type('string').describe('Cluster identifier'),
                    'placement?': type({
                      'count?': type('number.integer').describe('Number of daemons'),
                      'hosts?': type('string[]').describe('List of hosts'),
                      'label?': type('string').describe('Host label'),
                    }).describe('Orchestrator placement specification'),
                    'port?': type('number.integer').describe('Ingress port'),
                    'virtual_ip?': type('string').describe('Virtual IP address'),
                  }),
                ).array(),
              ),
            },
            'application/vnd.ceph.api.v0.1+json': {
              schema: resolver(
                type(
                  type({
                    'backend?': type(
                      type({
                        hostname: type('string').describe('Backend hostname'),
                        ip: type('string').describe('Backend IP address'),
                        'port?': type('number.integer').describe('Backend port'),
                        'status?': type('string').describe('Backend daemon status'),
                      }),
                    )
                      .array()
                      .describe('List of NFS backend daemons'),
                    'deployment_type?': type('string').describe(
                      'Deployment type (standalone, active-active, or active-passive)',
                    ),
                    'enable_nfsv3?': type('boolean').describe(
                      'Whether NFSv3 is enabled for the cluster',
                    ),
                    'enable_rdma?': type('boolean').describe(
                      'Whether RDMA transport is enabled for the cluster',
                    ),
                    'error?': type('string').describe(
                      'Error encountered while fetching the cluster info',
                    ),
                    'ingress_mode?': type('string').describe('Ingress mode'),
                    'monitor_port?': type('number.integer').describe('Monitor port'),
                    'name?': type('string').describe('Cluster identifier'),
                    'placement?': type({
                      'count?': type('number.integer').describe('Number of daemons'),
                      'hosts?': type('string[]').describe('List of hosts'),
                      'label?': type('string').describe('Host label'),
                    }).describe('Orchestrator placement specification'),
                    'port?': type('number.integer').describe('Ingress port'),
                    'virtual_ip?': type('string').describe('Virtual IP address'),
                  }),
                ).array(),
              ),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'List NFS-Ganesha clusters',
      tags: ['NFS-Ganesha'],
    }),
    validator(
      'query',
      type({
        'info?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/nfs-ganesha/cluster',
    describeRoute({
      description: 'Create an NFS-Ganesha cluster.',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Create an NFS cluster',
      tags: ['NFS-Ganesha'],
    }),
    validator(
      'json',
      type({
        'bind_addrs?': type(type({})).array().describe('Host to IP bind address mappings'),
        cluster_id: type('string').describe('Cluster identifier'),
        'enable_nfsv3?': type('boolean').describe('Enable NFSv3 protocol'),
        'enable_rdma?': type('boolean').describe('Enable NFS over RDMA'),
        'ingress?': type('boolean').describe('Enable ingress'),
        'ingress_mode?': type('string').describe(
          'Ingress mode (one of: keepalive-only, haproxy-standard, haproxy-protocol)',
        ),
        'ingress_placement?': type('string').describe('Ingress placement spec'),
        'monitoring_addrs?': type(type({}))
          .array()
          .describe('Host to IP monitoring address mappings'),
        'monitoring_port?': type('number.integer').describe('Monitoring port'),
        'networks?': type('string[]').describe('Public networks'),
        'placement?': type('string').describe(
          'Placement spec as string (e.g. "2 host1 host2") or object with hosts/label/count properties',
        ),
        'port?': type('number.integer').describe('Port to use'),
        'rdma_port?': type('number.integer').describe('RDMA port'),
        'virtual_ip?': type('string').describe('Virtual IP for ingress'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nfs-ganesha/cluster/:cluster_id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  backend: type(
                    type({
                      hostname: type('string').describe('Backend hostname'),
                      ip: type('string').describe('Backend IP address'),
                      'port?': type('number.integer').describe('Backend port'),
                      'status?': type('string').describe('Backend daemon status'),
                    }),
                  )
                    .array()
                    .describe('List of NFS backend daemons'),
                  'deployment_type?': type('string').describe(
                    'Deployment type (standalone, active-active, or active-passive)',
                  ),
                  'enable_nfsv3?': type('boolean').describe(
                    'Whether NFSv3 is enabled for the cluster',
                  ),
                  'enable_rdma?': type('boolean').describe(
                    'Whether RDMA transport is enabled for the cluster',
                  ),
                  'error?': type('string').describe(
                    'Error encountered while fetching the cluster info',
                  ),
                  'ingress_mode?': type('string').describe('Ingress mode'),
                  'monitor_port?': type('number.integer').describe('Monitor port'),
                  name: type('string').describe('Cluster identifier'),
                  placement: type({
                    'count?': type('number.integer').describe('Number of daemons'),
                    'hosts?': type('string[]').describe('List of hosts'),
                    'label?': type('string').describe('Host label'),
                  }).describe('Orchestrator placement specification'),
                  'port?': type('number.integer').describe('Ingress port'),
                  'virtual_ip?': type('string').describe('Virtual IP address'),
                }),
              ),
            },
            'application/vnd.ceph.api.v0.1+json': {
              schema: resolver(
                type({
                  backend: type(
                    type({
                      hostname: type('string').describe('Backend hostname'),
                      ip: type('string').describe('Backend IP address'),
                      'port?': type('number.integer').describe('Backend port'),
                      'status?': type('string').describe('Backend daemon status'),
                    }),
                  )
                    .array()
                    .describe('List of NFS backend daemons'),
                  'deployment_type?': type('string').describe(
                    'Deployment type (standalone, active-active, or active-passive)',
                  ),
                  'enable_nfsv3?': type('boolean').describe(
                    'Whether NFSv3 is enabled for the cluster',
                  ),
                  'enable_rdma?': type('boolean').describe(
                    'Whether RDMA transport is enabled for the cluster',
                  ),
                  'error?': type('string').describe(
                    'Error encountered while fetching the cluster info',
                  ),
                  'ingress_mode?': type('string').describe('Ingress mode'),
                  'monitor_port?': type('number.integer').describe('Monitor port'),
                  name: type('string').describe('Cluster identifier'),
                  placement: type({
                    'count?': type('number.integer').describe('Number of daemons'),
                    'hosts?': type('string[]').describe('List of hosts'),
                    'label?': type('string').describe('Host label'),
                  }).describe('Orchestrator placement specification'),
                  'port?': type('number.integer').describe('Ingress port'),
                  'virtual_ip?': type('string').describe('Virtual IP address'),
                }),
              ),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Get a single NFS-Ganesha cluster',
      tags: ['NFS-Ganesha'],
    }),
    validator('param', type({ cluster_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/nfs-ganesha/cluster/:cluster_id',
    describeRoute({
      description: 'Delete an NFS-Ganesha cluster.',
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource deleted.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Delete an NFS cluster',
      tags: ['NFS-Ganesha'],
    }),
    validator('param', type({ cluster_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nfs-ganesha/export',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'access_type?': type('string').describe('Export access type'),
                    'clients?': type(
                      type({
                        access_type: type('string').describe('Client access type'),
                        addresses: type('string[]').describe('list of IP addresses'),
                        squash: type('string').describe('Client squash policy'),
                      }),
                    )
                      .array()
                      .describe('List of client configurations'),
                    'cluster_id?': type('string').describe('Cluster identifier'),
                    'export_id?': type('number.integer').describe('Export ID'),
                    'fsal?': type({
                      'fs_name?': type('string').describe('CephFS filesystem name'),
                      name: type('string').describe('name of FSAL'),
                      'sec_label_xattr?': type('string').describe(
                        'Name of xattr for security label',
                      ),
                      'user_id?': type('string').describe('User id'),
                    }).describe('FSAL configuration'),
                    'path?': type('string').describe('Export path'),
                    'protocols?': type('number.integer[]').describe('List of protocol types'),
                    'pseudo?': type('string').describe('Pseudo FS path'),
                    'security_label?': type('string').describe('Security label'),
                    'squash?': type('string').describe('Export squash policy'),
                    'transports?': type('string[]').describe('List of transport types'),
                  }),
                ).array(),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                type(
                  type({
                    'access_type?': type('string').describe('Export access type'),
                    'clients?': type(
                      type({
                        access_type: type('string').describe('Client access type'),
                        addresses: type('string[]').describe('list of IP addresses'),
                        squash: type('string').describe('Client squash policy'),
                      }),
                    )
                      .array()
                      .describe('List of client configurations'),
                    'cluster_id?': type('string').describe('Cluster identifier'),
                    'export_id?': type('number.integer').describe('Export ID'),
                    'fsal?': type({
                      'fs_name?': type('string').describe('CephFS filesystem name'),
                      name: type('string').describe('name of FSAL'),
                      'sec_label_xattr?': type('string').describe(
                        'Name of xattr for security label',
                      ),
                      'user_id?': type('string').describe('User id'),
                    }).describe('FSAL configuration'),
                    'path?': type('string').describe('Export path'),
                    'protocols?': type('number.integer[]').describe('List of protocol types'),
                    'pseudo?': type('string').describe('Pseudo FS path'),
                    'security_label?': type('string').describe('Security label'),
                    'squash?': type('string').describe('Export squash policy'),
                    'transports?': type('string[]').describe('List of transport types'),
                  }),
                ).array(),
              ),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'List all or cluster specific NFS-Ganesha exports',
      tags: ['NFS-Ganesha'],
    }),
    validator('query', type({ 'cluster_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/nfs-ganesha/export',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  access_type: type('string').describe('Export access type'),
                  clients: type(
                    type({
                      access_type: type('string').describe('Client access type'),
                      addresses: type('string[]').describe('list of IP addresses'),
                      squash: type('string').describe('Client squash policy'),
                    }),
                  )
                    .array()
                    .describe('List of client configurations'),
                  cluster_id: type('string').describe('Cluster identifier'),
                  export_id: type('number.integer').describe('Export ID'),
                  fsal: type({
                    'fs_name?': type('string').describe('CephFS filesystem name'),
                    name: type('string').describe('name of FSAL'),
                    'sec_label_xattr?': type('string').describe('Name of xattr for security label'),
                    'user_id?': type('string').describe('User id'),
                  }).describe('FSAL configuration'),
                  path: type('string').describe('Export path'),
                  protocols: type('number.integer[]').describe('List of protocol types'),
                  pseudo: type('string').describe('Pseudo FS path'),
                  security_label: type('string').describe('Security label'),
                  squash: type('string').describe('Export squash policy'),
                  transports: type('string[]').describe('List of transport types'),
                }),
              ),
            },
            'application/vnd.ceph.api.v2.0+json': {
              schema: resolver(
                type({
                  access_type: type('string').describe('Export access type'),
                  clients: type(
                    type({
                      access_type: type('string').describe('Client access type'),
                      addresses: type('string[]').describe('list of IP addresses'),
                      squash: type('string').describe('Client squash policy'),
                    }),
                  )
                    .array()
                    .describe('List of client configurations'),
                  cluster_id: type('string').describe('Cluster identifier'),
                  export_id: type('number.integer').describe('Export ID'),
                  fsal: type({
                    'fs_name?': type('string').describe('CephFS filesystem name'),
                    name: type('string').describe('name of FSAL'),
                    'sec_label_xattr?': type('string').describe('Name of xattr for security label'),
                    'user_id?': type('string').describe('User id'),
                  }).describe('FSAL configuration'),
                  path: type('string').describe('Export path'),
                  protocols: type('number.integer[]').describe('List of protocol types'),
                  pseudo: type('string').describe('Pseudo FS path'),
                  security_label: type('string').describe('Security label'),
                  squash: type('string').describe('Export squash policy'),
                  transports: type('string[]').describe('List of transport types'),
                }),
              ),
            },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v2.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Creates a new NFS-Ganesha export',
      tags: ['NFS-Ganesha'],
    }),
    validator(
      'json',
      type({
        access_type: type('string').describe('Export access type'),
        clients: type(
          type({
            access_type: type('string').describe('Client access type'),
            addresses: type('string[]').describe('list of IP addresses'),
            squash: type('string').describe('Client squash policy'),
          }),
        )
          .array()
          .describe('List of client configurations'),
        cluster_id: type('string').describe('Cluster identifier'),
        fsal: type({
          'fs_name?': type('string').describe('CephFS filesystem name'),
          name: type('string').describe('name of FSAL'),
          'sec_label_xattr?': type('string').describe('Name of xattr for security label'),
        }).describe('FSAL configuration'),
        path: type('string').describe('Export path'),
        protocols: type('number.integer[]').describe('List of protocol types'),
        pseudo: type('string').describe('Pseudo FS path'),
        security_label: type('string').describe('Security label'),
        squash: type('string').describe('Export squash policy'),
        transports: type('string[]').describe('List of transport types'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nfs-ganesha/export/:cluster_id/:export_id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  access_type: type('string').describe('Export access type'),
                  clients: type(
                    type({
                      access_type: type('string').describe('Client access type'),
                      addresses: type('string[]').describe('list of IP addresses'),
                      squash: type('string').describe('Client squash policy'),
                    }),
                  )
                    .array()
                    .describe('List of client configurations'),
                  cluster_id: type('string').describe('Cluster identifier'),
                  export_id: type('number.integer').describe('Export ID'),
                  fsal: type({
                    'fs_name?': type('string').describe('CephFS filesystem name'),
                    name: type('string').describe('name of FSAL'),
                    'sec_label_xattr?': type('string').describe('Name of xattr for security label'),
                    'user_id?': type('string').describe('User id'),
                  }).describe('FSAL configuration'),
                  path: type('string').describe('Export path'),
                  protocols: type('number.integer[]').describe('List of protocol types'),
                  pseudo: type('string').describe('Pseudo FS path'),
                  security_label: type('string').describe('Security label'),
                  squash: type('string').describe('Export squash policy'),
                  transports: type('string[]').describe('List of transport types'),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                type({
                  access_type: type('string').describe('Export access type'),
                  clients: type(
                    type({
                      access_type: type('string').describe('Client access type'),
                      addresses: type('string[]').describe('list of IP addresses'),
                      squash: type('string').describe('Client squash policy'),
                    }),
                  )
                    .array()
                    .describe('List of client configurations'),
                  cluster_id: type('string').describe('Cluster identifier'),
                  export_id: type('number.integer').describe('Export ID'),
                  fsal: type({
                    'fs_name?': type('string').describe('CephFS filesystem name'),
                    name: type('string').describe('name of FSAL'),
                    'sec_label_xattr?': type('string').describe('Name of xattr for security label'),
                    'user_id?': type('string').describe('User id'),
                  }).describe('FSAL configuration'),
                  path: type('string').describe('Export path'),
                  protocols: type('number.integer[]').describe('List of protocol types'),
                  pseudo: type('string').describe('Pseudo FS path'),
                  security_label: type('string').describe('Security label'),
                  squash: type('string').describe('Export squash policy'),
                  transports: type('string[]').describe('List of transport types'),
                }),
              ),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Get an NFS-Ganesha export',
      tags: ['NFS-Ganesha'],
    }),
    validator('param', type({ cluster_id: 'string', export_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nfs-ganesha/export/:cluster_id/:export_id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  access_type: type('string').describe('Export access type'),
                  clients: type(
                    type({
                      access_type: type('string').describe('Client access type'),
                      addresses: type('string[]').describe('list of IP addresses'),
                      squash: type('string').describe('Client squash policy'),
                    }),
                  )
                    .array()
                    .describe('List of client configurations'),
                  cluster_id: type('string').describe('Cluster identifier'),
                  export_id: type('number.integer').describe('Export ID'),
                  fsal: type({
                    'fs_name?': type('string').describe('CephFS filesystem name'),
                    name: type('string').describe('name of FSAL'),
                    'sec_label_xattr?': type('string').describe('Name of xattr for security label'),
                    'user_id?': type('string').describe('User id'),
                  }).describe('FSAL configuration'),
                  path: type('string').describe('Export path'),
                  protocols: type('number.integer[]').describe('List of protocol types'),
                  pseudo: type('string').describe('Pseudo FS path'),
                  security_label: type('string').describe('Security label'),
                  squash: type('string').describe('Export squash policy'),
                  transports: type('string[]').describe('List of transport types'),
                }),
              ),
            },
            'application/vnd.ceph.api.v2.0+json': {
              schema: resolver(
                type({
                  access_type: type('string').describe('Export access type'),
                  clients: type(
                    type({
                      access_type: type('string').describe('Client access type'),
                      addresses: type('string[]').describe('list of IP addresses'),
                      squash: type('string').describe('Client squash policy'),
                    }),
                  )
                    .array()
                    .describe('List of client configurations'),
                  cluster_id: type('string').describe('Cluster identifier'),
                  export_id: type('number.integer').describe('Export ID'),
                  fsal: type({
                    'fs_name?': type('string').describe('CephFS filesystem name'),
                    name: type('string').describe('name of FSAL'),
                    'sec_label_xattr?': type('string').describe('Name of xattr for security label'),
                    'user_id?': type('string').describe('User id'),
                  }).describe('FSAL configuration'),
                  path: type('string').describe('Export path'),
                  protocols: type('number.integer[]').describe('List of protocol types'),
                  pseudo: type('string').describe('Pseudo FS path'),
                  security_label: type('string').describe('Security label'),
                  squash: type('string').describe('Export squash policy'),
                  transports: type('string[]').describe('List of transport types'),
                }),
              ),
            },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v2.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Updates an NFS-Ganesha export',
      tags: ['NFS-Ganesha'],
    }),
    validator(
      'param',
      type({
        cluster_id: 'string',
        export_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'json',
      type({
        access_type: type('string').describe('Export access type'),
        clients: type(
          type({
            access_type: type('string').describe('Client access type'),
            addresses: type('string[]').describe('list of IP addresses'),
            squash: type('string').describe('Client squash policy'),
          }),
        )
          .array()
          .describe('List of client configurations'),
        fsal: type({
          'fs_name?': type('string').describe('CephFS filesystem name'),
          name: type('string').describe('name of FSAL'),
          'sec_label_xattr?': type('string').describe('Name of xattr for security label'),
        }).describe('FSAL configuration'),
        path: type('string').describe('Export path'),
        protocols: type('number.integer[]').describe('List of protocol types'),
        pseudo: type('string').describe('Pseudo FS path'),
        security_label: type('string').describe('Security label'),
        squash: type('string').describe('Export squash policy'),
        transports: type('string[]').describe('List of transport types'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/nfs-ganesha/export/:cluster_id/:export_id',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v2.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v2.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource deleted.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Deletes an NFS-Ganesha export',
      tags: ['NFS-Ganesha'],
    }),
    validator(
      'param',
      type({
        cluster_id: 'string',
        export_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/gateway',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Get information about the NVMeoF gateway',
      tags: ['NVMe-oF Gateway'],
    }),
    validator(
      'query',
      type({ 'gw_group?': 'string', 'server_address?': 'string', 'traddr?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/gateway/group',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['NVMe-oF Gateway'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/gateway/io_stats',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Enable or disable IO statistics collection',
      tags: ['NVMe-oF Gateway'],
    }),
    validator(
      'json',
      type({
        enabled: type('boolean').describe('Enable IO statistics collection'),
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/gateway/listener_info/:nqn',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: "Get NVMeoF gateway's listeners info",
      tags: ['NVMe-oF Gateway'],
    }),
    validator('param', type({ nqn: 'string' })),
    validator(
      'query',
      type({ 'gw_group?': 'string', 'server_address?': 'string', 'traddr?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/gateway/log_level',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Get NVMeoF gateway log level information',
      tags: ['NVMe-oF Gateway'],
    }),
    validator(
      'query',
      type({ 'gw_group?': 'string', 'server_address?': 'string', 'traddr?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/gateway/log_level',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Set NVMeoF gateway log levels',
      tags: ['NVMe-oF Gateway'],
    }),
    validator(
      'json',
      type({
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        log_level: type('string').describe('Log level'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/gateway/refresh_network',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Re-evaluate subsystem network masks and update auto-listeners for this gateway',
      tags: ['NVMe-oF Gateway'],
    }),
    validator(
      'json',
      type({
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        'nqn?': type('string').describe('NVMeoF subsystem NQN'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/gateway/stats',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Get NVMeoF statistics for the gateway',
      tags: ['NVMe-oF Gateway'],
    }),
    validator(
      'query',
      type({ 'gw_group?': 'string', 'server_address?': 'string', 'traddr?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/gateway/thread_stats',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Get NVMeoF thread statistics for the gateway',
      tags: ['NVMe-oF Gateway'],
    }),
    validator(
      'query',
      type({ 'gw_group?': 'string', 'server_address?': 'string', 'traddr?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/gateway/version',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Get the version of the NVMeoF gateway',
      tags: ['NVMe-oF Gateway'],
    }),
    validator(
      'query',
      type({ 'gw_group?': 'string', 'server_address?': 'string', 'traddr?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/spdk/log_level',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Get NVMeoF gateway spdk log levels',
      tags: ['NVMe-oF SPDK'],
    }),
    validator(
      'query',
      type({
        'all_log_flags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'gw_group?': 'string',
        'server_address?': 'string',
        'traddr?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/spdk/log_level',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Set NVMeoF gateway spdk log levels',
      tags: ['NVMe-oF SPDK'],
    }),
    validator(
      'json',
      type({
        'extra_log_flags?': type('string[]').describe('Extra log flags'),
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        'log_level?': type('string').describe('SPDK log level'),
        'print_level?': type('string').describe('SPDK print level'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/spdk/log_level/disable',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Disable NVMeoF gateway spdk log',
      tags: ['NVMe-oF SPDK'],
    }),
    validator(
      'json',
      type({
        'extra_log_flags?': type('string[]').describe('Extra log flags'),
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/subsystem',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'List all NVMeoF subsystems',
      tags: ['NVMe-oF Subsystem'],
    }),
    validator(
      'query',
      type({
        'nqn?': 'string',
        'serial_number?': 'string',
        'gw_group?': 'string',
        'server_address?': 'string',
        'traddr?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/nvmeof/subsystem',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Create a new NVMeoF subsystem',
      tags: ['NVMe-oF Subsystem'],
    }),
    validator(
      'json',
      type({
        'dhchap_key?': type('string').describe('Subsystem DH-HMAC-CHAP key'),
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        'max_namespaces?': type('number.integer').describe('Maximum number of namespaces'),
        'model_name?': type('string').describe('Subsystem model name'),
        'network_mask?': type('string[]').describe(
          'Network mask to automatically create listeners',
        ),
        'no_group_append?': type('boolean').describe('Do not append gateway group name to the NQN'),
        nqn: type('string').describe('NVMeoF subsystem NQN'),
        'port?': type('number.integer').describe('Port to use for the created listeners'),
        'secure_listeners?': type('boolean').describe(
          'Make all the auto-listeners for this subsystem secure',
        ),
        'serial_number?': type('string').describe('Subsystem serial number'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
        'use_group_config_network_masks?': type('boolean').describe(
          "Automatically create listeners for this subsystem using the gateway group config's listener network masks",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/subsystem/:nqn',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Get information from a specific NVMeoF subsystem',
      tags: ['NVMe-oF Subsystem'],
    }),
    validator('param', type({ nqn: 'string' })),
    validator(
      'query',
      type({ 'gw_group?': 'string', 'server_address?': 'string', 'traddr?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/nvmeof/subsystem/:nqn',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource deleted.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Delete an existing NVMeoF subsystem',
      tags: ['NVMe-oF Subsystem'],
    }),
    validator('param', type({ nqn: 'string' })),
    validator(
      'query',
      type({
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'gw_group?': 'string',
        'server_address?': 'string',
        'traddr?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/change_key',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Change subsystem inband authentication key',
      tags: ['NVMe-oF Subsystem'],
    }),
    validator('param', type({ nqn: 'string' })),
    validator(
      'json',
      type({
        dhchap_key: type('string').describe('Subsystem DH-HMAC-CHAP key'),
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/subsystem/:nqn/connection',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'List all NVMeoF Subsystem Connections',
      tags: ['NVMe-oF Subsystem Connection'],
    }),
    validator('param', type({ nqn: 'string' })),
    validator(
      'query',
      type({ 'gw_group?': 'string', 'server_address?': 'string', 'traddr?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/subsystem/:nqn/host',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'List all allowed hosts for an NVMeoF subsystem',
      tags: ['NVMe-oF Subsystem Host Allowlist'],
    }),
    validator('param', type({ nqn: 'string' })),
    validator(
      'query',
      type({ 'gw_group?': 'string', 'server_address?': 'string', 'traddr?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/nvmeof/subsystem/:nqn/host',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Allow hosts to access an NVMeoF subsystem',
      tags: ['NVMe-oF Subsystem Host Allowlist'],
    }),
    validator('param', type({ nqn: 'string' })),
    validator(
      'json',
      type({
        'dhchap_controller_key?': 'string',
        'dhchap_key?': 'string',
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        host_nqn: type('string').describe('NVMeoF host NQN. Use "*" to allow any host.'),
        'psk?': 'string',
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/nvmeof/subsystem/:nqn/host/:host_nqn',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource deleted.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Disallow hosts from accessing an NVMeoF subsystem',
      tags: ['NVMe-oF Subsystem Host Allowlist'],
    }),
    validator('param', type({ nqn: 'string', host_nqn: 'string' })),
    validator(
      'query',
      type({
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'gw_group?': 'string',
        'server_address?': 'string',
        'traddr?': 'string',
        'keep_connections?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/host/:host_nqn/change_controller_key',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Change host DH-HMAC-CHAP controller key',
      tags: ['NVMe-oF Subsystem Host Allowlist'],
    }),
    validator('param', type({ nqn: 'string', host_nqn: 'string' })),
    validator(
      'json',
      type({
        dhchap_controller_key: type('string').describe('Host DH-HMAC-CHAP controller key'),
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/host/:host_nqn/change_key',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Change host DH-HMAC-CHAP key',
      tags: ['NVMe-oF Subsystem Host Allowlist'],
    }),
    validator('param', type({ nqn: 'string', host_nqn: 'string' })),
    validator(
      'json',
      type({
        dhchap_key: type('string').describe('Host DH-HMAC-CHAP key'),
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/host/:host_nqn/del_controller_key',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Delete host DH-HMAC-CHAP controller key',
      tags: ['NVMe-oF Subsystem Host Allowlist'],
    }),
    validator('param', type({ nqn: 'string', host_nqn: 'string' })),
    validator(
      'json',
      type({
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/host/:host_nqn/del_key',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Delete host DH-HMAC-CHAP key',
      tags: ['NVMe-oF Subsystem Host Allowlist'],
    }),
    validator('param', type({ nqn: 'string', host_nqn: 'string' })),
    validator(
      'json',
      type({
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/subsystem/:nqn/listener',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'List all NVMeoF listeners',
      tags: ['NVMe-oF Subsystem Listener'],
    }),
    validator('param', type({ nqn: 'string' })),
    validator(
      'query',
      type({ 'gw_group?': 'string', 'server_address?': 'string', 'traddr?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/nvmeof/subsystem/:nqn/listener',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Create a new NVMeoF listener',
      tags: ['NVMe-oF Subsystem Listener'],
    }),
    validator('param', type({ nqn: 'string' })),
    validator(
      'json',
      type({
        'adrfam?': type('number.integer').describe('NVMeoF address family (0 - IPv4, 1 - IPv6)'),
        'force?': type('boolean').describe(
          'Allow contradiction in security with existing listeners',
        ),
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        host_name: type('string').describe('NVMeoF hostname'),
        'secure?': type('boolean').describe('Use a secure channel'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        traddr: type('string').describe('NVMeoF transport address'),
        'trsvcid?': type('number.integer').describe('NVMeoF transport service port'),
        'verify_host_name?': type('boolean').describe(
          "Fail if the host name doesn't match the gateway's host name",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/nvmeof/subsystem/:nqn/listener/:host_name/:traddr/:trsvcid',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource deleted.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Delete an existing NVMeoF listener',
      tags: ['NVMe-oF Subsystem Listener'],
    }),
    validator(
      'param',
      type({
        nqn: 'string',
        host_name: 'string',
        traddr: 'string',
        trsvcid: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'adrfam?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'gw_group?': 'string',
        'server_address?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/subsystem/:nqn/namespace',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'List all NVMeoF namespaces in a subsystem',
      tags: ['NVMe-oF Subsystem Namespace'],
    }),
    validator('param', type({ nqn: 'string' })),
    validator(
      'query',
      type({
        'nsid?': 'string',
        'uuid?': 'string',
        'gw_group?': 'string',
        'server_address?': 'string',
        'traddr?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/nvmeof/subsystem/:nqn/namespace',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Create a new NVMeoF namespace.',
      tags: ['NVMe-oF Subsystem Namespace'],
    }),
    validator('param', type({ nqn: 'string' })),
    validator(
      'json',
      type({
        'block_size?': type('number.integer').describe('NVMeoF namespace block size'),
        'create_image?': type('boolean').describe('Create RBD image'),
        'disable_auto_resize?': type('string').describe('Disable auto resize'),
        'encryption_algorithm?': type('string').describe('Algorithm to use for encryption'),
        'encryption_format?': type('string[]').describe(
          'Encryption format(s) to use, LUKS1 or LUKS2, separated by commas',
        ),
        'force?': type('boolean').describe(
          'Force create namespace even it image is used by other namespace',
        ),
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        'key_id?': type('string[]').describe(
          'Key ID(s) to use for encryption pass phrases, separated by commas',
        ),
        'load_balancing_group?': type('number.integer').describe('Load balancing group'),
        'location?': type('string').describe('Gateway location for namespace'),
        'no_auto_visible?': type('boolean').describe(
          'Namespace will be visible only for the allowed hosts',
        ),
        'nsid?': type('string').describe('Namespace ID'),
        'rados_namespace?': type('string').describe('RADOS namespace name'),
        'rbd_data_pool?': type('string').describe('RBD data pool name'),
        rbd_image_name: type('string').describe('RBD image name'),
        'rbd_image_size?': type('number.integer').describe('RBD image size'),
        'rbd_pool?': type('string').describe('RBD pool name'),
        'read_only?': type('string').describe('Read only namespace'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'size?': type('number.integer').describe('Deprecated. Use `rbd_image_size` instead'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
        'trash_image?': type('boolean').describe('Trash the RBD image when namespace is removed'),
        'uuid?': type('string').describe('UUID'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/subsystem/:nqn/namespace/list_hosts',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'List all NVMeoF namespaces with their allowed hosts',
      tags: ['NVMe-oF Subsystem Namespace'],
    }),
    validator('param', type({ nqn: 'string' })),
    validator(
      'query',
      type({
        'nsid?': 'string',
        'uuid?': 'string',
        'gw_group?': 'string',
        'server_address?': 'string',
        'traddr?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/subsystem/:nqn/namespace/list_locations',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'List namespace distribution per site locations',
      tags: ['NVMe-oF Subsystem Namespace'],
    }),
    validator('param', type({ nqn: 'string' })),
    validator(
      'query',
      type({
        'nsid?': 'string',
        'uuid?': 'string',
        'gw_group?': 'string',
        'server_address?': 'string',
        'traddr?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Get info from specified NVMeoF namespace',
      tags: ['NVMe-oF Subsystem Namespace'],
    }),
    validator('param', type({ nqn: 'string', nsid: 'string' })),
    validator(
      'query',
      type({ 'gw_group?': 'string', 'server_address?': 'string', 'traddr?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource deleted.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Delete an existing NVMeoF namespace',
      tags: ['NVMe-oF Subsystem Namespace'],
    }),
    validator('param', type({ nqn: 'string', nsid: 'string' })),
    validator(
      'query',
      type({
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'gw_group?': 'string',
        'server_address?': 'string',
        'traddr?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Update an existing NVMeoF namespace',
      tags: ['NVMe-oF Subsystem Namespace'],
    }),
    validator('param', type({ nqn: 'string', nsid: 'string' })),
    validator(
      'json',
      type({
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        'load_balancing_group?': type('number.integer').describe('Load balancing group'),
        'location?': type('string').describe('Namespace location'),
        'r_mbytes_per_second?': type('number.integer').describe('Read MB/s'),
        'rbd_image_size?': type('number.integer').describe('RBD image size'),
        'rw_ios_per_second?': type('number.integer').describe('Read/Write IOPS'),
        'rw_mbytes_per_second?': type('number.integer').describe('Read/Write MB/s'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
        'trash_image?': type('boolean').describe('Trash RBD image after removing namespace'),
        'w_mbytes_per_second?': type('number.integer').describe('Write MB/s'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/add_host',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Adds a host to the specified NVMeoF namespace',
      tags: ['NVMe-oF Subsystem Namespace'],
    }),
    validator('param', type({ nqn: 'string', nsid: 'string' })),
    validator(
      'json',
      type({
        'force?': type('boolean').describe(
          'Allow adding the host to the namespace even if the host has no access to the subsystem',
        ),
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        host_nqn: type('string').describe('NVMeoF host NQN. Use "*" to allow any host.'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/change_load_balancing_group',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'set the load balancing group for specified NVMeoF namespace',
      tags: ['NVMe-oF Subsystem Namespace'],
    }),
    validator('param', type({ nqn: 'string', nsid: 'string' })),
    validator(
      'json',
      type({
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        'load_balancing_group?': type('number.integer').describe('Load balancing group'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/change_location',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Change the location of the specified NVMeoF namespace',
      tags: ['NVMe-oF Subsystem Namespace'],
    }),
    validator('param', type({ nqn: 'string', nsid: 'string' })),
    validator(
      'json',
      type({
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        location: type('string').describe('Gateway location for namespace'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/change_visibility',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'changes the visibility of the specified NVMeoF namespace to all or selected hosts',
      tags: ['NVMe-oF Subsystem Namespace'],
    }),
    validator('param', type({ nqn: 'string', nsid: 'string' })),
    validator(
      'json',
      type({
        auto_visible: type('boolean').describe('True if visible to all hosts'),
        'force?': type('boolean').describe('True if visible to all hosts'),
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/del_host',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Removes a host from the specified NVMeoF namespace',
      tags: ['NVMe-oF Subsystem Namespace'],
    }),
    validator('param', type({ nqn: 'string', nsid: 'string' })),
    validator(
      'json',
      type({
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        host_nqn: type('string').describe('NVMeoF host NQN. Use "*" to allow any host.'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/io_stats',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Get IO stats from specified NVMeoF namespace',
      tags: ['NVMe-oF Subsystem Namespace'],
    }),
    validator('param', type({ nqn: 'string', nsid: 'string' })),
    validator(
      'query',
      type({ 'gw_group?': 'string', 'server_address?': 'string', 'traddr?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/refresh_size',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'refresh the specified NVMeoF namespace to current RBD image size',
      tags: ['NVMe-oF Subsystem Namespace'],
    }),
    validator('param', type({ nqn: 'string', nsid: 'string' })),
    validator(
      'json',
      type({
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/resize',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'resize the specified NVMeoF namespace',
      tags: ['NVMe-oF Subsystem Namespace'],
    }),
    validator('param', type({ nqn: 'string', nsid: 'string' })),
    validator(
      'json',
      type({
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        rbd_image_size: type('number.integer').describe('RBD image size'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/set_auto_resize',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Enable or disable namespace auto resize when RBD image is resized',
      tags: ['NVMe-oF Subsystem Namespace'],
    }),
    validator('param', type({ nqn: 'string', nsid: 'string' })),
    validator(
      'json',
      type({
        auto_resize_enabled: type('boolean').describe(
          'Enable or disable auto resize of namespace when RBD image is resized',
        ),
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/set_qos',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'set QOS for specified NVMeoF namespace',
      tags: ['NVMe-oF Subsystem Namespace'],
    }),
    validator('param', type({ nqn: 'string', nsid: 'string' })),
    validator(
      'json',
      type({
        'force?': type('boolean').describe('Set QOS limits even if they were changed by RBD'),
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        'r_mbytes_per_second?': type('number.integer').describe('Read MB/s'),
        'rw_ios_per_second?': type('number.integer').describe('Read/Write IOPS'),
        'rw_mbytes_per_second?': type('number.integer').describe('Read/Write MB/s'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
        'w_mbytes_per_second?': type('number.integer').describe('Write MB/s'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/set_rbd_trash_image',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary:
        'changes the trash image on delete of the specified NVMeoF                 namespace to all or selected hosts',
      tags: ['NVMe-oF Subsystem Namespace'],
    }),
    validator('param', type({ nqn: 'string', nsid: 'string' })),
    validator(
      'json',
      type({
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        rbd_trash_image_on_delete: type('boolean').describe('True if active'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/unpin',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Unpin namespace load balancing group',
      tags: ['NVMe-oF Subsystem Namespace'],
    }),
    validator('param', type({ nqn: 'string', nsid: 'string' })),
    validator(
      'json',
      type({
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/use_group_config_network_masks',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Enable or disable the group config network mask for the subsystem',
      tags: ['NVMe-oF Subsystem'],
    }),
    validator('param', type({ nqn: 'string' })),
    validator(
      'json',
      type({
        'gw_group?': type('string').describe('NVMeoF gateway group'),
        'server_address?': type('string').describe('NVMeoF gateway address'),
        'traddr?': type('string').describe('NVMeoF gateway address (deprecated)'),
        use_group_config_network_masks: type('boolean').describe(
          'Enable or disable the group config network mask',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/osd',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.1+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['OSD'],
    }),
    validator(
      'query',
      type({
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
        'sort?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/osd',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['OSD'],
    }),
    validator('json', type({ data: 'string', method: 'string', tracking_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/osd/flags',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type({ list_of_flags: type('string[]').describe('') })),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(type({ list_of_flags: type('string[]').describe('') })),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Display OSD Flags',
      tags: ['OSD'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/osd/flags',
    describeRoute({
      description:
        '\n        The `recovery_deletes`, `sortbitwise` and `pglog_hardlimit` flags cannot be unset.\n        `purged_snapshots` cannot even be set. It is therefore required to at\n        least include those four flags for a successful operation.\n        ',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type({ list_of_flags: type('string[]').describe('') })),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(type({ list_of_flags: type('string[]').describe('') })),
            },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Sets OSD flags for the entire cluster.',
      tags: ['OSD'],
    }),
    validator(
      'json',
      type({
        flags: type('string[]').describe(
          'List of flags to set. The flags `recovery_deletes`, `sortbitwise` and `pglog_hardlimit` cannot be unset. Additionally `purged_snapshots` cannot even be set.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/osd/flags/individual',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  flags: type('string[]').describe('List of active flags'),
                  osd: type('number.integer').describe('OSD ID'),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                type({
                  flags: type('string[]').describe('List of active flags'),
                  osd: type('number.integer').describe('OSD ID'),
                }),
              ),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Displays individual OSD flags',
      tags: ['OSD'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/osd/flags/individual',
    describeRoute({
      description:
        '\n        Updates flags (`noout`, `noin`, `nodown`, `noup`) for an individual\n        subset of OSDs.\n        ',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  added: type('string[]').describe('List of added flags'),
                  ids: type('number.integer[]').describe('List of updated OSDs'),
                  removed: type('string[]').describe('List of removed flags'),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                type({
                  added: type('string[]').describe('List of added flags'),
                  ids: type('number.integer[]').describe('List of updated OSDs'),
                  removed: type('string[]').describe('List of removed flags'),
                }),
              ),
            },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Sets OSD flags for a subset of individual OSDs.',
      tags: ['OSD'],
    }),
    validator(
      'json',
      type({
        flags: type({
          'nodown?': type('boolean').describe('Sets/unsets `nodown`'),
          'noin?': type('boolean').describe('Sets/unsets `noin`'),
          'noout?': type('boolean').describe('Sets/unsets `noout`'),
          'noup?': type('boolean').describe('Sets/unsets `noup`'),
        }).describe(
          'Directory of flags to set or unset. The flags `noin`, `noout`, `noup` and `nodown` are going to be considered only.',
        ),
        ids: type('number.integer[]').describe('List of OSD ids the flags should be applied to.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/osd/safe_to_delete',
    describeRoute({
      description: '\n        :type ids: int|[int]\n        ',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['OSD'],
    }),
    validator('query', type({ svc_ids: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/osd/safe_to_destroy',
    describeRoute({
      description: '\n        :type ids: int|[int]\n        ',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  active: type('number.integer[]').describe(''),
                  is_safe_to_destroy: type('boolean').describe('Is OSD safe to destroy?'),
                  missing_stats: type('string[]').describe(''),
                  safe_to_destroy: type('string[]').describe('Is OSD safe to destroy?'),
                  stored_pgs: type('string[]').describe('Stored Pool groups in Osd'),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                type({
                  active: type('number.integer[]').describe(''),
                  is_safe_to_destroy: type('boolean').describe('Is OSD safe to destroy?'),
                  missing_stats: type('string[]').describe(''),
                  safe_to_destroy: type('string[]').describe('Is OSD safe to destroy?'),
                  stored_pgs: type('string[]').describe('Stored Pool groups in Osd'),
                }),
              ),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Check If OSD is Safe to Destroy',
      tags: ['OSD'],
    }),
    validator('query', type({ ids: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/osd/settings',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v0.1+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['OSD'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/osd/:svc_id',
    describeRoute({
      description:
        '\n        Returns collected data about an OSD.\n\n        :return: Returns the requested data.\n        ',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['OSD'],
    }),
    validator('param', type({ svc_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/osd/:svc_id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['OSD'],
    }),
    validator('param', type({ svc_id: 'string' })),
    validator('json', type({ device_class: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/osd/:svc_id',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource deleted.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['OSD'],
    }),
    validator('param', type({ svc_id: 'string' })),
    validator('query', type({ 'preserve_id?': 'string', 'force?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/osd/:svc_id/destroy',
    describeRoute({
      description:
        '\n        Mark osd as being destroyed. Keeps the ID intact (allowing reuse), but\n        removes cephx keys, config-key data and lockbox keys, rendering data\n        permanently unreadable.\n\n        The osd must be marked down before being destroyed.\n        ',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['OSD'],
    }),
    validator('param', type({ svc_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/osd/:svc_id/devices',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['OSD'],
    }),
    validator('param', type({ svc_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/osd/:svc_id/histogram',
    describeRoute({
      description: '\n        :return: Returns the histogram data.\n        ',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['OSD'],
    }),
    validator('param', type({ svc_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/osd/:svc_id/mark',
    describeRoute({
      description: '\n        Note: osd must be marked `down` before marking lost.\n        ',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Mark OSD flags (out, in, down, lost, ...)',
      tags: ['OSD'],
    }),
    validator('param', type({ svc_id: 'string' })),
    validator('json', type({ action: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/osd/:svc_id/purge',
    describeRoute({
      description: '\n        Note: osd must be marked `down` before removal.\n        ',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['OSD'],
    }),
    validator('param', type({ svc_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/osd/:svc_id/reweight',
    describeRoute({
      description:
        '\n        Reweights the OSD temporarily.\n\n        Note that ‘ceph osd reweight’ is not a persistent setting. When an OSD\n        gets marked out, the osd weight will be set to 0. When it gets marked\n        in again, the weight will be changed to 1.\n\n        Because of this ‘ceph osd reweight’ is a temporary solution. You should\n        only use it to keep your cluster running while you’re ordering more\n        hardware.\n\n        - Craig Lewis (https://www.mail-archive.com/ceph-users@lists.ceph.com/msg10964.html)\n        ',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['OSD'],
    }),
    validator('param', type({ svc_id: 'string' })),
    validator('json', type({ weight: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/osd/:svc_id/scrub',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['OSD'],
    }),
    validator('param', type({ svc_id: 'string' })),
    validator(
      'query',
      type({
        'deep?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('json', type({ 'deep?': 'boolean' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/osd/:svc_id/smart',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['OSD'],
    }),
    validator('param', type({ svc_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/perf_counters',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'mon.a': type({
                    '.cache_bytes': type({
                      description: type('string').describe(''),
                      nick: type('string').describe(''),
                      priority: type('number.integer').describe(''),
                      type: type('number.integer').describe(''),
                      units: type('number.integer').describe(''),
                      value: type('number.integer').describe(''),
                    }).describe(''),
                  }).describe('Service ID'),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                type({
                  'mon.a': type({
                    '.cache_bytes': type({
                      description: type('string').describe(''),
                      nick: type('string').describe(''),
                      priority: type('number.integer').describe(''),
                      type: type('number.integer').describe(''),
                      units: type('number.integer').describe(''),
                      value: type('number.integer').describe(''),
                    }).describe(''),
                  }).describe('Service ID'),
                }),
              ),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Display Perf Counters',
      tags: ['PerfCounters'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/perf_counters/mds/:service_id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['MdsPerfCounter'],
    }),
    validator('param', type({ service_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/perf_counters/mgr/:service_id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['MgrPerfCounter'],
    }),
    validator('param', type({ service_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/perf_counters/mon/:service_id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['MonPerfCounter'],
    }),
    validator('param', type({ service_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/perf_counters/osd/:service_id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['OsdPerfCounter'],
    }),
    validator('param', type({ service_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/perf_counters/rbd-mirror/:service_id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RgwMirrorPerfCounter'],
    }),
    validator('param', type({ service_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/perf_counters/rgw/:service_id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RgwPerfCounter'],
    }),
    validator('param', type({ service_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/perf_counters/tcmu-runner/:service_id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['TcmuRunnerPerfCounter'],
    }),
    validator('param', type({ service_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pool',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'application_metadata?': type('string[]').describe(''),
                    'auid?': type('number.integer').describe(''),
                    'cache_min_evict_age?': type('number.integer').describe(''),
                    'cache_min_flush_age?': type('number.integer').describe(''),
                    'cache_mode?': type('string').describe(''),
                    'cache_target_dirty_high_ratio_micro?': type('number.integer').describe(''),
                    'cache_target_dirty_ratio_micro?': type('number.integer').describe(''),
                    'cache_target_full_ratio_micro?': type('number.integer').describe(''),
                    'create_time?': type('string').describe(''),
                    'crush_rule?': type('string').describe(''),
                    'erasure_code_profile?': type('string').describe(''),
                    'expected_num_objects?': type('number.integer').describe(''),
                    'fast_read?': type('boolean').describe(''),
                    'flags?': type('number.integer').describe(''),
                    'flags_names?': type('string').describe('flags name'),
                    'grade_table?': type('string[]').describe(''),
                    'hit_set_count?': type('number.integer').describe(''),
                    'hit_set_grade_decay_rate?': type('number.integer').describe(''),
                    'hit_set_params?': type({ type: type('string').describe('') }).describe(''),
                    'hit_set_period?': type('number.integer').describe(''),
                    'hit_set_search_last_n?': type('number.integer').describe(''),
                    'last_change?': type('string').describe(''),
                    'last_force_op_resend?': type('string').describe(''),
                    'last_force_op_resend_preluminous?': type('string').describe(''),
                    'last_force_op_resend_prenautilus?': type('string').describe(''),
                    'last_pg_merge_meta?': type({
                      last_epoch_clean: type('number.integer').describe(''),
                      last_epoch_started: type('number.integer').describe(''),
                      ready_epoch: type('number.integer').describe(''),
                      source_pgid: type('string').describe(''),
                      source_version: type('string').describe(''),
                      target_version: type('string').describe(''),
                    }).describe(''),
                    'min_read_recency_for_promote?': type('number.integer').describe(''),
                    'min_size?': type('number.integer').describe(''),
                    'min_write_recency_for_promote?': type('number.integer').describe(''),
                    'object_hash?': type('number.integer').describe(''),
                    'options?': type({
                      pg_num_max: type('number.integer').describe(''),
                      pg_num_min: type('number.integer').describe(''),
                    }).describe(''),
                    'pg_autoscale_mode?': type('string').describe(''),
                    'pg_num?': type('number.integer').describe(''),
                    'pg_num_pending?': type('number.integer').describe(''),
                    'pg_num_target?': type('number.integer').describe(''),
                    'pg_placement_num?': type('number.integer').describe(''),
                    'pg_placement_num_target?': type('number.integer').describe(''),
                    'pool?': type('number.integer').describe('pool id'),
                    'pool_name?': type('string').describe('pool name'),
                    'pool_snaps?': type('string[]').describe(''),
                    'quota_max_bytes?': type('number.integer').describe(''),
                    'quota_max_objects?': type('number.integer').describe(''),
                    'read_tier?': type('number.integer').describe(''),
                    'removed_snaps?': type('string[]').describe(''),
                    'size?': type('number.integer').describe('pool size'),
                    'snap_epoch?': type('number.integer').describe(''),
                    'snap_mode?': type('string').describe(''),
                    'snap_seq?': type('number.integer').describe(''),
                    'stripe_width?': type('number.integer').describe(''),
                    'target_max_bytes?': type('number.integer').describe(''),
                    'target_max_objects?': type('number.integer').describe(''),
                    'tier_of?': type('number.integer').describe(''),
                    'tiers?': type('string[]').describe(''),
                    'type?': type('string').describe('type of pool'),
                    'use_gmt_hitset?': type('boolean').describe(''),
                    'write_tier?': type('number.integer').describe(''),
                  }),
                ).array(),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                type(
                  type({
                    'application_metadata?': type('string[]').describe(''),
                    'auid?': type('number.integer').describe(''),
                    'cache_min_evict_age?': type('number.integer').describe(''),
                    'cache_min_flush_age?': type('number.integer').describe(''),
                    'cache_mode?': type('string').describe(''),
                    'cache_target_dirty_high_ratio_micro?': type('number.integer').describe(''),
                    'cache_target_dirty_ratio_micro?': type('number.integer').describe(''),
                    'cache_target_full_ratio_micro?': type('number.integer').describe(''),
                    'create_time?': type('string').describe(''),
                    'crush_rule?': type('string').describe(''),
                    'erasure_code_profile?': type('string').describe(''),
                    'expected_num_objects?': type('number.integer').describe(''),
                    'fast_read?': type('boolean').describe(''),
                    'flags?': type('number.integer').describe(''),
                    'flags_names?': type('string').describe('flags name'),
                    'grade_table?': type('string[]').describe(''),
                    'hit_set_count?': type('number.integer').describe(''),
                    'hit_set_grade_decay_rate?': type('number.integer').describe(''),
                    'hit_set_params?': type({ type: type('string').describe('') }).describe(''),
                    'hit_set_period?': type('number.integer').describe(''),
                    'hit_set_search_last_n?': type('number.integer').describe(''),
                    'last_change?': type('string').describe(''),
                    'last_force_op_resend?': type('string').describe(''),
                    'last_force_op_resend_preluminous?': type('string').describe(''),
                    'last_force_op_resend_prenautilus?': type('string').describe(''),
                    'last_pg_merge_meta?': type({
                      last_epoch_clean: type('number.integer').describe(''),
                      last_epoch_started: type('number.integer').describe(''),
                      ready_epoch: type('number.integer').describe(''),
                      source_pgid: type('string').describe(''),
                      source_version: type('string').describe(''),
                      target_version: type('string').describe(''),
                    }).describe(''),
                    'min_read_recency_for_promote?': type('number.integer').describe(''),
                    'min_size?': type('number.integer').describe(''),
                    'min_write_recency_for_promote?': type('number.integer').describe(''),
                    'object_hash?': type('number.integer').describe(''),
                    'options?': type({
                      pg_num_max: type('number.integer').describe(''),
                      pg_num_min: type('number.integer').describe(''),
                    }).describe(''),
                    'pg_autoscale_mode?': type('string').describe(''),
                    'pg_num?': type('number.integer').describe(''),
                    'pg_num_pending?': type('number.integer').describe(''),
                    'pg_num_target?': type('number.integer').describe(''),
                    'pg_placement_num?': type('number.integer').describe(''),
                    'pg_placement_num_target?': type('number.integer').describe(''),
                    'pool?': type('number.integer').describe('pool id'),
                    'pool_name?': type('string').describe('pool name'),
                    'pool_snaps?': type('string[]').describe(''),
                    'quota_max_bytes?': type('number.integer').describe(''),
                    'quota_max_objects?': type('number.integer').describe(''),
                    'read_tier?': type('number.integer').describe(''),
                    'removed_snaps?': type('string[]').describe(''),
                    'size?': type('number.integer').describe('pool size'),
                    'snap_epoch?': type('number.integer').describe(''),
                    'snap_mode?': type('string').describe(''),
                    'snap_seq?': type('number.integer').describe(''),
                    'stripe_width?': type('number.integer').describe(''),
                    'target_max_bytes?': type('number.integer').describe(''),
                    'target_max_objects?': type('number.integer').describe(''),
                    'tier_of?': type('number.integer').describe(''),
                    'tiers?': type('string[]').describe(''),
                    'type?': type('string').describe('type of pool'),
                    'use_gmt_hitset?': type('boolean').describe(''),
                    'write_tier?': type('number.integer').describe(''),
                  }),
                ).array(),
              ),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Display Pool List',
      tags: ['Pool'],
    }),
    validator(
      'query',
      type({
        'attrs?': 'string',
        'stats?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pool',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Pool'],
    }),
    validator('json', type({ 'pool?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pool/:pool_name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Pool'],
    }),
    validator('param', type({ pool_name: 'string' })),
    validator(
      'query',
      type({
        'attrs?': 'string',
        'stats?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/pool/:pool_name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Pool'],
    }),
    validator('param', type({ pool_name: 'string' })),
    validator(
      'json',
      type({
        'application_metadata?': 'string',
        'configuration?': 'string',
        'flags?': 'string',
        'rbd_mirroring?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/pool/:pool_name',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource deleted.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Pool'],
    }),
    validator('param', type({ pool_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pool/:pool_name/configuration',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Pool'],
    }),
    validator('param', type({ pool_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pool/:pool_name/migrate',
    describeRoute({
      description:
        "\n        Migrate a pool to a new pool with the given parameters while keeping the\n        same name. Accepts the same parameters as pool creation; any parameter\n        left unset keeps its default. See the 'osd pool migrate' mon command.\n        ",
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Pool'],
    }),
    validator('param', type({ pool_name: 'string' })),
    validator(
      'json',
      type({
        'autoscale_mode?': 'string',
        'bulk?': 'string',
        'crimson?': 'string',
        'enable_ec_optimizations?': 'string',
        'erasure_code_profile?': 'string',
        'expected_num_objects?': 'number.integer',
        'force_pg_limit?': 'string',
        'pg_num?': 'number.integer',
        'pg_num_max?': 'number.integer',
        'pg_num_min?': 'number.integer',
        'pgp_num?': 'number.integer',
        'pool_type?': 'string',
        'rule?': 'string',
        'size?': 'number.integer',
        'target_size_bytes?': 'number.integer',
        'target_size_ratio?': 'number.integer',
        'yes_i_really_mean_it?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/prometheus',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Prometheus'],
    }),
    validator(
      'query',
      type({
        'cluster_filter?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/prometheus/alertgroup',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Prometheus'],
    }),
    validator(
      'query',
      type({
        'cluster_filter?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/prometheus/data',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Prometheus'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/prometheus/notifications',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['PrometheusNotifications'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/prometheus/prometheus_query_data',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Prometheus'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/prometheus/remove_remote_write',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Prometheus'],
    }),
    validator('json', type({ url: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/prometheus/rules',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Prometheus'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/prometheus/set_remote_write',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Prometheus'],
    }),
    validator('json', type({ remote_write_allowed_metrics: 'string', remote_write_url: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/prometheus/silence',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Prometheus'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/prometheus/silence/:s_id',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource deleted.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Prometheus'],
    }),
    validator('param', type({ s_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/prometheus/silences',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Prometheus'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/accounts',
    describeRoute({
      description:
        "\n        List all account ids or all detailed account info based on the 'detailed' query parameter.\n\n        - If detailed=True, returns detailed account info.\n        - If detailed=False, returns only account ids.\n        ",
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RgwUserAccounts'],
    }),
    validator(
      'query',
      type({
        'daemon_name?': 'string',
        'detailed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/accounts',
    describeRoute({
      description:
        '\n        Create an account\n\n        :param account_name: Account name\n        :return: Returns account resource.\n        :rtype: Dict[str, Any]\n        ',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Update RGW account info',
      tags: ['RgwUserAccounts'],
    }),
    validator(
      'json',
      type({
        account_name: type('string').describe('Account name'),
        'daemon_name?': type('string').describe('Name of the daemon'),
        'email?': type('string').describe('Email'),
        'max_access_keys?': type('number.integer').describe('Max access keys'),
        'max_buckets?': type('number.integer').describe('Max buckets'),
        'max_group?': type('number.integer').describe('Max groups'),
        'max_roles?': type('number.integer').describe('Max roles'),
        'max_users?': type('number.integer').describe('Max users'),
        'tenant?': type('string').describe('Tenant'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/accounts/exists',
    describeRoute({
      description:
        '\n        Check if an account with the given name exists\n        Returns True if account exists, False otherwise\n        ',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Check if account name exists',
      tags: ['RgwUserAccounts'],
    }),
    validator('query', type({ account_name: 'string', 'daemon_name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/accounts/:account_id',
    describeRoute({
      description: '\n        Get an account by account id\n        ',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Get RGW Account by id',
      tags: ['RgwUserAccounts'],
    }),
    validator('param', type({ account_id: 'string' })),
    validator('query', type({ 'daemon_name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/accounts/:account_id',
    describeRoute({
      description:
        '\n        Modifies an account\n\n        :param account_id: Account identifier\n        :return: Returns modified account resource.\n        :rtype: Dict[str, Any]\n        ',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Update RGW account info',
      tags: ['RgwUserAccounts'],
    }),
    validator('param', type({ account_id: 'string' })),
    validator(
      'json',
      type({
        account_name: type('string').describe('Account name'),
        'daemon_name?': type('string').describe('Name of the daemon'),
        'email?': type('string').describe('Email'),
        'max_access_keys?': type('number.integer').describe('Max access keys'),
        'max_buckets?': type('number.integer').describe('Max buckets'),
        'max_group?': type('number.integer').describe('Max groups'),
        'max_roles?': type('number.integer').describe('Max roles'),
        'max_users?': type('number.integer').describe('Max users'),
        'tenant?': type('string').describe('Tenant'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/accounts/:account_id',
    describeRoute({
      description:
        '\n        Removes an account\n\n        :param account_id: account identifier\n        :return: None.\n        ',
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource deleted.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Delete RGW Account',
      tags: ['RgwUserAccounts'],
    }),
    validator('param', type({ account_id: 'string' })),
    validator('query', type({ 'daemon_name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/accounts/:account_id/quota',
    describeRoute({
      description:
        "\n        Modifies quota\n\n        :param account_id: Account identifier\n        :param quota_type: 'account' or 'bucket'\n        :return: Returns modified quota.\n        :rtype: Dict[str, Any]\n        ",
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Set RGW Account/Bucket quota',
      tags: ['RgwUserAccounts'],
    }),
    validator('param', type({ account_id: 'string' })),
    validator(
      'json',
      type({
        enabled: 'string',
        max_objects: type('string').describe('Max objects'),
        max_size: type('string').describe('Max size'),
        quota_type: type('string').describe('Quota type'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/accounts/:account_id/quota/status',
    describeRoute({
      description:
        "\n        Enable/Disable quota\n\n        :param account_id: Account identifier\n        :param quota_type: 'account' or 'bucket'\n        :param quota_status: 'enable' or 'disable'\n        :return: Returns modified quota.\n        :rtype: Dict[str, Any]\n        ",
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Enable/Disable RGW Account/Bucket quota',
      tags: ['RgwUserAccounts'],
    }),
    validator('param', type({ account_id: 'string' })),
    validator(
      'json',
      type({
        quota_status: type('string').describe('Quota status'),
        quota_type: type('string').describe('Quota type'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/accounts/:account_id/roles',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'List RGW roles',
      tags: ['RGW'],
    }),
    validator(
      'param',
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/accounts/:account_id/roles',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Edit RGW role',
      tags: ['RGW'],
    }),
    validator(
      'param',
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', type({ max_session_duration: 'string', role_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/accounts/:account_id/roles',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Create RGW role',
      tags: ['RGW'],
    }),
    validator(
      'param',
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'json',
      type({ 'role_assume_policy_doc?': 'string', 'role_name?': 'string', 'role_path?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/accounts/:account_id/roles/:role_name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Get RGW role',
      tags: ['RGW'],
    }),
    validator(
      'param',
      type({
        role_name: 'string',
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/accounts/:account_id/roles/:role_name',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource deleted.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Delete RGW role',
      tags: ['RGW'],
    }),
    validator(
      'param',
      type({
        role_name: 'string',
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/accounts/:account_id/roles/:role_name/policy',
    describeRoute({
      description:
        '\n        List all permission policy names attached to the specified role.\n        ',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'List RGW role policies',
      tags: ['RgwRolePolicy'],
    }),
    validator('param', type({ role_name: 'string', account_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/accounts/:account_id/roles/:role_name/policy',
    describeRoute({
      description: '\n        Attach a permission policy document to the specified role.\n        ',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Attach RGW role policy',
      tags: ['RgwRolePolicy'],
    }),
    validator('param', type({ role_name: 'string', account_id: 'string' })),
    validator(
      'json',
      type({
        policy_doc: type('string').describe('Policy document JSON'),
        policy_name: type('string').describe('Policy name'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/accounts/:account_id/roles/:role_name/policy/:policy_name',
    describeRoute({
      description: '\n        Get policy document for the specified role policy.\n        ',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Get RGW role policy document',
      tags: ['RgwRolePolicy'],
    }),
    validator('param', type({ role_name: 'string', policy_name: 'string', account_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/accounts/:account_id/roles/:role_name/policy/:policy_name',
    describeRoute({
      description: '\n        Delete/Detach a permission policy from the specified role.\n        ',
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource deleted.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Delete RGW role policy',
      tags: ['RgwRolePolicy'],
    }),
    validator('param', type({ role_name: 'string', policy_name: 'string', account_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/bucket',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.1+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RgwBucket'],
    }),
    validator(
      'query',
      type({
        'stats?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'daemon_name?': 'string',
        'uid?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/bucket',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RgwBucket'],
    }),
    validator(
      'json',
      type({
        bucket: 'string',
        'bucket_policy?': 'string',
        'canned_acl?': 'string',
        'daemon_name?': 'string',
        'encryption_state?': 'string',
        'encryption_type?': 'string',
        'key_id?': 'string',
        'lock_enabled?': 'string',
        'lock_mode?': 'string',
        'lock_retention_period_days?': 'string',
        'lock_retention_period_years?': 'string',
        'placement_target?': 'string',
        'replication?': 'string',
        'tags?': 'string',
        uid: 'string',
        'zonegroup?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/bucket/deleteEncryption',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource deleted.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RgwBucket'],
    }),
    validator(
      'query',
      type({ bucket_name: 'string', 'daemon_name?': 'string', 'owner?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/bucket/getEncryption',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RgwBucket'],
    }),
    validator(
      'query',
      type({ bucket_name: 'string', 'daemon_name?': 'string', 'owner?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/bucket/getEncryptionConfig',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RgwBucket'],
    }),
    validator('query', type({ 'daemon_name?': 'string', 'owner?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/bucket/lifecycle',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RgwBucket'],
    }),
    validator(
      'query',
      type({
        'bucket_name?': 'string',
        'daemon_name?': 'string',
        'owner?': 'string',
        'tenant?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/bucket/lifecycle',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RgwBucket'],
    }),
    validator(
      'json',
      type({
        'bucket_name?': 'string',
        'daemon_name?': 'string',
        'lifecycle?': 'string',
        'owner?': 'string',
        'tenant?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/bucket/notification',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Get the bucket notification',
      tags: ['RgwBucket'],
    }),
    validator(
      'query',
      type({ bucket_name: 'string', 'daemon_name?': 'string', 'owner?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/bucket/notification',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Create or update the bucket notification',
      tags: ['RgwBucket'],
    }),
    validator(
      'json',
      type({
        bucket_name: 'string',
        'daemon_name?': 'string',
        'notification?': 'string',
        'owner?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/bucket/notification',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource deleted.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Delete the bucket notification',
      tags: ['RgwBucket'],
    }),
    validator(
      'query',
      type({
        bucket_name: 'string',
        notification_id: 'string',
        'daemon_name?': 'string',
        'owner?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/bucket/ratelimit',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Get the bucket global rate limit',
      tags: ['RgwBucket'],
    }),
    validator('query', type({ 'daemon_name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/bucket/setEncryptionConfig',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RgwBucket'],
    }),
    validator(
      'json',
      type({
        'config?': 'string',
        'daemon_name?': 'string',
        'encryption_type?': 'string',
        'kms_provider?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/bucket/:bucket',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RgwBucket'],
    }),
    validator('param', type({ bucket: 'string' })),
    validator('query', type({ 'daemon_name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/bucket/:bucket',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RgwBucket'],
    }),
    validator('param', type({ bucket: 'string' })),
    validator(
      'json',
      type({
        bucket_id: 'string',
        'bucket_policy?': 'string',
        'canned_acl?': 'string',
        'daemon_name?': 'string',
        'encryption_state?': 'string',
        'encryption_type?': 'string',
        'key_id?': 'string',
        'lifecycle?': 'string',
        'lock_mode?': 'string',
        'lock_retention_period_days?': 'string',
        'lock_retention_period_years?': 'string',
        'mfa_delete?': 'string',
        'mfa_token_pin?': 'string',
        'mfa_token_serial?': 'string',
        'replication?': 'string',
        'tags?': 'string',
        'uid?': 'string',
        'versioning_state?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/bucket/:bucket',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource deleted.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RgwBucket'],
    }),
    validator('param', type({ bucket: 'string' })),
    validator('query', type({ 'daemon_name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/bucket/:uid/ratelimit',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Get the bucket rate limit',
      tags: ['RgwBucket'],
    }),
    validator('param', type({ uid: 'string' })),
    validator('query', type({ 'daemon_name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/bucket/:uid/ratelimit',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Update the bucket rate limit',
      tags: ['RgwBucket'],
    }),
    validator('param', type({ uid: 'string' })),
    validator(
      'json',
      type({
        'daemon_name?': 'string',
        enabled: 'string',
        max_read_bytes: 'string',
        max_read_ops: 'string',
        max_write_bytes: 'string',
        max_write_ops: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/daemon',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'http_port?': type('number.integer').describe('HTTP Port'),
                    'id?': type('string').describe('Daemon ID'),
                    'port?': type('number.integer').describe('Port'),
                    'server_hostname?': type('string').describe(''),
                    'version?': type('string').describe('Ceph Version'),
                    'zone_name?': type('string').describe('Zone'),
                    'zonegroup_name?': type('string').describe('Zone Group'),
                  }),
                ).array(),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                type(
                  type({
                    'http_port?': type('number.integer').describe('HTTP Port'),
                    'id?': type('string').describe('Daemon ID'),
                    'port?': type('number.integer').describe('Port'),
                    'server_hostname?': type('string').describe(''),
                    'version?': type('string').describe('Ceph Version'),
                    'zone_name?': type('string').describe('Zone'),
                    'zonegroup_name?': type('string').describe('Zone Group'),
                  }),
                ).array(),
              ),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Display RGW Daemons',
      tags: ['RgwDaemon'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/daemon/set_multisite_config',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RgwDaemon'],
    }),
    validator(
      'json',
      type({
        'daemon_name?': 'string',
        'realm_name?': 'string',
        'zone_name?': 'string',
        'zonegroup_name?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/daemon/:svc_id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RgwDaemon'],
    }),
    validator('param', type({ svc_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/multisite/sync-flow',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Create or update the sync flow',
      tags: ['RgwMultisite'],
    }),
    validator(
      'json',
      type({
        'bucket_name?': 'string',
        'daemon_name?': 'string',
        'destination_zone?': 'string',
        flow_id: 'string',
        flow_type: 'string',
        group_id: 'string',
        'source_zone?': 'string',
        'zones?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/multisite/sync-flow/:flow_id/:flow_type/:group_id',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource deleted.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Remove the sync flow',
      tags: ['RgwMultisite'],
    }),
    validator('param', type({ flow_id: 'string', flow_type: 'string', group_id: 'string' })),
    validator(
      'query',
      type({
        'source_zone?': 'string',
        'destination_zone?': 'string',
        'zones?': 'string',
        'bucket_name?': 'string',
        'daemon_name?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/multisite/sync-pipe',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Create or update the sync pipe',
      tags: ['RgwMultisite'],
    }),
    validator(
      'json',
      type({
        'bucket_name?': 'string',
        'daemon_name?': 'string',
        'destination_bucket?': 'string',
        destination_zones: 'string',
        group_id: 'string',
        'mode?': 'string',
        pipe_id: 'string',
        'source_bucket?': 'string',
        source_zones: 'string',
        'user?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/multisite/sync-pipe/:group_id/:pipe_id',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource deleted.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Remove the sync pipe',
      tags: ['RgwMultisite'],
    }),
    validator('param', type({ group_id: 'string', pipe_id: 'string' })),
    validator(
      'query',
      type({
        'source_zones?': 'string',
        'destination_zones?': 'string',
        'bucket_name?': 'string',
        'daemon_name?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/multisite/sync-policy',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Get the sync policy',
      tags: ['RgwMultisite'],
    }),
    validator(
      'query',
      type({
        'bucket_name?': 'string',
        'zonegroup_name?': 'string',
        'all_policy?': 'string',
        'daemon_name?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/multisite/sync-policy-group',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Update the sync policy group',
      tags: ['RgwMultisite'],
    }),
    validator(
      'json',
      type({
        'bucket_name?': 'string',
        'daemon_name?': 'string',
        group_id: 'string',
        status: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/multisite/sync-policy-group',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Create the sync policy group',
      tags: ['RgwMultisite'],
    }),
    validator(
      'json',
      type({
        'bucket_name?': 'string',
        'daemon_name?': 'string',
        group_id: 'string',
        status: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/multisite/sync-policy-group/:group_id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Get the sync policy group',
      tags: ['RgwMultisite'],
    }),
    validator('param', type({ group_id: 'string' })),
    validator('query', type({ 'bucket_name?': 'string', 'daemon_name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/multisite/sync-policy-group/:group_id',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource deleted.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Remove the sync policy group',
      tags: ['RgwMultisite'],
    }),
    validator('param', type({ group_id: 'string' })),
    validator('query', type({ 'bucket_name?': 'string', 'daemon_name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/multisite/sync_status',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Get the sync status',
      tags: ['RgwMultisite'],
    }),
    validator('query', type({ 'daemon_name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/realm',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RgwRealm'],
    }),
    validator('query', type({ 'replicable?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/realm',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RgwRealm'],
    }),
    validator('json', type({ default: 'string', realm_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/realm/get_all_realms_info',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RgwRealm'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/realm/get_realm_tokens',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RgwRealm'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/realm/import_realm_token',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RgwRealm'],
    }),
    validator(
      'json',
      type({
        'placement_spec?': 'string',
        port: 'string',
        realm_token: 'string',
        'tier_type?': 'string',
        zone_name: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/realm/:realm_name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RgwRealm'],
    }),
    validator('param', type({ realm_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/realm/:realm_name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RgwRealm'],
    }),
    validator('param', type({ realm_name: 'string' })),
    validator('json', type({ 'default?': 'string', new_realm_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/realm/:realm_name',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource deleted.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RgwRealm'],
    }),
    validator('param', type({ realm_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/site',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RgwSite'],
    }),
    validator('query', type({ 'query?': 'string', 'daemon_name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/topic',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Get RGW Topic List',
      tags: ['RGW Topic Management'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/topic',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Create a new RGW Topic',
      tags: ['RGW Topic Management'],
    }),
    validator(
      'json',
      type({
        'ack_level?': type('string').describe('Amqp ack level'),
        'amqp_exchange?': type('string').describe('Amqp exchange'),
        'ca_location?': type('string').describe('Ca location'),
        'cloud_events?': type('string').describe('Cloud events'),
        'daemon_name?': type('string').describe('Name of the daemon'),
        'kafka_brokers?': type('string').describe('Kafka brokers'),
        'max_retries?': type('string').describe('Max retries'),
        'mechanism?': type('string').describe('Mechanism'),
        name: type('string').describe('Name of the topic'),
        'opaque_data?': type('string').describe('OpaqueData'),
        'owner?': type('string').describe('Name of the owner'),
        'persistent?': type('boolean').describe('Persistent'),
        'policy?': type('string').describe('Policy'),
        'push_endpoint?': type('string').describe('Push Endpoint'),
        'retry_sleep_duration?': type('string').describe('Retry sleep duration'),
        'time_to_live?': type('string').describe('Time to live'),
        'use_ssl?': type('boolean').describe('Use ssl'),
        'verify_ssl?': type('boolean').describe('Verify ssl'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/topic/:key',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Get RGW Topic',
      tags: ['RGW Topic Management'],
    }),
    validator('param', type({ key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/topic/:key',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource deleted.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Delete RGW Topic',
      tags: ['RGW Topic Management'],
    }),
    validator('param', type({ key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/user',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({ list_of_users: type('string[]').describe('list of rgw users') }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                type({ list_of_users: type('string[]').describe('list of rgw users') }),
              ),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Display RGW Users',
      tags: ['RgwUser'],
    }),
    validator(
      'query',
      type({
        'daemon_name?': 'string',
        'detailed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/user',
    describeRoute({
      description: 'Create a new RGW user.',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RgwUser'],
    }),
    validator(
      'json',
      type({
        'access_key?': 'string',
        'account_id?': 'number.integer',
        'account_policies?': 'number.integer',
        'account_root_user?': 'number.integer',
        'daemon_name?': 'string',
        display_name: 'string',
        'email?': 'string',
        'generate_key?': 'string',
        'max_buckets?': 'string',
        'secret_key?': 'string',
        'suspended?': 'string',
        'system?': 'string',
        uid: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/user/get_emails',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RgwUser'],
    }),
    validator('query', type({ 'daemon_name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/user/ratelimit',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Get the user global rate limit',
      tags: ['RgwUser'],
    }),
    validator('query', type({ 'daemon_name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/user/:uid',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RgwUser'],
    }),
    validator('param', type({ uid: 'string' })),
    validator(
      'query',
      type({
        'daemon_name?': 'string',
        'stats?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/user/:uid',
    describeRoute({
      description: 'Update an existing RGW user.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RgwUser'],
    }),
    validator('param', type({ uid: 'string' })),
    validator(
      'json',
      type({
        'account_id?': 'number.integer',
        'account_policies?': 'number.integer',
        'account_root_user?': 'number.integer',
        'daemon_name?': 'string',
        'display_name?': 'string',
        'email?': 'string',
        'max_buckets?': 'string',
        'suspended?': 'string',
        'system?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/user/:uid',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource deleted.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RgwUser'],
    }),
    validator('param', type({ uid: 'string' })),
    validator('query', type({ 'daemon_name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/user/:uid/capability',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RgwUser'],
    }),
    validator('param', type({ uid: 'string' })),
    validator('json', type({ 'daemon_name?': 'string', perm: 'string', type: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/user/:uid/capability',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource deleted.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RgwUser'],
    }),
    validator('param', type({ uid: 'string' })),
    validator('query', type({ type: 'string', perm: 'string', 'daemon_name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/user/:uid/key',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RgwUser'],
    }),
    validator('param', type({ uid: 'string' })),
    validator(
      'json',
      type({
        'access_key?': 'string',
        'daemon_name?': 'string',
        'generate_key?': 'string',
        'key_type?': 'string',
        'secret_key?': 'string',
        'subuser?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/user/:uid/key',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource deleted.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RgwUser'],
    }),
    validator('param', type({ uid: 'string' })),
    validator(
      'query',
      type({
        'key_type?': 'string',
        'subuser?': 'string',
        'access_key?': 'string',
        'daemon_name?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/user/:uid/quota',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RgwUser'],
    }),
    validator('param', type({ uid: 'string' })),
    validator('query', type({ 'daemon_name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/user/:uid/quota',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RgwUser'],
    }),
    validator('param', type({ uid: 'string' })),
    validator(
      'json',
      type({
        'daemon_name?': 'string',
        enabled: 'string',
        max_objects: 'string',
        max_size_kb: 'number.integer',
        quota_type: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/user/:uid/ratelimit',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Get the user rate limit',
      tags: ['RgwUser'],
    }),
    validator('param', type({ uid: 'string' })),
    validator('query', type({ 'daemon_name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/user/:uid/ratelimit',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Update the user rate limit',
      tags: ['RgwUser'],
    }),
    validator('param', type({ uid: 'string' })),
    validator(
      'json',
      type({
        'daemon_name?': 'string',
        'enabled?': 'boolean',
        'max_read_bytes?': 'number.integer',
        'max_read_ops?': 'number.integer',
        'max_write_bytes?': 'number.integer',
        'max_write_ops?': 'number.integer',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/user/:uid/subuser',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RgwUser'],
    }),
    validator('param', type({ uid: 'string' })),
    validator(
      'json',
      type({
        access: 'string',
        'access_key?': 'string',
        'daemon_name?': 'string',
        'generate_secret?': 'string',
        'key_type?': 'string',
        'secret_key?': 'string',
        subuser: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/user/:uid/subuser/:subuser',
    describeRoute({
      description:
        '\n        :param purge_keys: Set to False to do not purge the keys.\n                           Note, this only works for s3 subusers.\n        ',
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource deleted.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RgwUser'],
    }),
    validator('param', type({ uid: 'string', subuser: 'string' })),
    validator('query', type({ 'purge_keys?': 'string', 'daemon_name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/zone',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RgwZone'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/zone',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RgwZone'],
    }),
    validator(
      'json',
      type({
        'access_key?': 'string',
        'default?': 'boolean',
        'master?': 'boolean',
        'secret_key?': 'string',
        'sync_from?': 'string',
        'sync_from_all?': 'string',
        'tier_type?': 'string',
        'zone_endpoints?': 'string',
        zone_name: 'string',
        'zonegroup_name?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/zone/create_system_user',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RgwZone'],
    }),
    validator('json', type({ userName: 'string', zoneName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/zone/get_all_zones_info',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RgwZone'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/zone/get_pool_names',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RgwZone'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/zone/get_user_list',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RgwZone'],
    }),
    validator('query', type({ 'zoneName?': 'string', 'realmName?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/zone/storage-class',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RgwZone'],
    }),
    validator(
      'json',
      type({
        'compression?': 'string',
        data_pool: 'string',
        placement_target: 'string',
        storage_class: 'string',
        zone_name: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/zone/storage-class',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RgwZone'],
    }),
    validator(
      'json',
      type({
        'compression?': 'string',
        data_pool: 'string',
        placement_target: 'string',
        storage_class: 'string',
        zone_name: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/zone/:zone_name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RgwZone'],
    }),
    validator('param', type({ zone_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/zone/:zone_name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RgwZone'],
    }),
    validator('param', type({ zone_name: 'string' })),
    validator(
      'json',
      type({
        'access_key?': 'string',
        'compression?': 'string',
        'data_extra_pool?': 'string',
        'data_pool?': 'string',
        'data_pool_class?': 'string',
        'default?': 'string',
        'index_pool?': 'string',
        'master?': 'string',
        new_zone_name: 'string',
        'placement_target?': 'string',
        'secret_key?': 'string',
        'storage_class?': 'string',
        'sync_from?': 'string',
        'sync_from_all?': 'string',
        'sync_from_rm?': 'string',
        'tier_type?': 'string',
        'zone_endpoints?': 'string',
        zonegroup_name: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/zone/:zone_name',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource deleted.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RgwZone'],
    }),
    validator('param', type({ zone_name: 'string' })),
    validator(
      'query',
      type({
        delete_pools: 'string',
        'pools?': 'string',
        'zonegroup_name?': 'string',
        'realm_name?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/zonegroup',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RgwZonegroup'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/zonegroup',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RgwZonegroup'],
    }),
    validator(
      'json',
      type({
        'default?': 'string',
        'master?': 'string',
        realm_name: 'string',
        'zonegroup_endpoints?': 'string',
        zonegroup_name: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/zonegroup/get_all_zonegroups_info',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RgwZonegroup'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/zonegroup/get_placement_target_by_placement_id/:placement_id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RgwZonegroup'],
    }),
    validator('param', type({ placement_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/zonegroup/storage-class',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RgwZonegroup'],
    }),
    validator('json', type({ 'placement_targets?': 'string', zone_group: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/zonegroup/storage-class',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RgwZonegroup'],
    }),
    validator('json', type({ 'placement_targets?': 'string', zone_group: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/zonegroup/storage-class/:placement_id/:storage_class',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource deleted.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RgwZonegroup'],
    }),
    validator('param', type({ placement_id: 'string', storage_class: 'string' })),
    validator('query', type({ 'zone_name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/zonegroup/:zonegroup_name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RgwZonegroup'],
    }),
    validator('param', type({ zonegroup_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/zonegroup/:zonegroup_name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RgwZonegroup'],
    }),
    validator('param', type({ zonegroup_name: 'string' })),
    validator(
      'json',
      type({
        'add_zones?': 'string',
        'default?': 'string',
        'master?': 'string',
        new_zonegroup_name: 'string',
        'placement_targets?': 'string',
        realm_name: 'string',
        'remove_zones?': 'string',
        'zonegroup_endpoints?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/zonegroup/:zonegroup_name',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource deleted.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['RgwZonegroup'],
    }),
    validator('param', type({ zonegroup_name: 'string' })),
    validator(
      'query',
      type({ delete_pools: 'string', 'pools?': 'string', 'realm_name?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/role',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'description?': type('string').describe('Role Descriptions'),
                    'name?': type('string').describe('Role Name'),
                    'scopes_permissions?': type({ cephfs: type('string[]').describe('') }).describe(
                      '',
                    ),
                    'system?': type('boolean').describe(''),
                  }),
                ).array(),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                type(
                  type({
                    'description?': type('string').describe('Role Descriptions'),
                    'name?': type('string').describe('Role Name'),
                    'scopes_permissions?': type({ cephfs: type('string[]').describe('') }).describe(
                      '',
                    ),
                    'system?': type('boolean').describe(''),
                  }),
                ).array(),
              ),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Display Role list',
      tags: ['Role'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/role',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Role'],
    }),
    validator(
      'json',
      type({ 'description?': 'string', 'name?': 'string', 'scopes_permissions?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/role/:name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Role'],
    }),
    validator('param', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/role/:name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Role'],
    }),
    validator('param', type({ name: 'string' })),
    validator('json', type({ 'description?': 'string', 'scopes_permissions?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/role/:name',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource deleted.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Role'],
    }),
    validator('param', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/role/:name/clone',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Role'],
    }),
    validator('param', type({ name: 'string' })),
    validator('json', type({ new_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/service',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v2.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Service'],
    }),
    validator(
      'query',
      type({
        'service_name?': 'string',
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
        'sort?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/service',
    describeRoute({
      description:
        "\n        :param service_spec: The service specification as JSON.\n        :param service_name: The service name, e.g. 'alertmanager'.\n        :return: None\n        ",
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Service'],
    }),
    validator('json', type({ service_name: 'string', service_spec: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/service/certificate',
    describeRoute({
      description:
        "\n        List all certificates configured in the cluster.\n\n        This endpoint returns a list of all certificates managed by certmgr,\n        including both user-provided and cephadm-signed certificates.\n\n        :param status: Filter by certificate status. Valid values: 'expired',\n            'expiring', 'valid', 'invalid'\n        :param scope: Filter by certificate scope. Valid values: 'SERVICE',\n            'HOST', 'GLOBAL'\n        :param service_type: Filter by service type. Supports wildcards\n            (e.g., 'rgw*')\n        :param include_cephadm_signed: If True, include cephadm-signed certificates.\n            If False (default), only user-provided certificates are returned.\n        :return: List of certificate objects with their details\n        ",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'cert_name?': type('string').describe('Certificate name'),
                    'common_name?': type('string').describe('Certificate common name (CN)'),
                    'days_to_expiration?': type('number.integer').describe(
                      'Days remaining until expiration',
                    ),
                    'expiry_date?': type('string').describe('Certificate expiration date'),
                    'issuer?': type('string').describe('Certificate issuer distinguished name'),
                    'scope?': type('string').describe(
                      'Certificate scope (SERVICE, HOST, or GLOBAL)',
                    ),
                    'signed_by?': type('string').describe('Certificate issuer (user or cephadm)'),
                    'status?': type('string').describe(
                      'Certificate status (valid, expiring, expired, invalid)',
                    ),
                    'target?': type('string').describe(
                      'Certificate target (service name or hostname)',
                    ),
                  }),
                ).array(),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                type(
                  type({
                    'cert_name?': type('string').describe('Certificate name'),
                    'common_name?': type('string').describe('Certificate common name (CN)'),
                    'days_to_expiration?': type('number.integer').describe(
                      'Days remaining until expiration',
                    ),
                    'expiry_date?': type('string').describe('Certificate expiration date'),
                    'issuer?': type('string').describe('Certificate issuer distinguished name'),
                    'scope?': type('string').describe(
                      'Certificate scope (SERVICE, HOST, or GLOBAL)',
                    ),
                    'signed_by?': type('string').describe('Certificate issuer (user or cephadm)'),
                    'status?': type('string').describe(
                      'Certificate status (valid, expiring, expired, invalid)',
                    ),
                    'target?': type('string').describe(
                      'Certificate target (service name or hostname)',
                    ),
                  }),
                ).array(),
              ),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'List All Certificates',
      tags: ['Service'],
    }),
    validator(
      'query',
      type({
        'status?': 'string',
        'scope?': 'string',
        'service_type?': 'string',
        'include_cephadm_signed?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/service/certificate/root-ca',
    describeRoute({
      description:
        '\n        Get the cephadm root CA certificate.\n\n        This endpoint returns the root Certificate Authority (CA) certificate\n        used by cephadm to sign other certificates in the cluster.\n\n        :return: Dictionary with certificate field containing root CA certificate in PEM format\n        ',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({ certificate: type('string').describe('Root CA certificate in PEM format') }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                type({ certificate: type('string').describe('Root CA certificate in PEM format') }),
              ),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Get Root CA Certificate',
      tags: ['Service'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/service/certificate/:service_name',
    describeRoute({
      description:
        "\n        Get detailed certificate information for a service.\n\n        :param service_name: The service name, e.g. 'rgw.myzone'.\n        :return: Detailed certificate information including full certificate details\n        ",
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Service'],
    }),
    validator('param', type({ service_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/service/known_types',
    describeRoute({
      description:
        "\n        Get a list of known service types, e.g. 'alertmanager',\n        'node-exporter', 'osd' or 'rgw'.\n        ",
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Service'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/service/:service_name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Service'],
    }),
    validator('param', type({ service_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/service/:service_name',
    describeRoute({
      description:
        "\n        :param service_spec: The service specification as JSON.\n        :param service_name: The service name, e.g. 'alertmanager'.\n        :return: None\n        ",
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Service'],
    }),
    validator('param', type({ service_name: 'string' })),
    validator('json', type({ service_spec: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/service/:service_name',
    describeRoute({
      description:
        "\n        :param service_name: The service name, e.g. 'mds' or 'crash.foo'.\n        :return: None\n        ",
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource deleted.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Service'],
    }),
    validator('param', type({ service_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/service/:service_name/daemons',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Service'],
    }),
    validator('param', type({ service_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/settings',
    describeRoute({
      description:
        '\n        Get the list of available options.\n        :param names: A comma separated list of option names that should\n        be processed. Defaults to ``None``.\n        :type names: None|str\n        :return: A list of available options.\n        :rtype: list[dict]\n        ',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'default?': type('boolean').describe('Default Settings'),
                    'name?': type('string').describe('Settings Name'),
                    'type?': type('string').describe('Type of Settings'),
                    'value?': type('boolean').describe('Settings Value'),
                  }),
                ).array(),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                type(
                  type({
                    'default?': type('boolean').describe('Default Settings'),
                    'name?': type('string').describe('Settings Name'),
                    'type?': type('string').describe('Type of Settings'),
                    'value?': type('boolean').describe('Settings Value'),
                  }),
                ).array(),
              ),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Display Settings Information',
      tags: ['Settings'],
    }),
    validator('query', type({ 'names?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/settings',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Settings'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/settings/:name',
    describeRoute({
      description:
        '\n        Get the given option.\n        :param name: The name of the option.\n        :return: Returns a dict containing the name, type,\n        default value and current value of the given option.\n        :rtype: dict\n        ',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Settings'],
    }),
    validator('param', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/settings/:name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Settings'],
    }),
    validator('param', type({ name: 'string' })),
    validator('json', type({ value: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/settings/:name',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource deleted.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Settings'],
    }),
    validator('param', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/smb/cluster',
    describeRoute({
      description: '\n        List smb clusters\n        ',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'auth_mode?': type('string').describe("Either 'active-directory' or 'user'"),
                    'cluster_id?': type('string').describe('Unique identifier for the cluster'),
                    'custom_dns?': type('string[]').describe('List of custom DNS server addresses'),
                    'domain_settings?': type({
                      join_sources: type(
                        type({
                          ref: type('string').describe(
                            'Reference identifier for the join auth resource',
                          ),
                          source_type: type('string').describe('resource'),
                        }),
                      )
                        .array()
                        .describe('List of join auth sources for domain settings'),
                      realm: type('string').describe("Domain realm, e.g., 'DOMAIN1.SINK.TEST'"),
                    }).describe('Domain-specific settings for active-directory auth mode'),
                    'intent?': type('string').describe(
                      "Desired state of the resource, e.g., 'present' or 'removed'",
                    ),
                    'placement?': type({
                      count: type('number.integer').describe('Number of instances to place'),
                    }).describe('Placement configuration for the resource'),
                    'public_addrs?': type(
                      type({
                        address: type('string').describe(
                          "This address will be assigned to one of the host's network devices",
                        ),
                        destination: type('string').describe(
                          'Defines where the system will assign the managed IPs.',
                        ),
                      }),
                    )
                      .array()
                      .describe('Public Address'),
                    'resource_type?': type('string').describe('ceph.smb.cluster'),
                    'user_group_settings?': type(
                      type({
                        ref: type('string').describe(
                          'Reference identifier for the user group resource',
                        ),
                        source_type: type('string').describe('resource'),
                      }),
                    )
                      .array()
                      .describe('User group settings for user auth mode'),
                  }),
                ).array(),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                type(
                  type({
                    'auth_mode?': type('string').describe("Either 'active-directory' or 'user'"),
                    'cluster_id?': type('string').describe('Unique identifier for the cluster'),
                    'custom_dns?': type('string[]').describe('List of custom DNS server addresses'),
                    'domain_settings?': type({
                      join_sources: type(
                        type({
                          ref: type('string').describe(
                            'Reference identifier for the join auth resource',
                          ),
                          source_type: type('string').describe('resource'),
                        }),
                      )
                        .array()
                        .describe('List of join auth sources for domain settings'),
                      realm: type('string').describe("Domain realm, e.g., 'DOMAIN1.SINK.TEST'"),
                    }).describe('Domain-specific settings for active-directory auth mode'),
                    'intent?': type('string').describe(
                      "Desired state of the resource, e.g., 'present' or 'removed'",
                    ),
                    'placement?': type({
                      count: type('number.integer').describe('Number of instances to place'),
                    }).describe('Placement configuration for the resource'),
                    'public_addrs?': type(
                      type({
                        address: type('string').describe(
                          "This address will be assigned to one of the host's network devices",
                        ),
                        destination: type('string').describe(
                          'Defines where the system will assign the managed IPs.',
                        ),
                      }),
                    )
                      .array()
                      .describe('Public Address'),
                    'resource_type?': type('string').describe('ceph.smb.cluster'),
                    'user_group_settings?': type(
                      type({
                        ref: type('string').describe(
                          'Reference identifier for the user group resource',
                        ),
                        source_type: type('string').describe('resource'),
                      }),
                    )
                      .array()
                      .describe('User group settings for user auth mode'),
                  }),
                ).array(),
              ),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'List smb clusters',
      tags: ['SMB'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/smb/cluster',
    describeRoute({
      description:
        '\n        Create an smb cluster\n\n        :param cluster_resource: Dict cluster data\n        :return: Returns cluster resource.\n        :rtype: Dict[str, Any]\n        ',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  results: type(
                    type({
                      resource: type({
                        auth_mode: type('string').describe("Either 'active-directory' or 'user'"),
                        cluster_id: type('string').describe('Unique identifier for the cluster'),
                        custom_dns: type('string[]').describe(
                          'List of custom DNS server addresses',
                        ),
                        domain_settings: type({
                          join_sources: type(
                            type({
                              ref: type('string').describe(
                                'Reference identifier for the join auth resource',
                              ),
                              source_type: type('string').describe('resource'),
                            }),
                          )
                            .array()
                            .describe('List of join auth sources for domain settings'),
                          realm: type('string').describe("Domain realm, e.g., 'DOMAIN1.SINK.TEST'"),
                        }).describe('Domain-specific settings for active-directory auth mode'),
                        intent: type('string').describe(
                          "Desired state of the resource, e.g., 'present' or 'removed'",
                        ),
                        placement: type({
                          count: type('number.integer').describe('Number of instances to place'),
                        }).describe('Placement configuration for the resource'),
                        public_addrs: type(
                          type({
                            address: type('string').describe(
                              "This address will be assigned to one of the host's network devices",
                            ),
                            destination: type('string').describe(
                              'Defines where the system will assign the managed IPs.',
                            ),
                          }),
                        )
                          .array()
                          .describe('Public Address'),
                        resource_type: type('string').describe('ceph.smb.cluster'),
                        user_group_settings: type(
                          type({
                            ref: type('string').describe(
                              'Reference identifier for the user group resource',
                            ),
                            source_type: type('string').describe('resource'),
                          }),
                        )
                          .array()
                          .describe('User group settings for user auth mode'),
                      }).describe('Resource'),
                      state: type('string').describe(
                        "The current state of the resource,                        e.g., 'created', 'updated', 'deleted'",
                      ),
                      success: type('boolean').describe(
                        'Indicates if the operation was successful',
                      ),
                    }),
                  )
                    .array()
                    .describe('List of operation results'),
                  success: type('boolean').describe(
                    'Indicates if the overall operation was successful',
                  ),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                type({
                  results: type(
                    type({
                      resource: type({
                        auth_mode: type('string').describe("Either 'active-directory' or 'user'"),
                        cluster_id: type('string').describe('Unique identifier for the cluster'),
                        custom_dns: type('string[]').describe(
                          'List of custom DNS server addresses',
                        ),
                        domain_settings: type({
                          join_sources: type(
                            type({
                              ref: type('string').describe(
                                'Reference identifier for the join auth resource',
                              ),
                              source_type: type('string').describe('resource'),
                            }),
                          )
                            .array()
                            .describe('List of join auth sources for domain settings'),
                          realm: type('string').describe("Domain realm, e.g., 'DOMAIN1.SINK.TEST'"),
                        }).describe('Domain-specific settings for active-directory auth mode'),
                        intent: type('string').describe(
                          "Desired state of the resource, e.g., 'present' or 'removed'",
                        ),
                        placement: type({
                          count: type('number.integer').describe('Number of instances to place'),
                        }).describe('Placement configuration for the resource'),
                        public_addrs: type(
                          type({
                            address: type('string').describe(
                              "This address will be assigned to one of the host's network devices",
                            ),
                            destination: type('string').describe(
                              'Defines where the system will assign the managed IPs.',
                            ),
                          }),
                        )
                          .array()
                          .describe('Public Address'),
                        resource_type: type('string').describe('ceph.smb.cluster'),
                        user_group_settings: type(
                          type({
                            ref: type('string').describe(
                              'Reference identifier for the user group resource',
                            ),
                            source_type: type('string').describe('resource'),
                          }),
                        )
                          .array()
                          .describe('User group settings for user auth mode'),
                      }).describe('Resource'),
                      state: type('string').describe(
                        "The current state of the resource,                        e.g., 'created', 'updated', 'deleted'",
                      ),
                      success: type('boolean').describe(
                        'Indicates if the operation was successful',
                      ),
                    }),
                  )
                    .array()
                    .describe('List of operation results'),
                  success: type('boolean').describe(
                    'Indicates if the overall operation was successful',
                  ),
                }),
              ),
            },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Create smb cluster',
      tags: ['SMB'],
    }),
    validator('json', type({ cluster_resource: type('string').describe('cluster_resource') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/smb/cluster/:cluster_id',
    describeRoute({
      description: '\n        Get an smb cluster by cluster id\n        ',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  auth_mode: type('string').describe("Either 'active-directory' or 'user'"),
                  cluster_id: type('string').describe('Unique identifier for the cluster'),
                  custom_dns: type('string[]').describe('List of custom DNS server addresses'),
                  domain_settings: type({
                    join_sources: type(
                      type({
                        ref: type('string').describe(
                          'Reference identifier for the join auth resource',
                        ),
                        source_type: type('string').describe('resource'),
                      }),
                    )
                      .array()
                      .describe('List of join auth sources for domain settings'),
                    realm: type('string').describe("Domain realm, e.g., 'DOMAIN1.SINK.TEST'"),
                  }).describe('Domain-specific settings for active-directory auth mode'),
                  intent: type('string').describe(
                    "Desired state of the resource, e.g., 'present' or 'removed'",
                  ),
                  placement: type({
                    count: type('number.integer').describe('Number of instances to place'),
                  }).describe('Placement configuration for the resource'),
                  public_addrs: type(
                    type({
                      address: type('string').describe(
                        "This address will be assigned to one of the host's network devices",
                      ),
                      destination: type('string').describe(
                        'Defines where the system will assign the managed IPs.',
                      ),
                    }),
                  )
                    .array()
                    .describe('Public Address'),
                  resource_type: type('string').describe('ceph.smb.cluster'),
                  user_group_settings: type(
                    type({
                      ref: type('string').describe(
                        'Reference identifier for the user group resource',
                      ),
                      source_type: type('string').describe('resource'),
                    }),
                  )
                    .array()
                    .describe('User group settings for user auth mode'),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                type({
                  auth_mode: type('string').describe("Either 'active-directory' or 'user'"),
                  cluster_id: type('string').describe('Unique identifier for the cluster'),
                  custom_dns: type('string[]').describe('List of custom DNS server addresses'),
                  domain_settings: type({
                    join_sources: type(
                      type({
                        ref: type('string').describe(
                          'Reference identifier for the join auth resource',
                        ),
                        source_type: type('string').describe('resource'),
                      }),
                    )
                      .array()
                      .describe('List of join auth sources for domain settings'),
                    realm: type('string').describe("Domain realm, e.g., 'DOMAIN1.SINK.TEST'"),
                  }).describe('Domain-specific settings for active-directory auth mode'),
                  intent: type('string').describe(
                    "Desired state of the resource, e.g., 'present' or 'removed'",
                  ),
                  placement: type({
                    count: type('number.integer').describe('Number of instances to place'),
                  }).describe('Placement configuration for the resource'),
                  public_addrs: type(
                    type({
                      address: type('string').describe(
                        "This address will be assigned to one of the host's network devices",
                      ),
                      destination: type('string').describe(
                        'Defines where the system will assign the managed IPs.',
                      ),
                    }),
                  )
                    .array()
                    .describe('Public Address'),
                  resource_type: type('string').describe('ceph.smb.cluster'),
                  user_group_settings: type(
                    type({
                      ref: type('string').describe(
                        'Reference identifier for the user group resource',
                      ),
                      source_type: type('string').describe('resource'),
                    }),
                  )
                    .array()
                    .describe('User group settings for user auth mode'),
                }),
              ),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Get an smb cluster',
      tags: ['SMB'],
    }),
    validator('param', type({ cluster_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/smb/cluster/:cluster_id',
    describeRoute({
      description:
        '\n        Remove an smb cluster\n\n        :param cluster_id: Cluster identifier\n        :return: None.\n        ',
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource deleted.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Remove an smb cluster',
      tags: ['SMB'],
    }),
    validator('param', type({ cluster_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/smb/joinauth',
    describeRoute({
      description:
        '\n        List all smb join auth resources\n\n        :return: Returns list of join auth.\n        :rtype: List[Dict]\n        ',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'auth?': type({
                      password: type('string').describe('Password for authentication'),
                      username: type('string').describe('Username for authentication'),
                    }).describe('Authentication credentials'),
                    'auth_id?': type('string').describe(
                      'Unique identifier for the join auth resource',
                    ),
                    'intent?': type('string').describe(
                      "Desired state of the resource, e.g., 'present' or 'removed'",
                    ),
                    'linked_to_cluster?': type('string').describe(
                      'Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed',
                    ),
                    'resource_type?': type('string').describe('ceph.smb.join.auth'),
                  }),
                ).array(),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                type(
                  type({
                    'auth?': type({
                      password: type('string').describe('Password for authentication'),
                      username: type('string').describe('Username for authentication'),
                    }).describe('Authentication credentials'),
                    'auth_id?': type('string').describe(
                      'Unique identifier for the join auth resource',
                    ),
                    'intent?': type('string').describe(
                      "Desired state of the resource, e.g., 'present' or 'removed'",
                    ),
                    'linked_to_cluster?': type('string').describe(
                      'Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed',
                    ),
                    'resource_type?': type('string').describe('ceph.smb.join.auth'),
                  }),
                ).array(),
              ),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'List smb join authorization resources',
      tags: ['SMB'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/smb/joinauth',
    describeRoute({
      description:
        '\n        Create smb join auth resource\n\n        :return: Returns join auth resource.\n        :rtype: Dict\n        ',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  results: type(
                    type({
                      resource: type({
                        auth: type({
                          password: type('string').describe('Password for authentication'),
                          username: type('string').describe('Username for authentication'),
                        }).describe('Authentication credentials'),
                        auth_id: type('string').describe(
                          'Unique identifier for the join auth resource',
                        ),
                        intent: type('string').describe(
                          "Desired state of the resource, e.g., 'present' or 'removed'",
                        ),
                        linked_to_cluster: type('string').describe(
                          'Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed',
                        ),
                        resource_type: type('string').describe('ceph.smb.join.auth'),
                      }).describe('Resource'),
                      state: type('string').describe(
                        "The current state of the resource,                        e.g., 'created', 'updated', 'deleted'",
                      ),
                      success: type('boolean').describe(
                        'Indicates if the operation was successful',
                      ),
                    }),
                  )
                    .array()
                    .describe('List of operation results'),
                  success: type('boolean').describe(
                    'Indicates if the overall operation was successful',
                  ),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                type({
                  results: type(
                    type({
                      resource: type({
                        auth: type({
                          password: type('string').describe('Password for authentication'),
                          username: type('string').describe('Username for authentication'),
                        }).describe('Authentication credentials'),
                        auth_id: type('string').describe(
                          'Unique identifier for the join auth resource',
                        ),
                        intent: type('string').describe(
                          "Desired state of the resource, e.g., 'present' or 'removed'",
                        ),
                        linked_to_cluster: type('string').describe(
                          'Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed',
                        ),
                        resource_type: type('string').describe('ceph.smb.join.auth'),
                      }).describe('Resource'),
                      state: type('string').describe(
                        "The current state of the resource,                        e.g., 'created', 'updated', 'deleted'",
                      ),
                      success: type('boolean').describe(
                        'Indicates if the operation was successful',
                      ),
                    }),
                  )
                    .array()
                    .describe('List of operation results'),
                  success: type('boolean').describe(
                    'Indicates if the overall operation was successful',
                  ),
                }),
              ),
            },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Create smb join auth',
      tags: ['SMB'],
    }),
    validator('json', type({ join_auth: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/smb/joinauth/:auth_id',
    describeRoute({
      description:
        '\n        Get Join auth resource\n\n        :return: Returns join auth.\n        :rtype: Dict\n        ',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  auth: type({
                    password: type('string').describe('Password for authentication'),
                    username: type('string').describe('Username for authentication'),
                  }).describe('Authentication credentials'),
                  auth_id: type('string').describe('Unique identifier for the join auth resource'),
                  intent: type('string').describe(
                    "Desired state of the resource, e.g., 'present' or 'removed'",
                  ),
                  linked_to_cluster: type('string').describe(
                    'Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed',
                  ),
                  resource_type: type('string').describe('ceph.smb.join.auth'),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                type({
                  auth: type({
                    password: type('string').describe('Password for authentication'),
                    username: type('string').describe('Username for authentication'),
                  }).describe('Authentication credentials'),
                  auth_id: type('string').describe('Unique identifier for the join auth resource'),
                  intent: type('string').describe(
                    "Desired state of the resource, e.g., 'present' or 'removed'",
                  ),
                  linked_to_cluster: type('string').describe(
                    'Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed',
                  ),
                  resource_type: type('string').describe('ceph.smb.join.auth'),
                }),
              ),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Get smb join authorization resource',
      tags: ['SMB'],
    }),
    validator('param', type({ auth_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/smb/joinauth/:auth_id',
    describeRoute({
      description:
        '\n        Delete smb join auth resource\n\n        :param auth_id: Join Auth identifier\n        :return: None.\n        ',
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource deleted.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Delete smb join auth',
      tags: ['SMB'],
    }),
    validator('param', type({ auth_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/smb/share',
    describeRoute({
      description:
        '\n        List all smb shares or all shares for a given cluster\n\n        :param cluster_id: Dict containing cluster information\n        :return: Returns list of shares.\n        :rtype: List[Dict]\n        ',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  browseable: type('boolean').describe('Indicates if the share is browseable'),
                  cephfs: type({
                    path: type('string').describe('Path within the CephFS file system'),
                    provider: type('string').describe(
                      "Provider of the CephFS share, e.g., 'samba-vfs'",
                    ),
                    subvolume: type('string').describe('Subvolume within the CephFS file system'),
                    subvolumegroup: type('string').describe(
                      'Subvolume Group in CephFS file system',
                    ),
                    volume: type('string').describe('Name of the CephFS file system'),
                  }).describe('Configuration for the CephFS share'),
                  cluster_id: type('string').describe('Unique identifier for the cluster'),
                  intent: type('string').describe(
                    "Desired state of the resource, e.g., 'present' or 'removed'",
                  ),
                  name: type('string').describe('Name of the share'),
                  read_bw_limit: type('number.integer').describe(
                    'QoS: max read bandwidth B/s (0=disabled)',
                  ),
                  read_delay_max: type('number.integer').describe(
                    'QoS: max read delay in seconds (0-300)',
                  ),
                  read_iops_limit: type('number.integer').describe(
                    'QoS: max read IOPS (0=disabled)',
                  ),
                  readonly: type('boolean').describe('Indicates if the share is read-only'),
                  resource_type: type('string').describe('ceph.smb.share'),
                  share_id: type('string').describe('Unique identifier for the share'),
                  write_bw_limit: type('number.integer').describe(
                    'QoS: max write bandwidth B/s (0=disabled)',
                  ),
                  write_delay_max: type('number.integer').describe(
                    'QoS: max write delay in seconds (0-300)',
                  ),
                  write_iops_limit: type('number.integer').describe(
                    'QoS: max write IOPS (0=disabled)',
                  ),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                type({
                  browseable: type('boolean').describe('Indicates if the share is browseable'),
                  cephfs: type({
                    path: type('string').describe('Path within the CephFS file system'),
                    provider: type('string').describe(
                      "Provider of the CephFS share, e.g., 'samba-vfs'",
                    ),
                    subvolume: type('string').describe('Subvolume within the CephFS file system'),
                    subvolumegroup: type('string').describe(
                      'Subvolume Group in CephFS file system',
                    ),
                    volume: type('string').describe('Name of the CephFS file system'),
                  }).describe('Configuration for the CephFS share'),
                  cluster_id: type('string').describe('Unique identifier for the cluster'),
                  intent: type('string').describe(
                    "Desired state of the resource, e.g., 'present' or 'removed'",
                  ),
                  name: type('string').describe('Name of the share'),
                  read_bw_limit: type('number.integer').describe(
                    'QoS: max read bandwidth B/s (0=disabled)',
                  ),
                  read_delay_max: type('number.integer').describe(
                    'QoS: max read delay in seconds (0-300)',
                  ),
                  read_iops_limit: type('number.integer').describe(
                    'QoS: max read IOPS (0=disabled)',
                  ),
                  readonly: type('boolean').describe('Indicates if the share is read-only'),
                  resource_type: type('string').describe('ceph.smb.share'),
                  share_id: type('string').describe('Unique identifier for the share'),
                  write_bw_limit: type('number.integer').describe(
                    'QoS: max write bandwidth B/s (0=disabled)',
                  ),
                  write_delay_max: type('number.integer').describe(
                    'QoS: max write delay in seconds (0-300)',
                  ),
                  write_iops_limit: type('number.integer').describe(
                    'QoS: max write IOPS (0=disabled)',
                  ),
                }),
              ),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'List smb shares',
      tags: ['SMB'],
    }),
    validator('query', type({ 'cluster_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/smb/share',
    describeRoute({
      description:
        '\n        Create an smb share\n\n        :param share_resource: Dict share data\n        :return: Returns share resource.\n        :rtype: Dict[str, Any]\n        ',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  results: type(
                    type({
                      resource: type({
                        browseable: type('boolean').describe(
                          'Indicates if the share is browseable',
                        ),
                        cephfs: type({
                          path: type('string').describe('Path within the CephFS file system'),
                          provider: type('string').describe(
                            "Provider of the CephFS share, e.g., 'samba-vfs'",
                          ),
                          subvolume: type('string').describe(
                            'Subvolume within the CephFS file system',
                          ),
                          subvolumegroup: type('string').describe(
                            'Subvolume Group in CephFS file system',
                          ),
                          volume: type('string').describe('Name of the CephFS file system'),
                        }).describe('Configuration for the CephFS share'),
                        cluster_id: type('string').describe('Unique identifier for the cluster'),
                        intent: type('string').describe(
                          "Desired state of the resource, e.g., 'present' or 'removed'",
                        ),
                        name: type('string').describe('Name of the share'),
                        read_bw_limit: type('number.integer').describe(
                          'QoS: max read bandwidth B/s (0=disabled)',
                        ),
                        read_delay_max: type('number.integer').describe(
                          'QoS: max read delay in seconds (0-300)',
                        ),
                        read_iops_limit: type('number.integer').describe(
                          'QoS: max read IOPS (0=disabled)',
                        ),
                        readonly: type('boolean').describe('Indicates if the share is read-only'),
                        resource_type: type('string').describe('ceph.smb.share'),
                        share_id: type('string').describe('Unique identifier for the share'),
                        write_bw_limit: type('number.integer').describe(
                          'QoS: max write bandwidth B/s (0=disabled)',
                        ),
                        write_delay_max: type('number.integer').describe(
                          'QoS: max write delay in seconds (0-300)',
                        ),
                        write_iops_limit: type('number.integer').describe(
                          'QoS: max write IOPS (0=disabled)',
                        ),
                      }).describe('Resource'),
                      state: type('string').describe(
                        "The current state of the resource,                        e.g., 'created', 'updated', 'deleted'",
                      ),
                      success: type('boolean').describe(
                        'Indicates if the operation was successful',
                      ),
                    }),
                  )
                    .array()
                    .describe('List of operation results'),
                  success: type('boolean').describe(
                    'Indicates if the overall operation was successful',
                  ),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                type({
                  results: type(
                    type({
                      resource: type({
                        browseable: type('boolean').describe(
                          'Indicates if the share is browseable',
                        ),
                        cephfs: type({
                          path: type('string').describe('Path within the CephFS file system'),
                          provider: type('string').describe(
                            "Provider of the CephFS share, e.g., 'samba-vfs'",
                          ),
                          subvolume: type('string').describe(
                            'Subvolume within the CephFS file system',
                          ),
                          subvolumegroup: type('string').describe(
                            'Subvolume Group in CephFS file system',
                          ),
                          volume: type('string').describe('Name of the CephFS file system'),
                        }).describe('Configuration for the CephFS share'),
                        cluster_id: type('string').describe('Unique identifier for the cluster'),
                        intent: type('string').describe(
                          "Desired state of the resource, e.g., 'present' or 'removed'",
                        ),
                        name: type('string').describe('Name of the share'),
                        read_bw_limit: type('number.integer').describe(
                          'QoS: max read bandwidth B/s (0=disabled)',
                        ),
                        read_delay_max: type('number.integer').describe(
                          'QoS: max read delay in seconds (0-300)',
                        ),
                        read_iops_limit: type('number.integer').describe(
                          'QoS: max read IOPS (0=disabled)',
                        ),
                        readonly: type('boolean').describe('Indicates if the share is read-only'),
                        resource_type: type('string').describe('ceph.smb.share'),
                        share_id: type('string').describe('Unique identifier for the share'),
                        write_bw_limit: type('number.integer').describe(
                          'QoS: max write bandwidth B/s (0=disabled)',
                        ),
                        write_delay_max: type('number.integer').describe(
                          'QoS: max write delay in seconds (0-300)',
                        ),
                        write_iops_limit: type('number.integer').describe(
                          'QoS: max write IOPS (0=disabled)',
                        ),
                      }).describe('Resource'),
                      state: type('string').describe(
                        "The current state of the resource,                        e.g., 'created', 'updated', 'deleted'",
                      ),
                      success: type('boolean').describe(
                        'Indicates if the operation was successful',
                      ),
                    }),
                  )
                    .array()
                    .describe('List of operation results'),
                  success: type('boolean').describe(
                    'Indicates if the overall operation was successful',
                  ),
                }),
              ),
            },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Create smb share',
      tags: ['SMB'],
    }),
    validator('json', type({ share_resource: type('string').describe('share_resource') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/smb/share/qos',
    describeRoute({
      description:
        '\n        Update QoS rate limit parameters for an SMB share.\n        Omitted parameters are left unchanged. Use 0 to disable a limit.\n        ',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Update SMB share QoS rate limiting',
      tags: ['SMB'],
    }),
    validator(
      'json',
      type({
        cluster_id: type('string').describe('Unique identifier for the cluster'),
        'read_bw_limit?': type('number.integer').describe('Max read bandwidth B/s (0=disabled)'),
        'read_delay_max?': type('number.integer').describe('Max read delay in seconds (0-300)'),
        'read_iops_limit?': type('number.integer').describe(
          'Max read IOPS (0=disabled, 0-1000000)',
        ),
        share_id: type('string').describe('Unique identifier for the share'),
        'write_bw_limit?': type('number.integer').describe('Max write bandwidth B/s (0=disabled)'),
        'write_delay_max?': type('number.integer').describe('Max write delay in seconds (0-300)'),
        'write_iops_limit?': type('number.integer').describe(
          'Max write IOPS (0=disabled, 0-1000000)',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/smb/share/:cluster_id/:share_id',
    describeRoute({
      description: '\n        Get an smb share by cluster and share id\n        ',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  browseable: type('boolean').describe('Indicates if the share is browseable'),
                  cephfs: type({
                    path: type('string').describe('Path within the CephFS file system'),
                    provider: type('string').describe(
                      "Provider of the CephFS share, e.g., 'samba-vfs'",
                    ),
                    subvolume: type('string').describe('Subvolume within the CephFS file system'),
                    subvolumegroup: type('string').describe(
                      'Subvolume Group in CephFS file system',
                    ),
                    volume: type('string').describe('Name of the CephFS file system'),
                  }).describe('Configuration for the CephFS share'),
                  cluster_id: type('string').describe('Unique identifier for the cluster'),
                  intent: type('string').describe(
                    "Desired state of the resource, e.g., 'present' or 'removed'",
                  ),
                  name: type('string').describe('Name of the share'),
                  read_bw_limit: type('number.integer').describe(
                    'QoS: max read bandwidth B/s (0=disabled)',
                  ),
                  read_delay_max: type('number.integer').describe(
                    'QoS: max read delay in seconds (0-300)',
                  ),
                  read_iops_limit: type('number.integer').describe(
                    'QoS: max read IOPS (0=disabled)',
                  ),
                  readonly: type('boolean').describe('Indicates if the share is read-only'),
                  resource_type: type('string').describe('ceph.smb.share'),
                  share_id: type('string').describe('Unique identifier for the share'),
                  write_bw_limit: type('number.integer').describe(
                    'QoS: max write bandwidth B/s (0=disabled)',
                  ),
                  write_delay_max: type('number.integer').describe(
                    'QoS: max write delay in seconds (0-300)',
                  ),
                  write_iops_limit: type('number.integer').describe(
                    'QoS: max write IOPS (0=disabled)',
                  ),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                type({
                  browseable: type('boolean').describe('Indicates if the share is browseable'),
                  cephfs: type({
                    path: type('string').describe('Path within the CephFS file system'),
                    provider: type('string').describe(
                      "Provider of the CephFS share, e.g., 'samba-vfs'",
                    ),
                    subvolume: type('string').describe('Subvolume within the CephFS file system'),
                    subvolumegroup: type('string').describe(
                      'Subvolume Group in CephFS file system',
                    ),
                    volume: type('string').describe('Name of the CephFS file system'),
                  }).describe('Configuration for the CephFS share'),
                  cluster_id: type('string').describe('Unique identifier for the cluster'),
                  intent: type('string').describe(
                    "Desired state of the resource, e.g., 'present' or 'removed'",
                  ),
                  name: type('string').describe('Name of the share'),
                  read_bw_limit: type('number.integer').describe(
                    'QoS: max read bandwidth B/s (0=disabled)',
                  ),
                  read_delay_max: type('number.integer').describe(
                    'QoS: max read delay in seconds (0-300)',
                  ),
                  read_iops_limit: type('number.integer').describe(
                    'QoS: max read IOPS (0=disabled)',
                  ),
                  readonly: type('boolean').describe('Indicates if the share is read-only'),
                  resource_type: type('string').describe('ceph.smb.share'),
                  share_id: type('string').describe('Unique identifier for the share'),
                  write_bw_limit: type('number.integer').describe(
                    'QoS: max write bandwidth B/s (0=disabled)',
                  ),
                  write_delay_max: type('number.integer').describe(
                    'QoS: max write delay in seconds (0-300)',
                  ),
                  write_iops_limit: type('number.integer').describe(
                    'QoS: max write IOPS (0=disabled)',
                  ),
                }),
              ),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Get an smb share',
      tags: ['SMB'],
    }),
    validator('param', type({ cluster_id: 'string', share_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/smb/share/:cluster_id/:share_id',
    describeRoute({
      description:
        '\n        Remove an smb share from a given cluster\n\n        :param cluster_id: Cluster identifier\n        :param share_id: Share identifier\n        :return: None.\n        ',
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource deleted.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Remove an smb share',
      tags: ['SMB'],
    }),
    validator('param', type({ cluster_id: 'string', share_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/smb/usersgroups',
    describeRoute({
      description:
        '\n        List all smb usersgroups resources\n\n        :return: Returns list of usersgroups\n        :rtype: List[Dict]\n        ',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'intent?': type('string').describe(
                      "Desired state of the resource, e.g., 'present' or 'removed'",
                    ),
                    'linked_to_cluster?': type('string').describe(
                      'Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed',
                    ),
                    'resource_type?': type('string').describe('ceph.smb.usersgroups'),
                    'users_groups_id?': type('string').describe(
                      'A short string identifying the usersgroups resource',
                    ),
                    'values?': type({
                      groups: type(type({ name: type('string').describe('The name of the group') }))
                        .array()
                        .describe('List of group objects, each containing a name'),
                      users: type(
                        type({
                          name: type('string').describe('The user name'),
                          password: type('string').describe('The password for the user'),
                        }),
                      )
                        .array()
                        .describe('List of user objects, each containing a name and password'),
                    }).describe('Required object containing users and groups information'),
                  }),
                ).array(),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                type(
                  type({
                    'intent?': type('string').describe(
                      "Desired state of the resource, e.g., 'present' or 'removed'",
                    ),
                    'linked_to_cluster?': type('string').describe(
                      'Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed',
                    ),
                    'resource_type?': type('string').describe('ceph.smb.usersgroups'),
                    'users_groups_id?': type('string').describe(
                      'A short string identifying the usersgroups resource',
                    ),
                    'values?': type({
                      groups: type(type({ name: type('string').describe('The name of the group') }))
                        .array()
                        .describe('List of group objects, each containing a name'),
                      users: type(
                        type({
                          name: type('string').describe('The user name'),
                          password: type('string').describe('The password for the user'),
                        }),
                      )
                        .array()
                        .describe('List of user objects, each containing a name and password'),
                    }).describe('Required object containing users and groups information'),
                  }),
                ).array(),
              ),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'List smb user resources',
      tags: ['SMB'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/smb/usersgroups',
    describeRoute({
      description:
        '\n        Create smb usersgroups resource\n\n        :return: Returns usersgroups resource.\n        :rtype: Dict\n        ',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  results: type(
                    type({
                      resource: type({
                        results: type(
                          type({
                            resource: type({
                              auth: type({
                                password: type('string').describe('Password for authentication'),
                                username: type('string').describe('Username for authentication'),
                              }).describe('Authentication credentials'),
                              auth_id: type('string').describe(
                                'Unique identifier for the join auth resource',
                              ),
                              intent: type('string').describe(
                                "Desired state of the resource, e.g., 'present' or 'removed'",
                              ),
                              linked_to_cluster: type('string').describe(
                                'Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed',
                              ),
                              resource_type: type('string').describe('ceph.smb.join.auth'),
                            }).describe('Resource'),
                            state: type('string').describe(
                              "The current state of the resource,                        e.g., 'created', 'updated', 'deleted'",
                            ),
                            success: type('boolean').describe(
                              'Indicates if the operation was successful',
                            ),
                          }),
                        )
                          .array()
                          .describe('List of operation results'),
                        success: type('boolean').describe(
                          'Indicates if the overall operation was successful',
                        ),
                      }).describe('Resource'),
                      state: type('string').describe(
                        "The current state of the resource,                        e.g., 'created', 'updated', 'deleted'",
                      ),
                      success: type('boolean').describe(
                        'Indicates if the operation was successful',
                      ),
                    }),
                  )
                    .array()
                    .describe('List of operation results'),
                  success: type('boolean').describe(
                    'Indicates if the overall operation was successful',
                  ),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                type({
                  results: type(
                    type({
                      resource: type({
                        results: type(
                          type({
                            resource: type({
                              auth: type({
                                password: type('string').describe('Password for authentication'),
                                username: type('string').describe('Username for authentication'),
                              }).describe('Authentication credentials'),
                              auth_id: type('string').describe(
                                'Unique identifier for the join auth resource',
                              ),
                              intent: type('string').describe(
                                "Desired state of the resource, e.g., 'present' or 'removed'",
                              ),
                              linked_to_cluster: type('string').describe(
                                'Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed',
                              ),
                              resource_type: type('string').describe('ceph.smb.join.auth'),
                            }).describe('Resource'),
                            state: type('string').describe(
                              "The current state of the resource,                        e.g., 'created', 'updated', 'deleted'",
                            ),
                            success: type('boolean').describe(
                              'Indicates if the operation was successful',
                            ),
                          }),
                        )
                          .array()
                          .describe('List of operation results'),
                        success: type('boolean').describe(
                          'Indicates if the overall operation was successful',
                        ),
                      }).describe('Resource'),
                      state: type('string').describe(
                        "The current state of the resource,                        e.g., 'created', 'updated', 'deleted'",
                      ),
                      success: type('boolean').describe(
                        'Indicates if the operation was successful',
                      ),
                    }),
                  )
                    .array()
                    .describe('List of operation results'),
                  success: type('boolean').describe(
                    'Indicates if the overall operation was successful',
                  ),
                }),
              ),
            },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Create smb usersgroups',
      tags: ['SMB'],
    }),
    validator('json', type({ usersgroups: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/smb/usersgroups/:users_groups_id',
    describeRoute({
      description:
        '\n        Get Users and groups resource\n\n        :return: Returns join auth.\n        :rtype: Dict\n        ',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  intent: type('string').describe(
                    "Desired state of the resource, e.g., 'present' or 'removed'",
                  ),
                  linked_to_cluster: type('string').describe(
                    'Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed',
                  ),
                  resource_type: type('string').describe('ceph.smb.usersgroups'),
                  users_groups_id: type('string').describe(
                    'A short string identifying the usersgroups resource',
                  ),
                  values: type({
                    groups: type(type({ name: type('string').describe('The name of the group') }))
                      .array()
                      .describe('List of group objects, each containing a name'),
                    users: type(
                      type({
                        name: type('string').describe('The user name'),
                        password: type('string').describe('The password for the user'),
                      }),
                    )
                      .array()
                      .describe('List of user objects, each containing a name and password'),
                  }).describe('Required object containing users and groups information'),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                type({
                  intent: type('string').describe(
                    "Desired state of the resource, e.g., 'present' or 'removed'",
                  ),
                  linked_to_cluster: type('string').describe(
                    'Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed',
                  ),
                  resource_type: type('string').describe('ceph.smb.usersgroups'),
                  users_groups_id: type('string').describe(
                    'A short string identifying the usersgroups resource',
                  ),
                  values: type({
                    groups: type(type({ name: type('string').describe('The name of the group') }))
                      .array()
                      .describe('List of group objects, each containing a name'),
                    users: type(
                      type({
                        name: type('string').describe('The user name'),
                        password: type('string').describe('The password for the user'),
                      }),
                    )
                      .array()
                      .describe('List of user objects, each containing a name and password'),
                  }).describe('Required object containing users and groups information'),
                }),
              ),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Get smb usersgroups authorization resource',
      tags: ['SMB'],
    }),
    validator('param', type({ users_groups_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/smb/usersgroups/:users_groups_id',
    describeRoute({
      description:
        '\n        Delete smb usersgroups resource\n\n        :param users_group_id: Users  identifier\n        :return: None.\n        ',
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource deleted.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Delete smb join auth',
      tags: ['SMB'],
    }),
    validator('param', type({ users_groups_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/summary',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  executing_tasks: type('string[]').describe(''),
                  finished_tasks: type(
                    type({
                      begin_time: type('string').describe(''),
                      duration: type('number.integer').describe(''),
                      end_time: type('string').describe(''),
                      exception: type('string').describe(''),
                      metadata: type({ pool: type('number.integer').describe('') }).describe(''),
                      name: type('string').describe(''),
                      progress: type('number.integer').describe(''),
                      ret_value: type('string').describe(''),
                      success: type('boolean').describe(''),
                    }),
                  )
                    .array()
                    .describe(''),
                  have_mon_connection: type('string').describe(''),
                  health_status: type('string').describe(''),
                  mgr_host: type('string').describe(''),
                  mgr_id: type('string').describe(''),
                  rbd_mirroring: type({
                    errors: type('number.integer').describe(''),
                    warnings: type('number.integer').describe(''),
                  }).describe(''),
                  version: type('string').describe(''),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                type({
                  executing_tasks: type('string[]').describe(''),
                  finished_tasks: type(
                    type({
                      begin_time: type('string').describe(''),
                      duration: type('number.integer').describe(''),
                      end_time: type('string').describe(''),
                      exception: type('string').describe(''),
                      metadata: type({ pool: type('number.integer').describe('') }).describe(''),
                      name: type('string').describe(''),
                      progress: type('number.integer').describe(''),
                      ret_value: type('string').describe(''),
                      success: type('boolean').describe(''),
                    }),
                  )
                    .array()
                    .describe(''),
                  have_mon_connection: type('string').describe(''),
                  health_status: type('string').describe(''),
                  mgr_host: type('string').describe(''),
                  mgr_id: type('string').describe(''),
                  rbd_mirroring: type({
                    errors: type('number.integer').describe(''),
                    warnings: type('number.integer').describe(''),
                  }).describe(''),
                  version: type('string').describe(''),
                }),
              ),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Display Summary',
      tags: ['Summary'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/task',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  executing_tasks: type('string').describe('ongoing executing tasks'),
                  finished_tasks: type(
                    type({
                      begin_time: type('string').describe('Task begin time'),
                      duration: type('number.integer').describe(''),
                      end_time: type('string').describe('Task end time'),
                      exception: type('boolean').describe(''),
                      metadata: type({ pool: type('number.integer').describe('') }).describe(''),
                      name: type('string').describe('finished tasks name'),
                      progress: type('number.integer').describe('Progress of tasks'),
                      ret_value: type('boolean').describe(''),
                      success: type('boolean').describe(''),
                    }),
                  )
                    .array()
                    .describe(''),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                type({
                  executing_tasks: type('string').describe('ongoing executing tasks'),
                  finished_tasks: type(
                    type({
                      begin_time: type('string').describe('Task begin time'),
                      duration: type('number.integer').describe(''),
                      end_time: type('string').describe('Task end time'),
                      exception: type('boolean').describe(''),
                      metadata: type({ pool: type('number.integer').describe('') }).describe(''),
                      name: type('string').describe('finished tasks name'),
                      progress: type('number.integer').describe('Progress of tasks'),
                      ret_value: type('boolean').describe(''),
                      success: type('boolean').describe(''),
                    }),
                  )
                    .array()
                    .describe(''),
                }),
              ),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Display Tasks',
      tags: ['Task'],
    }),
    validator('query', type({ 'name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/telemetry',
    describeRoute({
      description:
        "\n        Enables or disables sending data collected by the Telemetry\n        module.\n        :param enable: Enable or disable sending data\n        :type enable: bool\n        :param license_name: License string e.g. 'sharing-1-0' to\n        make sure the user is aware of and accepts the license\n        for sharing Telemetry data.\n        :type license_name: string\n        ",
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['Telemetry'],
    }),
    validator('json', type({ 'enable?': 'boolean', 'license_name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/telemetry/report',
    describeRoute({
      description:
        '\n        Get Ceph and device report data\n        :return: Ceph and device report data\n        :rtype: dict\n        ',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  device_report: type('string').describe(''),
                  report: type({
                    balancer: type({
                      active: type('boolean').describe(''),
                      mode: type('string').describe(''),
                    }).describe(''),
                    channels: type('string[]').describe(''),
                    channels_available: type('string[]').describe(''),
                    config: type({
                      active_changed: type('string[]').describe(''),
                      cluster_changed: type('string[]').describe(''),
                    }).describe(''),
                    crashes: type('number.integer[]').describe(''),
                    created: type('string').describe(''),
                    crush: type({
                      bucket_algs: type({ straw2: type('number.integer').describe('') }).describe(
                        '',
                      ),
                      bucket_sizes: type({
                        '1': type('number.integer').describe(''),
                        '3': type('number.integer').describe(''),
                      }).describe(''),
                      bucket_types: type({
                        '1': type('number.integer').describe(''),
                        '11': type('number.integer').describe(''),
                      }).describe(''),
                      compat_weight_set: type('boolean').describe(''),
                      device_classes: type('number.integer[]').describe(''),
                      num_buckets: type('number.integer').describe(''),
                      num_devices: type('number.integer').describe(''),
                      num_rules: type('number.integer').describe(''),
                      num_types: type('number.integer').describe(''),
                      num_weight_sets: type('number.integer').describe(''),
                      tunables: type({
                        allowed_bucket_algs: type('number.integer').describe(''),
                        choose_local_fallback_tries: type('number.integer').describe(''),
                        choose_local_tries: type('number.integer').describe(''),
                        choose_total_tries: type('number.integer').describe(''),
                        chooseleaf_descend_once: type('number.integer').describe(''),
                        chooseleaf_stable: type('number.integer').describe(''),
                        chooseleaf_vary_r: type('number.integer').describe(''),
                        has_v2_rules: type('number.integer').describe(''),
                        has_v3_rules: type('number.integer').describe(''),
                        has_v4_buckets: type('number.integer').describe(''),
                        has_v5_rules: type('number.integer').describe(''),
                        legacy_tunables: type('number.integer').describe(''),
                        minimum_required_version: type('string').describe(''),
                        optimal_tunables: type('number.integer').describe(''),
                        profile: type('string').describe(''),
                        require_feature_tunables: type('number.integer').describe(''),
                        require_feature_tunables2: type('number.integer').describe(''),
                        require_feature_tunables3: type('number.integer').describe(''),
                        require_feature_tunables5: type('number.integer').describe(''),
                        straw_calc_version: type('number.integer').describe(''),
                      }).describe(''),
                    }).describe(''),
                    fs: type({
                      count: type('number.integer').describe(''),
                      feature_flags: type({
                        enable_multiple: type('boolean').describe(''),
                        ever_enabled_multiple: type('boolean').describe(''),
                      }).describe(''),
                      filesystems: type('number.integer[]').describe(''),
                      num_standby_mds: type('number.integer').describe(''),
                      total_num_mds: type('number.integer').describe(''),
                    }).describe(''),
                    hosts: type({
                      num: type('number.integer').describe(''),
                      num_with_mds: type('number.integer').describe(''),
                      num_with_mgr: type('number.integer').describe(''),
                      num_with_mon: type('number.integer').describe(''),
                      num_with_osd: type('number.integer').describe(''),
                    }).describe(''),
                    leaderboard: type('boolean').describe(''),
                    license: type('string').describe(''),
                    metadata: type({
                      mon: type({
                        arch: type({ x86_64: type('number.integer').describe('') }).describe(''),
                        ceph_version: type({
                          'ceph version 16.0.0-3151-gf202994fcf':
                            type('number.integer').describe(''),
                        }).describe(''),
                        cpu: type({
                          'Intel(R) Core(TM) i7-8665U CPU @ 1.90GHz':
                            type('number.integer').describe(''),
                        }).describe(''),
                        distro: type({ centos: type('number.integer').describe('') }).describe(''),
                        distro_description: type({
                          'CentOS Linux 8 (Core)': type('number.integer').describe(''),
                        }).describe(''),
                        kernel_description: type({
                          '#1 SMP Wed Jul 1 19:53:01 UTC 2020': type('number.integer').describe(''),
                        }).describe(''),
                        kernel_version: type({
                          '5.7.7-200.fc32.x86_64': type('number.integer').describe(''),
                        }).describe(''),
                        os: type({ Linux: type('number.integer').describe('') }).describe(''),
                      }).describe(''),
                      osd: type({
                        arch: type({ x86_64: type('number.integer').describe('') }).describe(''),
                        ceph_version: type({
                          'ceph version 16.0.0-3151-gf202994fcf':
                            type('number.integer').describe(''),
                        }).describe(''),
                        cpu: type({
                          'Intel(R) Core(TM) i7-8665U CPU @ 1.90GHz':
                            type('number.integer').describe(''),
                        }).describe(''),
                        distro: type({ centos: type('number.integer').describe('') }).describe(''),
                        distro_description: type({
                          'CentOS Linux 8 (Core)': type('number.integer').describe(''),
                        }).describe(''),
                        kernel_description: type({
                          '#1 SMP Wed Jul 1 19:53:01 UTC 2020': type('number.integer').describe(''),
                        }).describe(''),
                        kernel_version: type({
                          '5.7.7-200.fc32.x86_64': type('number.integer').describe(''),
                        }).describe(''),
                        os: type({ Linux: type('number.integer').describe('') }).describe(''),
                        osd_objectstore: type({
                          bluestore: type('number.integer').describe(''),
                        }).describe(''),
                        rotational: type({ '1': type('number.integer').describe('') }).describe(''),
                      }).describe(''),
                    }).describe(''),
                    mon: type({
                      count: type('number.integer').describe(''),
                      features: type({
                        optional: type('number.integer[]').describe(''),
                        persistent: type('string[]').describe(''),
                      }).describe(''),
                      ipv4_addr_mons: type('number.integer').describe(''),
                      ipv6_addr_mons: type('number.integer').describe(''),
                      min_mon_release: type('number.integer').describe(''),
                      v1_addr_mons: type('number.integer').describe(''),
                      v2_addr_mons: type('number.integer').describe(''),
                    }).describe(''),
                    osd: type({
                      cluster_network: type('boolean').describe(''),
                      count: type('number.integer').describe(''),
                      require_min_compat_client: type('string').describe(''),
                      require_osd_release: type('string').describe(''),
                    }).describe(''),
                    pools: type(
                      type({
                        cache_mode: type('string').describe(''),
                        erasure_code_profile: type('string').describe(''),
                        min_size: type('number.integer').describe(''),
                        pg_autoscale_mode: type('string').describe(''),
                        pg_num: type('number.integer').describe(''),
                        pgp_num: type('number.integer').describe(''),
                        pool: type('number.integer').describe(''),
                        size: type('number.integer').describe(''),
                        target_max_bytes: type('number.integer').describe(''),
                        target_max_objects: type('number.integer').describe(''),
                        type: type('string').describe(''),
                      }),
                    )
                      .array()
                      .describe(''),
                    rbd: type({
                      mirroring_by_pool: type('boolean[]').describe(''),
                      num_images_by_pool: type('number.integer[]').describe(''),
                      num_pools: type('number.integer').describe(''),
                    }).describe(''),
                    report_id: type('string').describe(''),
                    report_timestamp: type('string').describe(''),
                    report_version: type('number.integer').describe(''),
                    rgw: type({
                      count: type('number.integer').describe(''),
                      frontends: type('string[]').describe(''),
                      zonegroups: type('number.integer').describe(''),
                      zones: type('number.integer').describe(''),
                    }).describe(''),
                    services: type({ rgw: type('number.integer').describe('') }).describe(''),
                    usage: type({
                      pg_num: type('number.integer').describe(''),
                      pools: type('number.integer').describe(''),
                      total_avail_bytes: type('number.integer').describe(''),
                      total_bytes: type('number.integer').describe(''),
                      total_used_bytes: type('number.integer').describe(''),
                    }).describe(''),
                  }).describe(''),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                type({
                  device_report: type('string').describe(''),
                  report: type({
                    balancer: type({
                      active: type('boolean').describe(''),
                      mode: type('string').describe(''),
                    }).describe(''),
                    channels: type('string[]').describe(''),
                    channels_available: type('string[]').describe(''),
                    config: type({
                      active_changed: type('string[]').describe(''),
                      cluster_changed: type('string[]').describe(''),
                    }).describe(''),
                    crashes: type('number.integer[]').describe(''),
                    created: type('string').describe(''),
                    crush: type({
                      bucket_algs: type({ straw2: type('number.integer').describe('') }).describe(
                        '',
                      ),
                      bucket_sizes: type({
                        '1': type('number.integer').describe(''),
                        '3': type('number.integer').describe(''),
                      }).describe(''),
                      bucket_types: type({
                        '1': type('number.integer').describe(''),
                        '11': type('number.integer').describe(''),
                      }).describe(''),
                      compat_weight_set: type('boolean').describe(''),
                      device_classes: type('number.integer[]').describe(''),
                      num_buckets: type('number.integer').describe(''),
                      num_devices: type('number.integer').describe(''),
                      num_rules: type('number.integer').describe(''),
                      num_types: type('number.integer').describe(''),
                      num_weight_sets: type('number.integer').describe(''),
                      tunables: type({
                        allowed_bucket_algs: type('number.integer').describe(''),
                        choose_local_fallback_tries: type('number.integer').describe(''),
                        choose_local_tries: type('number.integer').describe(''),
                        choose_total_tries: type('number.integer').describe(''),
                        chooseleaf_descend_once: type('number.integer').describe(''),
                        chooseleaf_stable: type('number.integer').describe(''),
                        chooseleaf_vary_r: type('number.integer').describe(''),
                        has_v2_rules: type('number.integer').describe(''),
                        has_v3_rules: type('number.integer').describe(''),
                        has_v4_buckets: type('number.integer').describe(''),
                        has_v5_rules: type('number.integer').describe(''),
                        legacy_tunables: type('number.integer').describe(''),
                        minimum_required_version: type('string').describe(''),
                        optimal_tunables: type('number.integer').describe(''),
                        profile: type('string').describe(''),
                        require_feature_tunables: type('number.integer').describe(''),
                        require_feature_tunables2: type('number.integer').describe(''),
                        require_feature_tunables3: type('number.integer').describe(''),
                        require_feature_tunables5: type('number.integer').describe(''),
                        straw_calc_version: type('number.integer').describe(''),
                      }).describe(''),
                    }).describe(''),
                    fs: type({
                      count: type('number.integer').describe(''),
                      feature_flags: type({
                        enable_multiple: type('boolean').describe(''),
                        ever_enabled_multiple: type('boolean').describe(''),
                      }).describe(''),
                      filesystems: type('number.integer[]').describe(''),
                      num_standby_mds: type('number.integer').describe(''),
                      total_num_mds: type('number.integer').describe(''),
                    }).describe(''),
                    hosts: type({
                      num: type('number.integer').describe(''),
                      num_with_mds: type('number.integer').describe(''),
                      num_with_mgr: type('number.integer').describe(''),
                      num_with_mon: type('number.integer').describe(''),
                      num_with_osd: type('number.integer').describe(''),
                    }).describe(''),
                    leaderboard: type('boolean').describe(''),
                    license: type('string').describe(''),
                    metadata: type({
                      mon: type({
                        arch: type({ x86_64: type('number.integer').describe('') }).describe(''),
                        ceph_version: type({
                          'ceph version 16.0.0-3151-gf202994fcf':
                            type('number.integer').describe(''),
                        }).describe(''),
                        cpu: type({
                          'Intel(R) Core(TM) i7-8665U CPU @ 1.90GHz':
                            type('number.integer').describe(''),
                        }).describe(''),
                        distro: type({ centos: type('number.integer').describe('') }).describe(''),
                        distro_description: type({
                          'CentOS Linux 8 (Core)': type('number.integer').describe(''),
                        }).describe(''),
                        kernel_description: type({
                          '#1 SMP Wed Jul 1 19:53:01 UTC 2020': type('number.integer').describe(''),
                        }).describe(''),
                        kernel_version: type({
                          '5.7.7-200.fc32.x86_64': type('number.integer').describe(''),
                        }).describe(''),
                        os: type({ Linux: type('number.integer').describe('') }).describe(''),
                      }).describe(''),
                      osd: type({
                        arch: type({ x86_64: type('number.integer').describe('') }).describe(''),
                        ceph_version: type({
                          'ceph version 16.0.0-3151-gf202994fcf':
                            type('number.integer').describe(''),
                        }).describe(''),
                        cpu: type({
                          'Intel(R) Core(TM) i7-8665U CPU @ 1.90GHz':
                            type('number.integer').describe(''),
                        }).describe(''),
                        distro: type({ centos: type('number.integer').describe('') }).describe(''),
                        distro_description: type({
                          'CentOS Linux 8 (Core)': type('number.integer').describe(''),
                        }).describe(''),
                        kernel_description: type({
                          '#1 SMP Wed Jul 1 19:53:01 UTC 2020': type('number.integer').describe(''),
                        }).describe(''),
                        kernel_version: type({
                          '5.7.7-200.fc32.x86_64': type('number.integer').describe(''),
                        }).describe(''),
                        os: type({ Linux: type('number.integer').describe('') }).describe(''),
                        osd_objectstore: type({
                          bluestore: type('number.integer').describe(''),
                        }).describe(''),
                        rotational: type({ '1': type('number.integer').describe('') }).describe(''),
                      }).describe(''),
                    }).describe(''),
                    mon: type({
                      count: type('number.integer').describe(''),
                      features: type({
                        optional: type('number.integer[]').describe(''),
                        persistent: type('string[]').describe(''),
                      }).describe(''),
                      ipv4_addr_mons: type('number.integer').describe(''),
                      ipv6_addr_mons: type('number.integer').describe(''),
                      min_mon_release: type('number.integer').describe(''),
                      v1_addr_mons: type('number.integer').describe(''),
                      v2_addr_mons: type('number.integer').describe(''),
                    }).describe(''),
                    osd: type({
                      cluster_network: type('boolean').describe(''),
                      count: type('number.integer').describe(''),
                      require_min_compat_client: type('string').describe(''),
                      require_osd_release: type('string').describe(''),
                    }).describe(''),
                    pools: type(
                      type({
                        cache_mode: type('string').describe(''),
                        erasure_code_profile: type('string').describe(''),
                        min_size: type('number.integer').describe(''),
                        pg_autoscale_mode: type('string').describe(''),
                        pg_num: type('number.integer').describe(''),
                        pgp_num: type('number.integer').describe(''),
                        pool: type('number.integer').describe(''),
                        size: type('number.integer').describe(''),
                        target_max_bytes: type('number.integer').describe(''),
                        target_max_objects: type('number.integer').describe(''),
                        type: type('string').describe(''),
                      }),
                    )
                      .array()
                      .describe(''),
                    rbd: type({
                      mirroring_by_pool: type('boolean[]').describe(''),
                      num_images_by_pool: type('number.integer[]').describe(''),
                      num_pools: type('number.integer').describe(''),
                    }).describe(''),
                    report_id: type('string').describe(''),
                    report_timestamp: type('string').describe(''),
                    report_version: type('number.integer').describe(''),
                    rgw: type({
                      count: type('number.integer').describe(''),
                      frontends: type('string[]').describe(''),
                      zonegroups: type('number.integer').describe(''),
                      zones: type('number.integer').describe(''),
                    }).describe(''),
                    services: type({ rgw: type('number.integer').describe('') }).describe(''),
                    usage: type({
                      pg_num: type('number.integer').describe(''),
                      pools: type('number.integer').describe(''),
                      total_avail_bytes: type('number.integer').describe(''),
                      total_bytes: type('number.integer').describe(''),
                      total_used_bytes: type('number.integer').describe(''),
                    }).describe(''),
                  }).describe(''),
                }),
              ),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Get Detailed Telemetry report',
      tags: ['Telemetry'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  email: type('string').describe('User email address'),
                  enabled: type('boolean').describe('Is the user enabled?'),
                  lastUpdate: type('number.integer').describe('Details last updated'),
                  name: type('string').describe('User Name'),
                  pwdExpirationDate: type('string').describe('Password Expiration date'),
                  pwdUpdateRequired: type('boolean').describe('Is Password Update Required?'),
                  roles: type('string[]').describe('User Roles'),
                  username: type('string').describe('Username of the user'),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                type({
                  email: type('string').describe('User email address'),
                  enabled: type('boolean').describe('Is the user enabled?'),
                  lastUpdate: type('number.integer').describe('Details last updated'),
                  name: type('string').describe('User Name'),
                  pwdExpirationDate: type('string').describe('Password Expiration date'),
                  pwdUpdateRequired: type('boolean').describe('Is Password Update Required?'),
                  roles: type('string[]').describe('User Roles'),
                  username: type('string').describe('Username of the user'),
                }),
              ),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      summary: 'Get List Of Users',
      tags: ['User'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['User'],
    }),
    validator(
      'json',
      type({
        'email?': 'string',
        'enabled?': 'boolean',
        'name?': 'string',
        'password?': 'string',
        'pwdExpirationDate?': 'string',
        'pwdUpdateRequired?': 'boolean',
        'roles?': 'string',
        'username?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/validate_password',
    describeRoute({
      description:
        "\n        Check if the password meets the password policy.\n        :param password: The password to validate.\n        :param username: The name of the user (optional).\n        :param old_password: The old password (optional).\n        :return: An object with properties valid, credits and valuation.\n        'credits' contains the password complexity credits and\n        'valuation' the textual summary of the validation.\n        ",
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['UserPasswordPolicy'],
    }),
    validator(
      'json',
      type({ 'old_password?': 'string', password: 'string', 'username?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/:username',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'OK',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['User'],
    }),
    validator('param', type({ username: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/user/:username',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['User'],
    }),
    validator('param', type({ username: 'string' })),
    validator(
      'json',
      type({
        'email?': 'string',
        'enabled?': 'string',
        'name?': 'string',
        'password?': 'string',
        'pwdExpirationDate?': 'string',
        'pwdUpdateRequired?': 'boolean',
        'roles?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/user/:username',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource deleted.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['User'],
    }),
    validator('param', type({ username: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/:username/change_password',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(type({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '400': { description: 'Operation exception. Please check the response body for details.' },
        '401': { description: 'Unauthenticated access. Please login first.' },
        '403': { description: 'Unauthorized access. Please check your permissions.' },
        '500': {
          description: 'Unexpected error. Please check the response body for the stack trace.',
        },
      },
      security: [{ jwt: [] }],
      tags: ['UserChangePassword'],
    }),
    validator('param', type({ username: 'string' })),
    validator('json', type({ new_password: 'string', old_password: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
