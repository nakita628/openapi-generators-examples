import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const apiHandler = new Hono()
  .post(
    '/api/auth',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  permissions: z
                    .object({ cephfs: z.array(z.string()).meta({ description: '' }) })
                    .meta({ description: 'List of permissions acquired' }),
                  pwdExpirationDate: z.string().meta({ description: 'Password expiration date' }),
                  pwdUpdateRequired: z
                    .boolean()
                    .meta({ description: 'Is password update required?' }),
                  sso: z.boolean().meta({ description: 'Uses single sign on?' }),
                  token: z.string().meta({ description: 'Authentication Token' }),
                  username: z.string().meta({ description: 'Username' }),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                z.object({
                  permissions: z
                    .object({ cephfs: z.array(z.string()).meta({ description: '' }) })
                    .meta({ description: 'List of permissions acquired' }),
                  pwdExpirationDate: z.string().meta({ description: 'Password expiration date' }),
                  pwdUpdateRequired: z
                    .boolean()
                    .meta({ description: 'Is password update required?' }),
                  sso: z.boolean().meta({ description: 'Uses single sign on?' }),
                  token: z.string().meta({ description: 'Authentication Token' }),
                  username: z.string().meta({ description: 'Username' }),
                }),
              ),
            },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        password: z.string().meta({ description: 'Password' }),
        ttl: z.int().meta({ description: 'Token Time to Live (in hours)' }).exactOptional(),
        username: z.string().meta({ description: 'Username' }),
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
                z.object({
                  permissions: z
                    .object({ cephfs: z.array(z.string()).meta({ description: '' }) })
                    .meta({ description: 'List of permissions acquired' }),
                  pwdUpdateRequired: z
                    .boolean()
                    .meta({ description: 'Is password update required?' }),
                  sso: z.boolean().meta({ description: 'Uses single sign on?' }),
                  username: z.string().meta({ description: 'Username' }),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                z.object({
                  permissions: z
                    .object({ cephfs: z.array(z.string()).meta({ description: '' }) })
                    .meta({ description: 'List of permissions acquired' }),
                  pwdUpdateRequired: z
                    .boolean()
                    .meta({ description: 'Is password update required?' }),
                  sso: z.boolean().meta({ description: 'Uses single sign on?' }),
                  username: z.string().meta({ description: 'Username' }),
                }),
              ),
            },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('query', z.object({ token: z.string() })),
    validator(
      'json',
      z.object({ token: z.string().meta({ description: 'Authentication Token' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/auth/logout',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
                z.array(
                  z.object({
                    pool_name: z.string().meta({ description: 'pool name' }).exactOptional(),
                    value: z.array(z.string()).meta({ description: '' }).exactOptional(),
                  }),
                ),
              ),
            },
            'application/vnd.ceph.api.v2.0+json': {
              schema: resolver(
                z.array(
                  z.object({
                    pool_name: z.string().meta({ description: 'pool name' }).exactOptional(),
                    value: z.array(z.string()).meta({ description: '' }).exactOptional(),
                  }),
                ),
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
      z.object({
        pool_name: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        sort: z.string().exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        configuration: z.string().exactOptional(),
        data_pool: z.string().exactOptional(),
        features: z.string().exactOptional(),
        metadata: z.string().exactOptional(),
        mirror_mode: z.string().exactOptional(),
        name: z.string(),
        namespace: z.string().exactOptional(),
        obj_size: z.int().exactOptional(),
        pool_name: z.string(),
        schedule_interval: z.string().default('').exactOptional(),
        size: z.int(),
        stripe_count: z.int().exactOptional(),
        stripe_unit: z.string().exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
                z.array(
                  z.object({
                    pool_name: z.string().meta({ description: 'pool name' }).exactOptional(),
                    status: z.int().meta({ description: '' }).exactOptional(),
                    value: z.array(z.string()).meta({ description: '' }).exactOptional(),
                  }),
                ),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                z.array(
                  z.object({
                    pool_name: z.string().meta({ description: 'pool name' }).exactOptional(),
                    status: z.int().meta({ description: '' }).exactOptional(),
                    value: z.array(z.string()).meta({ description: '' }).exactOptional(),
                  }),
                ),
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
    validator('query', z.object({ pool_name: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/image/trash/purge',
    describeRoute({
      description: 'Remove all expired images from trash.',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('query', z.object({ pool_name: z.string().exactOptional() })),
    validator('json', z.object({ pool_name: z.string().exactOptional() })),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ image_id_spec: z.string() })),
    validator('query', z.object({ force: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/image/trash/:image_id_spec/restore',
    describeRoute({
      description: 'Restore an image from trash.',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ image_id_spec: z.string() })),
    validator('json', z.object({ new_image_name: z.string() })),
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
                z.array(
                  z.object({
                    pool_name: z.string().meta({ description: 'pool name' }).exactOptional(),
                    value: z.array(z.string()).meta({ description: '' }).exactOptional(),
                  }),
                ),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                z.array(
                  z.object({
                    pool_name: z.string().meta({ description: 'pool name' }).exactOptional(),
                    value: z.array(z.string()).meta({ description: '' }).exactOptional(),
                  }),
                ),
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
    validator('param', z.object({ image_spec: z.string() })),
    validator('query', z.object({ omit_usage: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/block/image/:image_spec',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ image_spec: z.string() })),
    validator(
      'json',
      z.object({
        configuration: z.string().exactOptional(),
        enable_mirror: z.string().exactOptional(),
        features: z.string().exactOptional(),
        force: z.boolean().default(false).exactOptional(),
        image_mirror_mode: z.string().exactOptional(),
        metadata: z.string().exactOptional(),
        mirror_mode: z.string().exactOptional(),
        name: z.string().exactOptional(),
        primary: z.string().exactOptional(),
        remove_scheduling: z.boolean().default(false).exactOptional(),
        resync: z.boolean().default(false).exactOptional(),
        schedule_interval: z.string().default('').exactOptional(),
        schedule_level: z.string().exactOptional(),
        size: z.int().exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ image_spec: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/image/:image_spec/copy',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ image_spec: z.string() })),
    validator(
      'json',
      z.object({
        configuration: z.string().exactOptional(),
        data_pool: z.string().exactOptional(),
        dest_image_name: z.string(),
        dest_namespace: z.string(),
        dest_pool_name: z.string(),
        features: z.string().exactOptional(),
        metadata: z.string().exactOptional(),
        obj_size: z.int().exactOptional(),
        snapshot_name: z.string().exactOptional(),
        stripe_count: z.int().exactOptional(),
        stripe_unit: z.string().exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ image_spec: z.string() })),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ image_spec: z.string() })),
    validator('json', z.object({ delay: z.int().default(0).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/image/:image_spec/snap',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ image_spec: z.string() })),
    validator('json', z.object({ mirrorImageSnapshot: z.string(), snapshot_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/block/image/:image_spec/snap/:snapshot_name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ image_spec: z.string(), snapshot_name: z.string() })),
    validator(
      'json',
      z.object({
        is_protected: z.boolean().exactOptional(),
        new_snap_name: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/block/image/:image_spec/snap/:snapshot_name',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ image_spec: z.string(), snapshot_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/image/:image_spec/snap/:snapshot_name/clone',
    describeRoute({
      description: '\n        Clones a snapshot to an image\n        ',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ image_spec: z.string(), snapshot_name: z.string() })),
    validator(
      'json',
      z.object({
        child_image_name: z.string(),
        child_namespace: z.string().exactOptional(),
        child_pool_name: z.string(),
        clone_by_snap_id: z.boolean().default(false).exactOptional(),
        configuration: z.string().exactOptional(),
        data_pool: z.string().exactOptional(),
        features: z.string().exactOptional(),
        metadata: z.string().exactOptional(),
        obj_size: z.int().exactOptional(),
        stripe_count: z.int().exactOptional(),
        stripe_unit: z.string().exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ image_spec: z.string(), snapshot_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/block/mirroring/pool/:pool_name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({ mirror_mode: z.string().meta({ description: 'Mirror Mode' }) }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                z.object({ mirror_mode: z.string().meta({ description: 'Mirror Mode' }) }),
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
      tags: ['RbdMirroringPoolMode'],
    }),
    validator('param', z.object({ pool_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/block/mirroring/pool/:pool_name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ pool_name: z.string() })),
    validator('json', z.object({ mirror_mode: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/mirroring/pool/:pool_name/bootstrap/peer',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ pool_name: z.string() })),
    validator('json', z.object({ direction: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/mirroring/pool/:pool_name/bootstrap/token',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ pool_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/block/mirroring/pool/:pool_name/peer',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ pool_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/mirroring/pool/:pool_name/peer',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ pool_name: z.string() })),
    validator(
      'json',
      z.object({
        client_id: z.string(),
        cluster_name: z.string(),
        key: z.string().exactOptional(),
        mon_host: z.string().exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ pool_name: z.string(), peer_uuid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/block/mirroring/pool/:pool_name/peer/:peer_uuid',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ pool_name: z.string(), peer_uuid: z.string() })),
    validator(
      'json',
      z.object({
        client_id: z.string().exactOptional(),
        cluster_name: z.string().exactOptional(),
        key: z.string().exactOptional(),
        mon_host: z.string().exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ pool_name: z.string(), peer_uuid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/block/mirroring/site_name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({ site_name: z.string().meta({ description: 'Site Name' }) }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                z.object({ site_name: z.string().meta({ description: 'Site Name' }) }),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('json', z.object({ site_name: z.string() })),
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
                z.object({
                  content_data: z
                    .object({
                      daemons: z.array(z.string()).meta({ description: '' }),
                      image_error: z.array(z.string()).meta({ description: '' }),
                      image_ready: z.array(z.string()).meta({ description: '' }),
                      image_syncing: z.array(z.string()).meta({ description: '' }),
                      pools: z
                        .array(
                          z.object({
                            health: z.string().meta({ description: 'pool health' }),
                            health_color: z.string().meta({ description: '' }),
                            mirror_mode: z.string().meta({ description: 'status' }),
                            name: z.string().meta({ description: 'Pool name' }),
                            peer_uuids: z.array(z.string()).meta({ description: '' }),
                          }),
                        )
                        .meta({ description: 'Pools' }),
                    })
                    .meta({ description: '' }),
                  site_name: z.string().meta({ description: 'site name' }),
                  status: z.int().meta({ description: '' }),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                z.object({
                  content_data: z
                    .object({
                      daemons: z.array(z.string()).meta({ description: '' }),
                      image_error: z.array(z.string()).meta({ description: '' }),
                      image_ready: z.array(z.string()).meta({ description: '' }),
                      image_syncing: z.array(z.string()).meta({ description: '' }),
                      pools: z
                        .array(
                          z.object({
                            health: z.string().meta({ description: 'pool health' }),
                            health_color: z.string().meta({ description: '' }),
                            mirror_mode: z.string().meta({ description: 'status' }),
                            name: z.string().meta({ description: 'Pool name' }),
                            peer_uuids: z.array(z.string()).meta({ description: '' }),
                          }),
                        )
                        .meta({ description: 'Pools' }),
                    })
                    .meta({ description: '' }),
                  site_name: z.string().meta({ description: 'site name' }),
                  status: z.int().meta({ description: '' }),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ pool_name: z.string(), image_name: z.string() })),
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
                z.array(
                  z.object({
                    group: z.string().meta({ description: 'group name' }).exactOptional(),
                    num_images: z.int().meta({ description: '' }).exactOptional(),
                  }),
                ),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                z.array(
                  z.object({
                    group: z.string().meta({ description: 'group name' }).exactOptional(),
                    num_images: z.int().meta({ description: '' }).exactOptional(),
                  }),
                ),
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
    validator('param', z.object({ pool_name: z.string() })),
    validator('query', z.object({ namespace: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/pool/:pool_name/group',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ pool_name: z.string() })),
    validator(
      'json',
      z.object({
        name: z.string().meta({ description: 'Name for the new group' }),
        namespace: z
          .string()
          .meta({
            description:
              'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
          })
          .exactOptional(),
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
                z.object({
                  images: z
                    .array(z.object({}))
                    .meta({
                      description:
                        'List of images in the group with their pool, namespace, and name',
                    }),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                z.object({
                  images: z
                    .array(z.object({}))
                    .meta({
                      description:
                        'List of images in the group with their pool, namespace, and name',
                    }),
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
    validator('param', z.object({ pool_name: z.string(), group_name: z.string() })),
    validator('query', z.object({ namespace: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/block/pool/:pool_name/group/:group_name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ pool_name: z.string(), group_name: z.string() })),
    validator(
      'json',
      z.object({
        namespace: z
          .string()
          .meta({
            description:
              'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
          })
          .exactOptional(),
        new_name: z.string().meta({ description: 'New name for the group' }),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ pool_name: z.string(), group_name: z.string() })),
    validator('query', z.object({ namespace: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/pool/:pool_name/group/:group_name/image',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ pool_name: z.string(), group_name: z.string() })),
    validator(
      'json',
      z.object({
        image_name: z.string().meta({ description: 'Name of the image to add to the group' }),
        namespace: z
          .string()
          .meta({
            description:
              'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
          })
          .exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ pool_name: z.string(), group_name: z.string() })),
    validator('query', z.object({ image_name: z.string(), namespace: z.string().exactOptional() })),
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
                z.array(
                  z.object({
                    id: z.string().meta({ description: 'snapshot id' }).exactOptional(),
                    name: z.string().meta({ description: 'snapshot name' }).exactOptional(),
                    namespace_type: z.int().meta({ description: 'namespace type' }).exactOptional(),
                    state: z.int().meta({ description: 'snapshot state' }).exactOptional(),
                  }),
                ),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                z.array(
                  z.object({
                    id: z.string().meta({ description: 'snapshot id' }).exactOptional(),
                    name: z.string().meta({ description: 'snapshot name' }).exactOptional(),
                    namespace_type: z.int().meta({ description: 'namespace type' }).exactOptional(),
                    state: z.int().meta({ description: 'snapshot state' }).exactOptional(),
                  }),
                ),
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
    validator('param', z.object({ pool_name: z.string(), group_name: z.string() })),
    validator('query', z.object({ namespace: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/pool/:pool_name/group/:group_name/snap',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ pool_name: z.string(), group_name: z.string() })),
    validator(
      'json',
      z.object({
        flags: z
          .int()
          .default(0)
          .meta({ description: 'Snapshot creation flags (optional)' })
          .exactOptional(),
        namespace: z
          .string()
          .meta({
            description:
              'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
          })
          .exactOptional(),
        snapshot_name: z.string().meta({ description: 'Name for the new snapshot' }),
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
                z.object({
                  id: z.string().meta({ description: 'snapshot id' }),
                  image_snap_name: z.string().meta({ description: 'image snapshot name' }),
                  image_snaps: z.array(z.object({})).meta({ description: 'image snapshots' }),
                  name: z.string().meta({ description: 'snapshot name' }),
                  namespace_type: z.int().meta({ description: 'namespace type' }),
                  state: z.int().meta({ description: 'snapshot state' }),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                z.object({
                  id: z.string().meta({ description: 'snapshot id' }),
                  image_snap_name: z.string().meta({ description: 'image snapshot name' }),
                  image_snaps: z.array(z.object({})).meta({ description: 'image snapshots' }),
                  name: z.string().meta({ description: 'snapshot name' }),
                  namespace_type: z.int().meta({ description: 'namespace type' }),
                  state: z.int().meta({ description: 'snapshot state' }),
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
      z.object({ pool_name: z.string(), group_name: z.string(), snapshot_name: z.string() }),
    ),
    validator('query', z.object({ namespace: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/block/pool/:pool_name/group/:group_name/snap/:snapshot_name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({ pool_name: z.string(), group_name: z.string(), snapshot_name: z.string() }),
    ),
    validator(
      'json',
      z.object({
        namespace: z
          .string()
          .meta({
            description:
              'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
          })
          .exactOptional(),
        new_snap_name: z
          .string()
          .meta({ description: 'New name for the snapshot' })
          .exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({ pool_name: z.string(), group_name: z.string(), snapshot_name: z.string() }),
    ),
    validator('query', z.object({ namespace: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/pool/:pool_name/group/:group_name/snap/:snapshot_name/rollback',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({ pool_name: z.string(), group_name: z.string(), snapshot_name: z.string() }),
    ),
    validator(
      'json',
      z.object({
        namespace: z
          .string()
          .meta({
            description:
              'Optional RBD namespace within the pool. Provides logical isolation of images. When specified, operations are scoped to that namespace. If omitted, the default namespace is used.',
          })
          .exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ pool_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/block/pool/:pool_name/namespace',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ pool_name: z.string() })),
    validator('json', z.object({ namespace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/block/pool/:pool_name/namespace/:namespace',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ pool_name: z.string(), namespace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        data_pool: z.string().exactOptional(),
        metadata_pool: z.string().exactOptional(),
        name: z.string(),
        service_spec: z.string(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        caps: z.string().meta({ description: 'Path and given capabilities' }),
        client_id: z.string().meta({ description: 'Cephx user ID' }),
        fs_name: z.string().meta({ description: 'File system name' }),
        root_squash: z.string().meta({ description: 'File System Identifier' }),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        fs_name: z.string().meta({ description: 'File system name' }),
        token: z.string().meta({ description: 'Bootstrap token' }),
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
                z.array(
                  z.object({
                    daemon_id: z.int().meta({ description: 'Daemon ID' }).exactOptional(),
                    filesystems: z
                      .array(
                        z.object({
                          directory_count: z.int().meta({ description: 'Directory count' }),
                          filesystem_id: z.int().meta({ description: 'Filesystem ID' }),
                          name: z.string().meta({ description: 'Filesystem name' }),
                          peers: z
                            .array(
                              z.object({
                                remote: z
                                  .object({
                                    client_name: z
                                      .string()
                                      .meta({ description: 'Ceph client name' }),
                                    cluster_name: z
                                      .string()
                                      .meta({ description: 'Remote site name' }),
                                    fs_name: z
                                      .string()
                                      .meta({ description: 'Remote filesystem name' }),
                                  })
                                  .meta({ description: 'Remote peer information' }),
                                stats: z
                                  .object({
                                    failure_count: z
                                      .int()
                                      .meta({ description: 'Number of sync failures' }),
                                    recovery_count: z
                                      .int()
                                      .meta({ description: 'Number of peer recoveries' }),
                                  })
                                  .meta({ description: 'Peer statistics' }),
                                uuid: z.string().meta({ description: 'Peer UUID' }),
                              }),
                            )
                            .meta({ description: 'List of peer objects' }),
                        }),
                      )
                      .meta({ description: 'List of filesystems on daemon' })
                      .exactOptional(),
                  }),
                ),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                z.array(
                  z.object({
                    daemon_id: z.int().meta({ description: 'Daemon ID' }).exactOptional(),
                    filesystems: z
                      .array(
                        z.object({
                          directory_count: z.int().meta({ description: 'Directory count' }),
                          filesystem_id: z.int().meta({ description: 'Filesystem ID' }),
                          name: z.string().meta({ description: 'Filesystem name' }),
                          peers: z
                            .array(
                              z.object({
                                remote: z
                                  .object({
                                    client_name: z
                                      .string()
                                      .meta({ description: 'Ceph client name' }),
                                    cluster_name: z
                                      .string()
                                      .meta({ description: 'Remote site name' }),
                                    fs_name: z
                                      .string()
                                      .meta({ description: 'Remote filesystem name' }),
                                  })
                                  .meta({ description: 'Remote peer information' }),
                                stats: z
                                  .object({
                                    failure_count: z
                                      .int()
                                      .meta({ description: 'Number of sync failures' }),
                                    recovery_count: z
                                      .int()
                                      .meta({ description: 'Number of peer recoveries' }),
                                  })
                                  .meta({ description: 'Peer statistics' }),
                                uuid: z.string().meta({ description: 'Peer UUID' }),
                              }),
                            )
                            .meta({ description: 'List of peer objects' }),
                        }),
                      )
                      .meta({ description: 'List of filesystems on daemon' })
                      .exactOptional(),
                  }),
                ),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        fs_name: z.string().meta({ description: 'File system name' }),
        path: z.string().meta({ description: 'Directory path to mirror' }),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('query', z.object({ fs_name: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/mirror/directory/:fs_name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ fs_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/mirror/disable',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('json', z.object({ fs_name: z.string().meta({ description: 'File system name' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/mirror/enable',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('json', z.object({ fs_name: z.string().meta({ description: 'File system name' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/mirror/token',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        client_name: z.string().meta({ description: "Client entity's name" }),
        fs_name: z.string().meta({ description: 'File system name' }),
        site_name: z.string().meta({ description: 'Site name' }),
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
                z.array(
                  z.object({
                    uuid: z
                      .object({
                        client_name: z.string().meta({ description: 'Ceph client name' }),
                        fs_name: z.string().meta({ description: 'File system name' }),
                        site_name: z.string().meta({ description: 'Remote site name' }),
                      })
                      .meta({ description: 'Peer ID' })
                      .exactOptional(),
                  }),
                ),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                z.array(
                  z.object({
                    uuid: z
                      .object({
                        client_name: z.string().meta({ description: 'Ceph client name' }),
                        fs_name: z.string().meta({ description: 'File system name' }),
                        site_name: z.string().meta({ description: 'Remote site name' }),
                      })
                      .meta({ description: 'Peer ID' })
                      .exactOptional(),
                  }),
                ),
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
    validator('param', z.object({ fs_name: z.string() })),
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
                z.object({
                  checkpoints: z
                    .array(
                      z.object({
                        created_at: z.string().meta({ description: 'Checkpoint creation time' }),
                        error_msg: z.string().meta({ description: 'Checkpoint error message' }),
                        snap_id: z.int().meta({ description: 'Snapshot ID' }),
                        snap_name: z.string().meta({ description: 'Snapshot name' }),
                        status: z.string().meta({ description: 'Checkpoint status' }),
                        updated_at: z.string().meta({ description: 'Checkpoint last update time' }),
                      }),
                    )
                    .meta({ description: 'Checkpoints for the directory' }),
                  dir_root: z.string().meta({ description: 'Mirrored directory path' }),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                z.object({
                  checkpoints: z
                    .array(
                      z.object({
                        created_at: z.string().meta({ description: 'Checkpoint creation time' }),
                        error_msg: z.string().meta({ description: 'Checkpoint error message' }),
                        snap_id: z.int().meta({ description: 'Snapshot ID' }),
                        snap_name: z.string().meta({ description: 'Snapshot name' }),
                        status: z.string().meta({ description: 'Checkpoint status' }),
                        updated_at: z.string().meta({ description: 'Checkpoint last update time' }),
                      }),
                    )
                    .meta({ description: 'Checkpoints for the directory' }),
                  dir_root: z.string().meta({ description: 'Mirrored directory path' }),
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
    validator('param', z.object({ fs_name: z.string() })),
    validator('query', z.object({ path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/mirror/:fs_name/checkpoint',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ fs_name: z.string() })),
    validator(
      'json',
      z.object({
        path: z.string().meta({ description: 'Mirrored directory path' }),
        snap_name: z.string().meta({ description: 'Snapshot name' }),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ fs_name: z.string() })),
    validator('query', z.object({ path: z.string(), snap_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/mirror/:fs_name/checkpoint/now',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ fs_name: z.string() })),
    validator(
      'json',
      z.object({ path: z.string().meta({ description: 'Mirrored directory path' }) }),
    ),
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
                z.object({
                  metrics: z
                    .object({
                      '/dir_path': z
                        .object({
                          peer: z
                            .object({
                              peer_uuid: z
                                .object({
                                  current_syncing_snap: z
                                    .object({
                                      avg_read_throughput_bytes: z
                                        .string()
                                        .meta({ description: 'Average read throughput' }),
                                      avg_write_throughput_bytes: z
                                        .string()
                                        .meta({ description: 'Average write throughput' }),
                                      bytes: z
                                        .object({
                                          sync_bytes: z
                                            .string()
                                            .meta({ description: 'Bytes synced so far' }),
                                          sync_percent: z
                                            .string()
                                            .meta({ description: 'Sync completion percentage' }),
                                          total_bytes: z
                                            .string()
                                            .meta({ description: 'Total bytes to sync' }),
                                        })
                                        .meta({ description: 'Byte sync progress' }),
                                      crawl: z
                                        .object({
                                          duration: z
                                            .string()
                                            .meta({ description: 'Phase duration' }),
                                          state: z
                                            .string()
                                            .meta({
                                              description:
                                                'Phase state, e.g. completed, in-progress, or waiting',
                                            }),
                                        })
                                        .meta({ description: 'Directory crawl progress' }),
                                      datasync_queue_wait: z
                                        .object({
                                          duration: z
                                            .string()
                                            .meta({ description: 'Phase duration' }),
                                          state: z
                                            .string()
                                            .meta({
                                              description:
                                                'Phase state, e.g. completed, in-progress, or waiting',
                                            }),
                                        })
                                        .meta({ description: 'Data sync queue wait progress' }),
                                      eta: z
                                        .string()
                                        .meta({
                                          description:
                                            'Estimated time remaining for the current sync',
                                        }),
                                      files: z
                                        .object({
                                          sync_files: z
                                            .string()
                                            .meta({ description: 'Files synced so far' }),
                                          sync_percent: z
                                            .string()
                                            .meta({ description: 'Sync completion percentage' }),
                                          total_files: z
                                            .string()
                                            .meta({ description: 'Total files to sync' }),
                                        })
                                        .meta({ description: 'File sync progress' }),
                                      id: z.int().meta({ description: 'Snapshot ID' }),
                                      name: z.string().meta({ description: 'Snapshot name' }),
                                      'sync-mode': z
                                        .string()
                                        .meta({ description: 'Snapshot sync mode: full or delta' }),
                                    })
                                    .meta({ description: 'Snapshot currently being synchronized' }),
                                  failure_reason: z
                                    .string()
                                    .meta({
                                      description: 'Last sync failure reason when state is failed',
                                    }),
                                  last_synced_snap: z
                                    .object({
                                      crawl_duration: z
                                        .string()
                                        .meta({ description: 'Time taken to scan directory' }),
                                      datasync_queue_wait_duration: z
                                        .string()
                                        .meta({ description: 'Time in data sync queue' }),
                                      id: z.int().meta({ description: 'Snapshot ID' }),
                                      name: z.string().meta({ description: 'Snapshot name' }),
                                      sync_bytes: z
                                        .string()
                                        .meta({ description: 'Bytes synced for the snapshot' }),
                                      sync_duration: z
                                        .string()
                                        .meta({ description: 'Snapshot sync duration' }),
                                      sync_files: z
                                        .int()
                                        .meta({
                                          description: 'Number of files synced for the snapshot',
                                        }),
                                      sync_time_stamp: z
                                        .string()
                                        .meta({
                                          description:
                                            'Wall-clock time when the snapshot sync finished',
                                        }),
                                    })
                                    .meta({
                                      description: 'Last successfully synchronized snapshot',
                                    }),
                                  metrics_updated_at: z
                                    .number()
                                    .meta({
                                      description: 'Wall-clock time when metrics were last updated',
                                    }),
                                  snaps_deleted: z
                                    .int()
                                    .meta({
                                      description: 'Total number of snapshots deleted on the peer',
                                    }),
                                  snaps_renamed: z
                                    .int()
                                    .meta({
                                      description: 'Total number of snapshots renamed on the peer',
                                    }),
                                  snaps_synced: z
                                    .int()
                                    .meta({
                                      description: 'Total number of snapshots synchronized',
                                    }),
                                  state: z
                                    .string()
                                    .meta({
                                      description:
                                        'Mirror sync state: idle, syncing, stale, or failed',
                                    }),
                                })
                                .meta({ description: 'Sync statistics keyed by peer UUID' }),
                            })
                            .meta({
                              description: 'Peer sync statistics for the mirrored directory',
                            }),
                        })
                        .meta({ description: 'Mirror directory metrics keyed by absolute path' }),
                    })
                    .meta({
                      description:
                        'Snapshot mirror sync metrics grouped by mirrored directory path',
                    }),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                z.object({
                  metrics: z
                    .object({
                      '/dir_path': z
                        .object({
                          peer: z
                            .object({
                              peer_uuid: z
                                .object({
                                  current_syncing_snap: z
                                    .object({
                                      avg_read_throughput_bytes: z
                                        .string()
                                        .meta({ description: 'Average read throughput' }),
                                      avg_write_throughput_bytes: z
                                        .string()
                                        .meta({ description: 'Average write throughput' }),
                                      bytes: z
                                        .object({
                                          sync_bytes: z
                                            .string()
                                            .meta({ description: 'Bytes synced so far' }),
                                          sync_percent: z
                                            .string()
                                            .meta({ description: 'Sync completion percentage' }),
                                          total_bytes: z
                                            .string()
                                            .meta({ description: 'Total bytes to sync' }),
                                        })
                                        .meta({ description: 'Byte sync progress' }),
                                      crawl: z
                                        .object({
                                          duration: z
                                            .string()
                                            .meta({ description: 'Phase duration' }),
                                          state: z
                                            .string()
                                            .meta({
                                              description:
                                                'Phase state, e.g. completed, in-progress, or waiting',
                                            }),
                                        })
                                        .meta({ description: 'Directory crawl progress' }),
                                      datasync_queue_wait: z
                                        .object({
                                          duration: z
                                            .string()
                                            .meta({ description: 'Phase duration' }),
                                          state: z
                                            .string()
                                            .meta({
                                              description:
                                                'Phase state, e.g. completed, in-progress, or waiting',
                                            }),
                                        })
                                        .meta({ description: 'Data sync queue wait progress' }),
                                      eta: z
                                        .string()
                                        .meta({
                                          description:
                                            'Estimated time remaining for the current sync',
                                        }),
                                      files: z
                                        .object({
                                          sync_files: z
                                            .string()
                                            .meta({ description: 'Files synced so far' }),
                                          sync_percent: z
                                            .string()
                                            .meta({ description: 'Sync completion percentage' }),
                                          total_files: z
                                            .string()
                                            .meta({ description: 'Total files to sync' }),
                                        })
                                        .meta({ description: 'File sync progress' }),
                                      id: z.int().meta({ description: 'Snapshot ID' }),
                                      name: z.string().meta({ description: 'Snapshot name' }),
                                      'sync-mode': z
                                        .string()
                                        .meta({ description: 'Snapshot sync mode: full or delta' }),
                                    })
                                    .meta({ description: 'Snapshot currently being synchronized' }),
                                  failure_reason: z
                                    .string()
                                    .meta({
                                      description: 'Last sync failure reason when state is failed',
                                    }),
                                  last_synced_snap: z
                                    .object({
                                      crawl_duration: z
                                        .string()
                                        .meta({ description: 'Time taken to scan directory' }),
                                      datasync_queue_wait_duration: z
                                        .string()
                                        .meta({ description: 'Time in data sync queue' }),
                                      id: z.int().meta({ description: 'Snapshot ID' }),
                                      name: z.string().meta({ description: 'Snapshot name' }),
                                      sync_bytes: z
                                        .string()
                                        .meta({ description: 'Bytes synced for the snapshot' }),
                                      sync_duration: z
                                        .string()
                                        .meta({ description: 'Snapshot sync duration' }),
                                      sync_files: z
                                        .int()
                                        .meta({
                                          description: 'Number of files synced for the snapshot',
                                        }),
                                      sync_time_stamp: z
                                        .string()
                                        .meta({
                                          description:
                                            'Wall-clock time when the snapshot sync finished',
                                        }),
                                    })
                                    .meta({
                                      description: 'Last successfully synchronized snapshot',
                                    }),
                                  metrics_updated_at: z
                                    .number()
                                    .meta({
                                      description: 'Wall-clock time when metrics were last updated',
                                    }),
                                  snaps_deleted: z
                                    .int()
                                    .meta({
                                      description: 'Total number of snapshots deleted on the peer',
                                    }),
                                  snaps_renamed: z
                                    .int()
                                    .meta({
                                      description: 'Total number of snapshots renamed on the peer',
                                    }),
                                  snaps_synced: z
                                    .int()
                                    .meta({
                                      description: 'Total number of snapshots synchronized',
                                    }),
                                  state: z
                                    .string()
                                    .meta({
                                      description:
                                        'Mirror sync state: idle, syncing, stale, or failed',
                                    }),
                                })
                                .meta({ description: 'Sync statistics keyed by peer UUID' }),
                            })
                            .meta({
                              description: 'Peer sync statistics for the mirrored directory',
                            }),
                        })
                        .meta({ description: 'Mirror directory metrics keyed by absolute path' }),
                    })
                    .meta({
                      description:
                        'Snapshot mirror sync metrics grouped by mirrored directory path',
                    }),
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
    validator('param', z.object({ fs_name: z.string() })),
    validator(
      'query',
      z.object({ path: z.string().exactOptional(), peer_id: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/mirror/:fs_name/:peer_uuid',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ fs_name: z.string(), peer_uuid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/remove/:name',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cephfs/rename',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        name: z.string().meta({ description: 'Existing FS Name' }),
        new_name: z.string().meta({ description: 'New FS Name' }),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        fs: z.string(),
        group: z.string().exactOptional(),
        path: z.string(),
        retention_policy: z.string().exactOptional(),
        snap_schedule: z.string(),
        start: z.string(),
        subvol: z.string().exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ fs: z.string() })),
    validator(
      'query',
      z.object({ path: z.string().exactOptional(), recursive: z.stringbool().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cephfs/snapshot/schedule/:fs/:path',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ fs: z.string(), path: z.string() })),
    validator(
      'json',
      z.object({
        group: z.string().exactOptional(),
        retention_to_add: z.string().exactOptional(),
        retention_to_remove: z.string().exactOptional(),
        subvol: z.string().exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ fs: z.string(), path: z.string() })),
    validator(
      'json',
      z.object({
        group: z.string().exactOptional(),
        schedule: z.string(),
        start: z.string(),
        subvol: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/snapshot/schedule/:fs/:path/deactivate',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ fs: z.string(), path: z.string() })),
    validator(
      'json',
      z.object({
        group: z.string().exactOptional(),
        schedule: z.string(),
        start: z.string(),
        subvol: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/snapshot/schedule/:fs/:path/delete_snapshot',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ fs: z.string(), path: z.string() })),
    validator(
      'query',
      z.object({
        schedule: z.string(),
        start: z.string(),
        retention_policy: z.string().exactOptional(),
        subvol: z.string().exactOptional(),
        group: z.string().exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('json', z.object({ subvol_name: z.string(), vol_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/subvolume/group',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('json', z.object({ group_name: z.string(), vol_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/subvolume/group/:vol_name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ vol_name: z.string() })),
    validator('query', z.object({ info: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cephfs/subvolume/group/:vol_name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ vol_name: z.string() })),
    validator('json', z.object({ group_name: z.string(), size: z.int() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/subvolume/group/:vol_name',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ vol_name: z.string() })),
    validator('query', z.object({ group_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/subvolume/group/:vol_name/info',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ vol_name: z.string() })),
    validator('query', z.object({ group_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cephfs/subvolume/snapshot',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        group_name: z.string().default('').exactOptional(),
        snap_name: z.string(),
        subvol_name: z.string(),
        vol_name: z.string(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        clone_name: z.string(),
        group_name: z.string().default('').exactOptional(),
        snap_name: z.string(),
        subvol_name: z.string(),
        target_group_name: z.string().default('').exactOptional(),
        vol_name: z.string(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ vol_name: z.string(), subvol_name: z.string() })),
    validator(
      'query',
      z.object({ group_name: z.string().exactOptional(), info: z.stringbool().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/subvolume/snapshot/:vol_name/:subvol_name',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ vol_name: z.string(), subvol_name: z.string() })),
    validator(
      'query',
      z.object({
        snap_name: z.string(),
        group_name: z.string().exactOptional(),
        force: z.stringbool().exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ vol_name: z.string(), subvol_name: z.string() })),
    validator('query', z.object({ snap_name: z.string(), group_name: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/subvolume/:vol_name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ vol_name: z.string() })),
    validator(
      'query',
      z.object({ group_name: z.string().exactOptional(), info: z.stringbool().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cephfs/subvolume/:vol_name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ vol_name: z.string() })),
    validator(
      'json',
      z.object({
        group_name: z.string().default('').exactOptional(),
        size: z.int(),
        subvol_name: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/subvolume/:vol_name',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ vol_name: z.string() })),
    validator(
      'query',
      z.object({
        subvol_name: z.string(),
        group_name: z.string().exactOptional(),
        retain_snapshots: z.stringbool().exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ vol_name: z.string() })),
    validator('query', z.object({ group_name: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/subvolume/:vol_name/info',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ vol_name: z.string() })),
    validator(
      'query',
      z.object({ subvol_name: z.string(), group_name: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/subvolume/:vol_name/snapshot-visibility',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ vol_name: z.string() })),
    validator(
      'query',
      z.object({ subvol_name: z.string(), group_name: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cephfs/subvolume/:vol_name/snapshot-visibility',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ vol_name: z.string() })),
    validator(
      'json',
      z.object({
        group_name: z.string().default('').exactOptional(),
        subvol_name: z.string(),
        value: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/:fs_id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ fs_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cephfs/:fs_id/client/:client_id',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ fs_id: z.string(), client_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cephfs/:fs_id/clients',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ fs_id: z.string() })),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ fs_id: z.string() })),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ fs_id: z.string() })),
    validator(
      'query',
      z.object({
        path: z.string().exactOptional(),
        depth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ fs_id: z.string() })),
    validator(
      'query',
      z.object({
        counters: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
                z.object({
                  max_bytes: z.int().meta({ description: '' }),
                  max_files: z.int().meta({ description: '' }),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                z.object({
                  max_bytes: z.int().meta({ description: '' }),
                  max_files: z.int().meta({ description: '' }),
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
    validator('param', z.object({ fs_id: z.string() })),
    validator('query', z.object({ path: z.string() })),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ fs_id: z.string() })),
    validator(
      'json',
      z.object({
        max_bytes: z.string().exactOptional(),
        max_files: z.string().exactOptional(),
        path: z.string(),
      }),
    ),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ fs_id: z.string() })),
    validator('json', z.object({ dst_path: z.string(), src_path: z.string() })),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ fs_id: z.string() })),
    validator('json', z.object({ name: z.string().exactOptional(), path: z.string() })),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ fs_id: z.string() })),
    validator('query', z.object({ path: z.string(), name: z.string() })),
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
                z.object({
                  bytes: z.int().meta({ description: '' }),
                  files: z.int().meta({ description: '' }),
                  subdirs: z.int().meta({ description: '' }),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                z.object({
                  bytes: z.int().meta({ description: '' }),
                  files: z.int().meta({ description: '' }),
                  subdirs: z.int().meta({ description: '' }),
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
    validator('param', z.object({ fs_id: z.string() })),
    validator('query', z.object({ path: z.string() })),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ fs_id: z.string() })),
    validator('json', z.object({ path: z.string() })),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ fs_id: z.string() })),
    validator('query', z.object({ path: z.string() })),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ fs_id: z.string() })),
    validator('query', z.object({ path: z.string() })),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ fs_id: z.string() })),
    validator('json', z.object({ buf: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cluster',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v0.1+json': { schema: resolver(z.object({})) },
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v0.1+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v0.1+json': { schema: resolver(z.object({})) },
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
    validator('json', z.object({ status: z.string().meta({ description: 'Cluster Status' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cluster/upgrade',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        tags: z.stringbool().exactOptional(),
        image: z.string().exactOptional(),
        show_all_versions: z.stringbool().exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        daemon_types: z.string().exactOptional(),
        host_placement: z.string().exactOptional(),
        image: z.string().exactOptional(),
        limit: z.string().exactOptional(),
        services: z.string().exactOptional(),
        version: z.string().exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        capabilities: z
          .array(
            z.object({
              cap: z.string().meta({ description: 'Capability to edit; eg. allow *' }),
              entity: z.string().meta({ description: 'Entity to edit' }),
            }),
          )
          .meta({ description: 'List of updated capabilities to user_entity' })
          .exactOptional(),
        user_entity: z.string().default('').meta({ description: 'Entity to edit' }).exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        capabilities: z
          .array(
            z.object({
              cap: z.string().meta({ description: 'Capability to add; eg. allow *' }),
              entity: z.string().meta({ description: 'Entity to add' }),
            }),
          )
          .meta({ description: 'List of capabilities to add to user_entity' })
          .exactOptional(),
        import_data: z.string().default('').exactOptional(),
        user_entity: z.string().default('').meta({ description: 'Entity to add' }).exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator(
      'json',
      z.object({
        entities: z.array(z.string()).meta({ description: 'List of entities to export' }),
      }),
    ),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ user_entities: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cluster_conf',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('json', z.object({ options: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cluster_conf',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        force_update: z
          .boolean()
          .meta({ description: 'Force update the config option' })
          .exactOptional(),
        name: z.string().meta({ description: 'Config option name' }),
        value: z
          .array(
            z.object({
              section: z
                .string()
                .meta({ description: 'Section/Client where config needs to be updated' }),
              value: z.string().meta({ description: 'Value of the config option' }),
            }),
          )
          .meta({ description: 'Section and Value of the config option' }),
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
                z.array(
                  z.object({
                    can_update_at_runtime: z
                      .boolean()
                      .meta({ description: 'Check if can update at runtime' })
                      .exactOptional(),
                    daemon_default: z
                      .string()
                      .meta({ description: 'Daemon specific default value' })
                      .exactOptional(),
                    default: z
                      .string()
                      .meta({ description: 'Default value for the config option' })
                      .exactOptional(),
                    desc: z
                      .string()
                      .meta({ description: 'Description of the configuration' })
                      .exactOptional(),
                    enum_values: z
                      .array(z.string())
                      .meta({ description: 'List of enums allowed' })
                      .exactOptional(),
                    flags: z
                      .array(z.string())
                      .meta({ description: 'List of flags associated' })
                      .exactOptional(),
                    level: z.string().meta({ description: 'Config option level' }).exactOptional(),
                    long_desc: z
                      .string()
                      .meta({ description: 'Elaborated description' })
                      .exactOptional(),
                    max: z.string().meta({ description: 'Maximum value' }).exactOptional(),
                    min: z.string().meta({ description: 'Minimum value' }).exactOptional(),
                    name: z
                      .string()
                      .meta({ description: 'Name of the config option' })
                      .exactOptional(),
                    see_also: z
                      .array(z.string())
                      .meta({ description: 'Related config options' })
                      .exactOptional(),
                    services: z
                      .array(z.string())
                      .meta({ description: 'Services associated with the config option' })
                      .exactOptional(),
                    tags: z
                      .array(z.string())
                      .meta({ description: 'Tags associated with the cluster' })
                      .exactOptional(),
                    type: z.string().meta({ description: 'Config option type' }).exactOptional(),
                  }),
                ),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                z.array(
                  z.object({
                    can_update_at_runtime: z
                      .boolean()
                      .meta({ description: 'Check if can update at runtime' })
                      .exactOptional(),
                    daemon_default: z
                      .string()
                      .meta({ description: 'Daemon specific default value' })
                      .exactOptional(),
                    default: z
                      .string()
                      .meta({ description: 'Default value for the config option' })
                      .exactOptional(),
                    desc: z
                      .string()
                      .meta({ description: 'Description of the configuration' })
                      .exactOptional(),
                    enum_values: z
                      .array(z.string())
                      .meta({ description: 'List of enums allowed' })
                      .exactOptional(),
                    flags: z
                      .array(z.string())
                      .meta({ description: 'List of flags associated' })
                      .exactOptional(),
                    level: z.string().meta({ description: 'Config option level' }).exactOptional(),
                    long_desc: z
                      .string()
                      .meta({ description: 'Elaborated description' })
                      .exactOptional(),
                    max: z.string().meta({ description: 'Maximum value' }).exactOptional(),
                    min: z.string().meta({ description: 'Minimum value' }).exactOptional(),
                    name: z
                      .string()
                      .meta({ description: 'Name of the config option' })
                      .exactOptional(),
                    see_also: z
                      .array(z.string())
                      .meta({ description: 'Related config options' })
                      .exactOptional(),
                    services: z
                      .array(z.string())
                      .meta({ description: 'Services associated with the config option' })
                      .exactOptional(),
                    tags: z
                      .array(z.string())
                      .meta({ description: 'Tags associated with the cluster' })
                      .exactOptional(),
                    type: z.string().meta({ description: 'Config option type' }).exactOptional(),
                  }),
                ),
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
    validator('query', z.object({ names: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cluster_conf/:name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cluster_conf/:name',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ name: z.string() })),
    validator('query', z.object({ section: z.string() })),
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
                z.object({
                  max_size: z.int().meta({ description: 'Maximum size of Rule' }),
                  min_size: z.int().meta({ description: 'Minimum size of Rule' }),
                  rule_id: z.int().meta({ description: 'Rule ID' }),
                  rule_name: z.string().meta({ description: 'Rule Name' }),
                  ruleset: z.int().meta({ description: 'RuleSet related to the rule' }),
                  steps: z.array(z.object({})).meta({ description: 'Steps included in the rule' }),
                  type: z.int().meta({ description: 'Type of Rule' }),
                }),
              ),
            },
            'application/vnd.ceph.api.v2.0+json': {
              schema: resolver(
                z.object({
                  max_size: z.int().meta({ description: 'Maximum size of Rule' }),
                  min_size: z.int().meta({ description: 'Minimum size of Rule' }),
                  rule_id: z.int().meta({ description: 'Rule ID' }),
                  rule_name: z.string().meta({ description: 'Rule Name' }),
                  ruleset: z.int().meta({ description: 'RuleSet related to the rule' }),
                  steps: z.array(z.object({})).meta({ description: 'Steps included in the rule' }),
                  type: z.int().meta({ description: 'Type of Rule' }),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        device_class: z.string().exactOptional(),
        failure_domain: z.string(),
        name: z.string(),
        pool_type: z.string().default('replication').exactOptional(),
        profile: z.string().exactOptional(),
        root: z.string().exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v2.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/crush_rule/:name',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ name: z.string() })),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('query', z.object({ daemon_types: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/daemon/:daemon_name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v0.1+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v0.1+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ daemon_name: z.string() })),
    validator(
      'json',
      z.object({
        action: z.string().default('').exactOptional(),
        container_image: z.string().exactOptional(),
        force: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When true, force stops/restarts (bypasses ok-to-stop warnings; e.g. RGW, NFS, SMB, NVMe-oF, monitoring daemons).',
          })
          .exactOptional(),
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
                z.array(
                  z.object({
                    'crush-failure-domain': z.string().meta({ description: '' }).exactOptional(),
                    k: z.int().meta({ description: 'Number of data chunks' }).exactOptional(),
                    m: z.int().meta({ description: 'Number of coding chunks' }).exactOptional(),
                    name: z.string().meta({ description: 'Name of the profile' }).exactOptional(),
                    plugin: z.string().meta({ description: 'Plugin Info' }).exactOptional(),
                    technique: z.string().meta({ description: '' }).exactOptional(),
                  }),
                ),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                z.array(
                  z.object({
                    'crush-failure-domain': z.string().meta({ description: '' }).exactOptional(),
                    k: z.int().meta({ description: 'Number of data chunks' }).exactOptional(),
                    m: z.int().meta({ description: 'Number of coding chunks' }).exactOptional(),
                    name: z.string().meta({ description: 'Name of the profile' }).exactOptional(),
                    plugin: z.string().meta({ description: 'Plugin Info' }).exactOptional(),
                    technique: z.string().meta({ description: '' }).exactOptional(),
                  }),
                ),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('json', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/erasure_code_profile/:name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/erasure_code_profile/:name',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ name: z.string() })),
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
                z.object({
                  cephfs: z.boolean().meta({ description: '' }),
                  iscsi: z.boolean().meta({ description: '' }),
                  mirroring: z.boolean().meta({ description: '' }),
                  nfs: z.boolean().meta({ description: '' }),
                  rbd: z.boolean().meta({ description: '' }),
                  rgw: z.boolean().meta({ description: '' }),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                z.object({
                  cephfs: z.boolean().meta({ description: '' }),
                  iscsi: z.boolean().meta({ description: '' }),
                  mirroring: z.boolean().meta({ description: '' }),
                  nfs: z.boolean().meta({ description: '' }),
                  rbd: z.boolean().meta({ description: '' }),
                  rgw: z.boolean().meta({ description: '' }),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v0.1+json': { schema: resolver(z.object({})) },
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v0.1+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v0.1+json': { schema: resolver(z.object({})) },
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
      z.object({
        api_key: z.string().exactOptional(),
        description: z.string(),
        project: z.string(),
        subject: z.string(),
        tracker: z.string(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v0.1+json': { schema: resolver(z.object({})) },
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v0.1+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v0.1+json': { schema: resolver(z.object({})) },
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
    validator('json', z.object({ api_key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/feedback/api_key',
    describeRoute({
      description: '\n        Deletes Ceph tracker API key.\n        ',
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v0.1+json': { schema: resolver(z.object({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v0.1+json': { schema: resolver(z.object({})) },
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
              schema: resolver(
                z.object({ instance: z.string().meta({ description: 'grafana instance' }) }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                z.object({ instance: z.string().meta({ description: 'grafana instance' }) }),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ params: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/hardware/compression',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
                z.array(
                  z.object({
                    compression: z
                      .object({
                        compression_ratio: z
                          .number()
                          .meta({ description: 'Logical / physical bytes used' }),
                        efficiency_percent: z
                          .number()
                          .meta({ description: 'Space saved, in percent' }),
                        fcm_drive_count: z.int().meta({ description: 'Number of FCM drives' }),
                        log_util_percent: z
                          .number()
                          .meta({ description: 'Logical space used, in percent' }),
                        phy_util_percent: z
                          .number()
                          .meta({ description: 'Physical space used, in percent' }),
                        savings_bytes: z
                          .int()
                          .meta({ description: 'Logical minus physical bytes used' }),
                      })
                      .meta({
                        description:
                          'FCM compression of the host; null when it has no FCM drives. Ratio, savings, efficiency and logical use are null below 100 GiB of physical use',
                      })
                      .exactOptional(),
                    firmware: z
                      .array(z.object({}))
                      .meta({ description: 'Installed firmware: name -> version' })
                      .exactOptional(),
                    health: z
                      .string()
                      .meta({ description: 'Worst health of the categories that have components' })
                      .exactOptional(),
                    hostname: z.string().meta({ description: 'Host name' }).exactOptional(),
                    sn: z.string().meta({ description: 'Serial number' }).exactOptional(),
                    status: z
                      .object({
                        fans: z
                          .object({
                            components: z
                              .array(
                                z.object({
                                  chassis_id: z.string().meta({ description: 'Chassis id' }),
                                  health: z
                                    .string()
                                    .meta({ description: 'OK, Unknown, Warning or Critical' }),
                                  id: z.string().meta({ description: 'Component id' }),
                                  state: z
                                    .string()
                                    .meta({ description: 'Redfish state, e.g. Enabled' }),
                                }),
                              )
                              .meta({
                                description:
                                  'Components; each also carries the fields its category reports',
                              }),
                            critical: z
                              .int()
                              .meta({ description: 'Components with health Critical' }),
                            health: z
                              .string()
                              .meta({
                                description:
                                  'Worst health of the components: OK, Unknown, Warning or Critical',
                              }),
                            ok: z.int().meta({ description: 'Components with health OK' }),
                            total: z.int().meta({ description: 'Number of components' }),
                            unknown: z
                              .int()
                              .meta({ description: 'Components whose health is not reported' }),
                            warning: z
                              .int()
                              .meta({ description: 'Components with health Warning' }),
                          })
                          .meta({ description: 'fans components' }),
                        memory: z
                          .object({
                            components: z
                              .array(
                                z.object({
                                  chassis_id: z.string().meta({ description: 'Chassis id' }),
                                  health: z
                                    .string()
                                    .meta({ description: 'OK, Unknown, Warning or Critical' }),
                                  id: z.string().meta({ description: 'Component id' }),
                                  state: z
                                    .string()
                                    .meta({ description: 'Redfish state, e.g. Enabled' }),
                                }),
                              )
                              .meta({
                                description:
                                  'Components; each also carries the fields its category reports',
                              }),
                            critical: z
                              .int()
                              .meta({ description: 'Components with health Critical' }),
                            health: z
                              .string()
                              .meta({
                                description:
                                  'Worst health of the components: OK, Unknown, Warning or Critical',
                              }),
                            ok: z.int().meta({ description: 'Components with health OK' }),
                            total: z.int().meta({ description: 'Number of components' }),
                            unknown: z
                              .int()
                              .meta({ description: 'Components whose health is not reported' }),
                            warning: z
                              .int()
                              .meta({ description: 'Components with health Warning' }),
                          })
                          .meta({ description: 'memory components' }),
                        network: z
                          .object({
                            components: z
                              .array(
                                z.object({
                                  chassis_id: z.string().meta({ description: 'Chassis id' }),
                                  health: z
                                    .string()
                                    .meta({ description: 'OK, Unknown, Warning or Critical' }),
                                  id: z.string().meta({ description: 'Component id' }),
                                  state: z
                                    .string()
                                    .meta({ description: 'Redfish state, e.g. Enabled' }),
                                }),
                              )
                              .meta({
                                description:
                                  'Components; each also carries the fields its category reports',
                              }),
                            critical: z
                              .int()
                              .meta({ description: 'Components with health Critical' }),
                            health: z
                              .string()
                              .meta({
                                description:
                                  'Worst health of the components: OK, Unknown, Warning or Critical',
                              }),
                            ok: z.int().meta({ description: 'Components with health OK' }),
                            total: z.int().meta({ description: 'Number of components' }),
                            unknown: z
                              .int()
                              .meta({ description: 'Components whose health is not reported' }),
                            warning: z
                              .int()
                              .meta({ description: 'Components with health Warning' }),
                          })
                          .meta({ description: 'network components' }),
                        power: z
                          .object({
                            components: z
                              .array(
                                z.object({
                                  chassis_id: z.string().meta({ description: 'Chassis id' }),
                                  health: z
                                    .string()
                                    .meta({ description: 'OK, Unknown, Warning or Critical' }),
                                  id: z.string().meta({ description: 'Component id' }),
                                  state: z
                                    .string()
                                    .meta({ description: 'Redfish state, e.g. Enabled' }),
                                }),
                              )
                              .meta({
                                description:
                                  'Components; each also carries the fields its category reports',
                              }),
                            critical: z
                              .int()
                              .meta({ description: 'Components with health Critical' }),
                            health: z
                              .string()
                              .meta({
                                description:
                                  'Worst health of the components: OK, Unknown, Warning or Critical',
                              }),
                            ok: z.int().meta({ description: 'Components with health OK' }),
                            total: z.int().meta({ description: 'Number of components' }),
                            unknown: z
                              .int()
                              .meta({ description: 'Components whose health is not reported' }),
                            warning: z
                              .int()
                              .meta({ description: 'Components with health Warning' }),
                          })
                          .meta({ description: 'power components' }),
                        processors: z
                          .object({
                            components: z
                              .array(
                                z.object({
                                  chassis_id: z.string().meta({ description: 'Chassis id' }),
                                  health: z
                                    .string()
                                    .meta({ description: 'OK, Unknown, Warning or Critical' }),
                                  id: z.string().meta({ description: 'Component id' }),
                                  state: z
                                    .string()
                                    .meta({ description: 'Redfish state, e.g. Enabled' }),
                                }),
                              )
                              .meta({
                                description:
                                  'Components; each also carries the fields its category reports',
                              }),
                            critical: z
                              .int()
                              .meta({ description: 'Components with health Critical' }),
                            health: z
                              .string()
                              .meta({
                                description:
                                  'Worst health of the components: OK, Unknown, Warning or Critical',
                              }),
                            ok: z.int().meta({ description: 'Components with health OK' }),
                            total: z.int().meta({ description: 'Number of components' }),
                            unknown: z
                              .int()
                              .meta({ description: 'Components whose health is not reported' }),
                            warning: z
                              .int()
                              .meta({ description: 'Components with health Warning' }),
                          })
                          .meta({ description: 'processors components' }),
                        storage: z
                          .object({
                            components: z
                              .array(
                                z.object({
                                  chassis_id: z.string().meta({ description: 'Chassis id' }),
                                  health: z
                                    .string()
                                    .meta({ description: 'OK, Unknown, Warning or Critical' }),
                                  id: z.string().meta({ description: 'Component id' }),
                                  state: z
                                    .string()
                                    .meta({ description: 'Redfish state, e.g. Enabled' }),
                                }),
                              )
                              .meta({
                                description:
                                  'Components; each also carries the fields its category reports',
                              }),
                            critical: z
                              .int()
                              .meta({ description: 'Components with health Critical' }),
                            health: z
                              .string()
                              .meta({
                                description:
                                  'Worst health of the components: OK, Unknown, Warning or Critical',
                              }),
                            ok: z.int().meta({ description: 'Components with health OK' }),
                            total: z.int().meta({ description: 'Number of components' }),
                            unknown: z
                              .int()
                              .meta({ description: 'Components whose health is not reported' }),
                            warning: z
                              .int()
                              .meta({ description: 'Components with health Warning' }),
                          })
                          .meta({ description: 'storage components' }),
                        temperatures: z
                          .object({
                            components: z
                              .array(
                                z.object({
                                  chassis_id: z.string().meta({ description: 'Chassis id' }),
                                  health: z
                                    .string()
                                    .meta({ description: 'OK, Unknown, Warning or Critical' }),
                                  id: z.string().meta({ description: 'Component id' }),
                                  state: z
                                    .string()
                                    .meta({ description: 'Redfish state, e.g. Enabled' }),
                                }),
                              )
                              .meta({
                                description:
                                  'Components; each also carries the fields its category reports',
                              }),
                            critical: z
                              .int()
                              .meta({ description: 'Components with health Critical' }),
                            health: z
                              .string()
                              .meta({
                                description:
                                  'Worst health of the components: OK, Unknown, Warning or Critical',
                              }),
                            ok: z.int().meta({ description: 'Components with health OK' }),
                            total: z.int().meta({ description: 'Number of components' }),
                            unknown: z
                              .int()
                              .meta({ description: 'Components whose health is not reported' }),
                            warning: z
                              .int()
                              .meta({ description: 'Components with health Warning' }),
                          })
                          .meta({ description: 'temperatures components' }),
                      })
                      .meta({ description: 'Hardware per category' })
                      .exactOptional(),
                  }),
                ),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                z.array(
                  z.object({
                    compression: z
                      .object({
                        compression_ratio: z
                          .number()
                          .meta({ description: 'Logical / physical bytes used' }),
                        efficiency_percent: z
                          .number()
                          .meta({ description: 'Space saved, in percent' }),
                        fcm_drive_count: z.int().meta({ description: 'Number of FCM drives' }),
                        log_util_percent: z
                          .number()
                          .meta({ description: 'Logical space used, in percent' }),
                        phy_util_percent: z
                          .number()
                          .meta({ description: 'Physical space used, in percent' }),
                        savings_bytes: z
                          .int()
                          .meta({ description: 'Logical minus physical bytes used' }),
                      })
                      .meta({
                        description:
                          'FCM compression of the host; null when it has no FCM drives. Ratio, savings, efficiency and logical use are null below 100 GiB of physical use',
                      })
                      .exactOptional(),
                    firmware: z
                      .array(z.object({}))
                      .meta({ description: 'Installed firmware: name -> version' })
                      .exactOptional(),
                    health: z
                      .string()
                      .meta({ description: 'Worst health of the categories that have components' })
                      .exactOptional(),
                    hostname: z.string().meta({ description: 'Host name' }).exactOptional(),
                    sn: z.string().meta({ description: 'Serial number' }).exactOptional(),
                    status: z
                      .object({
                        fans: z
                          .object({
                            components: z
                              .array(
                                z.object({
                                  chassis_id: z.string().meta({ description: 'Chassis id' }),
                                  health: z
                                    .string()
                                    .meta({ description: 'OK, Unknown, Warning or Critical' }),
                                  id: z.string().meta({ description: 'Component id' }),
                                  state: z
                                    .string()
                                    .meta({ description: 'Redfish state, e.g. Enabled' }),
                                }),
                              )
                              .meta({
                                description:
                                  'Components; each also carries the fields its category reports',
                              }),
                            critical: z
                              .int()
                              .meta({ description: 'Components with health Critical' }),
                            health: z
                              .string()
                              .meta({
                                description:
                                  'Worst health of the components: OK, Unknown, Warning or Critical',
                              }),
                            ok: z.int().meta({ description: 'Components with health OK' }),
                            total: z.int().meta({ description: 'Number of components' }),
                            unknown: z
                              .int()
                              .meta({ description: 'Components whose health is not reported' }),
                            warning: z
                              .int()
                              .meta({ description: 'Components with health Warning' }),
                          })
                          .meta({ description: 'fans components' }),
                        memory: z
                          .object({
                            components: z
                              .array(
                                z.object({
                                  chassis_id: z.string().meta({ description: 'Chassis id' }),
                                  health: z
                                    .string()
                                    .meta({ description: 'OK, Unknown, Warning or Critical' }),
                                  id: z.string().meta({ description: 'Component id' }),
                                  state: z
                                    .string()
                                    .meta({ description: 'Redfish state, e.g. Enabled' }),
                                }),
                              )
                              .meta({
                                description:
                                  'Components; each also carries the fields its category reports',
                              }),
                            critical: z
                              .int()
                              .meta({ description: 'Components with health Critical' }),
                            health: z
                              .string()
                              .meta({
                                description:
                                  'Worst health of the components: OK, Unknown, Warning or Critical',
                              }),
                            ok: z.int().meta({ description: 'Components with health OK' }),
                            total: z.int().meta({ description: 'Number of components' }),
                            unknown: z
                              .int()
                              .meta({ description: 'Components whose health is not reported' }),
                            warning: z
                              .int()
                              .meta({ description: 'Components with health Warning' }),
                          })
                          .meta({ description: 'memory components' }),
                        network: z
                          .object({
                            components: z
                              .array(
                                z.object({
                                  chassis_id: z.string().meta({ description: 'Chassis id' }),
                                  health: z
                                    .string()
                                    .meta({ description: 'OK, Unknown, Warning or Critical' }),
                                  id: z.string().meta({ description: 'Component id' }),
                                  state: z
                                    .string()
                                    .meta({ description: 'Redfish state, e.g. Enabled' }),
                                }),
                              )
                              .meta({
                                description:
                                  'Components; each also carries the fields its category reports',
                              }),
                            critical: z
                              .int()
                              .meta({ description: 'Components with health Critical' }),
                            health: z
                              .string()
                              .meta({
                                description:
                                  'Worst health of the components: OK, Unknown, Warning or Critical',
                              }),
                            ok: z.int().meta({ description: 'Components with health OK' }),
                            total: z.int().meta({ description: 'Number of components' }),
                            unknown: z
                              .int()
                              .meta({ description: 'Components whose health is not reported' }),
                            warning: z
                              .int()
                              .meta({ description: 'Components with health Warning' }),
                          })
                          .meta({ description: 'network components' }),
                        power: z
                          .object({
                            components: z
                              .array(
                                z.object({
                                  chassis_id: z.string().meta({ description: 'Chassis id' }),
                                  health: z
                                    .string()
                                    .meta({ description: 'OK, Unknown, Warning or Critical' }),
                                  id: z.string().meta({ description: 'Component id' }),
                                  state: z
                                    .string()
                                    .meta({ description: 'Redfish state, e.g. Enabled' }),
                                }),
                              )
                              .meta({
                                description:
                                  'Components; each also carries the fields its category reports',
                              }),
                            critical: z
                              .int()
                              .meta({ description: 'Components with health Critical' }),
                            health: z
                              .string()
                              .meta({
                                description:
                                  'Worst health of the components: OK, Unknown, Warning or Critical',
                              }),
                            ok: z.int().meta({ description: 'Components with health OK' }),
                            total: z.int().meta({ description: 'Number of components' }),
                            unknown: z
                              .int()
                              .meta({ description: 'Components whose health is not reported' }),
                            warning: z
                              .int()
                              .meta({ description: 'Components with health Warning' }),
                          })
                          .meta({ description: 'power components' }),
                        processors: z
                          .object({
                            components: z
                              .array(
                                z.object({
                                  chassis_id: z.string().meta({ description: 'Chassis id' }),
                                  health: z
                                    .string()
                                    .meta({ description: 'OK, Unknown, Warning or Critical' }),
                                  id: z.string().meta({ description: 'Component id' }),
                                  state: z
                                    .string()
                                    .meta({ description: 'Redfish state, e.g. Enabled' }),
                                }),
                              )
                              .meta({
                                description:
                                  'Components; each also carries the fields its category reports',
                              }),
                            critical: z
                              .int()
                              .meta({ description: 'Components with health Critical' }),
                            health: z
                              .string()
                              .meta({
                                description:
                                  'Worst health of the components: OK, Unknown, Warning or Critical',
                              }),
                            ok: z.int().meta({ description: 'Components with health OK' }),
                            total: z.int().meta({ description: 'Number of components' }),
                            unknown: z
                              .int()
                              .meta({ description: 'Components whose health is not reported' }),
                            warning: z
                              .int()
                              .meta({ description: 'Components with health Warning' }),
                          })
                          .meta({ description: 'processors components' }),
                        storage: z
                          .object({
                            components: z
                              .array(
                                z.object({
                                  chassis_id: z.string().meta({ description: 'Chassis id' }),
                                  health: z
                                    .string()
                                    .meta({ description: 'OK, Unknown, Warning or Critical' }),
                                  id: z.string().meta({ description: 'Component id' }),
                                  state: z
                                    .string()
                                    .meta({ description: 'Redfish state, e.g. Enabled' }),
                                }),
                              )
                              .meta({
                                description:
                                  'Components; each also carries the fields its category reports',
                              }),
                            critical: z
                              .int()
                              .meta({ description: 'Components with health Critical' }),
                            health: z
                              .string()
                              .meta({
                                description:
                                  'Worst health of the components: OK, Unknown, Warning or Critical',
                              }),
                            ok: z.int().meta({ description: 'Components with health OK' }),
                            total: z.int().meta({ description: 'Number of components' }),
                            unknown: z
                              .int()
                              .meta({ description: 'Components whose health is not reported' }),
                            warning: z
                              .int()
                              .meta({ description: 'Components with health Warning' }),
                          })
                          .meta({ description: 'storage components' }),
                        temperatures: z
                          .object({
                            components: z
                              .array(
                                z.object({
                                  chassis_id: z.string().meta({ description: 'Chassis id' }),
                                  health: z
                                    .string()
                                    .meta({ description: 'OK, Unknown, Warning or Critical' }),
                                  id: z.string().meta({ description: 'Component id' }),
                                  state: z
                                    .string()
                                    .meta({ description: 'Redfish state, e.g. Enabled' }),
                                }),
                              )
                              .meta({
                                description:
                                  'Components; each also carries the fields its category reports',
                              }),
                            critical: z
                              .int()
                              .meta({ description: 'Components with health Critical' }),
                            health: z
                              .string()
                              .meta({
                                description:
                                  'Worst health of the components: OK, Unknown, Warning or Critical',
                              }),
                            ok: z.int().meta({ description: 'Components with health OK' }),
                            total: z.int().meta({ description: 'Number of components' }),
                            unknown: z
                              .int()
                              .meta({ description: 'Components whose health is not reported' }),
                            warning: z
                              .int()
                              .meta({ description: 'Components with health Warning' }),
                          })
                          .meta({ description: 'temperatures components' }),
                      })
                      .meta({ description: 'Hardware per category' })
                      .exactOptional(),
                  }),
                ),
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
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        search: z.string().exactOptional(),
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
                z.object({
                  compression: z
                    .object({
                      compression_ratio: z
                        .number()
                        .meta({ description: 'Logical / physical bytes used' }),
                      efficiency_percent: z
                        .number()
                        .meta({ description: 'Space saved, in percent' }),
                      fcm_drive_count: z.int().meta({ description: 'Number of FCM drives' }),
                      log_util_percent: z
                        .number()
                        .meta({ description: 'Logical space used, in percent' }),
                      phy_util_percent: z
                        .number()
                        .meta({ description: 'Physical space used, in percent' }),
                      savings_bytes: z
                        .int()
                        .meta({ description: 'Logical minus physical bytes used' }),
                    })
                    .meta({
                      description:
                        'FCM compression of the host; null when it has no FCM drives. Ratio, savings, efficiency and logical use are null below 100 GiB of physical use',
                    }),
                  firmware: z
                    .array(z.object({}))
                    .meta({ description: 'Installed firmware: name -> version' }),
                  health: z
                    .string()
                    .meta({ description: 'Worst health of the categories that have components' }),
                  hostname: z.string().meta({ description: 'Host name' }),
                  sn: z.string().meta({ description: 'Serial number' }),
                  status: z
                    .object({
                      fans: z
                        .object({
                          components: z
                            .array(
                              z.object({
                                chassis_id: z.string().meta({ description: 'Chassis id' }),
                                health: z
                                  .string()
                                  .meta({ description: 'OK, Unknown, Warning or Critical' }),
                                id: z.string().meta({ description: 'Component id' }),
                                state: z
                                  .string()
                                  .meta({ description: 'Redfish state, e.g. Enabled' }),
                              }),
                            )
                            .meta({
                              description:
                                'Components; each also carries the fields its category reports',
                            }),
                          critical: z
                            .int()
                            .meta({ description: 'Components with health Critical' }),
                          health: z
                            .string()
                            .meta({
                              description:
                                'Worst health of the components: OK, Unknown, Warning or Critical',
                            }),
                          ok: z.int().meta({ description: 'Components with health OK' }),
                          total: z.int().meta({ description: 'Number of components' }),
                          unknown: z
                            .int()
                            .meta({ description: 'Components whose health is not reported' }),
                          warning: z.int().meta({ description: 'Components with health Warning' }),
                        })
                        .meta({ description: 'fans components' }),
                      memory: z
                        .object({
                          components: z
                            .array(
                              z.object({
                                chassis_id: z.string().meta({ description: 'Chassis id' }),
                                health: z
                                  .string()
                                  .meta({ description: 'OK, Unknown, Warning or Critical' }),
                                id: z.string().meta({ description: 'Component id' }),
                                state: z
                                  .string()
                                  .meta({ description: 'Redfish state, e.g. Enabled' }),
                              }),
                            )
                            .meta({
                              description:
                                'Components; each also carries the fields its category reports',
                            }),
                          critical: z
                            .int()
                            .meta({ description: 'Components with health Critical' }),
                          health: z
                            .string()
                            .meta({
                              description:
                                'Worst health of the components: OK, Unknown, Warning or Critical',
                            }),
                          ok: z.int().meta({ description: 'Components with health OK' }),
                          total: z.int().meta({ description: 'Number of components' }),
                          unknown: z
                            .int()
                            .meta({ description: 'Components whose health is not reported' }),
                          warning: z.int().meta({ description: 'Components with health Warning' }),
                        })
                        .meta({ description: 'memory components' }),
                      network: z
                        .object({
                          components: z
                            .array(
                              z.object({
                                chassis_id: z.string().meta({ description: 'Chassis id' }),
                                health: z
                                  .string()
                                  .meta({ description: 'OK, Unknown, Warning or Critical' }),
                                id: z.string().meta({ description: 'Component id' }),
                                state: z
                                  .string()
                                  .meta({ description: 'Redfish state, e.g. Enabled' }),
                              }),
                            )
                            .meta({
                              description:
                                'Components; each also carries the fields its category reports',
                            }),
                          critical: z
                            .int()
                            .meta({ description: 'Components with health Critical' }),
                          health: z
                            .string()
                            .meta({
                              description:
                                'Worst health of the components: OK, Unknown, Warning or Critical',
                            }),
                          ok: z.int().meta({ description: 'Components with health OK' }),
                          total: z.int().meta({ description: 'Number of components' }),
                          unknown: z
                            .int()
                            .meta({ description: 'Components whose health is not reported' }),
                          warning: z.int().meta({ description: 'Components with health Warning' }),
                        })
                        .meta({ description: 'network components' }),
                      power: z
                        .object({
                          components: z
                            .array(
                              z.object({
                                chassis_id: z.string().meta({ description: 'Chassis id' }),
                                health: z
                                  .string()
                                  .meta({ description: 'OK, Unknown, Warning or Critical' }),
                                id: z.string().meta({ description: 'Component id' }),
                                state: z
                                  .string()
                                  .meta({ description: 'Redfish state, e.g. Enabled' }),
                              }),
                            )
                            .meta({
                              description:
                                'Components; each also carries the fields its category reports',
                            }),
                          critical: z
                            .int()
                            .meta({ description: 'Components with health Critical' }),
                          health: z
                            .string()
                            .meta({
                              description:
                                'Worst health of the components: OK, Unknown, Warning or Critical',
                            }),
                          ok: z.int().meta({ description: 'Components with health OK' }),
                          total: z.int().meta({ description: 'Number of components' }),
                          unknown: z
                            .int()
                            .meta({ description: 'Components whose health is not reported' }),
                          warning: z.int().meta({ description: 'Components with health Warning' }),
                        })
                        .meta({ description: 'power components' }),
                      processors: z
                        .object({
                          components: z
                            .array(
                              z.object({
                                chassis_id: z.string().meta({ description: 'Chassis id' }),
                                health: z
                                  .string()
                                  .meta({ description: 'OK, Unknown, Warning or Critical' }),
                                id: z.string().meta({ description: 'Component id' }),
                                state: z
                                  .string()
                                  .meta({ description: 'Redfish state, e.g. Enabled' }),
                              }),
                            )
                            .meta({
                              description:
                                'Components; each also carries the fields its category reports',
                            }),
                          critical: z
                            .int()
                            .meta({ description: 'Components with health Critical' }),
                          health: z
                            .string()
                            .meta({
                              description:
                                'Worst health of the components: OK, Unknown, Warning or Critical',
                            }),
                          ok: z.int().meta({ description: 'Components with health OK' }),
                          total: z.int().meta({ description: 'Number of components' }),
                          unknown: z
                            .int()
                            .meta({ description: 'Components whose health is not reported' }),
                          warning: z.int().meta({ description: 'Components with health Warning' }),
                        })
                        .meta({ description: 'processors components' }),
                      storage: z
                        .object({
                          components: z
                            .array(
                              z.object({
                                chassis_id: z.string().meta({ description: 'Chassis id' }),
                                health: z
                                  .string()
                                  .meta({ description: 'OK, Unknown, Warning or Critical' }),
                                id: z.string().meta({ description: 'Component id' }),
                                state: z
                                  .string()
                                  .meta({ description: 'Redfish state, e.g. Enabled' }),
                              }),
                            )
                            .meta({
                              description:
                                'Components; each also carries the fields its category reports',
                            }),
                          critical: z
                            .int()
                            .meta({ description: 'Components with health Critical' }),
                          health: z
                            .string()
                            .meta({
                              description:
                                'Worst health of the components: OK, Unknown, Warning or Critical',
                            }),
                          ok: z.int().meta({ description: 'Components with health OK' }),
                          total: z.int().meta({ description: 'Number of components' }),
                          unknown: z
                            .int()
                            .meta({ description: 'Components whose health is not reported' }),
                          warning: z.int().meta({ description: 'Components with health Warning' }),
                        })
                        .meta({ description: 'storage components' }),
                      temperatures: z
                        .object({
                          components: z
                            .array(
                              z.object({
                                chassis_id: z.string().meta({ description: 'Chassis id' }),
                                health: z
                                  .string()
                                  .meta({ description: 'OK, Unknown, Warning or Critical' }),
                                id: z.string().meta({ description: 'Component id' }),
                                state: z
                                  .string()
                                  .meta({ description: 'Redfish state, e.g. Enabled' }),
                              }),
                            )
                            .meta({
                              description:
                                'Components; each also carries the fields its category reports',
                            }),
                          critical: z
                            .int()
                            .meta({ description: 'Components with health Critical' }),
                          health: z
                            .string()
                            .meta({
                              description:
                                'Worst health of the components: OK, Unknown, Warning or Critical',
                            }),
                          ok: z.int().meta({ description: 'Components with health OK' }),
                          total: z.int().meta({ description: 'Number of components' }),
                          unknown: z
                            .int()
                            .meta({ description: 'Components whose health is not reported' }),
                          warning: z.int().meta({ description: 'Components with health Warning' }),
                        })
                        .meta({ description: 'temperatures components' }),
                    })
                    .meta({ description: 'Hardware per category' }),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                z.object({
                  compression: z
                    .object({
                      compression_ratio: z
                        .number()
                        .meta({ description: 'Logical / physical bytes used' }),
                      efficiency_percent: z
                        .number()
                        .meta({ description: 'Space saved, in percent' }),
                      fcm_drive_count: z.int().meta({ description: 'Number of FCM drives' }),
                      log_util_percent: z
                        .number()
                        .meta({ description: 'Logical space used, in percent' }),
                      phy_util_percent: z
                        .number()
                        .meta({ description: 'Physical space used, in percent' }),
                      savings_bytes: z
                        .int()
                        .meta({ description: 'Logical minus physical bytes used' }),
                    })
                    .meta({
                      description:
                        'FCM compression of the host; null when it has no FCM drives. Ratio, savings, efficiency and logical use are null below 100 GiB of physical use',
                    }),
                  firmware: z
                    .array(z.object({}))
                    .meta({ description: 'Installed firmware: name -> version' }),
                  health: z
                    .string()
                    .meta({ description: 'Worst health of the categories that have components' }),
                  hostname: z.string().meta({ description: 'Host name' }),
                  sn: z.string().meta({ description: 'Serial number' }),
                  status: z
                    .object({
                      fans: z
                        .object({
                          components: z
                            .array(
                              z.object({
                                chassis_id: z.string().meta({ description: 'Chassis id' }),
                                health: z
                                  .string()
                                  .meta({ description: 'OK, Unknown, Warning or Critical' }),
                                id: z.string().meta({ description: 'Component id' }),
                                state: z
                                  .string()
                                  .meta({ description: 'Redfish state, e.g. Enabled' }),
                              }),
                            )
                            .meta({
                              description:
                                'Components; each also carries the fields its category reports',
                            }),
                          critical: z
                            .int()
                            .meta({ description: 'Components with health Critical' }),
                          health: z
                            .string()
                            .meta({
                              description:
                                'Worst health of the components: OK, Unknown, Warning or Critical',
                            }),
                          ok: z.int().meta({ description: 'Components with health OK' }),
                          total: z.int().meta({ description: 'Number of components' }),
                          unknown: z
                            .int()
                            .meta({ description: 'Components whose health is not reported' }),
                          warning: z.int().meta({ description: 'Components with health Warning' }),
                        })
                        .meta({ description: 'fans components' }),
                      memory: z
                        .object({
                          components: z
                            .array(
                              z.object({
                                chassis_id: z.string().meta({ description: 'Chassis id' }),
                                health: z
                                  .string()
                                  .meta({ description: 'OK, Unknown, Warning or Critical' }),
                                id: z.string().meta({ description: 'Component id' }),
                                state: z
                                  .string()
                                  .meta({ description: 'Redfish state, e.g. Enabled' }),
                              }),
                            )
                            .meta({
                              description:
                                'Components; each also carries the fields its category reports',
                            }),
                          critical: z
                            .int()
                            .meta({ description: 'Components with health Critical' }),
                          health: z
                            .string()
                            .meta({
                              description:
                                'Worst health of the components: OK, Unknown, Warning or Critical',
                            }),
                          ok: z.int().meta({ description: 'Components with health OK' }),
                          total: z.int().meta({ description: 'Number of components' }),
                          unknown: z
                            .int()
                            .meta({ description: 'Components whose health is not reported' }),
                          warning: z.int().meta({ description: 'Components with health Warning' }),
                        })
                        .meta({ description: 'memory components' }),
                      network: z
                        .object({
                          components: z
                            .array(
                              z.object({
                                chassis_id: z.string().meta({ description: 'Chassis id' }),
                                health: z
                                  .string()
                                  .meta({ description: 'OK, Unknown, Warning or Critical' }),
                                id: z.string().meta({ description: 'Component id' }),
                                state: z
                                  .string()
                                  .meta({ description: 'Redfish state, e.g. Enabled' }),
                              }),
                            )
                            .meta({
                              description:
                                'Components; each also carries the fields its category reports',
                            }),
                          critical: z
                            .int()
                            .meta({ description: 'Components with health Critical' }),
                          health: z
                            .string()
                            .meta({
                              description:
                                'Worst health of the components: OK, Unknown, Warning or Critical',
                            }),
                          ok: z.int().meta({ description: 'Components with health OK' }),
                          total: z.int().meta({ description: 'Number of components' }),
                          unknown: z
                            .int()
                            .meta({ description: 'Components whose health is not reported' }),
                          warning: z.int().meta({ description: 'Components with health Warning' }),
                        })
                        .meta({ description: 'network components' }),
                      power: z
                        .object({
                          components: z
                            .array(
                              z.object({
                                chassis_id: z.string().meta({ description: 'Chassis id' }),
                                health: z
                                  .string()
                                  .meta({ description: 'OK, Unknown, Warning or Critical' }),
                                id: z.string().meta({ description: 'Component id' }),
                                state: z
                                  .string()
                                  .meta({ description: 'Redfish state, e.g. Enabled' }),
                              }),
                            )
                            .meta({
                              description:
                                'Components; each also carries the fields its category reports',
                            }),
                          critical: z
                            .int()
                            .meta({ description: 'Components with health Critical' }),
                          health: z
                            .string()
                            .meta({
                              description:
                                'Worst health of the components: OK, Unknown, Warning or Critical',
                            }),
                          ok: z.int().meta({ description: 'Components with health OK' }),
                          total: z.int().meta({ description: 'Number of components' }),
                          unknown: z
                            .int()
                            .meta({ description: 'Components whose health is not reported' }),
                          warning: z.int().meta({ description: 'Components with health Warning' }),
                        })
                        .meta({ description: 'power components' }),
                      processors: z
                        .object({
                          components: z
                            .array(
                              z.object({
                                chassis_id: z.string().meta({ description: 'Chassis id' }),
                                health: z
                                  .string()
                                  .meta({ description: 'OK, Unknown, Warning or Critical' }),
                                id: z.string().meta({ description: 'Component id' }),
                                state: z
                                  .string()
                                  .meta({ description: 'Redfish state, e.g. Enabled' }),
                              }),
                            )
                            .meta({
                              description:
                                'Components; each also carries the fields its category reports',
                            }),
                          critical: z
                            .int()
                            .meta({ description: 'Components with health Critical' }),
                          health: z
                            .string()
                            .meta({
                              description:
                                'Worst health of the components: OK, Unknown, Warning or Critical',
                            }),
                          ok: z.int().meta({ description: 'Components with health OK' }),
                          total: z.int().meta({ description: 'Number of components' }),
                          unknown: z
                            .int()
                            .meta({ description: 'Components whose health is not reported' }),
                          warning: z.int().meta({ description: 'Components with health Warning' }),
                        })
                        .meta({ description: 'processors components' }),
                      storage: z
                        .object({
                          components: z
                            .array(
                              z.object({
                                chassis_id: z.string().meta({ description: 'Chassis id' }),
                                health: z
                                  .string()
                                  .meta({ description: 'OK, Unknown, Warning or Critical' }),
                                id: z.string().meta({ description: 'Component id' }),
                                state: z
                                  .string()
                                  .meta({ description: 'Redfish state, e.g. Enabled' }),
                              }),
                            )
                            .meta({
                              description:
                                'Components; each also carries the fields its category reports',
                            }),
                          critical: z
                            .int()
                            .meta({ description: 'Components with health Critical' }),
                          health: z
                            .string()
                            .meta({
                              description:
                                'Worst health of the components: OK, Unknown, Warning or Critical',
                            }),
                          ok: z.int().meta({ description: 'Components with health OK' }),
                          total: z.int().meta({ description: 'Number of components' }),
                          unknown: z
                            .int()
                            .meta({ description: 'Components whose health is not reported' }),
                          warning: z.int().meta({ description: 'Components with health Warning' }),
                        })
                        .meta({ description: 'storage components' }),
                      temperatures: z
                        .object({
                          components: z
                            .array(
                              z.object({
                                chassis_id: z.string().meta({ description: 'Chassis id' }),
                                health: z
                                  .string()
                                  .meta({ description: 'OK, Unknown, Warning or Critical' }),
                                id: z.string().meta({ description: 'Component id' }),
                                state: z
                                  .string()
                                  .meta({ description: 'Redfish state, e.g. Enabled' }),
                              }),
                            )
                            .meta({
                              description:
                                'Components; each also carries the fields its category reports',
                            }),
                          critical: z
                            .int()
                            .meta({ description: 'Components with health Critical' }),
                          health: z
                            .string()
                            .meta({
                              description:
                                'Worst health of the components: OK, Unknown, Warning or Critical',
                            }),
                          ok: z.int().meta({ description: 'Components with health OK' }),
                          total: z.int().meta({ description: 'Number of components' }),
                          unknown: z
                            .int()
                            .meta({ description: 'Components whose health is not reported' }),
                          warning: z.int().meta({ description: 'Components with health Warning' }),
                        })
                        .meta({ description: 'temperatures components' }),
                    })
                    .meta({ description: 'Hardware per category' }),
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
    validator('param', z.object({ hostname: z.string() })),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v0.1+json': { schema: resolver(z.object({})) },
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
    validator(
      'query',
      z.object({ categories: z.string().exactOptional(), hostname: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/health/full',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
                z.object({
                  client_perf: z
                    .object({
                      read_bytes_sec: z.int().meta({ description: '' }),
                      read_op_per_sec: z.int().meta({ description: '' }),
                      recovering_bytes_per_sec: z.int().meta({ description: '' }),
                      write_bytes_sec: z.int().meta({ description: '' }),
                      write_op_per_sec: z.int().meta({ description: '' }),
                    })
                    .meta({ description: '' }),
                  df: z
                    .object({
                      stats: z
                        .object({
                          total_avail_bytes: z.int().meta({ description: '' }),
                          total_bytes: z.int().meta({ description: '' }),
                          total_used_raw_bytes: z.int().meta({ description: '' }),
                        })
                        .meta({ description: '' }),
                    })
                    .meta({ description: '' }),
                  fs_map: z
                    .object({
                      filesystems: z
                        .array(
                          z.object({
                            mdsmap: z
                              .object({
                                balancer: z.string().meta({ description: '' }),
                                btime: z.string().meta({ description: '' }),
                                compat: z
                                  .object({
                                    compat: z.string().meta({ description: '' }),
                                    incompat: z.string().meta({ description: '' }),
                                    ro_compat: z.string().meta({ description: '' }),
                                  })
                                  .meta({ description: '' }),
                                created: z.string().meta({ description: '' }),
                                damaged: z.array(z.int()).meta({ description: '' }),
                                data_pools: z.array(z.int()).meta({ description: '' }),
                                enabled: z.boolean().meta({ description: '' }),
                                epoch: z.int().meta({ description: '' }),
                                ever_allowed_features: z.int().meta({ description: '' }),
                                explicitly_allowed_features: z.int().meta({ description: '' }),
                                failed: z.array(z.int()).meta({ description: '' }),
                                flags: z.int().meta({ description: '' }),
                                fs_name: z.string().meta({ description: '' }),
                                in: z.array(z.int()).meta({ description: '' }),
                                info: z.string().meta({ description: '' }),
                                last_failure: z.int().meta({ description: '' }),
                                last_failure_osd_epoch: z.int().meta({ description: '' }),
                                max_file_size: z.int().meta({ description: '' }),
                                max_mds: z.int().meta({ description: '' }),
                                metadata_pool: z.int().meta({ description: '' }),
                                modified: z.string().meta({ description: '' }),
                                required_client_features: z.string().meta({ description: '' }),
                                root: z.int().meta({ description: '' }),
                                session_autoclose: z.int().meta({ description: '' }),
                                session_timeout: z.int().meta({ description: '' }),
                                standby_count_wanted: z.int().meta({ description: '' }),
                                stopped: z.array(z.int()).meta({ description: '' }),
                                tableserver: z.int().meta({ description: '' }),
                                up: z.string().meta({ description: '' }),
                              })
                              .meta({ description: '' }),
                            standbys: z.string().meta({ description: '' }),
                          }),
                        )
                        .meta({ description: '' }),
                    })
                    .meta({ description: '' }),
                  health: z
                    .object({
                      checks: z.string().meta({ description: '' }),
                      mutes: z.string().meta({ description: '' }),
                      status: z.string().meta({ description: '' }),
                    })
                    .meta({ description: '' }),
                  hosts: z.int().meta({ description: '' }),
                  iscsi_daemons: z
                    .object({
                      down: z.int().meta({ description: '' }),
                      up: z.int().meta({ description: '' }),
                    })
                    .meta({ description: '' }),
                  mgr_map: z
                    .object({
                      active_name: z.string().meta({ description: '' }),
                      standbys: z.string().meta({ description: '' }),
                    })
                    .meta({ description: '' }),
                  mon_status: z
                    .object({
                      monmap: z
                        .object({ mons: z.string().meta({ description: '' }) })
                        .meta({ description: '' }),
                      quorum: z.array(z.int()).meta({ description: '' }),
                    })
                    .meta({ description: '' }),
                  osd_map: z
                    .object({
                      osds: z
                        .array(
                          z.object({
                            in: z.int().meta({ description: '' }),
                            up: z.int().meta({ description: '' }),
                          }),
                        )
                        .meta({ description: '' }),
                    })
                    .meta({ description: '' }),
                  pg_info: z
                    .object({
                      object_stats: z
                        .object({
                          num_object_copies: z.int().meta({ description: '' }),
                          num_objects: z.int().meta({ description: '' }),
                          num_objects_degraded: z.int().meta({ description: '' }),
                          num_objects_misplaced: z.int().meta({ description: '' }),
                          num_objects_unfound: z.int().meta({ description: '' }),
                        })
                        .meta({ description: '' }),
                      pgs_per_osd: z.int().meta({ description: '' }),
                      statuses: z.string().meta({ description: '' }),
                    })
                    .meta({ description: '' }),
                  pools: z.string().meta({ description: '' }),
                  rgw: z.int().meta({ description: '' }),
                  scrub_status: z.string().meta({ description: '' }),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                z.object({
                  client_perf: z
                    .object({
                      read_bytes_sec: z.int().meta({ description: '' }),
                      read_op_per_sec: z.int().meta({ description: '' }),
                      recovering_bytes_per_sec: z.int().meta({ description: '' }),
                      write_bytes_sec: z.int().meta({ description: '' }),
                      write_op_per_sec: z.int().meta({ description: '' }),
                    })
                    .meta({ description: '' }),
                  df: z
                    .object({
                      stats: z
                        .object({
                          total_avail_bytes: z.int().meta({ description: '' }),
                          total_bytes: z.int().meta({ description: '' }),
                          total_used_raw_bytes: z.int().meta({ description: '' }),
                        })
                        .meta({ description: '' }),
                    })
                    .meta({ description: '' }),
                  fs_map: z
                    .object({
                      filesystems: z
                        .array(
                          z.object({
                            mdsmap: z
                              .object({
                                balancer: z.string().meta({ description: '' }),
                                btime: z.string().meta({ description: '' }),
                                compat: z
                                  .object({
                                    compat: z.string().meta({ description: '' }),
                                    incompat: z.string().meta({ description: '' }),
                                    ro_compat: z.string().meta({ description: '' }),
                                  })
                                  .meta({ description: '' }),
                                created: z.string().meta({ description: '' }),
                                damaged: z.array(z.int()).meta({ description: '' }),
                                data_pools: z.array(z.int()).meta({ description: '' }),
                                enabled: z.boolean().meta({ description: '' }),
                                epoch: z.int().meta({ description: '' }),
                                ever_allowed_features: z.int().meta({ description: '' }),
                                explicitly_allowed_features: z.int().meta({ description: '' }),
                                failed: z.array(z.int()).meta({ description: '' }),
                                flags: z.int().meta({ description: '' }),
                                fs_name: z.string().meta({ description: '' }),
                                in: z.array(z.int()).meta({ description: '' }),
                                info: z.string().meta({ description: '' }),
                                last_failure: z.int().meta({ description: '' }),
                                last_failure_osd_epoch: z.int().meta({ description: '' }),
                                max_file_size: z.int().meta({ description: '' }),
                                max_mds: z.int().meta({ description: '' }),
                                metadata_pool: z.int().meta({ description: '' }),
                                modified: z.string().meta({ description: '' }),
                                required_client_features: z.string().meta({ description: '' }),
                                root: z.int().meta({ description: '' }),
                                session_autoclose: z.int().meta({ description: '' }),
                                session_timeout: z.int().meta({ description: '' }),
                                standby_count_wanted: z.int().meta({ description: '' }),
                                stopped: z.array(z.int()).meta({ description: '' }),
                                tableserver: z.int().meta({ description: '' }),
                                up: z.string().meta({ description: '' }),
                              })
                              .meta({ description: '' }),
                            standbys: z.string().meta({ description: '' }),
                          }),
                        )
                        .meta({ description: '' }),
                    })
                    .meta({ description: '' }),
                  health: z
                    .object({
                      checks: z.string().meta({ description: '' }),
                      mutes: z.string().meta({ description: '' }),
                      status: z.string().meta({ description: '' }),
                    })
                    .meta({ description: '' }),
                  hosts: z.int().meta({ description: '' }),
                  iscsi_daemons: z
                    .object({
                      down: z.int().meta({ description: '' }),
                      up: z.int().meta({ description: '' }),
                    })
                    .meta({ description: '' }),
                  mgr_map: z
                    .object({
                      active_name: z.string().meta({ description: '' }),
                      standbys: z.string().meta({ description: '' }),
                    })
                    .meta({ description: '' }),
                  mon_status: z
                    .object({
                      monmap: z
                        .object({ mons: z.string().meta({ description: '' }) })
                        .meta({ description: '' }),
                      quorum: z.array(z.int()).meta({ description: '' }),
                    })
                    .meta({ description: '' }),
                  osd_map: z
                    .object({
                      osds: z
                        .array(
                          z.object({
                            in: z.int().meta({ description: '' }),
                            up: z.int().meta({ description: '' }),
                          }),
                        )
                        .meta({ description: '' }),
                    })
                    .meta({ description: '' }),
                  pg_info: z
                    .object({
                      object_stats: z
                        .object({
                          num_object_copies: z.int().meta({ description: '' }),
                          num_objects: z.int().meta({ description: '' }),
                          num_objects_degraded: z.int().meta({ description: '' }),
                          num_objects_misplaced: z.int().meta({ description: '' }),
                          num_objects_unfound: z.int().meta({ description: '' }),
                        })
                        .meta({ description: '' }),
                      pgs_per_osd: z.int().meta({ description: '' }),
                      statuses: z.string().meta({ description: '' }),
                    })
                    .meta({ description: '' }),
                  pools: z.string().meta({ description: '' }),
                  rgw: z.int().meta({ description: '' }),
                  scrub_status: z.string().meta({ description: '' }),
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
                z.object({
                  fsid: z.string().meta({ description: 'Cluster filesystem ID' }),
                  fsmap: z
                    .object({
                      num_active: z.int().meta({ description: 'Number of active mds' }),
                      num_standbys: z.int().meta({ description: 'Standby MDS count' }),
                    })
                    .meta({ description: 'Filesystem map details' }),
                  health: z
                    .object({
                      checks: z
                        .object({
                          '<check_name>': z
                            .object({
                              muted: z
                                .boolean()
                                .meta({ description: 'Whether the check is muted' }),
                              severity: z.string().meta({ description: 'Health severity level' }),
                              summary: z
                                .object({
                                  count: z.int().meta({ description: 'Occurrence count' }),
                                  message: z
                                    .string()
                                    .meta({ description: 'Human-readable summary' }),
                                })
                                .meta({ description: 'Summary details' }),
                            })
                            .meta({ description: 'Individual health check object' }),
                        })
                        .meta({ description: 'Health checks keyed by name' }),
                      mutes: z.array(z.string()).meta({ description: 'List of muted check names' }),
                      status: z.string().meta({ description: 'Overall health status' }),
                    })
                    .meta({ description: 'Cluster health overview' }),
                  mgrmap: z
                    .object({
                      num_active: z.int().meta({ description: 'Number of active managers' }),
                      num_standbys: z.int().meta({ description: 'Standby manager count' }),
                    })
                    .meta({ description: 'Manager map details' }),
                  monmap: z
                    .object({
                      num_mons: z.int().meta({ description: 'Number of monitors' }),
                      quorum: z.array(z.int()).meta({ description: 'List of monitors in quorum' }),
                    })
                    .meta({ description: 'Monitor map details' }),
                  num_hosts: z.int().meta({ description: 'Count of hosts' }),
                  num_hosts_available: z.int().meta({ description: 'Count of available hosts' }),
                  num_iscsi_gateways: z
                    .object({
                      down: z.int().meta({ description: 'Count of iSCSI gateways not running' }),
                      up: z.int().meta({ description: 'Count of iSCSI gateways running' }),
                    })
                    .meta({ description: 'Iscsi gateways status' }),
                  num_rgw_gateways: z
                    .int()
                    .meta({ description: 'Count of RGW gateway daemons running' }),
                  osdmap: z
                    .object({
                      in: z.int().meta({ description: 'Number of OSDs in' }),
                      num_osds: z.int().meta({ description: 'Total OSD count' }),
                      up: z.int().meta({ description: 'Number of OSDs up' }),
                    })
                    .meta({ description: 'OSD map details' }),
                  pgmap: z
                    .object({
                      bytes_total: z.int().meta({ description: 'Total capacity in bytes' }),
                      bytes_used: z.int().meta({ description: 'Used capacity in bytes' }),
                      num_pgs: z.int().meta({ description: 'Total PG count' }),
                      num_pools: z.int().meta({ description: 'Number of pools' }),
                      pgs_by_state: z
                        .array(
                          z.object({
                            count: z.int().meta({ description: 'Count of PGs in this state' }),
                            state_name: z.string().meta({ description: 'Placement group state' }),
                          }),
                        )
                        .meta({ description: 'List of PG counts by state' }),
                      recovering_bytes_per_sec: z
                        .int()
                        .meta({ description: 'Total recovery in bytes' }),
                    })
                    .meta({ description: 'Placement group map details' }),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                z.object({
                  fsid: z.string().meta({ description: 'Cluster filesystem ID' }),
                  fsmap: z
                    .object({
                      num_active: z.int().meta({ description: 'Number of active mds' }),
                      num_standbys: z.int().meta({ description: 'Standby MDS count' }),
                    })
                    .meta({ description: 'Filesystem map details' }),
                  health: z
                    .object({
                      checks: z
                        .object({
                          '<check_name>': z
                            .object({
                              muted: z
                                .boolean()
                                .meta({ description: 'Whether the check is muted' }),
                              severity: z.string().meta({ description: 'Health severity level' }),
                              summary: z
                                .object({
                                  count: z.int().meta({ description: 'Occurrence count' }),
                                  message: z
                                    .string()
                                    .meta({ description: 'Human-readable summary' }),
                                })
                                .meta({ description: 'Summary details' }),
                            })
                            .meta({ description: 'Individual health check object' }),
                        })
                        .meta({ description: 'Health checks keyed by name' }),
                      mutes: z.array(z.string()).meta({ description: 'List of muted check names' }),
                      status: z.string().meta({ description: 'Overall health status' }),
                    })
                    .meta({ description: 'Cluster health overview' }),
                  mgrmap: z
                    .object({
                      num_active: z.int().meta({ description: 'Number of active managers' }),
                      num_standbys: z.int().meta({ description: 'Standby manager count' }),
                    })
                    .meta({ description: 'Manager map details' }),
                  monmap: z
                    .object({
                      num_mons: z.int().meta({ description: 'Number of monitors' }),
                      quorum: z.array(z.int()).meta({ description: 'List of monitors in quorum' }),
                    })
                    .meta({ description: 'Monitor map details' }),
                  num_hosts: z.int().meta({ description: 'Count of hosts' }),
                  num_hosts_available: z.int().meta({ description: 'Count of available hosts' }),
                  num_iscsi_gateways: z
                    .object({
                      down: z.int().meta({ description: 'Count of iSCSI gateways not running' }),
                      up: z.int().meta({ description: 'Count of iSCSI gateways running' }),
                    })
                    .meta({ description: 'Iscsi gateways status' }),
                  num_rgw_gateways: z
                    .int()
                    .meta({ description: 'Count of RGW gateway daemons running' }),
                  osdmap: z
                    .object({
                      in: z.int().meta({ description: 'Number of OSDs in' }),
                      num_osds: z.int().meta({ description: 'Total OSD count' }),
                      up: z.int().meta({ description: 'Number of OSDs up' }),
                    })
                    .meta({ description: 'OSD map details' }),
                  pgmap: z
                    .object({
                      bytes_total: z.int().meta({ description: 'Total capacity in bytes' }),
                      bytes_used: z.int().meta({ description: 'Used capacity in bytes' }),
                      num_pgs: z.int().meta({ description: 'Total PG count' }),
                      num_pools: z.int().meta({ description: 'Number of pools' }),
                      pgs_by_state: z
                        .array(
                          z.object({
                            count: z.int().meta({ description: 'Count of PGs in this state' }),
                            state_name: z.string().meta({ description: 'Placement group state' }),
                          }),
                        )
                        .meta({ description: 'List of PG counts by state' }),
                      recovering_bytes_per_sec: z
                        .int()
                        .meta({ description: 'Total recovery in bytes' }),
                    })
                    .meta({ description: 'Placement group map details' }),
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
                z.object({
                  addr: z.string().meta({ description: 'Host address' }),
                  ceph_version: z.string().meta({ description: 'Ceph version' }),
                  hostname: z.string().meta({ description: 'Hostname' }),
                  labels: z.array(z.string()).meta({ description: 'Labels related to the host' }),
                  service_instances: z
                    .array(
                      z.object({
                        count: z.int().meta({ description: 'Number of instances of the service' }),
                        type: z.string().meta({ description: 'type of service' }),
                      }),
                    )
                    .meta({ description: 'Service instances related to the host' }),
                  service_type: z.string().meta({ description: '' }),
                  services: z
                    .array(
                      z.object({
                        id: z.string().meta({ description: 'Service Id' }),
                        type: z.string().meta({ description: 'type of service' }),
                      }),
                    )
                    .meta({ description: 'Services related to the host' }),
                  sources: z
                    .object({
                      ceph: z.boolean().meta({ description: '' }),
                      orchestrator: z.boolean().meta({ description: '' }),
                    })
                    .meta({ description: 'Host Sources' }),
                  status: z.string().meta({ description: '' }),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.3+json': {
              schema: resolver(
                z.object({
                  addr: z.string().meta({ description: 'Host address' }),
                  ceph_version: z.string().meta({ description: 'Ceph version' }),
                  hostname: z.string().meta({ description: 'Hostname' }),
                  labels: z.array(z.string()).meta({ description: 'Labels related to the host' }),
                  service_instances: z
                    .array(
                      z.object({
                        count: z.int().meta({ description: 'Number of instances of the service' }),
                        type: z.string().meta({ description: 'type of service' }),
                      }),
                    )
                    .meta({ description: 'Service instances related to the host' }),
                  service_type: z.string().meta({ description: '' }),
                  services: z
                    .array(
                      z.object({
                        id: z.string().meta({ description: 'Service Id' }),
                        type: z.string().meta({ description: 'type of service' }),
                      }),
                    )
                    .meta({ description: 'Services related to the host' }),
                  sources: z
                    .object({
                      ceph: z.boolean().meta({ description: '' }),
                      orchestrator: z.boolean().meta({ description: '' }),
                    })
                    .meta({ description: 'Host Sources' }),
                  status: z.string().meta({ description: '' }),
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
      z.object({
        sources: z.string().exactOptional(),
        facts: z.stringbool().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        include_service_instances: z.stringbool().exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v0.1+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v0.1+json': { schema: resolver(z.object({})) },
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
      z.object({
        addr: z.string().meta({ description: 'Network Address' }).exactOptional(),
        hostname: z.string().meta({ description: 'Hostname' }),
        labels: z.array(z.string()).meta({ description: 'Host Labels' }).exactOptional(),
        status: z.string().meta({ description: 'Host Status' }).exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.2+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ hostname: z.string() })),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v0.1+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v0.1+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ hostname: z.string() })),
    validator(
      'json',
      z.object({
        drain: z.boolean().default(false).meta({ description: 'Drain Host' }).exactOptional(),
        force: z
          .boolean()
          .default(false)
          .meta({ description: 'Force Enter Maintenance' })
          .exactOptional(),
        labels: z.array(z.string()).meta({ description: 'Host Labels' }).exactOptional(),
        maintenance: z
          .boolean()
          .default(false)
          .meta({ description: 'Enter/Exit Maintenance' })
          .exactOptional(),
        update_labels: z
          .boolean()
          .default(false)
          .meta({ description: 'Update Labels' })
          .exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ hostname: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/host/:hostname/daemons',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ hostname: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/host/:hostname/devices',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ hostname: z.string() })),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ hostname: z.string() })),
    validator('json', z.object({ device: z.string(), duration: z.string() })),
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
                z.object({
                  addr: z.string().meta({ description: 'Host address' }),
                  devices: z
                    .array(
                      z.object({
                        available: z
                          .boolean()
                          .meta({ description: 'If the device can be provisioned to an OSD' }),
                        device_id: z.string().meta({ description: "Device's udev ID" }),
                        human_readable_type: z
                          .string()
                          .meta({ description: 'Device type. ssd or hdd' }),
                        lsm_data: z
                          .object({
                            errors: z.array(z.string()).meta({ description: '' }),
                            health: z.string().meta({ description: '' }),
                            ledSupport: z
                              .object({
                                FAILstatus: z.string().meta({ description: '' }),
                                FAILsupport: z.string().meta({ description: '' }),
                                IDENTstatus: z.string().meta({ description: '' }),
                                IDENTsupport: z.string().meta({ description: '' }),
                              })
                              .meta({ description: '' }),
                            linkSpeed: z.string().meta({ description: '' }),
                            mediaType: z.string().meta({ description: '' }),
                            rpm: z.string().meta({ description: '' }),
                            serialNum: z.string().meta({ description: '' }),
                            transport: z.string().meta({ description: '' }),
                          })
                          .meta({ description: '' }),
                        lvs: z
                          .array(
                            z.object({
                              block_uuid: z.string().meta({ description: '' }),
                              cluster_fsid: z.string().meta({ description: '' }),
                              cluster_name: z.string().meta({ description: '' }),
                              name: z.string().meta({ description: '' }),
                              osd_fsid: z.string().meta({ description: '' }),
                              osd_id: z.string().meta({ description: '' }),
                              osdspec_affinity: z.string().meta({ description: '' }),
                              type: z.string().meta({ description: '' }),
                            }),
                          )
                          .meta({ description: '' }),
                        osd_ids: z.array(z.int()).meta({ description: 'Device OSD IDs' }),
                        path: z.string().meta({ description: 'Device path' }),
                        rejected_reasons: z.array(z.string()).meta({ description: '' }),
                        sys_api: z
                          .object({
                            human_readable_size: z.string().meta({ description: '' }),
                            locked: z.int().meta({ description: '' }),
                            model: z.string().meta({ description: '' }),
                            nr_requests: z.string().meta({ description: '' }),
                            partitions: z
                              .object({
                                partition_name: z
                                  .object({
                                    holders: z.array(z.string()).meta({ description: '' }),
                                    human_readable_size: z.string().meta({ description: '' }),
                                    sectors: z.string().meta({ description: '' }),
                                    sectorsize: z.int().meta({ description: '' }),
                                    size: z.int().meta({ description: '' }),
                                    start: z.string().meta({ description: '' }),
                                  })
                                  .meta({ description: '' }),
                              })
                              .meta({ description: '' }),
                            path: z.string().meta({ description: '' }),
                            removable: z.string().meta({ description: '' }),
                            rev: z.string().meta({ description: '' }),
                            ro: z.string().meta({ description: '' }),
                            rotational: z.string().meta({ description: '' }),
                            sas_address: z.string().meta({ description: '' }),
                            sas_device_handle: z.string().meta({ description: '' }),
                            scheduler_mode: z.string().meta({ description: '' }),
                            sectors: z.int().meta({ description: '' }),
                            sectorsize: z.string().meta({ description: '' }),
                            size: z.int().meta({ description: '' }),
                            support_discard: z.string().meta({ description: '' }),
                            vendor: z.string().meta({ description: '' }),
                          })
                          .meta({ description: '' }),
                      }),
                    )
                    .meta({ description: 'Host devices' }),
                  labels: z.array(z.string()).meta({ description: 'Host labels' }),
                  name: z.string().meta({ description: 'Hostname' }),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                z.object({
                  addr: z.string().meta({ description: 'Host address' }),
                  devices: z
                    .array(
                      z.object({
                        available: z
                          .boolean()
                          .meta({ description: 'If the device can be provisioned to an OSD' }),
                        device_id: z.string().meta({ description: "Device's udev ID" }),
                        human_readable_type: z
                          .string()
                          .meta({ description: 'Device type. ssd or hdd' }),
                        lsm_data: z
                          .object({
                            errors: z.array(z.string()).meta({ description: '' }),
                            health: z.string().meta({ description: '' }),
                            ledSupport: z
                              .object({
                                FAILstatus: z.string().meta({ description: '' }),
                                FAILsupport: z.string().meta({ description: '' }),
                                IDENTstatus: z.string().meta({ description: '' }),
                                IDENTsupport: z.string().meta({ description: '' }),
                              })
                              .meta({ description: '' }),
                            linkSpeed: z.string().meta({ description: '' }),
                            mediaType: z.string().meta({ description: '' }),
                            rpm: z.string().meta({ description: '' }),
                            serialNum: z.string().meta({ description: '' }),
                            transport: z.string().meta({ description: '' }),
                          })
                          .meta({ description: '' }),
                        lvs: z
                          .array(
                            z.object({
                              block_uuid: z.string().meta({ description: '' }),
                              cluster_fsid: z.string().meta({ description: '' }),
                              cluster_name: z.string().meta({ description: '' }),
                              name: z.string().meta({ description: '' }),
                              osd_fsid: z.string().meta({ description: '' }),
                              osd_id: z.string().meta({ description: '' }),
                              osdspec_affinity: z.string().meta({ description: '' }),
                              type: z.string().meta({ description: '' }),
                            }),
                          )
                          .meta({ description: '' }),
                        osd_ids: z.array(z.int()).meta({ description: 'Device OSD IDs' }),
                        path: z.string().meta({ description: 'Device path' }),
                        rejected_reasons: z.array(z.string()).meta({ description: '' }),
                        sys_api: z
                          .object({
                            human_readable_size: z.string().meta({ description: '' }),
                            locked: z.int().meta({ description: '' }),
                            model: z.string().meta({ description: '' }),
                            nr_requests: z.string().meta({ description: '' }),
                            partitions: z
                              .object({
                                partition_name: z
                                  .object({
                                    holders: z.array(z.string()).meta({ description: '' }),
                                    human_readable_size: z.string().meta({ description: '' }),
                                    sectors: z.string().meta({ description: '' }),
                                    sectorsize: z.int().meta({ description: '' }),
                                    size: z.int().meta({ description: '' }),
                                    start: z.string().meta({ description: '' }),
                                  })
                                  .meta({ description: '' }),
                              })
                              .meta({ description: '' }),
                            path: z.string().meta({ description: '' }),
                            removable: z.string().meta({ description: '' }),
                            rev: z.string().meta({ description: '' }),
                            ro: z.string().meta({ description: '' }),
                            rotational: z.string().meta({ description: '' }),
                            sas_address: z.string().meta({ description: '' }),
                            sas_device_handle: z.string().meta({ description: '' }),
                            scheduler_mode: z.string().meta({ description: '' }),
                            sectors: z.int().meta({ description: '' }),
                            sectorsize: z.string().meta({ description: '' }),
                            size: z.int().meta({ description: '' }),
                            support_discard: z.string().meta({ description: '' }),
                            vendor: z.string().meta({ description: '' }),
                          })
                          .meta({ description: '' }),
                      }),
                    )
                    .meta({ description: 'Host devices' }),
                  labels: z.array(z.string()).meta({ description: 'Host labels' }),
                  name: z.string().meta({ description: 'Hostname' }),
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
    validator('param', z.object({ hostname: z.string() })),
    validator('query', z.object({ refresh: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/host/:hostname/smart',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ hostname: z.string() })),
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
                z.array(
                  z.object({
                    mutual_password: z.string().meta({ description: '' }).exactOptional(),
                    mutual_user: z.string().meta({ description: '' }).exactOptional(),
                    password: z.string().meta({ description: 'password' }).exactOptional(),
                    user: z.string().meta({ description: 'username' }).exactOptional(),
                  }),
                ),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                z.array(
                  z.object({
                    mutual_password: z.string().meta({ description: '' }).exactOptional(),
                    mutual_user: z.string().meta({ description: '' }).exactOptional(),
                    password: z.string().meta({ description: 'password' }).exactOptional(),
                    user: z.string().meta({ description: 'username' }).exactOptional(),
                  }),
                ),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        user: z.string(),
        password: z.string(),
        mutual_user: z.string(),
        mutual_password: z.string(),
      }),
    ),
    validator(
      'json',
      z.object({
        mutual_password: z.string().meta({ description: 'Mutual Password' }),
        mutual_user: z.string().meta({ description: 'Mutual UserName' }),
        password: z.string().meta({ description: 'Password' }),
        user: z.string().meta({ description: 'Username' }),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        acl_enabled: z.string().exactOptional(),
        auth: z.string().exactOptional(),
        clients: z.string().exactOptional(),
        disks: z.string().exactOptional(),
        groups: z.string().exactOptional(),
        portals: z.string().exactOptional(),
        target_controls: z.string().exactOptional(),
        target_iqn: z.string().exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ target_iqn: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/iscsi/target/:target_iqn',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ target_iqn: z.string() })),
    validator(
      'json',
      z.object({
        acl_enabled: z.string().exactOptional(),
        auth: z.string().exactOptional(),
        clients: z.string().exactOptional(),
        disks: z.string().exactOptional(),
        groups: z.string().exactOptional(),
        new_target_iqn: z.string().exactOptional(),
        portals: z.string().exactOptional(),
        target_controls: z.string().exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ target_iqn: z.string() })),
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
                z.object({
                  audit_log: z
                    .array(
                      z.object({
                        addrs: z
                          .object({
                            addrvec: z
                              .array(
                                z.object({
                                  addr: z.string().meta({ description: 'IP Address' }),
                                  nonce: z.int().meta({ description: '' }),
                                  type: z.string().meta({ description: '' }),
                                }),
                              )
                              .meta({ description: '' }),
                          })
                          .meta({ description: '' }),
                        channel: z.string().meta({ description: '' }),
                        message: z.string().meta({ description: '' }),
                        name: z.string().meta({ description: '' }),
                        priority: z.string().meta({ description: '' }),
                        rank: z.string().meta({ description: '' }),
                        seq: z.int().meta({ description: '' }),
                        stamp: z.string().meta({ description: '' }),
                      }),
                    )
                    .meta({ description: 'Audit log' }),
                  clog: z.array(z.string()).meta({ description: '' }),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                z.object({
                  audit_log: z
                    .array(
                      z.object({
                        addrs: z
                          .object({
                            addrvec: z
                              .array(
                                z.object({
                                  addr: z.string().meta({ description: 'IP Address' }),
                                  nonce: z.int().meta({ description: '' }),
                                  type: z.string().meta({ description: '' }),
                                }),
                              )
                              .meta({ description: '' }),
                          })
                          .meta({ description: '' }),
                        channel: z.string().meta({ description: '' }),
                        message: z.string().meta({ description: '' }),
                        name: z.string().meta({ description: '' }),
                        priority: z.string().meta({ description: '' }),
                        rank: z.string().meta({ description: '' }),
                        seq: z.int().meta({ description: '' }),
                        stamp: z.string().meta({ description: '' }),
                      }),
                    )
                    .meta({ description: 'Audit log' }),
                  clog: z.array(z.string()).meta({ description: '' }),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ name: z.string() })),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
                z.array(
                  z.object({
                    always_on: z
                      .boolean()
                      .meta({ description: 'Is it an always on module?' })
                      .exactOptional(),
                    enabled: z.boolean().meta({ description: 'Is Module Enabled' }).exactOptional(),
                    name: z.string().meta({ description: 'Module Name' }).exactOptional(),
                    options: z
                      .object({
                        Option_name: z
                          .object({
                            default_value: z
                              .int()
                              .meta({ description: 'Default value for the option' }),
                            desc: z.string().meta({ description: 'Description of the option' }),
                            enum_allowed: z.array(z.string()).meta({ description: '' }),
                            flags: z.int().meta({ description: 'List of flags associated' }),
                            level: z.string().meta({ description: 'Option level' }),
                            long_desc: z.string().meta({ description: 'Elaborated description' }),
                            max: z.string().meta({ description: 'Maximum value' }),
                            min: z.string().meta({ description: 'Minimum value' }),
                            name: z.string().meta({ description: 'Name of the option' }),
                            see_also: z.array(z.string()).meta({ description: 'Related options' }),
                            tags: z
                              .array(z.string())
                              .meta({ description: 'Tags associated with the option' }),
                            type: z.string().meta({ description: 'Type of the option' }),
                          })
                          .meta({ description: 'Options' }),
                      })
                      .meta({ description: 'Module Options' })
                      .exactOptional(),
                  }),
                ),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                z.array(
                  z.object({
                    always_on: z
                      .boolean()
                      .meta({ description: 'Is it an always on module?' })
                      .exactOptional(),
                    enabled: z.boolean().meta({ description: 'Is Module Enabled' }).exactOptional(),
                    name: z.string().meta({ description: 'Module Name' }).exactOptional(),
                    options: z
                      .object({
                        Option_name: z
                          .object({
                            default_value: z
                              .int()
                              .meta({ description: 'Default value for the option' }),
                            desc: z.string().meta({ description: 'Description of the option' }),
                            enum_allowed: z.array(z.string()).meta({ description: '' }),
                            flags: z.int().meta({ description: 'List of flags associated' }),
                            level: z.string().meta({ description: 'Option level' }),
                            long_desc: z.string().meta({ description: 'Elaborated description' }),
                            max: z.string().meta({ description: 'Maximum value' }),
                            min: z.string().meta({ description: 'Minimum value' }),
                            name: z.string().meta({ description: 'Name of the option' }),
                            see_also: z.array(z.string()).meta({ description: 'Related options' }),
                            tags: z
                              .array(z.string())
                              .meta({ description: 'Tags associated with the option' }),
                            type: z.string().meta({ description: 'Type of the option' }),
                          })
                          .meta({ description: 'Options' }),
                      })
                      .meta({ description: 'Module Options' })
                      .exactOptional(),
                  }),
                ),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ module_name: z.string() })),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ module_name: z.string() })),
    validator('json', z.object({ config: z.string() })),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ module_name: z.string() })),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ module_name: z.string() })),
    validator(
      'json',
      z.object({
        force: z
          .boolean()
          .default(false)
          .meta({ description: 'Force enablement when not all mgr daemons support the module' })
          .exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ module_name: z.string() })),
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
                z.object({
                  in_quorum: z
                    .array(
                      z.object({
                        addr: z.string().meta({ description: '' }),
                        name: z.string().meta({ description: '' }),
                        priority: z.int().meta({ description: '' }),
                        public_addr: z.string().meta({ description: '' }),
                        public_addrs: z
                          .object({
                            addrvec: z
                              .array(
                                z.object({
                                  addr: z.string().meta({ description: '' }),
                                  nonce: z.int().meta({ description: '' }),
                                  type: z.string().meta({ description: '' }),
                                }),
                              )
                              .meta({ description: '' }),
                          })
                          .meta({ description: '' }),
                        rank: z.int().meta({ description: '' }),
                        stats: z
                          .object({ num_sessions: z.array(z.int()).meta({ description: '' }) })
                          .meta({ description: '' }),
                        weight: z.int().meta({ description: '' }),
                      }),
                    )
                    .meta({ description: '' }),
                  mon_status: z
                    .object({
                      election_epoch: z.int().meta({ description: '' }),
                      extra_probe_peers: z.array(z.string()).meta({ description: '' }),
                      feature_map: z
                        .object({
                          client: z
                            .array(
                              z.object({
                                features: z.string().meta({ description: '' }),
                                num: z.int().meta({ description: '' }),
                                release: z.string().meta({ description: '' }),
                              }),
                            )
                            .meta({ description: '' }),
                          mds: z
                            .array(
                              z.object({
                                features: z.string().meta({ description: '' }),
                                num: z.int().meta({ description: '' }),
                                release: z.string().meta({ description: '' }),
                              }),
                            )
                            .meta({ description: '' }),
                          mgr: z
                            .array(
                              z.object({
                                features: z.string().meta({ description: '' }),
                                num: z.int().meta({ description: '' }),
                                release: z.string().meta({ description: '' }),
                              }),
                            )
                            .meta({ description: '' }),
                          mon: z
                            .array(
                              z.object({
                                features: z.string().meta({ description: '' }),
                                num: z.int().meta({ description: '' }),
                                release: z.string().meta({ description: '' }),
                              }),
                            )
                            .meta({ description: '' }),
                        })
                        .meta({ description: '' }),
                      features: z
                        .object({
                          quorum_con: z.string().meta({ description: '' }),
                          quorum_mon: z.array(z.string()).meta({ description: '' }),
                          required_con: z.string().meta({ description: '' }),
                          required_mon: z.array(z.int()).meta({ description: '' }),
                        })
                        .meta({ description: '' }),
                      monmap: z
                        .object({
                          created: z.string().meta({ description: '' }),
                          epoch: z.int().meta({ description: '' }),
                          features: z
                            .object({
                              optional: z.array(z.string()).meta({ description: '' }),
                              persistent: z.array(z.string()).meta({ description: '' }),
                            })
                            .meta({ description: '' }),
                          fsid: z.string().meta({ description: '' }),
                          min_mon_release: z.int().meta({ description: '' }),
                          min_mon_release_name: z.string().meta({ description: '' }),
                          modified: z.string().meta({ description: '' }),
                          mons: z
                            .array(
                              z.object({
                                addr: z.string().meta({ description: '' }),
                                name: z.string().meta({ description: '' }),
                                priority: z.int().meta({ description: '' }),
                                public_addr: z.string().meta({ description: '' }),
                                public_addrs: z
                                  .object({
                                    addrvec: z
                                      .array(
                                        z.object({
                                          addr: z.string().meta({ description: '' }),
                                          nonce: z.int().meta({ description: '' }),
                                          type: z.string().meta({ description: '' }),
                                        }),
                                      )
                                      .meta({ description: '' }),
                                  })
                                  .meta({ description: '' }),
                                rank: z.int().meta({ description: '' }),
                                stats: z
                                  .object({
                                    num_sessions: z.array(z.int()).meta({ description: '' }),
                                  })
                                  .meta({ description: '' }),
                                weight: z.int().meta({ description: '' }),
                              }),
                            )
                            .meta({ description: '' }),
                        })
                        .meta({ description: '' }),
                      name: z.string().meta({ description: '' }),
                      outside_quorum: z.array(z.string()).meta({ description: '' }),
                      quorum: z.array(z.int()).meta({ description: '' }),
                      quorum_age: z.int().meta({ description: '' }),
                      rank: z.int().meta({ description: '' }),
                      state: z.string().meta({ description: '' }),
                      sync_provider: z.array(z.string()).meta({ description: '' }),
                    })
                    .meta({ description: '' }),
                  out_quorum: z.array(z.int()).meta({ description: '' }),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                z.object({
                  in_quorum: z
                    .array(
                      z.object({
                        addr: z.string().meta({ description: '' }),
                        name: z.string().meta({ description: '' }),
                        priority: z.int().meta({ description: '' }),
                        public_addr: z.string().meta({ description: '' }),
                        public_addrs: z
                          .object({
                            addrvec: z
                              .array(
                                z.object({
                                  addr: z.string().meta({ description: '' }),
                                  nonce: z.int().meta({ description: '' }),
                                  type: z.string().meta({ description: '' }),
                                }),
                              )
                              .meta({ description: '' }),
                          })
                          .meta({ description: '' }),
                        rank: z.int().meta({ description: '' }),
                        stats: z
                          .object({ num_sessions: z.array(z.int()).meta({ description: '' }) })
                          .meta({ description: '' }),
                        weight: z.int().meta({ description: '' }),
                      }),
                    )
                    .meta({ description: '' }),
                  mon_status: z
                    .object({
                      election_epoch: z.int().meta({ description: '' }),
                      extra_probe_peers: z.array(z.string()).meta({ description: '' }),
                      feature_map: z
                        .object({
                          client: z
                            .array(
                              z.object({
                                features: z.string().meta({ description: '' }),
                                num: z.int().meta({ description: '' }),
                                release: z.string().meta({ description: '' }),
                              }),
                            )
                            .meta({ description: '' }),
                          mds: z
                            .array(
                              z.object({
                                features: z.string().meta({ description: '' }),
                                num: z.int().meta({ description: '' }),
                                release: z.string().meta({ description: '' }),
                              }),
                            )
                            .meta({ description: '' }),
                          mgr: z
                            .array(
                              z.object({
                                features: z.string().meta({ description: '' }),
                                num: z.int().meta({ description: '' }),
                                release: z.string().meta({ description: '' }),
                              }),
                            )
                            .meta({ description: '' }),
                          mon: z
                            .array(
                              z.object({
                                features: z.string().meta({ description: '' }),
                                num: z.int().meta({ description: '' }),
                                release: z.string().meta({ description: '' }),
                              }),
                            )
                            .meta({ description: '' }),
                        })
                        .meta({ description: '' }),
                      features: z
                        .object({
                          quorum_con: z.string().meta({ description: '' }),
                          quorum_mon: z.array(z.string()).meta({ description: '' }),
                          required_con: z.string().meta({ description: '' }),
                          required_mon: z.array(z.int()).meta({ description: '' }),
                        })
                        .meta({ description: '' }),
                      monmap: z
                        .object({
                          created: z.string().meta({ description: '' }),
                          epoch: z.int().meta({ description: '' }),
                          features: z
                            .object({
                              optional: z.array(z.string()).meta({ description: '' }),
                              persistent: z.array(z.string()).meta({ description: '' }),
                            })
                            .meta({ description: '' }),
                          fsid: z.string().meta({ description: '' }),
                          min_mon_release: z.int().meta({ description: '' }),
                          min_mon_release_name: z.string().meta({ description: '' }),
                          modified: z.string().meta({ description: '' }),
                          mons: z
                            .array(
                              z.object({
                                addr: z.string().meta({ description: '' }),
                                name: z.string().meta({ description: '' }),
                                priority: z.int().meta({ description: '' }),
                                public_addr: z.string().meta({ description: '' }),
                                public_addrs: z
                                  .object({
                                    addrvec: z
                                      .array(
                                        z.object({
                                          addr: z.string().meta({ description: '' }),
                                          nonce: z.int().meta({ description: '' }),
                                          type: z.string().meta({ description: '' }),
                                        }),
                                      )
                                      .meta({ description: '' }),
                                  })
                                  .meta({ description: '' }),
                                rank: z.int().meta({ description: '' }),
                                stats: z
                                  .object({
                                    num_sessions: z.array(z.int()).meta({ description: '' }),
                                  })
                                  .meta({ description: '' }),
                                weight: z.int().meta({ description: '' }),
                              }),
                            )
                            .meta({ description: '' }),
                        })
                        .meta({ description: '' }),
                      name: z.string().meta({ description: '' }),
                      outside_quorum: z.array(z.string()).meta({ description: '' }),
                      quorum: z.array(z.int()).meta({ description: '' }),
                      quorum_age: z.int().meta({ description: '' }),
                      rank: z.int().meta({ description: '' }),
                      state: z.string().meta({ description: '' }),
                      sync_provider: z.array(z.string()).meta({ description: '' }),
                    })
                    .meta({ description: '' }),
                  out_quorum: z.array(z.int()).meta({ description: '' }),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('json', z.object({ expires: z.string(), message: z.string(), severity: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/motd/clear',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        cluster_alias: z.string(),
        hub_url: z.string().exactOptional(),
        password: z.string().exactOptional(),
        ssl_certificate: z.string().exactOptional(),
        ssl_verify: z.boolean().default(false).exactOptional(),
        ttl: z.string().exactOptional(),
        url: z.string(),
        username: z.string(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ cluster_name: z.string(), cluster_user: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/multi-cluster/edit_cluster',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        cluster_alias: z.string(),
        name: z.string(),
        ssl_certificate: z.string().exactOptional(),
        url: z.string(),
        username: z.string(),
        verify: z.boolean().default(false).exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        cluster_token: z.string().exactOptional(),
        password: z.string().exactOptional(),
        ssl_certificate: z.string().exactOptional(),
        ssl_verify: z.boolean().default(false).exactOptional(),
        ttl: z.string().exactOptional(),
        url: z.string(),
        username: z.string().exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('json', z.object({ config: z.string() })),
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
                z.array(
                  z.object({
                    backend: z
                      .array(
                        z.object({
                          hostname: z.string().meta({ description: 'Backend hostname' }),
                          ip: z.string().meta({ description: 'Backend IP address' }),
                          port: z.int().meta({ description: 'Backend port' }).exactOptional(),
                          status: z
                            .string()
                            .meta({ description: 'Backend daemon status' })
                            .exactOptional(),
                        }),
                      )
                      .meta({ description: 'List of NFS backend daemons' })
                      .exactOptional(),
                    deployment_type: z
                      .string()
                      .meta({
                        description:
                          'Deployment type (standalone, active-active, or active-passive)',
                      })
                      .exactOptional(),
                    enable_nfsv3: z
                      .boolean()
                      .meta({ description: 'Whether NFSv3 is enabled for the cluster' })
                      .exactOptional(),
                    enable_rdma: z
                      .boolean()
                      .meta({ description: 'Whether RDMA transport is enabled for the cluster' })
                      .exactOptional(),
                    error: z
                      .string()
                      .meta({ description: 'Error encountered while fetching the cluster info' })
                      .exactOptional(),
                    ingress_mode: z.string().meta({ description: 'Ingress mode' }).exactOptional(),
                    monitor_port: z.int().meta({ description: 'Monitor port' }).exactOptional(),
                    name: z.string().meta({ description: 'Cluster identifier' }).exactOptional(),
                    placement: z
                      .object({
                        count: z.int().meta({ description: 'Number of daemons' }).exactOptional(),
                        hosts: z
                          .array(z.string())
                          .meta({ description: 'List of hosts' })
                          .exactOptional(),
                        label: z.string().meta({ description: 'Host label' }).exactOptional(),
                      })
                      .meta({ description: 'Orchestrator placement specification' })
                      .exactOptional(),
                    port: z.int().meta({ description: 'Ingress port' }).exactOptional(),
                    virtual_ip: z
                      .string()
                      .meta({ description: 'Virtual IP address' })
                      .exactOptional(),
                  }),
                ),
              ),
            },
            'application/vnd.ceph.api.v0.1+json': {
              schema: resolver(
                z.array(
                  z.object({
                    backend: z
                      .array(
                        z.object({
                          hostname: z.string().meta({ description: 'Backend hostname' }),
                          ip: z.string().meta({ description: 'Backend IP address' }),
                          port: z.int().meta({ description: 'Backend port' }).exactOptional(),
                          status: z
                            .string()
                            .meta({ description: 'Backend daemon status' })
                            .exactOptional(),
                        }),
                      )
                      .meta({ description: 'List of NFS backend daemons' })
                      .exactOptional(),
                    deployment_type: z
                      .string()
                      .meta({
                        description:
                          'Deployment type (standalone, active-active, or active-passive)',
                      })
                      .exactOptional(),
                    enable_nfsv3: z
                      .boolean()
                      .meta({ description: 'Whether NFSv3 is enabled for the cluster' })
                      .exactOptional(),
                    enable_rdma: z
                      .boolean()
                      .meta({ description: 'Whether RDMA transport is enabled for the cluster' })
                      .exactOptional(),
                    error: z
                      .string()
                      .meta({ description: 'Error encountered while fetching the cluster info' })
                      .exactOptional(),
                    ingress_mode: z.string().meta({ description: 'Ingress mode' }).exactOptional(),
                    monitor_port: z.int().meta({ description: 'Monitor port' }).exactOptional(),
                    name: z.string().meta({ description: 'Cluster identifier' }).exactOptional(),
                    placement: z
                      .object({
                        count: z.int().meta({ description: 'Number of daemons' }).exactOptional(),
                        hosts: z
                          .array(z.string())
                          .meta({ description: 'List of hosts' })
                          .exactOptional(),
                        label: z.string().meta({ description: 'Host label' }).exactOptional(),
                      })
                      .meta({ description: 'Orchestrator placement specification' })
                      .exactOptional(),
                    port: z.int().meta({ description: 'Ingress port' }).exactOptional(),
                    virtual_ip: z
                      .string()
                      .meta({ description: 'Virtual IP address' })
                      .exactOptional(),
                  }),
                ),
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
    validator('query', z.object({ info: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/nfs-ganesha/cluster',
    describeRoute({
      description: 'Create an NFS-Ganesha cluster.',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        bind_addrs: z
          .array(z.object({}))
          .meta({ description: 'Host to IP bind address mappings' })
          .exactOptional(),
        cluster_id: z.string().meta({ description: 'Cluster identifier' }),
        enable_nfsv3: z.boolean().meta({ description: 'Enable NFSv3 protocol' }).exactOptional(),
        enable_rdma: z.boolean().meta({ description: 'Enable NFS over RDMA' }).exactOptional(),
        ingress: z.boolean().meta({ description: 'Enable ingress' }).exactOptional(),
        ingress_mode: z
          .string()
          .meta({
            description:
              'Ingress mode (one of: keepalive-only, haproxy-standard, haproxy-protocol)',
          })
          .exactOptional(),
        ingress_placement: z
          .string()
          .meta({ description: 'Ingress placement spec' })
          .exactOptional(),
        monitoring_addrs: z
          .array(z.object({}))
          .meta({ description: 'Host to IP monitoring address mappings' })
          .exactOptional(),
        monitoring_port: z.int().meta({ description: 'Monitoring port' }).exactOptional(),
        networks: z.array(z.string()).meta({ description: 'Public networks' }).exactOptional(),
        placement: z
          .string()
          .meta({
            description:
              'Placement spec as string (e.g. "2 host1 host2") or object with hosts/label/count properties',
          })
          .exactOptional(),
        port: z.int().meta({ description: 'Port to use' }).exactOptional(),
        rdma_port: z.int().meta({ description: 'RDMA port' }).exactOptional(),
        virtual_ip: z.string().meta({ description: 'Virtual IP for ingress' }).exactOptional(),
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
                z.object({
                  backend: z
                    .array(
                      z.object({
                        hostname: z.string().meta({ description: 'Backend hostname' }),
                        ip: z.string().meta({ description: 'Backend IP address' }),
                        port: z.int().meta({ description: 'Backend port' }).exactOptional(),
                        status: z
                          .string()
                          .meta({ description: 'Backend daemon status' })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'List of NFS backend daemons' }),
                  deployment_type: z
                    .string()
                    .meta({
                      description: 'Deployment type (standalone, active-active, or active-passive)',
                    })
                    .exactOptional(),
                  enable_nfsv3: z
                    .boolean()
                    .meta({ description: 'Whether NFSv3 is enabled for the cluster' })
                    .exactOptional(),
                  enable_rdma: z
                    .boolean()
                    .meta({ description: 'Whether RDMA transport is enabled for the cluster' })
                    .exactOptional(),
                  error: z
                    .string()
                    .meta({ description: 'Error encountered while fetching the cluster info' })
                    .exactOptional(),
                  ingress_mode: z.string().meta({ description: 'Ingress mode' }).exactOptional(),
                  monitor_port: z.int().meta({ description: 'Monitor port' }).exactOptional(),
                  name: z.string().meta({ description: 'Cluster identifier' }),
                  placement: z
                    .object({
                      count: z.int().meta({ description: 'Number of daemons' }).exactOptional(),
                      hosts: z
                        .array(z.string())
                        .meta({ description: 'List of hosts' })
                        .exactOptional(),
                      label: z.string().meta({ description: 'Host label' }).exactOptional(),
                    })
                    .meta({ description: 'Orchestrator placement specification' }),
                  port: z.int().meta({ description: 'Ingress port' }).exactOptional(),
                  virtual_ip: z
                    .string()
                    .meta({ description: 'Virtual IP address' })
                    .exactOptional(),
                }),
              ),
            },
            'application/vnd.ceph.api.v0.1+json': {
              schema: resolver(
                z.object({
                  backend: z
                    .array(
                      z.object({
                        hostname: z.string().meta({ description: 'Backend hostname' }),
                        ip: z.string().meta({ description: 'Backend IP address' }),
                        port: z.int().meta({ description: 'Backend port' }).exactOptional(),
                        status: z
                          .string()
                          .meta({ description: 'Backend daemon status' })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'List of NFS backend daemons' }),
                  deployment_type: z
                    .string()
                    .meta({
                      description: 'Deployment type (standalone, active-active, or active-passive)',
                    })
                    .exactOptional(),
                  enable_nfsv3: z
                    .boolean()
                    .meta({ description: 'Whether NFSv3 is enabled for the cluster' })
                    .exactOptional(),
                  enable_rdma: z
                    .boolean()
                    .meta({ description: 'Whether RDMA transport is enabled for the cluster' })
                    .exactOptional(),
                  error: z
                    .string()
                    .meta({ description: 'Error encountered while fetching the cluster info' })
                    .exactOptional(),
                  ingress_mode: z.string().meta({ description: 'Ingress mode' }).exactOptional(),
                  monitor_port: z.int().meta({ description: 'Monitor port' }).exactOptional(),
                  name: z.string().meta({ description: 'Cluster identifier' }),
                  placement: z
                    .object({
                      count: z.int().meta({ description: 'Number of daemons' }).exactOptional(),
                      hosts: z
                        .array(z.string())
                        .meta({ description: 'List of hosts' })
                        .exactOptional(),
                      label: z.string().meta({ description: 'Host label' }).exactOptional(),
                    })
                    .meta({ description: 'Orchestrator placement specification' }),
                  port: z.int().meta({ description: 'Ingress port' }).exactOptional(),
                  virtual_ip: z
                    .string()
                    .meta({ description: 'Virtual IP address' })
                    .exactOptional(),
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
    validator('param', z.object({ cluster_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/nfs-ganesha/cluster/:cluster_id',
    describeRoute({
      description: 'Delete an NFS-Ganesha cluster.',
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ cluster_id: z.string() })),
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
                z.array(
                  z.object({
                    access_type: z
                      .string()
                      .meta({ description: 'Export access type' })
                      .exactOptional(),
                    clients: z
                      .array(
                        z.object({
                          access_type: z.string().meta({ description: 'Client access type' }),
                          addresses: z
                            .array(z.string())
                            .meta({ description: 'list of IP addresses' }),
                          squash: z.string().meta({ description: 'Client squash policy' }),
                        }),
                      )
                      .meta({ description: 'List of client configurations' })
                      .exactOptional(),
                    cluster_id: z
                      .string()
                      .meta({ description: 'Cluster identifier' })
                      .exactOptional(),
                    export_id: z.int().meta({ description: 'Export ID' }).exactOptional(),
                    fsal: z
                      .object({
                        fs_name: z
                          .string()
                          .meta({ description: 'CephFS filesystem name' })
                          .exactOptional(),
                        name: z.string().meta({ description: 'name of FSAL' }),
                        sec_label_xattr: z
                          .string()
                          .meta({ description: 'Name of xattr for security label' })
                          .exactOptional(),
                        user_id: z.string().meta({ description: 'User id' }).exactOptional(),
                      })
                      .meta({ description: 'FSAL configuration' })
                      .exactOptional(),
                    path: z.string().meta({ description: 'Export path' }).exactOptional(),
                    protocols: z
                      .array(z.int())
                      .meta({ description: 'List of protocol types' })
                      .exactOptional(),
                    pseudo: z.string().meta({ description: 'Pseudo FS path' }).exactOptional(),
                    security_label: z
                      .string()
                      .meta({ description: 'Security label' })
                      .exactOptional(),
                    squash: z
                      .string()
                      .meta({ description: 'Export squash policy' })
                      .exactOptional(),
                    transports: z
                      .array(z.string())
                      .meta({ description: 'List of transport types' })
                      .exactOptional(),
                  }),
                ),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                z.array(
                  z.object({
                    access_type: z
                      .string()
                      .meta({ description: 'Export access type' })
                      .exactOptional(),
                    clients: z
                      .array(
                        z.object({
                          access_type: z.string().meta({ description: 'Client access type' }),
                          addresses: z
                            .array(z.string())
                            .meta({ description: 'list of IP addresses' }),
                          squash: z.string().meta({ description: 'Client squash policy' }),
                        }),
                      )
                      .meta({ description: 'List of client configurations' })
                      .exactOptional(),
                    cluster_id: z
                      .string()
                      .meta({ description: 'Cluster identifier' })
                      .exactOptional(),
                    export_id: z.int().meta({ description: 'Export ID' }).exactOptional(),
                    fsal: z
                      .object({
                        fs_name: z
                          .string()
                          .meta({ description: 'CephFS filesystem name' })
                          .exactOptional(),
                        name: z.string().meta({ description: 'name of FSAL' }),
                        sec_label_xattr: z
                          .string()
                          .meta({ description: 'Name of xattr for security label' })
                          .exactOptional(),
                        user_id: z.string().meta({ description: 'User id' }).exactOptional(),
                      })
                      .meta({ description: 'FSAL configuration' })
                      .exactOptional(),
                    path: z.string().meta({ description: 'Export path' }).exactOptional(),
                    protocols: z
                      .array(z.int())
                      .meta({ description: 'List of protocol types' })
                      .exactOptional(),
                    pseudo: z.string().meta({ description: 'Pseudo FS path' }).exactOptional(),
                    security_label: z
                      .string()
                      .meta({ description: 'Security label' })
                      .exactOptional(),
                    squash: z
                      .string()
                      .meta({ description: 'Export squash policy' })
                      .exactOptional(),
                    transports: z
                      .array(z.string())
                      .meta({ description: 'List of transport types' })
                      .exactOptional(),
                  }),
                ),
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
    validator('query', z.object({ cluster_id: z.string().exactOptional() })),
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
                z.object({
                  access_type: z.string().meta({ description: 'Export access type' }),
                  clients: z
                    .array(
                      z.object({
                        access_type: z.string().meta({ description: 'Client access type' }),
                        addresses: z
                          .array(z.string())
                          .meta({ description: 'list of IP addresses' }),
                        squash: z.string().meta({ description: 'Client squash policy' }),
                      }),
                    )
                    .meta({ description: 'List of client configurations' }),
                  cluster_id: z.string().meta({ description: 'Cluster identifier' }),
                  export_id: z.int().meta({ description: 'Export ID' }),
                  fsal: z
                    .object({
                      fs_name: z
                        .string()
                        .meta({ description: 'CephFS filesystem name' })
                        .exactOptional(),
                      name: z.string().meta({ description: 'name of FSAL' }),
                      sec_label_xattr: z
                        .string()
                        .meta({ description: 'Name of xattr for security label' })
                        .exactOptional(),
                      user_id: z.string().meta({ description: 'User id' }).exactOptional(),
                    })
                    .meta({ description: 'FSAL configuration' }),
                  path: z.string().meta({ description: 'Export path' }),
                  protocols: z.array(z.int()).meta({ description: 'List of protocol types' }),
                  pseudo: z.string().meta({ description: 'Pseudo FS path' }),
                  security_label: z.string().meta({ description: 'Security label' }),
                  squash: z.string().meta({ description: 'Export squash policy' }),
                  transports: z.array(z.string()).meta({ description: 'List of transport types' }),
                }),
              ),
            },
            'application/vnd.ceph.api.v2.0+json': {
              schema: resolver(
                z.object({
                  access_type: z.string().meta({ description: 'Export access type' }),
                  clients: z
                    .array(
                      z.object({
                        access_type: z.string().meta({ description: 'Client access type' }),
                        addresses: z
                          .array(z.string())
                          .meta({ description: 'list of IP addresses' }),
                        squash: z.string().meta({ description: 'Client squash policy' }),
                      }),
                    )
                    .meta({ description: 'List of client configurations' }),
                  cluster_id: z.string().meta({ description: 'Cluster identifier' }),
                  export_id: z.int().meta({ description: 'Export ID' }),
                  fsal: z
                    .object({
                      fs_name: z
                        .string()
                        .meta({ description: 'CephFS filesystem name' })
                        .exactOptional(),
                      name: z.string().meta({ description: 'name of FSAL' }),
                      sec_label_xattr: z
                        .string()
                        .meta({ description: 'Name of xattr for security label' })
                        .exactOptional(),
                      user_id: z.string().meta({ description: 'User id' }).exactOptional(),
                    })
                    .meta({ description: 'FSAL configuration' }),
                  path: z.string().meta({ description: 'Export path' }),
                  protocols: z.array(z.int()).meta({ description: 'List of protocol types' }),
                  pseudo: z.string().meta({ description: 'Pseudo FS path' }),
                  security_label: z.string().meta({ description: 'Security label' }),
                  squash: z.string().meta({ description: 'Export squash policy' }),
                  transports: z.array(z.string()).meta({ description: 'List of transport types' }),
                }),
              ),
            },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v2.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        access_type: z.string().meta({ description: 'Export access type' }),
        clients: z
          .array(
            z.object({
              access_type: z.string().meta({ description: 'Client access type' }),
              addresses: z.array(z.string()).meta({ description: 'list of IP addresses' }),
              squash: z.string().meta({ description: 'Client squash policy' }),
            }),
          )
          .meta({ description: 'List of client configurations' }),
        cluster_id: z.string().meta({ description: 'Cluster identifier' }),
        fsal: z
          .object({
            fs_name: z.string().meta({ description: 'CephFS filesystem name' }).exactOptional(),
            name: z.string().meta({ description: 'name of FSAL' }),
            sec_label_xattr: z
              .string()
              .meta({ description: 'Name of xattr for security label' })
              .exactOptional(),
          })
          .meta({ description: 'FSAL configuration' }),
        path: z.string().meta({ description: 'Export path' }),
        protocols: z.array(z.int()).meta({ description: 'List of protocol types' }),
        pseudo: z.string().meta({ description: 'Pseudo FS path' }),
        security_label: z.string().meta({ description: 'Security label' }),
        squash: z.string().meta({ description: 'Export squash policy' }),
        transports: z.array(z.string()).meta({ description: 'List of transport types' }),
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
                z.object({
                  access_type: z.string().meta({ description: 'Export access type' }),
                  clients: z
                    .array(
                      z.object({
                        access_type: z.string().meta({ description: 'Client access type' }),
                        addresses: z
                          .array(z.string())
                          .meta({ description: 'list of IP addresses' }),
                        squash: z.string().meta({ description: 'Client squash policy' }),
                      }),
                    )
                    .meta({ description: 'List of client configurations' }),
                  cluster_id: z.string().meta({ description: 'Cluster identifier' }),
                  export_id: z.int().meta({ description: 'Export ID' }),
                  fsal: z
                    .object({
                      fs_name: z
                        .string()
                        .meta({ description: 'CephFS filesystem name' })
                        .exactOptional(),
                      name: z.string().meta({ description: 'name of FSAL' }),
                      sec_label_xattr: z
                        .string()
                        .meta({ description: 'Name of xattr for security label' })
                        .exactOptional(),
                      user_id: z.string().meta({ description: 'User id' }).exactOptional(),
                    })
                    .meta({ description: 'FSAL configuration' }),
                  path: z.string().meta({ description: 'Export path' }),
                  protocols: z.array(z.int()).meta({ description: 'List of protocol types' }),
                  pseudo: z.string().meta({ description: 'Pseudo FS path' }),
                  security_label: z.string().meta({ description: 'Security label' }),
                  squash: z.string().meta({ description: 'Export squash policy' }),
                  transports: z.array(z.string()).meta({ description: 'List of transport types' }),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                z.object({
                  access_type: z.string().meta({ description: 'Export access type' }),
                  clients: z
                    .array(
                      z.object({
                        access_type: z.string().meta({ description: 'Client access type' }),
                        addresses: z
                          .array(z.string())
                          .meta({ description: 'list of IP addresses' }),
                        squash: z.string().meta({ description: 'Client squash policy' }),
                      }),
                    )
                    .meta({ description: 'List of client configurations' }),
                  cluster_id: z.string().meta({ description: 'Cluster identifier' }),
                  export_id: z.int().meta({ description: 'Export ID' }),
                  fsal: z
                    .object({
                      fs_name: z
                        .string()
                        .meta({ description: 'CephFS filesystem name' })
                        .exactOptional(),
                      name: z.string().meta({ description: 'name of FSAL' }),
                      sec_label_xattr: z
                        .string()
                        .meta({ description: 'Name of xattr for security label' })
                        .exactOptional(),
                      user_id: z.string().meta({ description: 'User id' }).exactOptional(),
                    })
                    .meta({ description: 'FSAL configuration' }),
                  path: z.string().meta({ description: 'Export path' }),
                  protocols: z.array(z.int()).meta({ description: 'List of protocol types' }),
                  pseudo: z.string().meta({ description: 'Pseudo FS path' }),
                  security_label: z.string().meta({ description: 'Security label' }),
                  squash: z.string().meta({ description: 'Export squash policy' }),
                  transports: z.array(z.string()).meta({ description: 'List of transport types' }),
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
    validator('param', z.object({ cluster_id: z.string(), export_id: z.string() })),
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
                z.object({
                  access_type: z.string().meta({ description: 'Export access type' }),
                  clients: z
                    .array(
                      z.object({
                        access_type: z.string().meta({ description: 'Client access type' }),
                        addresses: z
                          .array(z.string())
                          .meta({ description: 'list of IP addresses' }),
                        squash: z.string().meta({ description: 'Client squash policy' }),
                      }),
                    )
                    .meta({ description: 'List of client configurations' }),
                  cluster_id: z.string().meta({ description: 'Cluster identifier' }),
                  export_id: z.int().meta({ description: 'Export ID' }),
                  fsal: z
                    .object({
                      fs_name: z
                        .string()
                        .meta({ description: 'CephFS filesystem name' })
                        .exactOptional(),
                      name: z.string().meta({ description: 'name of FSAL' }),
                      sec_label_xattr: z
                        .string()
                        .meta({ description: 'Name of xattr for security label' })
                        .exactOptional(),
                      user_id: z.string().meta({ description: 'User id' }).exactOptional(),
                    })
                    .meta({ description: 'FSAL configuration' }),
                  path: z.string().meta({ description: 'Export path' }),
                  protocols: z.array(z.int()).meta({ description: 'List of protocol types' }),
                  pseudo: z.string().meta({ description: 'Pseudo FS path' }),
                  security_label: z.string().meta({ description: 'Security label' }),
                  squash: z.string().meta({ description: 'Export squash policy' }),
                  transports: z.array(z.string()).meta({ description: 'List of transport types' }),
                }),
              ),
            },
            'application/vnd.ceph.api.v2.0+json': {
              schema: resolver(
                z.object({
                  access_type: z.string().meta({ description: 'Export access type' }),
                  clients: z
                    .array(
                      z.object({
                        access_type: z.string().meta({ description: 'Client access type' }),
                        addresses: z
                          .array(z.string())
                          .meta({ description: 'list of IP addresses' }),
                        squash: z.string().meta({ description: 'Client squash policy' }),
                      }),
                    )
                    .meta({ description: 'List of client configurations' }),
                  cluster_id: z.string().meta({ description: 'Cluster identifier' }),
                  export_id: z.int().meta({ description: 'Export ID' }),
                  fsal: z
                    .object({
                      fs_name: z
                        .string()
                        .meta({ description: 'CephFS filesystem name' })
                        .exactOptional(),
                      name: z.string().meta({ description: 'name of FSAL' }),
                      sec_label_xattr: z
                        .string()
                        .meta({ description: 'Name of xattr for security label' })
                        .exactOptional(),
                      user_id: z.string().meta({ description: 'User id' }).exactOptional(),
                    })
                    .meta({ description: 'FSAL configuration' }),
                  path: z.string().meta({ description: 'Export path' }),
                  protocols: z.array(z.int()).meta({ description: 'List of protocol types' }),
                  pseudo: z.string().meta({ description: 'Pseudo FS path' }),
                  security_label: z.string().meta({ description: 'Security label' }),
                  squash: z.string().meta({ description: 'Export squash policy' }),
                  transports: z.array(z.string()).meta({ description: 'List of transport types' }),
                }),
              ),
            },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v2.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        cluster_id: z.string(),
        export_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'json',
      z.object({
        access_type: z.string().meta({ description: 'Export access type' }),
        clients: z
          .array(
            z.object({
              access_type: z.string().meta({ description: 'Client access type' }),
              addresses: z.array(z.string()).meta({ description: 'list of IP addresses' }),
              squash: z.string().meta({ description: 'Client squash policy' }),
            }),
          )
          .meta({ description: 'List of client configurations' }),
        fsal: z
          .object({
            fs_name: z.string().meta({ description: 'CephFS filesystem name' }).exactOptional(),
            name: z.string().meta({ description: 'name of FSAL' }),
            sec_label_xattr: z
              .string()
              .meta({ description: 'Name of xattr for security label' })
              .exactOptional(),
          })
          .meta({ description: 'FSAL configuration' }),
        path: z.string().meta({ description: 'Export path' }),
        protocols: z.array(z.int()).meta({ description: 'List of protocol types' }),
        pseudo: z.string().meta({ description: 'Pseudo FS path' }),
        security_label: z.string().meta({ description: 'Security label' }),
        squash: z.string().meta({ description: 'Export squash policy' }),
        transports: z.array(z.string()).meta({ description: 'List of transport types' }),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v2.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v2.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        cluster_id: z.string(),
        export_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        gw_group: z.string().exactOptional(),
        server_address: z.string().exactOptional(),
        traddr: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/gateway/group',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        enabled: z.boolean().meta({ description: 'Enable IO statistics collection' }),
        gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
        server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
        traddr: z
          .string()
          .meta({ description: 'NVMeoF gateway address (deprecated)' })
          .exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ nqn: z.string() })),
    validator(
      'query',
      z.object({
        gw_group: z.string().exactOptional(),
        server_address: z.string().exactOptional(),
        traddr: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/gateway/log_level',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        gw_group: z.string().exactOptional(),
        server_address: z.string().exactOptional(),
        traddr: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/gateway/log_level',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
        log_level: z.string().meta({ description: 'Log level' }),
        server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
        traddr: z
          .string()
          .meta({ description: 'NVMeoF gateway address (deprecated)' })
          .exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
        nqn: z.string().default('').meta({ description: 'NVMeoF subsystem NQN' }).exactOptional(),
        server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
        traddr: z
          .string()
          .meta({ description: 'NVMeoF gateway address (deprecated)' })
          .exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        gw_group: z.string().exactOptional(),
        server_address: z.string().exactOptional(),
        traddr: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/gateway/thread_stats',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        gw_group: z.string().exactOptional(),
        server_address: z.string().exactOptional(),
        traddr: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/gateway/version',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        gw_group: z.string().exactOptional(),
        server_address: z.string().exactOptional(),
        traddr: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/spdk/log_level',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        all_log_flags: z.stringbool().exactOptional(),
        gw_group: z.string().exactOptional(),
        server_address: z.string().exactOptional(),
        traddr: z.string().exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        extra_log_flags: z
          .array(z.string())
          .meta({ description: 'Extra log flags' })
          .exactOptional(),
        gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
        log_level: z.string().meta({ description: 'SPDK log level' }).exactOptional(),
        print_level: z.string().meta({ description: 'SPDK print level' }).exactOptional(),
        server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
        traddr: z
          .string()
          .meta({ description: 'NVMeoF gateway address (deprecated)' })
          .exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        extra_log_flags: z
          .array(z.string())
          .meta({ description: 'Extra log flags' })
          .exactOptional(),
        gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
        server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
        traddr: z
          .string()
          .meta({ description: 'NVMeoF gateway address (deprecated)' })
          .exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        nqn: z.string().exactOptional(),
        serial_number: z.string().exactOptional(),
        gw_group: z.string().exactOptional(),
        server_address: z.string().exactOptional(),
        traddr: z.string().exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        dhchap_key: z.string().meta({ description: 'Subsystem DH-HMAC-CHAP key' }).exactOptional(),
        gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
        max_namespaces: z
          .int()
          .meta({ description: 'Maximum number of namespaces' })
          .exactOptional(),
        model_name: z.string().meta({ description: 'Subsystem model name' }).exactOptional(),
        network_mask: z
          .array(z.string())
          .meta({ description: 'Network mask to automatically create listeners' })
          .exactOptional(),
        no_group_append: z
          .boolean()
          .default(false)
          .meta({ description: 'Do not append gateway group name to the NQN' })
          .exactOptional(),
        nqn: z.string().meta({ description: 'NVMeoF subsystem NQN' }),
        port: z
          .int()
          .meta({ description: 'Port to use for the created listeners' })
          .exactOptional(),
        secure_listeners: z
          .boolean()
          .default(false)
          .meta({ description: 'Make all the auto-listeners for this subsystem secure' })
          .exactOptional(),
        serial_number: z.string().meta({ description: 'Subsystem serial number' }).exactOptional(),
        server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
        traddr: z
          .string()
          .meta({ description: 'NVMeoF gateway address (deprecated)' })
          .exactOptional(),
        use_group_config_network_masks: z
          .boolean()
          .default(false)
          .meta({
            description:
              "Automatically create listeners for this subsystem using the gateway group config's listener network masks",
          })
          .exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ nqn: z.string() })),
    validator(
      'query',
      z.object({
        gw_group: z.string().exactOptional(),
        server_address: z.string().exactOptional(),
        traddr: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/nvmeof/subsystem/:nqn',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ nqn: z.string() })),
    validator(
      'query',
      z.object({
        force: z.stringbool().exactOptional(),
        gw_group: z.string().exactOptional(),
        server_address: z.string().exactOptional(),
        traddr: z.string().exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ nqn: z.string() })),
    validator(
      'json',
      z.object({
        dhchap_key: z.string().meta({ description: 'Subsystem DH-HMAC-CHAP key' }),
        gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
        server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
        traddr: z
          .string()
          .meta({ description: 'NVMeoF gateway address (deprecated)' })
          .exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ nqn: z.string() })),
    validator(
      'query',
      z.object({
        gw_group: z.string().exactOptional(),
        server_address: z.string().exactOptional(),
        traddr: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/nvmeof/subsystem/:nqn/host',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ nqn: z.string() })),
    validator(
      'query',
      z.object({
        gw_group: z.string().exactOptional(),
        server_address: z.string().exactOptional(),
        traddr: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/nvmeof/subsystem/:nqn/host',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ nqn: z.string() })),
    validator(
      'json',
      z.object({
        dhchap_controller_key: z.string().exactOptional(),
        dhchap_key: z.string().exactOptional(),
        gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
        host_nqn: z.string().meta({ description: 'NVMeoF host NQN. Use "*" to allow any host.' }),
        psk: z.string().exactOptional(),
        server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
        traddr: z
          .string()
          .meta({ description: 'NVMeoF gateway address (deprecated)' })
          .exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ nqn: z.string(), host_nqn: z.string() })),
    validator(
      'query',
      z.object({
        force: z.stringbool().exactOptional(),
        gw_group: z.string().exactOptional(),
        server_address: z.string().exactOptional(),
        traddr: z.string().exactOptional(),
        keep_connections: z.stringbool().exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ nqn: z.string(), host_nqn: z.string() })),
    validator(
      'json',
      z.object({
        dhchap_controller_key: z.string().meta({ description: 'Host DH-HMAC-CHAP controller key' }),
        gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
        server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
        traddr: z
          .string()
          .meta({ description: 'NVMeoF gateway address (deprecated)' })
          .exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ nqn: z.string(), host_nqn: z.string() })),
    validator(
      'json',
      z.object({
        dhchap_key: z.string().meta({ description: 'Host DH-HMAC-CHAP key' }),
        gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
        server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
        traddr: z
          .string()
          .meta({ description: 'NVMeoF gateway address (deprecated)' })
          .exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ nqn: z.string(), host_nqn: z.string() })),
    validator(
      'json',
      z.object({
        gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
        server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
        traddr: z
          .string()
          .meta({ description: 'NVMeoF gateway address (deprecated)' })
          .exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ nqn: z.string(), host_nqn: z.string() })),
    validator(
      'json',
      z.object({
        gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
        server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
        traddr: z
          .string()
          .meta({ description: 'NVMeoF gateway address (deprecated)' })
          .exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ nqn: z.string() })),
    validator(
      'query',
      z.object({
        gw_group: z.string().exactOptional(),
        server_address: z.string().exactOptional(),
        traddr: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/nvmeof/subsystem/:nqn/listener',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ nqn: z.string() })),
    validator(
      'json',
      z.object({
        adrfam: z
          .int()
          .default(0)
          .meta({ description: 'NVMeoF address family (0 - IPv4, 1 - IPv6)' })
          .exactOptional(),
        force: z
          .boolean()
          .default(false)
          .meta({ description: 'Allow contradiction in security with existing listeners' })
          .exactOptional(),
        gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
        host_name: z.string().meta({ description: 'NVMeoF hostname' }),
        secure: z
          .boolean()
          .default(false)
          .meta({ description: 'Use a secure channel' })
          .exactOptional(),
        server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
        traddr: z.string().meta({ description: 'NVMeoF transport address' }),
        trsvcid: z.int().meta({ description: 'NVMeoF transport service port' }).exactOptional(),
        verify_host_name: z
          .boolean()
          .default(false)
          .meta({ description: "Fail if the host name doesn't match the gateway's host name" })
          .exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        nqn: z.string(),
        host_name: z.string(),
        traddr: z.string(),
        trsvcid: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        adrfam: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force: z.stringbool().exactOptional(),
        gw_group: z.string().exactOptional(),
        server_address: z.string().exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ nqn: z.string() })),
    validator(
      'query',
      z.object({
        nsid: z.string().exactOptional(),
        uuid: z.string().exactOptional(),
        gw_group: z.string().exactOptional(),
        server_address: z.string().exactOptional(),
        traddr: z.string().exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ nqn: z.string() })),
    validator(
      'json',
      z.object({
        block_size: z
          .int()
          .default(512)
          .meta({ description: 'NVMeoF namespace block size' })
          .exactOptional(),
        create_image: z
          .boolean()
          .default(false)
          .meta({ description: 'Create RBD image' })
          .exactOptional(),
        disable_auto_resize: z
          .string()
          .default('false')
          .meta({ description: 'Disable auto resize' })
          .exactOptional(),
        encryption_algorithm: z
          .string()
          .meta({ description: 'Algorithm to use for encryption' })
          .exactOptional(),
        encryption_format: z
          .array(z.string())
          .meta({ description: 'Encryption format(s) to use, LUKS1 or LUKS2, separated by commas' })
          .exactOptional(),
        force: z
          .boolean()
          .default(false)
          .meta({ description: 'Force create namespace even it image is used by other namespace' })
          .exactOptional(),
        gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
        key_id: z
          .array(z.string())
          .meta({
            description: 'Key ID(s) to use for encryption pass phrases, separated by commas',
          })
          .exactOptional(),
        load_balancing_group: z.int().meta({ description: 'Load balancing group' }).exactOptional(),
        location: z
          .string()
          .meta({ description: 'Gateway location for namespace' })
          .exactOptional(),
        no_auto_visible: z
          .boolean()
          .default(false)
          .meta({ description: 'Namespace will be visible only for the allowed hosts' })
          .exactOptional(),
        nsid: z.string().meta({ description: 'Namespace ID' }).exactOptional(),
        rados_namespace: z.string().meta({ description: 'RADOS namespace name' }).exactOptional(),
        rbd_data_pool: z.string().meta({ description: 'RBD data pool name' }).exactOptional(),
        rbd_image_name: z.string().meta({ description: 'RBD image name' }),
        rbd_image_size: z.int().meta({ description: 'RBD image size' }).exactOptional(),
        rbd_pool: z.string().default('rbd').meta({ description: 'RBD pool name' }).exactOptional(),
        read_only: z
          .string()
          .default('false')
          .meta({ description: 'Read only namespace' })
          .exactOptional(),
        server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
        size: z
          .int()
          .meta({ description: 'Deprecated. Use `rbd_image_size` instead' })
          .exactOptional(),
        traddr: z
          .string()
          .meta({ description: 'NVMeoF gateway address (deprecated)' })
          .exactOptional(),
        trash_image: z
          .boolean()
          .default(false)
          .meta({ description: 'Trash the RBD image when namespace is removed' })
          .exactOptional(),
        uuid: z.string().meta({ description: 'UUID' }).exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ nqn: z.string() })),
    validator(
      'query',
      z.object({
        nsid: z.string().exactOptional(),
        uuid: z.string().exactOptional(),
        gw_group: z.string().exactOptional(),
        server_address: z.string().exactOptional(),
        traddr: z.string().exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ nqn: z.string() })),
    validator(
      'query',
      z.object({
        nsid: z.string().exactOptional(),
        uuid: z.string().exactOptional(),
        gw_group: z.string().exactOptional(),
        server_address: z.string().exactOptional(),
        traddr: z.string().exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ nqn: z.string(), nsid: z.string() })),
    validator(
      'query',
      z.object({
        gw_group: z.string().exactOptional(),
        server_address: z.string().exactOptional(),
        traddr: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ nqn: z.string(), nsid: z.string() })),
    validator(
      'query',
      z.object({
        force: z.string().exactOptional(),
        gw_group: z.string().exactOptional(),
        server_address: z.string().exactOptional(),
        traddr: z.string().exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ nqn: z.string(), nsid: z.string() })),
    validator(
      'json',
      z.object({
        gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
        load_balancing_group: z.int().meta({ description: 'Load balancing group' }).exactOptional(),
        location: z.string().meta({ description: 'Namespace location' }).exactOptional(),
        r_mbytes_per_second: z.int().meta({ description: 'Read MB/s' }).exactOptional(),
        rbd_image_size: z.int().meta({ description: 'RBD image size' }).exactOptional(),
        rw_ios_per_second: z.int().meta({ description: 'Read/Write IOPS' }).exactOptional(),
        rw_mbytes_per_second: z.int().meta({ description: 'Read/Write MB/s' }).exactOptional(),
        server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
        traddr: z
          .string()
          .meta({ description: 'NVMeoF gateway address (deprecated)' })
          .exactOptional(),
        trash_image: z
          .boolean()
          .meta({ description: 'Trash RBD image after removing namespace' })
          .exactOptional(),
        w_mbytes_per_second: z.int().meta({ description: 'Write MB/s' }).exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ nqn: z.string(), nsid: z.string() })),
    validator(
      'json',
      z.object({
        force: z
          .boolean()
          .meta({
            description:
              'Allow adding the host to the namespace even if the host has no access to the subsystem',
          })
          .exactOptional(),
        gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
        host_nqn: z.string().meta({ description: 'NVMeoF host NQN. Use "*" to allow any host.' }),
        server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
        traddr: z
          .string()
          .meta({ description: 'NVMeoF gateway address (deprecated)' })
          .exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ nqn: z.string(), nsid: z.string() })),
    validator(
      'json',
      z.object({
        gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
        load_balancing_group: z.int().meta({ description: 'Load balancing group' }).exactOptional(),
        server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
        traddr: z
          .string()
          .meta({ description: 'NVMeoF gateway address (deprecated)' })
          .exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ nqn: z.string(), nsid: z.string() })),
    validator(
      'json',
      z.object({
        gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
        location: z.string().meta({ description: 'Gateway location for namespace' }),
        server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
        traddr: z
          .string()
          .meta({ description: 'NVMeoF gateway address (deprecated)' })
          .exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ nqn: z.string(), nsid: z.string() })),
    validator(
      'json',
      z.object({
        auto_visible: z.boolean().meta({ description: 'True if visible to all hosts' }),
        force: z
          .boolean()
          .default(false)
          .meta({ description: 'True if visible to all hosts' })
          .exactOptional(),
        gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
        server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
        traddr: z
          .string()
          .meta({ description: 'NVMeoF gateway address (deprecated)' })
          .exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ nqn: z.string(), nsid: z.string() })),
    validator(
      'json',
      z.object({
        gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
        host_nqn: z.string().meta({ description: 'NVMeoF host NQN. Use "*" to allow any host.' }),
        server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
        traddr: z
          .string()
          .meta({ description: 'NVMeoF gateway address (deprecated)' })
          .exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ nqn: z.string(), nsid: z.string() })),
    validator(
      'query',
      z.object({
        gw_group: z.string().exactOptional(),
        server_address: z.string().exactOptional(),
        traddr: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/refresh_size',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ nqn: z.string(), nsid: z.string() })),
    validator(
      'json',
      z.object({
        gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
        server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
        traddr: z
          .string()
          .meta({ description: 'NVMeoF gateway address (deprecated)' })
          .exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ nqn: z.string(), nsid: z.string() })),
    validator(
      'json',
      z.object({
        gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
        rbd_image_size: z.int().meta({ description: 'RBD image size' }),
        server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
        traddr: z
          .string()
          .meta({ description: 'NVMeoF gateway address (deprecated)' })
          .exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ nqn: z.string(), nsid: z.string() })),
    validator(
      'json',
      z.object({
        auto_resize_enabled: z
          .boolean()
          .meta({
            description: 'Enable or disable auto resize of namespace when RBD image is resized',
          }),
        gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
        server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
        traddr: z
          .string()
          .meta({ description: 'NVMeoF gateway address (deprecated)' })
          .exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ nqn: z.string(), nsid: z.string() })),
    validator(
      'json',
      z.object({
        force: z
          .boolean()
          .default(false)
          .meta({ description: 'Set QOS limits even if they were changed by RBD' })
          .exactOptional(),
        gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
        r_mbytes_per_second: z.int().meta({ description: 'Read MB/s' }).exactOptional(),
        rw_ios_per_second: z.int().meta({ description: 'Read/Write IOPS' }).exactOptional(),
        rw_mbytes_per_second: z.int().meta({ description: 'Read/Write MB/s' }).exactOptional(),
        server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
        traddr: z
          .string()
          .meta({ description: 'NVMeoF gateway address (deprecated)' })
          .exactOptional(),
        w_mbytes_per_second: z.int().meta({ description: 'Write MB/s' }).exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ nqn: z.string(), nsid: z.string() })),
    validator(
      'json',
      z.object({
        gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
        rbd_trash_image_on_delete: z.boolean().meta({ description: 'True if active' }),
        server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
        traddr: z
          .string()
          .meta({ description: 'NVMeoF gateway address (deprecated)' })
          .exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ nqn: z.string(), nsid: z.string() })),
    validator(
      'json',
      z.object({
        gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
        server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
        traddr: z
          .string()
          .meta({ description: 'NVMeoF gateway address (deprecated)' })
          .exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ nqn: z.string() })),
    validator(
      'json',
      z.object({
        gw_group: z.string().meta({ description: 'NVMeoF gateway group' }).exactOptional(),
        server_address: z.string().meta({ description: 'NVMeoF gateway address' }).exactOptional(),
        traddr: z
          .string()
          .meta({ description: 'NVMeoF gateway address (deprecated)' })
          .exactOptional(),
        use_group_config_network_masks: z
          .boolean()
          .meta({ description: 'Enable or disable the group config network mask' }),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.1+json': { schema: resolver(z.object({})) },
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
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        sort: z.string().exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('json', z.object({ data: z.string(), method: z.string(), tracking_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/osd/flags',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({ list_of_flags: z.array(z.string()).meta({ description: '' }) }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                z.object({ list_of_flags: z.array(z.string()).meta({ description: '' }) }),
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
              schema: resolver(
                z.object({ list_of_flags: z.array(z.string()).meta({ description: '' }) }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                z.object({ list_of_flags: z.array(z.string()).meta({ description: '' }) }),
              ),
            },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        flags: z
          .array(z.string())
          .meta({
            description:
              'List of flags to set. The flags `recovery_deletes`, `sortbitwise` and `pglog_hardlimit` cannot be unset. Additionally `purged_snapshots` cannot even be set.',
          }),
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
                z.object({
                  flags: z.array(z.string()).meta({ description: 'List of active flags' }),
                  osd: z.int().meta({ description: 'OSD ID' }),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                z.object({
                  flags: z.array(z.string()).meta({ description: 'List of active flags' }),
                  osd: z.int().meta({ description: 'OSD ID' }),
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
                z.object({
                  added: z.array(z.string()).meta({ description: 'List of added flags' }),
                  ids: z.array(z.int()).meta({ description: 'List of updated OSDs' }),
                  removed: z.array(z.string()).meta({ description: 'List of removed flags' }),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                z.object({
                  added: z.array(z.string()).meta({ description: 'List of added flags' }),
                  ids: z.array(z.int()).meta({ description: 'List of updated OSDs' }),
                  removed: z.array(z.string()).meta({ description: 'List of removed flags' }),
                }),
              ),
            },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        flags: z
          .object({
            nodown: z.boolean().meta({ description: 'Sets/unsets `nodown`' }).exactOptional(),
            noin: z.boolean().meta({ description: 'Sets/unsets `noin`' }).exactOptional(),
            noout: z.boolean().meta({ description: 'Sets/unsets `noout`' }).exactOptional(),
            noup: z.boolean().meta({ description: 'Sets/unsets `noup`' }).exactOptional(),
          })
          .meta({
            description:
              'Directory of flags to set or unset. The flags `noin`, `noout`, `noup` and `nodown` are going to be considered only.',
          }),
        ids: z
          .array(z.int())
          .meta({ description: 'List of OSD ids the flags should be applied to.' }),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('query', z.object({ svc_ids: z.string() })),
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
                z.object({
                  active: z.array(z.int()).meta({ description: '' }),
                  is_safe_to_destroy: z.boolean().meta({ description: 'Is OSD safe to destroy?' }),
                  missing_stats: z.array(z.string()).meta({ description: '' }),
                  safe_to_destroy: z
                    .array(z.string())
                    .meta({ description: 'Is OSD safe to destroy?' }),
                  stored_pgs: z
                    .array(z.string())
                    .meta({ description: 'Stored Pool groups in Osd' }),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                z.object({
                  active: z.array(z.int()).meta({ description: '' }),
                  is_safe_to_destroy: z.boolean().meta({ description: 'Is OSD safe to destroy?' }),
                  missing_stats: z.array(z.string()).meta({ description: '' }),
                  safe_to_destroy: z
                    .array(z.string())
                    .meta({ description: 'Is OSD safe to destroy?' }),
                  stored_pgs: z
                    .array(z.string())
                    .meta({ description: 'Stored Pool groups in Osd' }),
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
    validator('query', z.object({ ids: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/osd/settings',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v0.1+json': { schema: resolver(z.object({})) },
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ svc_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/osd/:svc_id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ svc_id: z.string() })),
    validator('json', z.object({ device_class: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/osd/:svc_id',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ svc_id: z.string() })),
    validator(
      'query',
      z.object({ preserve_id: z.string().exactOptional(), force: z.string().exactOptional() }),
    ),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ svc_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/osd/:svc_id/devices',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ svc_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/osd/:svc_id/histogram',
    describeRoute({
      description: '\n        :return: Returns the histogram data.\n        ',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ svc_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/osd/:svc_id/mark',
    describeRoute({
      description: '\n        Note: osd must be marked `down` before marking lost.\n        ',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ svc_id: z.string() })),
    validator('json', z.object({ action: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/osd/:svc_id/purge',
    describeRoute({
      description: '\n        Note: osd must be marked `down` before removal.\n        ',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ svc_id: z.string() })),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ svc_id: z.string() })),
    validator('json', z.object({ weight: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/osd/:svc_id/scrub',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ svc_id: z.string() })),
    validator('query', z.object({ deep: z.stringbool().exactOptional() })),
    validator('json', z.object({ deep: z.boolean().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/osd/:svc_id/smart',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ svc_id: z.string() })),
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
                z.object({
                  'mon.a': z
                    .object({
                      '.cache_bytes': z
                        .object({
                          description: z.string().meta({ description: '' }),
                          nick: z.string().meta({ description: '' }),
                          priority: z.int().meta({ description: '' }),
                          type: z.int().meta({ description: '' }),
                          units: z.int().meta({ description: '' }),
                          value: z.int().meta({ description: '' }),
                        })
                        .meta({ description: '' }),
                    })
                    .meta({ description: 'Service ID' }),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                z.object({
                  'mon.a': z
                    .object({
                      '.cache_bytes': z
                        .object({
                          description: z.string().meta({ description: '' }),
                          nick: z.string().meta({ description: '' }),
                          priority: z.int().meta({ description: '' }),
                          type: z.int().meta({ description: '' }),
                          units: z.int().meta({ description: '' }),
                          value: z.int().meta({ description: '' }),
                        })
                        .meta({ description: '' }),
                    })
                    .meta({ description: 'Service ID' }),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ service_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/perf_counters/mgr/:service_id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ service_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/perf_counters/mon/:service_id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ service_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/perf_counters/osd/:service_id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ service_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/perf_counters/rbd-mirror/:service_id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ service_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/perf_counters/rgw/:service_id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ service_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/perf_counters/tcmu-runner/:service_id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ service_id: z.string() })),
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
                z.array(
                  z.object({
                    application_metadata: z
                      .array(z.string())
                      .meta({ description: '' })
                      .exactOptional(),
                    auid: z.int().meta({ description: '' }).exactOptional(),
                    cache_min_evict_age: z.int().meta({ description: '' }).exactOptional(),
                    cache_min_flush_age: z.int().meta({ description: '' }).exactOptional(),
                    cache_mode: z.string().meta({ description: '' }).exactOptional(),
                    cache_target_dirty_high_ratio_micro: z
                      .int()
                      .meta({ description: '' })
                      .exactOptional(),
                    cache_target_dirty_ratio_micro: z
                      .int()
                      .meta({ description: '' })
                      .exactOptional(),
                    cache_target_full_ratio_micro: z
                      .int()
                      .meta({ description: '' })
                      .exactOptional(),
                    create_time: z.string().meta({ description: '' }).exactOptional(),
                    crush_rule: z.string().meta({ description: '' }).exactOptional(),
                    erasure_code_profile: z.string().meta({ description: '' }).exactOptional(),
                    expected_num_objects: z.int().meta({ description: '' }).exactOptional(),
                    fast_read: z.boolean().meta({ description: '' }).exactOptional(),
                    flags: z.int().meta({ description: '' }).exactOptional(),
                    flags_names: z.string().meta({ description: 'flags name' }).exactOptional(),
                    grade_table: z.array(z.string()).meta({ description: '' }).exactOptional(),
                    hit_set_count: z.int().meta({ description: '' }).exactOptional(),
                    hit_set_grade_decay_rate: z.int().meta({ description: '' }).exactOptional(),
                    hit_set_params: z
                      .object({ type: z.string().meta({ description: '' }) })
                      .meta({ description: '' })
                      .exactOptional(),
                    hit_set_period: z.int().meta({ description: '' }).exactOptional(),
                    hit_set_search_last_n: z.int().meta({ description: '' }).exactOptional(),
                    last_change: z.string().meta({ description: '' }).exactOptional(),
                    last_force_op_resend: z.string().meta({ description: '' }).exactOptional(),
                    last_force_op_resend_preluminous: z
                      .string()
                      .meta({ description: '' })
                      .exactOptional(),
                    last_force_op_resend_prenautilus: z
                      .string()
                      .meta({ description: '' })
                      .exactOptional(),
                    last_pg_merge_meta: z
                      .object({
                        last_epoch_clean: z.int().meta({ description: '' }),
                        last_epoch_started: z.int().meta({ description: '' }),
                        ready_epoch: z.int().meta({ description: '' }),
                        source_pgid: z.string().meta({ description: '' }),
                        source_version: z.string().meta({ description: '' }),
                        target_version: z.string().meta({ description: '' }),
                      })
                      .meta({ description: '' })
                      .exactOptional(),
                    min_read_recency_for_promote: z.int().meta({ description: '' }).exactOptional(),
                    min_size: z.int().meta({ description: '' }).exactOptional(),
                    min_write_recency_for_promote: z
                      .int()
                      .meta({ description: '' })
                      .exactOptional(),
                    object_hash: z.int().meta({ description: '' }).exactOptional(),
                    options: z
                      .object({
                        pg_num_max: z.int().meta({ description: '' }),
                        pg_num_min: z.int().meta({ description: '' }),
                      })
                      .meta({ description: '' })
                      .exactOptional(),
                    pg_autoscale_mode: z.string().meta({ description: '' }).exactOptional(),
                    pg_num: z.int().meta({ description: '' }).exactOptional(),
                    pg_num_pending: z.int().meta({ description: '' }).exactOptional(),
                    pg_num_target: z.int().meta({ description: '' }).exactOptional(),
                    pg_placement_num: z.int().meta({ description: '' }).exactOptional(),
                    pg_placement_num_target: z.int().meta({ description: '' }).exactOptional(),
                    pool: z.int().meta({ description: 'pool id' }).exactOptional(),
                    pool_name: z.string().meta({ description: 'pool name' }).exactOptional(),
                    pool_snaps: z.array(z.string()).meta({ description: '' }).exactOptional(),
                    quota_max_bytes: z.int().meta({ description: '' }).exactOptional(),
                    quota_max_objects: z.int().meta({ description: '' }).exactOptional(),
                    read_tier: z.int().meta({ description: '' }).exactOptional(),
                    removed_snaps: z.array(z.string()).meta({ description: '' }).exactOptional(),
                    size: z.int().meta({ description: 'pool size' }).exactOptional(),
                    snap_epoch: z.int().meta({ description: '' }).exactOptional(),
                    snap_mode: z.string().meta({ description: '' }).exactOptional(),
                    snap_seq: z.int().meta({ description: '' }).exactOptional(),
                    stripe_width: z.int().meta({ description: '' }).exactOptional(),
                    target_max_bytes: z.int().meta({ description: '' }).exactOptional(),
                    target_max_objects: z.int().meta({ description: '' }).exactOptional(),
                    tier_of: z.int().meta({ description: '' }).exactOptional(),
                    tiers: z.array(z.string()).meta({ description: '' }).exactOptional(),
                    type: z.string().meta({ description: 'type of pool' }).exactOptional(),
                    use_gmt_hitset: z.boolean().meta({ description: '' }).exactOptional(),
                    write_tier: z.int().meta({ description: '' }).exactOptional(),
                  }),
                ),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                z.array(
                  z.object({
                    application_metadata: z
                      .array(z.string())
                      .meta({ description: '' })
                      .exactOptional(),
                    auid: z.int().meta({ description: '' }).exactOptional(),
                    cache_min_evict_age: z.int().meta({ description: '' }).exactOptional(),
                    cache_min_flush_age: z.int().meta({ description: '' }).exactOptional(),
                    cache_mode: z.string().meta({ description: '' }).exactOptional(),
                    cache_target_dirty_high_ratio_micro: z
                      .int()
                      .meta({ description: '' })
                      .exactOptional(),
                    cache_target_dirty_ratio_micro: z
                      .int()
                      .meta({ description: '' })
                      .exactOptional(),
                    cache_target_full_ratio_micro: z
                      .int()
                      .meta({ description: '' })
                      .exactOptional(),
                    create_time: z.string().meta({ description: '' }).exactOptional(),
                    crush_rule: z.string().meta({ description: '' }).exactOptional(),
                    erasure_code_profile: z.string().meta({ description: '' }).exactOptional(),
                    expected_num_objects: z.int().meta({ description: '' }).exactOptional(),
                    fast_read: z.boolean().meta({ description: '' }).exactOptional(),
                    flags: z.int().meta({ description: '' }).exactOptional(),
                    flags_names: z.string().meta({ description: 'flags name' }).exactOptional(),
                    grade_table: z.array(z.string()).meta({ description: '' }).exactOptional(),
                    hit_set_count: z.int().meta({ description: '' }).exactOptional(),
                    hit_set_grade_decay_rate: z.int().meta({ description: '' }).exactOptional(),
                    hit_set_params: z
                      .object({ type: z.string().meta({ description: '' }) })
                      .meta({ description: '' })
                      .exactOptional(),
                    hit_set_period: z.int().meta({ description: '' }).exactOptional(),
                    hit_set_search_last_n: z.int().meta({ description: '' }).exactOptional(),
                    last_change: z.string().meta({ description: '' }).exactOptional(),
                    last_force_op_resend: z.string().meta({ description: '' }).exactOptional(),
                    last_force_op_resend_preluminous: z
                      .string()
                      .meta({ description: '' })
                      .exactOptional(),
                    last_force_op_resend_prenautilus: z
                      .string()
                      .meta({ description: '' })
                      .exactOptional(),
                    last_pg_merge_meta: z
                      .object({
                        last_epoch_clean: z.int().meta({ description: '' }),
                        last_epoch_started: z.int().meta({ description: '' }),
                        ready_epoch: z.int().meta({ description: '' }),
                        source_pgid: z.string().meta({ description: '' }),
                        source_version: z.string().meta({ description: '' }),
                        target_version: z.string().meta({ description: '' }),
                      })
                      .meta({ description: '' })
                      .exactOptional(),
                    min_read_recency_for_promote: z.int().meta({ description: '' }).exactOptional(),
                    min_size: z.int().meta({ description: '' }).exactOptional(),
                    min_write_recency_for_promote: z
                      .int()
                      .meta({ description: '' })
                      .exactOptional(),
                    object_hash: z.int().meta({ description: '' }).exactOptional(),
                    options: z
                      .object({
                        pg_num_max: z.int().meta({ description: '' }),
                        pg_num_min: z.int().meta({ description: '' }),
                      })
                      .meta({ description: '' })
                      .exactOptional(),
                    pg_autoscale_mode: z.string().meta({ description: '' }).exactOptional(),
                    pg_num: z.int().meta({ description: '' }).exactOptional(),
                    pg_num_pending: z.int().meta({ description: '' }).exactOptional(),
                    pg_num_target: z.int().meta({ description: '' }).exactOptional(),
                    pg_placement_num: z.int().meta({ description: '' }).exactOptional(),
                    pg_placement_num_target: z.int().meta({ description: '' }).exactOptional(),
                    pool: z.int().meta({ description: 'pool id' }).exactOptional(),
                    pool_name: z.string().meta({ description: 'pool name' }).exactOptional(),
                    pool_snaps: z.array(z.string()).meta({ description: '' }).exactOptional(),
                    quota_max_bytes: z.int().meta({ description: '' }).exactOptional(),
                    quota_max_objects: z.int().meta({ description: '' }).exactOptional(),
                    read_tier: z.int().meta({ description: '' }).exactOptional(),
                    removed_snaps: z.array(z.string()).meta({ description: '' }).exactOptional(),
                    size: z.int().meta({ description: 'pool size' }).exactOptional(),
                    snap_epoch: z.int().meta({ description: '' }).exactOptional(),
                    snap_mode: z.string().meta({ description: '' }).exactOptional(),
                    snap_seq: z.int().meta({ description: '' }).exactOptional(),
                    stripe_width: z.int().meta({ description: '' }).exactOptional(),
                    target_max_bytes: z.int().meta({ description: '' }).exactOptional(),
                    target_max_objects: z.int().meta({ description: '' }).exactOptional(),
                    tier_of: z.int().meta({ description: '' }).exactOptional(),
                    tiers: z.array(z.string()).meta({ description: '' }).exactOptional(),
                    type: z.string().meta({ description: 'type of pool' }).exactOptional(),
                    use_gmt_hitset: z.boolean().meta({ description: '' }).exactOptional(),
                    write_tier: z.int().meta({ description: '' }).exactOptional(),
                  }),
                ),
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
      z.object({ attrs: z.string().exactOptional(), stats: z.stringbool().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pool',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('json', z.object({ pool: z.string().default('rbd-mirror').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pool/:pool_name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ pool_name: z.string() })),
    validator(
      'query',
      z.object({ attrs: z.string().exactOptional(), stats: z.stringbool().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/pool/:pool_name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ pool_name: z.string() })),
    validator(
      'json',
      z.object({
        application_metadata: z.string().exactOptional(),
        configuration: z.string().exactOptional(),
        flags: z.string().exactOptional(),
        rbd_mirroring: z.string().exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ pool_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pool/:pool_name/configuration',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ pool_name: z.string() })),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ pool_name: z.string() })),
    validator(
      'json',
      z.object({
        autoscale_mode: z.string().exactOptional(),
        bulk: z.string().exactOptional(),
        crimson: z.string().exactOptional(),
        enable_ec_optimizations: z.string().exactOptional(),
        erasure_code_profile: z.string().exactOptional(),
        expected_num_objects: z.int().exactOptional(),
        force_pg_limit: z.string().exactOptional(),
        pg_num: z.int().exactOptional(),
        pg_num_max: z.int().exactOptional(),
        pg_num_min: z.int().exactOptional(),
        pgp_num: z.int().exactOptional(),
        pool_type: z.string().exactOptional(),
        rule: z.string().exactOptional(),
        size: z.int().exactOptional(),
        target_size_bytes: z.int().exactOptional(),
        target_size_ratio: z.int().exactOptional(),
        yes_i_really_mean_it: z.string().exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('query', z.object({ cluster_filter: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/prometheus/alertgroup',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('query', z.object({ cluster_filter: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/prometheus/data',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('json', z.object({ url: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/prometheus/rules',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator(
      'json',
      z.object({ remote_write_allowed_metrics: z.string(), remote_write_url: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/prometheus/silence',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ s_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/prometheus/silences',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        daemon_name: z.string().exactOptional(),
        detailed: z.stringbool().exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        account_name: z.string().meta({ description: 'Account name' }),
        daemon_name: z.string().meta({ description: 'Name of the daemon' }).exactOptional(),
        email: z.string().meta({ description: 'Email' }).exactOptional(),
        max_access_keys: z.int().meta({ description: 'Max access keys' }).exactOptional(),
        max_buckets: z.int().meta({ description: 'Max buckets' }).exactOptional(),
        max_group: z.int().meta({ description: 'Max groups' }).exactOptional(),
        max_roles: z.int().meta({ description: 'Max roles' }).exactOptional(),
        max_users: z.int().meta({ description: 'Max users' }).exactOptional(),
        tenant: z.string().meta({ description: 'Tenant' }).exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator(
      'query',
      z.object({ account_name: z.string(), daemon_name: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/accounts/:account_id',
    describeRoute({
      description: '\n        Get an account by account id\n        ',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ account_id: z.string() })),
    validator('query', z.object({ daemon_name: z.string().exactOptional() })),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ account_id: z.string() })),
    validator(
      'json',
      z.object({
        account_name: z.string().meta({ description: 'Account name' }),
        daemon_name: z.string().meta({ description: 'Name of the daemon' }).exactOptional(),
        email: z.string().meta({ description: 'Email' }).exactOptional(),
        max_access_keys: z.int().meta({ description: 'Max access keys' }).exactOptional(),
        max_buckets: z.int().meta({ description: 'Max buckets' }).exactOptional(),
        max_group: z.int().meta({ description: 'Max groups' }).exactOptional(),
        max_roles: z.int().meta({ description: 'Max roles' }).exactOptional(),
        max_users: z.int().meta({ description: 'Max users' }).exactOptional(),
        tenant: z.string().meta({ description: 'Tenant' }).exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ account_id: z.string() })),
    validator('query', z.object({ daemon_name: z.string().exactOptional() })),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ account_id: z.string() })),
    validator(
      'json',
      z.object({
        enabled: z.string(),
        max_objects: z.string().meta({ description: 'Max objects' }),
        max_size: z.string().meta({ description: 'Max size' }),
        quota_type: z.string().meta({ description: 'Quota type' }),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ account_id: z.string() })),
    validator(
      'json',
      z.object({
        quota_status: z.string().meta({ description: 'Quota status' }),
        quota_type: z.string().meta({ description: 'Quota type' }),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', z.object({ max_session_duration: z.string(), role_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/accounts/:account_id/roles',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'json',
      z.object({
        role_assume_policy_doc: z.string().default('').exactOptional(),
        role_name: z.string().default('').exactOptional(),
        role_path: z.string().default('').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/accounts/:account_id/roles/:role_name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        role_name: z.string(),
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        role_name: z.string(),
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ role_name: z.string(), account_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/accounts/:account_id/roles/:role_name/policy',
    describeRoute({
      description: '\n        Attach a permission policy document to the specified role.\n        ',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ role_name: z.string(), account_id: z.string() })),
    validator(
      'json',
      z.object({
        policy_doc: z.string().meta({ description: 'Policy document JSON' }),
        policy_name: z.string().meta({ description: 'Policy name' }),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator(
      'param',
      z.object({ role_name: z.string(), policy_name: z.string(), account_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/accounts/:account_id/roles/:role_name/policy/:policy_name',
    describeRoute({
      description: '\n        Delete/Detach a permission policy from the specified role.\n        ',
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator(
      'param',
      z.object({ role_name: z.string(), policy_name: z.string(), account_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/bucket',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.1+json': { schema: resolver(z.object({})) },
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
      z.object({
        stats: z.stringbool().exactOptional(),
        daemon_name: z.string().exactOptional(),
        uid: z.string().exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        bucket: z.string(),
        bucket_policy: z.string().exactOptional(),
        canned_acl: z.string().exactOptional(),
        daemon_name: z.string().exactOptional(),
        encryption_state: z.string().default('false').exactOptional(),
        encryption_type: z.string().exactOptional(),
        key_id: z.string().exactOptional(),
        lock_enabled: z.string().default('false').exactOptional(),
        lock_mode: z.string().exactOptional(),
        lock_retention_period_days: z.string().exactOptional(),
        lock_retention_period_years: z.string().exactOptional(),
        placement_target: z.string().exactOptional(),
        replication: z.string().default('false').exactOptional(),
        tags: z.string().exactOptional(),
        uid: z.string(),
        zonegroup: z.string().exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        bucket_name: z.string(),
        daemon_name: z.string().exactOptional(),
        owner: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/bucket/getEncryption',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        bucket_name: z.string(),
        daemon_name: z.string().exactOptional(),
        owner: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/bucket/getEncryptionConfig',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({ daemon_name: z.string().exactOptional(), owner: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/bucket/lifecycle',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        bucket_name: z.string().exactOptional(),
        daemon_name: z.string().exactOptional(),
        owner: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        bucket_name: z.string().default('').exactOptional(),
        daemon_name: z.string().exactOptional(),
        lifecycle: z.string().default('').exactOptional(),
        owner: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        bucket_name: z.string(),
        daemon_name: z.string().exactOptional(),
        owner: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/bucket/notification',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        bucket_name: z.string(),
        daemon_name: z.string().exactOptional(),
        notification: z.string().default('').exactOptional(),
        owner: z.string().exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        bucket_name: z.string(),
        notification_id: z.string(),
        daemon_name: z.string().exactOptional(),
        owner: z.string().exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('query', z.object({ daemon_name: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/bucket/setEncryptionConfig',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        config: z.string().exactOptional(),
        daemon_name: z.string().exactOptional(),
        encryption_type: z.string().exactOptional(),
        kms_provider: z.string().exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ bucket: z.string() })),
    validator('query', z.object({ daemon_name: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/bucket/:bucket',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ bucket: z.string() })),
    validator(
      'json',
      z.object({
        bucket_id: z.string(),
        bucket_policy: z.string().exactOptional(),
        canned_acl: z.string().exactOptional(),
        daemon_name: z.string().exactOptional(),
        encryption_state: z.string().default('false').exactOptional(),
        encryption_type: z.string().exactOptional(),
        key_id: z.string().exactOptional(),
        lifecycle: z.string().exactOptional(),
        lock_mode: z.string().exactOptional(),
        lock_retention_period_days: z.string().exactOptional(),
        lock_retention_period_years: z.string().exactOptional(),
        mfa_delete: z.string().exactOptional(),
        mfa_token_pin: z.string().exactOptional(),
        mfa_token_serial: z.string().exactOptional(),
        replication: z.string().exactOptional(),
        tags: z.string().exactOptional(),
        uid: z.string().exactOptional(),
        versioning_state: z.string().exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ bucket: z.string() })),
    validator('query', z.object({ daemon_name: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/bucket/:uid/ratelimit',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ uid: z.string() })),
    validator('query', z.object({ daemon_name: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/bucket/:uid/ratelimit',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ uid: z.string() })),
    validator(
      'json',
      z.object({
        daemon_name: z.string().exactOptional(),
        enabled: z.string(),
        max_read_bytes: z.string(),
        max_read_ops: z.string(),
        max_write_bytes: z.string(),
        max_write_ops: z.string(),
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
                z.array(
                  z.object({
                    http_port: z.int().meta({ description: 'HTTP Port' }).exactOptional(),
                    id: z.string().meta({ description: 'Daemon ID' }).exactOptional(),
                    port: z.int().meta({ description: 'Port' }).exactOptional(),
                    server_hostname: z.string().meta({ description: '' }).exactOptional(),
                    version: z.string().meta({ description: 'Ceph Version' }).exactOptional(),
                    zone_name: z.string().meta({ description: 'Zone' }).exactOptional(),
                    zonegroup_name: z.string().meta({ description: 'Zone Group' }).exactOptional(),
                  }),
                ),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                z.array(
                  z.object({
                    http_port: z.int().meta({ description: 'HTTP Port' }).exactOptional(),
                    id: z.string().meta({ description: 'Daemon ID' }).exactOptional(),
                    port: z.int().meta({ description: 'Port' }).exactOptional(),
                    server_hostname: z.string().meta({ description: '' }).exactOptional(),
                    version: z.string().meta({ description: 'Ceph Version' }).exactOptional(),
                    zone_name: z.string().meta({ description: 'Zone' }).exactOptional(),
                    zonegroup_name: z.string().meta({ description: 'Zone Group' }).exactOptional(),
                  }),
                ),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        daemon_name: z.string().exactOptional(),
        realm_name: z.string().exactOptional(),
        zone_name: z.string().exactOptional(),
        zonegroup_name: z.string().exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ svc_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/multisite/sync-flow',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        bucket_name: z.string().default('').exactOptional(),
        daemon_name: z.string().default('').exactOptional(),
        destination_zone: z.string().exactOptional(),
        flow_id: z.string(),
        flow_type: z.string(),
        group_id: z.string(),
        source_zone: z.string().exactOptional(),
        zones: z.string().exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator(
      'param',
      z.object({ flow_id: z.string(), flow_type: z.string(), group_id: z.string() }),
    ),
    validator(
      'query',
      z.object({
        source_zone: z.string().exactOptional(),
        destination_zone: z.string().exactOptional(),
        zones: z.string().exactOptional(),
        bucket_name: z.string().exactOptional(),
        daemon_name: z.string().exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        bucket_name: z.string().default('').exactOptional(),
        daemon_name: z.string().default('').exactOptional(),
        destination_bucket: z.string().default('').exactOptional(),
        destination_zones: z.string(),
        group_id: z.string(),
        mode: z.string().default('').exactOptional(),
        pipe_id: z.string(),
        source_bucket: z.string().default('').exactOptional(),
        source_zones: z.string(),
        user: z.string().default('').exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ group_id: z.string(), pipe_id: z.string() })),
    validator(
      'query',
      z.object({
        source_zones: z.string().exactOptional(),
        destination_zones: z.string().exactOptional(),
        bucket_name: z.string().exactOptional(),
        daemon_name: z.string().exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        bucket_name: z.string().exactOptional(),
        zonegroup_name: z.string().exactOptional(),
        all_policy: z.string().exactOptional(),
        daemon_name: z.string().exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        bucket_name: z.string().default('').exactOptional(),
        daemon_name: z.string().default('').exactOptional(),
        group_id: z.string(),
        status: z.string(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        bucket_name: z.string().default('').exactOptional(),
        daemon_name: z.string().default('').exactOptional(),
        group_id: z.string(),
        status: z.string(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ group_id: z.string() })),
    validator(
      'query',
      z.object({
        bucket_name: z.string().exactOptional(),
        daemon_name: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/multisite/sync-policy-group/:group_id',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ group_id: z.string() })),
    validator(
      'query',
      z.object({
        bucket_name: z.string().exactOptional(),
        daemon_name: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/multisite/sync_status',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('query', z.object({ daemon_name: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/realm',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('query', z.object({ replicable: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/realm',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('json', z.object({ default: z.string(), realm_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/realm/get_all_realms_info',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        placement_spec: z.string().exactOptional(),
        port: z.string(),
        realm_token: z.string(),
        tier_type: z.string().exactOptional(),
        zone_name: z.string(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ realm_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/realm/:realm_name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ realm_name: z.string() })),
    validator(
      'json',
      z.object({ default: z.string().default('').exactOptional(), new_realm_name: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/realm/:realm_name',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ realm_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/site',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator(
      'query',
      z.object({ query: z.string().exactOptional(), daemon_name: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/topic',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        ack_level: z.string().meta({ description: 'Amqp ack level' }).exactOptional(),
        amqp_exchange: z.string().meta({ description: 'Amqp exchange' }).exactOptional(),
        ca_location: z.string().meta({ description: 'Ca location' }).exactOptional(),
        cloud_events: z
          .string()
          .default('false')
          .meta({ description: 'Cloud events' })
          .exactOptional(),
        daemon_name: z.string().meta({ description: 'Name of the daemon' }).exactOptional(),
        kafka_brokers: z.string().meta({ description: 'Kafka brokers' }).exactOptional(),
        max_retries: z.string().meta({ description: 'Max retries' }).exactOptional(),
        mechanism: z.string().meta({ description: 'Mechanism' }).exactOptional(),
        name: z.string().meta({ description: 'Name of the topic' }),
        opaque_data: z.string().meta({ description: 'OpaqueData' }).exactOptional(),
        owner: z.string().meta({ description: 'Name of the owner' }).exactOptional(),
        persistent: z.boolean().default(false).meta({ description: 'Persistent' }).exactOptional(),
        policy: z.string().meta({ description: 'Policy' }).exactOptional(),
        push_endpoint: z.string().meta({ description: 'Push Endpoint' }).exactOptional(),
        retry_sleep_duration: z
          .string()
          .meta({ description: 'Retry sleep duration' })
          .exactOptional(),
        time_to_live: z.string().meta({ description: 'Time to live' }).exactOptional(),
        use_ssl: z.boolean().default(false).meta({ description: 'Use ssl' }).exactOptional(),
        verify_ssl: z.boolean().default(false).meta({ description: 'Verify ssl' }).exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/topic/:key',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ key: z.string() })),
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
                z.object({
                  list_of_users: z.array(z.string()).meta({ description: 'list of rgw users' }),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                z.object({
                  list_of_users: z.array(z.string()).meta({ description: 'list of rgw users' }),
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
      summary: 'Display RGW Users',
      tags: ['RgwUser'],
    }),
    validator(
      'query',
      z.object({
        daemon_name: z.string().exactOptional(),
        detailed: z.stringbool().exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        access_key: z.string().exactOptional(),
        account_id: z.int().exactOptional(),
        account_policies: z.int().exactOptional(),
        account_root_user: z.int().exactOptional(),
        daemon_name: z.string().exactOptional(),
        display_name: z.string(),
        email: z.string().exactOptional(),
        generate_key: z.string().exactOptional(),
        max_buckets: z.string().exactOptional(),
        secret_key: z.string().exactOptional(),
        suspended: z.string().exactOptional(),
        system: z.string().exactOptional(),
        uid: z.string(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('query', z.object({ daemon_name: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/user/ratelimit',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('query', z.object({ daemon_name: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/user/:uid',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ uid: z.string() })),
    validator(
      'query',
      z.object({ daemon_name: z.string().exactOptional(), stats: z.stringbool().exactOptional() }),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ uid: z.string() })),
    validator(
      'json',
      z.object({
        account_id: z.int().exactOptional(),
        account_policies: z.int().exactOptional(),
        account_root_user: z.int().exactOptional(),
        daemon_name: z.string().exactOptional(),
        display_name: z.string().exactOptional(),
        email: z.string().exactOptional(),
        max_buckets: z.string().exactOptional(),
        suspended: z.string().exactOptional(),
        system: z.string().exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ uid: z.string() })),
    validator('query', z.object({ daemon_name: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/user/:uid/capability',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ uid: z.string() })),
    validator(
      'json',
      z.object({ daemon_name: z.string().exactOptional(), perm: z.string(), type: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/user/:uid/capability',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ uid: z.string() })),
    validator(
      'query',
      z.object({ type: z.string(), perm: z.string(), daemon_name: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/user/:uid/key',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ uid: z.string() })),
    validator(
      'json',
      z.object({
        access_key: z.string().exactOptional(),
        daemon_name: z.string().exactOptional(),
        generate_key: z.string().default('true').exactOptional(),
        key_type: z.string().default('s3').exactOptional(),
        secret_key: z.string().exactOptional(),
        subuser: z.string().exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ uid: z.string() })),
    validator(
      'query',
      z.object({
        key_type: z.string().exactOptional(),
        subuser: z.string().exactOptional(),
        access_key: z.string().exactOptional(),
        daemon_name: z.string().exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ uid: z.string() })),
    validator('query', z.object({ daemon_name: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/user/:uid/quota',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ uid: z.string() })),
    validator(
      'json',
      z.object({
        daemon_name: z.string().exactOptional(),
        enabled: z.string(),
        max_objects: z.string(),
        max_size_kb: z.int(),
        quota_type: z.string(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ uid: z.string() })),
    validator('query', z.object({ daemon_name: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/user/:uid/ratelimit',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ uid: z.string() })),
    validator(
      'json',
      z.object({
        daemon_name: z.string().exactOptional(),
        enabled: z.boolean().default(false).exactOptional(),
        max_read_bytes: z.int().default(0).exactOptional(),
        max_read_ops: z.int().default(0).exactOptional(),
        max_write_bytes: z.int().default(0).exactOptional(),
        max_write_ops: z.int().default(0).exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ uid: z.string() })),
    validator(
      'json',
      z.object({
        access: z.string(),
        access_key: z.string().exactOptional(),
        daemon_name: z.string().exactOptional(),
        generate_secret: z.string().default('true').exactOptional(),
        key_type: z.string().default('s3').exactOptional(),
        secret_key: z.string().exactOptional(),
        subuser: z.string(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ uid: z.string(), subuser: z.string() })),
    validator(
      'query',
      z.object({ purge_keys: z.string().exactOptional(), daemon_name: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/zone',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        access_key: z.string().exactOptional(),
        default: z.boolean().default(false).exactOptional(),
        master: z.boolean().default(false).exactOptional(),
        secret_key: z.string().exactOptional(),
        sync_from: z.string().default('').exactOptional(),
        sync_from_all: z.string().default('').exactOptional(),
        tier_type: z.string().default('').exactOptional(),
        zone_endpoints: z.string().exactOptional(),
        zone_name: z.string(),
        zonegroup_name: z.string().exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('json', z.object({ userName: z.string(), zoneName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/zone/get_all_zones_info',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator(
      'query',
      z.object({ zoneName: z.string().exactOptional(), realmName: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/zone/storage-class',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        compression: z.string().default('').exactOptional(),
        data_pool: z.string(),
        placement_target: z.string(),
        storage_class: z.string(),
        zone_name: z.string(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        compression: z.string().default('').exactOptional(),
        data_pool: z.string(),
        placement_target: z.string(),
        storage_class: z.string(),
        zone_name: z.string(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ zone_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/zone/:zone_name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ zone_name: z.string() })),
    validator(
      'json',
      z.object({
        access_key: z.string().default('').exactOptional(),
        compression: z.string().default('').exactOptional(),
        data_extra_pool: z.string().default('').exactOptional(),
        data_pool: z.string().default('').exactOptional(),
        data_pool_class: z.string().default('').exactOptional(),
        default: z.string().default('').exactOptional(),
        index_pool: z.string().default('').exactOptional(),
        master: z.string().default('').exactOptional(),
        new_zone_name: z.string(),
        placement_target: z.string().default('').exactOptional(),
        secret_key: z.string().default('').exactOptional(),
        storage_class: z.string().default('').exactOptional(),
        sync_from: z.string().default('').exactOptional(),
        sync_from_all: z.string().default('').exactOptional(),
        sync_from_rm: z.string().default('').exactOptional(),
        tier_type: z.string().default('').exactOptional(),
        zone_endpoints: z.string().default('').exactOptional(),
        zonegroup_name: z.string(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ zone_name: z.string() })),
    validator(
      'query',
      z.object({
        delete_pools: z.string(),
        pools: z.string().exactOptional(),
        zonegroup_name: z.string().exactOptional(),
        realm_name: z.string().exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        default: z.string().exactOptional(),
        master: z.string().exactOptional(),
        realm_name: z.string(),
        zonegroup_endpoints: z.string().exactOptional(),
        zonegroup_name: z.string(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ placement_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/zonegroup/storage-class',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({ placement_targets: z.string().exactOptional(), zone_group: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rgw/zonegroup/storage-class',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({ placement_targets: z.string().exactOptional(), zone_group: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rgw/zonegroup/storage-class/:placement_id/:storage_class',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ placement_id: z.string(), storage_class: z.string() })),
    validator('query', z.object({ zone_name: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rgw/zonegroup/:zonegroup_name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ zonegroup_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rgw/zonegroup/:zonegroup_name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ zonegroup_name: z.string() })),
    validator(
      'json',
      z.object({
        add_zones: z.string().exactOptional(),
        default: z.string().default('').exactOptional(),
        master: z.string().default('').exactOptional(),
        new_zonegroup_name: z.string(),
        placement_targets: z.string().exactOptional(),
        realm_name: z.string(),
        remove_zones: z.string().exactOptional(),
        zonegroup_endpoints: z.string().default('').exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ zonegroup_name: z.string() })),
    validator(
      'query',
      z.object({
        delete_pools: z.string(),
        pools: z.string().exactOptional(),
        realm_name: z.string().exactOptional(),
      }),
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
                z.array(
                  z.object({
                    description: z
                      .string()
                      .meta({ description: 'Role Descriptions' })
                      .exactOptional(),
                    name: z.string().meta({ description: 'Role Name' }).exactOptional(),
                    scopes_permissions: z
                      .object({ cephfs: z.array(z.string()).meta({ description: '' }) })
                      .meta({ description: '' })
                      .exactOptional(),
                    system: z.boolean().meta({ description: '' }).exactOptional(),
                  }),
                ),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                z.array(
                  z.object({
                    description: z
                      .string()
                      .meta({ description: 'Role Descriptions' })
                      .exactOptional(),
                    name: z.string().meta({ description: 'Role Name' }).exactOptional(),
                    scopes_permissions: z
                      .object({ cephfs: z.array(z.string()).meta({ description: '' }) })
                      .meta({ description: '' })
                      .exactOptional(),
                    system: z.boolean().meta({ description: '' }).exactOptional(),
                  }),
                ),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        description: z.string().exactOptional(),
        name: z.string().exactOptional(),
        scopes_permissions: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/role/:name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/role/:name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ name: z.string() })),
    validator(
      'json',
      z.object({
        description: z.string().exactOptional(),
        scopes_permissions: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/role/:name',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/role/:name/clone',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ name: z.string() })),
    validator('json', z.object({ new_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/service',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v2.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        service_name: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        sort: z.string().exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('json', z.object({ service_name: z.string(), service_spec: z.string() })),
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
                z.array(
                  z.object({
                    cert_name: z.string().meta({ description: 'Certificate name' }).exactOptional(),
                    common_name: z
                      .string()
                      .meta({ description: 'Certificate common name (CN)' })
                      .exactOptional(),
                    days_to_expiration: z
                      .int()
                      .meta({ description: 'Days remaining until expiration' })
                      .exactOptional(),
                    expiry_date: z
                      .string()
                      .meta({ description: 'Certificate expiration date' })
                      .exactOptional(),
                    issuer: z
                      .string()
                      .meta({ description: 'Certificate issuer distinguished name' })
                      .exactOptional(),
                    scope: z
                      .string()
                      .meta({ description: 'Certificate scope (SERVICE, HOST, or GLOBAL)' })
                      .exactOptional(),
                    signed_by: z
                      .string()
                      .meta({ description: 'Certificate issuer (user or cephadm)' })
                      .exactOptional(),
                    status: z
                      .string()
                      .meta({
                        description: 'Certificate status (valid, expiring, expired, invalid)',
                      })
                      .exactOptional(),
                    target: z
                      .string()
                      .meta({ description: 'Certificate target (service name or hostname)' })
                      .exactOptional(),
                  }),
                ),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                z.array(
                  z.object({
                    cert_name: z.string().meta({ description: 'Certificate name' }).exactOptional(),
                    common_name: z
                      .string()
                      .meta({ description: 'Certificate common name (CN)' })
                      .exactOptional(),
                    days_to_expiration: z
                      .int()
                      .meta({ description: 'Days remaining until expiration' })
                      .exactOptional(),
                    expiry_date: z
                      .string()
                      .meta({ description: 'Certificate expiration date' })
                      .exactOptional(),
                    issuer: z
                      .string()
                      .meta({ description: 'Certificate issuer distinguished name' })
                      .exactOptional(),
                    scope: z
                      .string()
                      .meta({ description: 'Certificate scope (SERVICE, HOST, or GLOBAL)' })
                      .exactOptional(),
                    signed_by: z
                      .string()
                      .meta({ description: 'Certificate issuer (user or cephadm)' })
                      .exactOptional(),
                    status: z
                      .string()
                      .meta({
                        description: 'Certificate status (valid, expiring, expired, invalid)',
                      })
                      .exactOptional(),
                    target: z
                      .string()
                      .meta({ description: 'Certificate target (service name or hostname)' })
                      .exactOptional(),
                  }),
                ),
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
      z.object({
        status: z.string().exactOptional(),
        scope: z.string().exactOptional(),
        service_type: z.string().exactOptional(),
        include_cephadm_signed: z.stringbool().exactOptional(),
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
                z.object({
                  certificate: z
                    .string()
                    .meta({ description: 'Root CA certificate in PEM format' }),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                z.object({
                  certificate: z
                    .string()
                    .meta({ description: 'Root CA certificate in PEM format' }),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ service_name: z.string() })),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ service_name: z.string() })),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ service_name: z.string() })),
    validator('json', z.object({ service_spec: z.string() })),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ service_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/service/:service_name/daemons',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ service_name: z.string() })),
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
                z.array(
                  z.object({
                    default: z.boolean().meta({ description: 'Default Settings' }).exactOptional(),
                    name: z.string().meta({ description: 'Settings Name' }).exactOptional(),
                    type: z.string().meta({ description: 'Type of Settings' }).exactOptional(),
                    value: z.boolean().meta({ description: 'Settings Value' }).exactOptional(),
                  }),
                ),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                z.array(
                  z.object({
                    default: z.boolean().meta({ description: 'Default Settings' }).exactOptional(),
                    name: z.string().meta({ description: 'Settings Name' }).exactOptional(),
                    type: z.string().meta({ description: 'Type of Settings' }).exactOptional(),
                    value: z.boolean().meta({ description: 'Settings Value' }).exactOptional(),
                  }),
                ),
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
    validator('query', z.object({ names: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/settings',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/settings/:name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ name: z.string() })),
    validator('json', z.object({ value: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/settings/:name',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ name: z.string() })),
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
                z.array(
                  z.object({
                    auth_mode: z
                      .string()
                      .meta({ description: "Either 'active-directory' or 'user'" })
                      .exactOptional(),
                    cluster_id: z
                      .string()
                      .meta({ description: 'Unique identifier for the cluster' })
                      .exactOptional(),
                    custom_dns: z
                      .array(z.string())
                      .meta({ description: 'List of custom DNS server addresses' })
                      .exactOptional(),
                    domain_settings: z
                      .object({
                        join_sources: z
                          .array(
                            z.object({
                              ref: z
                                .string()
                                .meta({
                                  description: 'Reference identifier for the join auth resource',
                                }),
                              source_type: z.string().meta({ description: 'resource' }),
                            }),
                          )
                          .meta({ description: 'List of join auth sources for domain settings' }),
                        realm: z
                          .string()
                          .meta({ description: "Domain realm, e.g., 'DOMAIN1.SINK.TEST'" }),
                      })
                      .meta({
                        description: 'Domain-specific settings for active-directory auth mode',
                      })
                      .exactOptional(),
                    intent: z
                      .string()
                      .meta({
                        description: "Desired state of the resource, e.g., 'present' or 'removed'",
                      })
                      .exactOptional(),
                    placement: z
                      .object({
                        count: z.int().meta({ description: 'Number of instances to place' }),
                      })
                      .meta({ description: 'Placement configuration for the resource' })
                      .exactOptional(),
                    public_addrs: z
                      .array(
                        z.object({
                          address: z
                            .string()
                            .meta({
                              description:
                                "This address will be assigned to one of the host's network devices",
                            }),
                          destination: z
                            .string()
                            .meta({
                              description: 'Defines where the system will assign the managed IPs.',
                            }),
                        }),
                      )
                      .meta({ description: 'Public Address' })
                      .exactOptional(),
                    resource_type: z
                      .string()
                      .meta({ description: 'ceph.smb.cluster' })
                      .exactOptional(),
                    user_group_settings: z
                      .array(
                        z.object({
                          ref: z
                            .string()
                            .meta({
                              description: 'Reference identifier for the user group resource',
                            }),
                          source_type: z.string().meta({ description: 'resource' }),
                        }),
                      )
                      .meta({ description: 'User group settings for user auth mode' })
                      .exactOptional(),
                  }),
                ),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                z.array(
                  z.object({
                    auth_mode: z
                      .string()
                      .meta({ description: "Either 'active-directory' or 'user'" })
                      .exactOptional(),
                    cluster_id: z
                      .string()
                      .meta({ description: 'Unique identifier for the cluster' })
                      .exactOptional(),
                    custom_dns: z
                      .array(z.string())
                      .meta({ description: 'List of custom DNS server addresses' })
                      .exactOptional(),
                    domain_settings: z
                      .object({
                        join_sources: z
                          .array(
                            z.object({
                              ref: z
                                .string()
                                .meta({
                                  description: 'Reference identifier for the join auth resource',
                                }),
                              source_type: z.string().meta({ description: 'resource' }),
                            }),
                          )
                          .meta({ description: 'List of join auth sources for domain settings' }),
                        realm: z
                          .string()
                          .meta({ description: "Domain realm, e.g., 'DOMAIN1.SINK.TEST'" }),
                      })
                      .meta({
                        description: 'Domain-specific settings for active-directory auth mode',
                      })
                      .exactOptional(),
                    intent: z
                      .string()
                      .meta({
                        description: "Desired state of the resource, e.g., 'present' or 'removed'",
                      })
                      .exactOptional(),
                    placement: z
                      .object({
                        count: z.int().meta({ description: 'Number of instances to place' }),
                      })
                      .meta({ description: 'Placement configuration for the resource' })
                      .exactOptional(),
                    public_addrs: z
                      .array(
                        z.object({
                          address: z
                            .string()
                            .meta({
                              description:
                                "This address will be assigned to one of the host's network devices",
                            }),
                          destination: z
                            .string()
                            .meta({
                              description: 'Defines where the system will assign the managed IPs.',
                            }),
                        }),
                      )
                      .meta({ description: 'Public Address' })
                      .exactOptional(),
                    resource_type: z
                      .string()
                      .meta({ description: 'ceph.smb.cluster' })
                      .exactOptional(),
                    user_group_settings: z
                      .array(
                        z.object({
                          ref: z
                            .string()
                            .meta({
                              description: 'Reference identifier for the user group resource',
                            }),
                          source_type: z.string().meta({ description: 'resource' }),
                        }),
                      )
                      .meta({ description: 'User group settings for user auth mode' })
                      .exactOptional(),
                  }),
                ),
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
                z.object({
                  results: z
                    .array(
                      z.object({
                        resource: z
                          .object({
                            auth_mode: z
                              .string()
                              .meta({ description: "Either 'active-directory' or 'user'" }),
                            cluster_id: z
                              .string()
                              .meta({ description: 'Unique identifier for the cluster' }),
                            custom_dns: z
                              .array(z.string())
                              .meta({ description: 'List of custom DNS server addresses' }),
                            domain_settings: z
                              .object({
                                join_sources: z
                                  .array(
                                    z.object({
                                      ref: z
                                        .string()
                                        .meta({
                                          description:
                                            'Reference identifier for the join auth resource',
                                        }),
                                      source_type: z.string().meta({ description: 'resource' }),
                                    }),
                                  )
                                  .meta({
                                    description: 'List of join auth sources for domain settings',
                                  }),
                                realm: z
                                  .string()
                                  .meta({ description: "Domain realm, e.g., 'DOMAIN1.SINK.TEST'" }),
                              })
                              .meta({
                                description:
                                  'Domain-specific settings for active-directory auth mode',
                              }),
                            intent: z
                              .string()
                              .meta({
                                description:
                                  "Desired state of the resource, e.g., 'present' or 'removed'",
                              }),
                            placement: z
                              .object({
                                count: z
                                  .int()
                                  .meta({ description: 'Number of instances to place' }),
                              })
                              .meta({ description: 'Placement configuration for the resource' }),
                            public_addrs: z
                              .array(
                                z.object({
                                  address: z
                                    .string()
                                    .meta({
                                      description:
                                        "This address will be assigned to one of the host's network devices",
                                    }),
                                  destination: z
                                    .string()
                                    .meta({
                                      description:
                                        'Defines where the system will assign the managed IPs.',
                                    }),
                                }),
                              )
                              .meta({ description: 'Public Address' }),
                            resource_type: z.string().meta({ description: 'ceph.smb.cluster' }),
                            user_group_settings: z
                              .array(
                                z.object({
                                  ref: z
                                    .string()
                                    .meta({
                                      description:
                                        'Reference identifier for the user group resource',
                                    }),
                                  source_type: z.string().meta({ description: 'resource' }),
                                }),
                              )
                              .meta({ description: 'User group settings for user auth mode' }),
                          })
                          .meta({ description: 'Resource' }),
                        state: z
                          .string()
                          .meta({
                            description:
                              "The current state of the resource,                        e.g., 'created', 'updated', 'deleted'",
                          }),
                        success: z
                          .boolean()
                          .meta({ description: 'Indicates if the operation was successful' }),
                      }),
                    )
                    .meta({ description: 'List of operation results' }),
                  success: z
                    .boolean()
                    .meta({ description: 'Indicates if the overall operation was successful' }),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                z.object({
                  results: z
                    .array(
                      z.object({
                        resource: z
                          .object({
                            auth_mode: z
                              .string()
                              .meta({ description: "Either 'active-directory' or 'user'" }),
                            cluster_id: z
                              .string()
                              .meta({ description: 'Unique identifier for the cluster' }),
                            custom_dns: z
                              .array(z.string())
                              .meta({ description: 'List of custom DNS server addresses' }),
                            domain_settings: z
                              .object({
                                join_sources: z
                                  .array(
                                    z.object({
                                      ref: z
                                        .string()
                                        .meta({
                                          description:
                                            'Reference identifier for the join auth resource',
                                        }),
                                      source_type: z.string().meta({ description: 'resource' }),
                                    }),
                                  )
                                  .meta({
                                    description: 'List of join auth sources for domain settings',
                                  }),
                                realm: z
                                  .string()
                                  .meta({ description: "Domain realm, e.g., 'DOMAIN1.SINK.TEST'" }),
                              })
                              .meta({
                                description:
                                  'Domain-specific settings for active-directory auth mode',
                              }),
                            intent: z
                              .string()
                              .meta({
                                description:
                                  "Desired state of the resource, e.g., 'present' or 'removed'",
                              }),
                            placement: z
                              .object({
                                count: z
                                  .int()
                                  .meta({ description: 'Number of instances to place' }),
                              })
                              .meta({ description: 'Placement configuration for the resource' }),
                            public_addrs: z
                              .array(
                                z.object({
                                  address: z
                                    .string()
                                    .meta({
                                      description:
                                        "This address will be assigned to one of the host's network devices",
                                    }),
                                  destination: z
                                    .string()
                                    .meta({
                                      description:
                                        'Defines where the system will assign the managed IPs.',
                                    }),
                                }),
                              )
                              .meta({ description: 'Public Address' }),
                            resource_type: z.string().meta({ description: 'ceph.smb.cluster' }),
                            user_group_settings: z
                              .array(
                                z.object({
                                  ref: z
                                    .string()
                                    .meta({
                                      description:
                                        'Reference identifier for the user group resource',
                                    }),
                                  source_type: z.string().meta({ description: 'resource' }),
                                }),
                              )
                              .meta({ description: 'User group settings for user auth mode' }),
                          })
                          .meta({ description: 'Resource' }),
                        state: z
                          .string()
                          .meta({
                            description:
                              "The current state of the resource,                        e.g., 'created', 'updated', 'deleted'",
                          }),
                        success: z
                          .boolean()
                          .meta({ description: 'Indicates if the operation was successful' }),
                      }),
                    )
                    .meta({ description: 'List of operation results' }),
                  success: z
                    .boolean()
                    .meta({ description: 'Indicates if the overall operation was successful' }),
                }),
              ),
            },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator(
      'json',
      z.object({ cluster_resource: z.string().meta({ description: 'cluster_resource' }) }),
    ),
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
                z.object({
                  auth_mode: z
                    .string()
                    .meta({ description: "Either 'active-directory' or 'user'" }),
                  cluster_id: z.string().meta({ description: 'Unique identifier for the cluster' }),
                  custom_dns: z
                    .array(z.string())
                    .meta({ description: 'List of custom DNS server addresses' }),
                  domain_settings: z
                    .object({
                      join_sources: z
                        .array(
                          z.object({
                            ref: z
                              .string()
                              .meta({
                                description: 'Reference identifier for the join auth resource',
                              }),
                            source_type: z.string().meta({ description: 'resource' }),
                          }),
                        )
                        .meta({ description: 'List of join auth sources for domain settings' }),
                      realm: z
                        .string()
                        .meta({ description: "Domain realm, e.g., 'DOMAIN1.SINK.TEST'" }),
                    })
                    .meta({
                      description: 'Domain-specific settings for active-directory auth mode',
                    }),
                  intent: z
                    .string()
                    .meta({
                      description: "Desired state of the resource, e.g., 'present' or 'removed'",
                    }),
                  placement: z
                    .object({
                      count: z.int().meta({ description: 'Number of instances to place' }),
                    })
                    .meta({ description: 'Placement configuration for the resource' }),
                  public_addrs: z
                    .array(
                      z.object({
                        address: z
                          .string()
                          .meta({
                            description:
                              "This address will be assigned to one of the host's network devices",
                          }),
                        destination: z
                          .string()
                          .meta({
                            description: 'Defines where the system will assign the managed IPs.',
                          }),
                      }),
                    )
                    .meta({ description: 'Public Address' }),
                  resource_type: z.string().meta({ description: 'ceph.smb.cluster' }),
                  user_group_settings: z
                    .array(
                      z.object({
                        ref: z
                          .string()
                          .meta({
                            description: 'Reference identifier for the user group resource',
                          }),
                        source_type: z.string().meta({ description: 'resource' }),
                      }),
                    )
                    .meta({ description: 'User group settings for user auth mode' }),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                z.object({
                  auth_mode: z
                    .string()
                    .meta({ description: "Either 'active-directory' or 'user'" }),
                  cluster_id: z.string().meta({ description: 'Unique identifier for the cluster' }),
                  custom_dns: z
                    .array(z.string())
                    .meta({ description: 'List of custom DNS server addresses' }),
                  domain_settings: z
                    .object({
                      join_sources: z
                        .array(
                          z.object({
                            ref: z
                              .string()
                              .meta({
                                description: 'Reference identifier for the join auth resource',
                              }),
                            source_type: z.string().meta({ description: 'resource' }),
                          }),
                        )
                        .meta({ description: 'List of join auth sources for domain settings' }),
                      realm: z
                        .string()
                        .meta({ description: "Domain realm, e.g., 'DOMAIN1.SINK.TEST'" }),
                    })
                    .meta({
                      description: 'Domain-specific settings for active-directory auth mode',
                    }),
                  intent: z
                    .string()
                    .meta({
                      description: "Desired state of the resource, e.g., 'present' or 'removed'",
                    }),
                  placement: z
                    .object({
                      count: z.int().meta({ description: 'Number of instances to place' }),
                    })
                    .meta({ description: 'Placement configuration for the resource' }),
                  public_addrs: z
                    .array(
                      z.object({
                        address: z
                          .string()
                          .meta({
                            description:
                              "This address will be assigned to one of the host's network devices",
                          }),
                        destination: z
                          .string()
                          .meta({
                            description: 'Defines where the system will assign the managed IPs.',
                          }),
                      }),
                    )
                    .meta({ description: 'Public Address' }),
                  resource_type: z.string().meta({ description: 'ceph.smb.cluster' }),
                  user_group_settings: z
                    .array(
                      z.object({
                        ref: z
                          .string()
                          .meta({
                            description: 'Reference identifier for the user group resource',
                          }),
                        source_type: z.string().meta({ description: 'resource' }),
                      }),
                    )
                    .meta({ description: 'User group settings for user auth mode' }),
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
    validator('param', z.object({ cluster_id: z.string() })),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ cluster_id: z.string() })),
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
                z.array(
                  z.object({
                    auth: z
                      .object({
                        password: z.string().meta({ description: 'Password for authentication' }),
                        username: z.string().meta({ description: 'Username for authentication' }),
                      })
                      .meta({ description: 'Authentication credentials' })
                      .exactOptional(),
                    auth_id: z
                      .string()
                      .meta({ description: 'Unique identifier for the join auth resource' })
                      .exactOptional(),
                    intent: z
                      .string()
                      .meta({
                        description: "Desired state of the resource, e.g., 'present' or 'removed'",
                      })
                      .exactOptional(),
                    linked_to_cluster: z
                      .string()
                      .meta({
                        description:
                          'Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed',
                      })
                      .exactOptional(),
                    resource_type: z
                      .string()
                      .meta({ description: 'ceph.smb.join.auth' })
                      .exactOptional(),
                  }),
                ),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                z.array(
                  z.object({
                    auth: z
                      .object({
                        password: z.string().meta({ description: 'Password for authentication' }),
                        username: z.string().meta({ description: 'Username for authentication' }),
                      })
                      .meta({ description: 'Authentication credentials' })
                      .exactOptional(),
                    auth_id: z
                      .string()
                      .meta({ description: 'Unique identifier for the join auth resource' })
                      .exactOptional(),
                    intent: z
                      .string()
                      .meta({
                        description: "Desired state of the resource, e.g., 'present' or 'removed'",
                      })
                      .exactOptional(),
                    linked_to_cluster: z
                      .string()
                      .meta({
                        description:
                          'Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed',
                      })
                      .exactOptional(),
                    resource_type: z
                      .string()
                      .meta({ description: 'ceph.smb.join.auth' })
                      .exactOptional(),
                  }),
                ),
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
                z.object({
                  results: z
                    .array(
                      z.object({
                        resource: z
                          .object({
                            auth: z
                              .object({
                                password: z
                                  .string()
                                  .meta({ description: 'Password for authentication' }),
                                username: z
                                  .string()
                                  .meta({ description: 'Username for authentication' }),
                              })
                              .meta({ description: 'Authentication credentials' }),
                            auth_id: z
                              .string()
                              .meta({
                                description: 'Unique identifier for the join auth resource',
                              }),
                            intent: z
                              .string()
                              .meta({
                                description:
                                  "Desired state of the resource, e.g., 'present' or 'removed'",
                              }),
                            linked_to_cluster: z
                              .string()
                              .meta({
                                description:
                                  'Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed',
                              }),
                            resource_type: z.string().meta({ description: 'ceph.smb.join.auth' }),
                          })
                          .meta({ description: 'Resource' }),
                        state: z
                          .string()
                          .meta({
                            description:
                              "The current state of the resource,                        e.g., 'created', 'updated', 'deleted'",
                          }),
                        success: z
                          .boolean()
                          .meta({ description: 'Indicates if the operation was successful' }),
                      }),
                    )
                    .meta({ description: 'List of operation results' }),
                  success: z
                    .boolean()
                    .meta({ description: 'Indicates if the overall operation was successful' }),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                z.object({
                  results: z
                    .array(
                      z.object({
                        resource: z
                          .object({
                            auth: z
                              .object({
                                password: z
                                  .string()
                                  .meta({ description: 'Password for authentication' }),
                                username: z
                                  .string()
                                  .meta({ description: 'Username for authentication' }),
                              })
                              .meta({ description: 'Authentication credentials' }),
                            auth_id: z
                              .string()
                              .meta({
                                description: 'Unique identifier for the join auth resource',
                              }),
                            intent: z
                              .string()
                              .meta({
                                description:
                                  "Desired state of the resource, e.g., 'present' or 'removed'",
                              }),
                            linked_to_cluster: z
                              .string()
                              .meta({
                                description:
                                  'Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed',
                              }),
                            resource_type: z.string().meta({ description: 'ceph.smb.join.auth' }),
                          })
                          .meta({ description: 'Resource' }),
                        state: z
                          .string()
                          .meta({
                            description:
                              "The current state of the resource,                        e.g., 'created', 'updated', 'deleted'",
                          }),
                        success: z
                          .boolean()
                          .meta({ description: 'Indicates if the operation was successful' }),
                      }),
                    )
                    .meta({ description: 'List of operation results' }),
                  success: z
                    .boolean()
                    .meta({ description: 'Indicates if the overall operation was successful' }),
                }),
              ),
            },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('json', z.object({ join_auth: z.string() })),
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
                z.object({
                  auth: z
                    .object({
                      password: z.string().meta({ description: 'Password for authentication' }),
                      username: z.string().meta({ description: 'Username for authentication' }),
                    })
                    .meta({ description: 'Authentication credentials' }),
                  auth_id: z
                    .string()
                    .meta({ description: 'Unique identifier for the join auth resource' }),
                  intent: z
                    .string()
                    .meta({
                      description: "Desired state of the resource, e.g., 'present' or 'removed'",
                    }),
                  linked_to_cluster: z
                    .string()
                    .meta({
                      description:
                        'Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed',
                    }),
                  resource_type: z.string().meta({ description: 'ceph.smb.join.auth' }),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                z.object({
                  auth: z
                    .object({
                      password: z.string().meta({ description: 'Password for authentication' }),
                      username: z.string().meta({ description: 'Username for authentication' }),
                    })
                    .meta({ description: 'Authentication credentials' }),
                  auth_id: z
                    .string()
                    .meta({ description: 'Unique identifier for the join auth resource' }),
                  intent: z
                    .string()
                    .meta({
                      description: "Desired state of the resource, e.g., 'present' or 'removed'",
                    }),
                  linked_to_cluster: z
                    .string()
                    .meta({
                      description:
                        'Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed',
                    }),
                  resource_type: z.string().meta({ description: 'ceph.smb.join.auth' }),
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
    validator('param', z.object({ auth_id: z.string() })),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ auth_id: z.string() })),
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
                z.object({
                  browseable: z
                    .boolean()
                    .meta({ description: 'Indicates if the share is browseable' }),
                  cephfs: z
                    .object({
                      path: z.string().meta({ description: 'Path within the CephFS file system' }),
                      provider: z
                        .string()
                        .meta({ description: "Provider of the CephFS share, e.g., 'samba-vfs'" }),
                      subvolume: z
                        .string()
                        .meta({ description: 'Subvolume within the CephFS file system' }),
                      subvolumegroup: z
                        .string()
                        .meta({ description: 'Subvolume Group in CephFS file system' }),
                      volume: z.string().meta({ description: 'Name of the CephFS file system' }),
                    })
                    .meta({ description: 'Configuration for the CephFS share' }),
                  cluster_id: z.string().meta({ description: 'Unique identifier for the cluster' }),
                  intent: z
                    .string()
                    .meta({
                      description: "Desired state of the resource, e.g., 'present' or 'removed'",
                    }),
                  name: z.string().meta({ description: 'Name of the share' }),
                  read_bw_limit: z
                    .int()
                    .meta({ description: 'QoS: max read bandwidth B/s (0=disabled)' }),
                  read_delay_max: z
                    .int()
                    .meta({ description: 'QoS: max read delay in seconds (0-300)' }),
                  read_iops_limit: z.int().meta({ description: 'QoS: max read IOPS (0=disabled)' }),
                  readonly: z
                    .boolean()
                    .meta({ description: 'Indicates if the share is read-only' }),
                  resource_type: z.string().meta({ description: 'ceph.smb.share' }),
                  share_id: z.string().meta({ description: 'Unique identifier for the share' }),
                  write_bw_limit: z
                    .int()
                    .meta({ description: 'QoS: max write bandwidth B/s (0=disabled)' }),
                  write_delay_max: z
                    .int()
                    .meta({ description: 'QoS: max write delay in seconds (0-300)' }),
                  write_iops_limit: z
                    .int()
                    .meta({ description: 'QoS: max write IOPS (0=disabled)' }),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                z.object({
                  browseable: z
                    .boolean()
                    .meta({ description: 'Indicates if the share is browseable' }),
                  cephfs: z
                    .object({
                      path: z.string().meta({ description: 'Path within the CephFS file system' }),
                      provider: z
                        .string()
                        .meta({ description: "Provider of the CephFS share, e.g., 'samba-vfs'" }),
                      subvolume: z
                        .string()
                        .meta({ description: 'Subvolume within the CephFS file system' }),
                      subvolumegroup: z
                        .string()
                        .meta({ description: 'Subvolume Group in CephFS file system' }),
                      volume: z.string().meta({ description: 'Name of the CephFS file system' }),
                    })
                    .meta({ description: 'Configuration for the CephFS share' }),
                  cluster_id: z.string().meta({ description: 'Unique identifier for the cluster' }),
                  intent: z
                    .string()
                    .meta({
                      description: "Desired state of the resource, e.g., 'present' or 'removed'",
                    }),
                  name: z.string().meta({ description: 'Name of the share' }),
                  read_bw_limit: z
                    .int()
                    .meta({ description: 'QoS: max read bandwidth B/s (0=disabled)' }),
                  read_delay_max: z
                    .int()
                    .meta({ description: 'QoS: max read delay in seconds (0-300)' }),
                  read_iops_limit: z.int().meta({ description: 'QoS: max read IOPS (0=disabled)' }),
                  readonly: z
                    .boolean()
                    .meta({ description: 'Indicates if the share is read-only' }),
                  resource_type: z.string().meta({ description: 'ceph.smb.share' }),
                  share_id: z.string().meta({ description: 'Unique identifier for the share' }),
                  write_bw_limit: z
                    .int()
                    .meta({ description: 'QoS: max write bandwidth B/s (0=disabled)' }),
                  write_delay_max: z
                    .int()
                    .meta({ description: 'QoS: max write delay in seconds (0-300)' }),
                  write_iops_limit: z
                    .int()
                    .meta({ description: 'QoS: max write IOPS (0=disabled)' }),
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
    validator('query', z.object({ cluster_id: z.string().exactOptional() })),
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
                z.object({
                  results: z
                    .array(
                      z.object({
                        resource: z
                          .object({
                            browseable: z
                              .boolean()
                              .meta({ description: 'Indicates if the share is browseable' }),
                            cephfs: z
                              .object({
                                path: z
                                  .string()
                                  .meta({ description: 'Path within the CephFS file system' }),
                                provider: z
                                  .string()
                                  .meta({
                                    description: "Provider of the CephFS share, e.g., 'samba-vfs'",
                                  }),
                                subvolume: z
                                  .string()
                                  .meta({ description: 'Subvolume within the CephFS file system' }),
                                subvolumegroup: z
                                  .string()
                                  .meta({ description: 'Subvolume Group in CephFS file system' }),
                                volume: z
                                  .string()
                                  .meta({ description: 'Name of the CephFS file system' }),
                              })
                              .meta({ description: 'Configuration for the CephFS share' }),
                            cluster_id: z
                              .string()
                              .meta({ description: 'Unique identifier for the cluster' }),
                            intent: z
                              .string()
                              .meta({
                                description:
                                  "Desired state of the resource, e.g., 'present' or 'removed'",
                              }),
                            name: z.string().meta({ description: 'Name of the share' }),
                            read_bw_limit: z
                              .int()
                              .meta({ description: 'QoS: max read bandwidth B/s (0=disabled)' }),
                            read_delay_max: z
                              .int()
                              .meta({ description: 'QoS: max read delay in seconds (0-300)' }),
                            read_iops_limit: z
                              .int()
                              .meta({ description: 'QoS: max read IOPS (0=disabled)' }),
                            readonly: z
                              .boolean()
                              .meta({ description: 'Indicates if the share is read-only' }),
                            resource_type: z.string().meta({ description: 'ceph.smb.share' }),
                            share_id: z
                              .string()
                              .meta({ description: 'Unique identifier for the share' }),
                            write_bw_limit: z
                              .int()
                              .meta({ description: 'QoS: max write bandwidth B/s (0=disabled)' }),
                            write_delay_max: z
                              .int()
                              .meta({ description: 'QoS: max write delay in seconds (0-300)' }),
                            write_iops_limit: z
                              .int()
                              .meta({ description: 'QoS: max write IOPS (0=disabled)' }),
                          })
                          .meta({ description: 'Resource' }),
                        state: z
                          .string()
                          .meta({
                            description:
                              "The current state of the resource,                        e.g., 'created', 'updated', 'deleted'",
                          }),
                        success: z
                          .boolean()
                          .meta({ description: 'Indicates if the operation was successful' }),
                      }),
                    )
                    .meta({ description: 'List of operation results' }),
                  success: z
                    .boolean()
                    .meta({ description: 'Indicates if the overall operation was successful' }),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                z.object({
                  results: z
                    .array(
                      z.object({
                        resource: z
                          .object({
                            browseable: z
                              .boolean()
                              .meta({ description: 'Indicates if the share is browseable' }),
                            cephfs: z
                              .object({
                                path: z
                                  .string()
                                  .meta({ description: 'Path within the CephFS file system' }),
                                provider: z
                                  .string()
                                  .meta({
                                    description: "Provider of the CephFS share, e.g., 'samba-vfs'",
                                  }),
                                subvolume: z
                                  .string()
                                  .meta({ description: 'Subvolume within the CephFS file system' }),
                                subvolumegroup: z
                                  .string()
                                  .meta({ description: 'Subvolume Group in CephFS file system' }),
                                volume: z
                                  .string()
                                  .meta({ description: 'Name of the CephFS file system' }),
                              })
                              .meta({ description: 'Configuration for the CephFS share' }),
                            cluster_id: z
                              .string()
                              .meta({ description: 'Unique identifier for the cluster' }),
                            intent: z
                              .string()
                              .meta({
                                description:
                                  "Desired state of the resource, e.g., 'present' or 'removed'",
                              }),
                            name: z.string().meta({ description: 'Name of the share' }),
                            read_bw_limit: z
                              .int()
                              .meta({ description: 'QoS: max read bandwidth B/s (0=disabled)' }),
                            read_delay_max: z
                              .int()
                              .meta({ description: 'QoS: max read delay in seconds (0-300)' }),
                            read_iops_limit: z
                              .int()
                              .meta({ description: 'QoS: max read IOPS (0=disabled)' }),
                            readonly: z
                              .boolean()
                              .meta({ description: 'Indicates if the share is read-only' }),
                            resource_type: z.string().meta({ description: 'ceph.smb.share' }),
                            share_id: z
                              .string()
                              .meta({ description: 'Unique identifier for the share' }),
                            write_bw_limit: z
                              .int()
                              .meta({ description: 'QoS: max write bandwidth B/s (0=disabled)' }),
                            write_delay_max: z
                              .int()
                              .meta({ description: 'QoS: max write delay in seconds (0-300)' }),
                            write_iops_limit: z
                              .int()
                              .meta({ description: 'QoS: max write IOPS (0=disabled)' }),
                          })
                          .meta({ description: 'Resource' }),
                        state: z
                          .string()
                          .meta({
                            description:
                              "The current state of the resource,                        e.g., 'created', 'updated', 'deleted'",
                          }),
                        success: z
                          .boolean()
                          .meta({ description: 'Indicates if the operation was successful' }),
                      }),
                    )
                    .meta({ description: 'List of operation results' }),
                  success: z
                    .boolean()
                    .meta({ description: 'Indicates if the overall operation was successful' }),
                }),
              ),
            },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator(
      'json',
      z.object({ share_resource: z.string().meta({ description: 'share_resource' }) }),
    ),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        cluster_id: z.string().meta({ description: 'Unique identifier for the cluster' }),
        read_bw_limit: z
          .int()
          .meta({ description: 'Max read bandwidth B/s (0=disabled)' })
          .exactOptional(),
        read_delay_max: z
          .int()
          .meta({ description: 'Max read delay in seconds (0-300)' })
          .exactOptional(),
        read_iops_limit: z
          .int()
          .meta({ description: 'Max read IOPS (0=disabled, 0-1000000)' })
          .exactOptional(),
        share_id: z.string().meta({ description: 'Unique identifier for the share' }),
        write_bw_limit: z
          .int()
          .meta({ description: 'Max write bandwidth B/s (0=disabled)' })
          .exactOptional(),
        write_delay_max: z
          .int()
          .meta({ description: 'Max write delay in seconds (0-300)' })
          .exactOptional(),
        write_iops_limit: z
          .int()
          .meta({ description: 'Max write IOPS (0=disabled, 0-1000000)' })
          .exactOptional(),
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
                z.object({
                  browseable: z
                    .boolean()
                    .meta({ description: 'Indicates if the share is browseable' }),
                  cephfs: z
                    .object({
                      path: z.string().meta({ description: 'Path within the CephFS file system' }),
                      provider: z
                        .string()
                        .meta({ description: "Provider of the CephFS share, e.g., 'samba-vfs'" }),
                      subvolume: z
                        .string()
                        .meta({ description: 'Subvolume within the CephFS file system' }),
                      subvolumegroup: z
                        .string()
                        .meta({ description: 'Subvolume Group in CephFS file system' }),
                      volume: z.string().meta({ description: 'Name of the CephFS file system' }),
                    })
                    .meta({ description: 'Configuration for the CephFS share' }),
                  cluster_id: z.string().meta({ description: 'Unique identifier for the cluster' }),
                  intent: z
                    .string()
                    .meta({
                      description: "Desired state of the resource, e.g., 'present' or 'removed'",
                    }),
                  name: z.string().meta({ description: 'Name of the share' }),
                  read_bw_limit: z
                    .int()
                    .meta({ description: 'QoS: max read bandwidth B/s (0=disabled)' }),
                  read_delay_max: z
                    .int()
                    .meta({ description: 'QoS: max read delay in seconds (0-300)' }),
                  read_iops_limit: z.int().meta({ description: 'QoS: max read IOPS (0=disabled)' }),
                  readonly: z
                    .boolean()
                    .meta({ description: 'Indicates if the share is read-only' }),
                  resource_type: z.string().meta({ description: 'ceph.smb.share' }),
                  share_id: z.string().meta({ description: 'Unique identifier for the share' }),
                  write_bw_limit: z
                    .int()
                    .meta({ description: 'QoS: max write bandwidth B/s (0=disabled)' }),
                  write_delay_max: z
                    .int()
                    .meta({ description: 'QoS: max write delay in seconds (0-300)' }),
                  write_iops_limit: z
                    .int()
                    .meta({ description: 'QoS: max write IOPS (0=disabled)' }),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                z.object({
                  browseable: z
                    .boolean()
                    .meta({ description: 'Indicates if the share is browseable' }),
                  cephfs: z
                    .object({
                      path: z.string().meta({ description: 'Path within the CephFS file system' }),
                      provider: z
                        .string()
                        .meta({ description: "Provider of the CephFS share, e.g., 'samba-vfs'" }),
                      subvolume: z
                        .string()
                        .meta({ description: 'Subvolume within the CephFS file system' }),
                      subvolumegroup: z
                        .string()
                        .meta({ description: 'Subvolume Group in CephFS file system' }),
                      volume: z.string().meta({ description: 'Name of the CephFS file system' }),
                    })
                    .meta({ description: 'Configuration for the CephFS share' }),
                  cluster_id: z.string().meta({ description: 'Unique identifier for the cluster' }),
                  intent: z
                    .string()
                    .meta({
                      description: "Desired state of the resource, e.g., 'present' or 'removed'",
                    }),
                  name: z.string().meta({ description: 'Name of the share' }),
                  read_bw_limit: z
                    .int()
                    .meta({ description: 'QoS: max read bandwidth B/s (0=disabled)' }),
                  read_delay_max: z
                    .int()
                    .meta({ description: 'QoS: max read delay in seconds (0-300)' }),
                  read_iops_limit: z.int().meta({ description: 'QoS: max read IOPS (0=disabled)' }),
                  readonly: z
                    .boolean()
                    .meta({ description: 'Indicates if the share is read-only' }),
                  resource_type: z.string().meta({ description: 'ceph.smb.share' }),
                  share_id: z.string().meta({ description: 'Unique identifier for the share' }),
                  write_bw_limit: z
                    .int()
                    .meta({ description: 'QoS: max write bandwidth B/s (0=disabled)' }),
                  write_delay_max: z
                    .int()
                    .meta({ description: 'QoS: max write delay in seconds (0-300)' }),
                  write_iops_limit: z
                    .int()
                    .meta({ description: 'QoS: max write IOPS (0=disabled)' }),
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
    validator('param', z.object({ cluster_id: z.string(), share_id: z.string() })),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ cluster_id: z.string(), share_id: z.string() })),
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
                z.array(
                  z.object({
                    intent: z
                      .string()
                      .meta({
                        description: "Desired state of the resource, e.g., 'present' or 'removed'",
                      })
                      .exactOptional(),
                    linked_to_cluster: z
                      .string()
                      .meta({
                        description:
                          'Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed',
                      })
                      .exactOptional(),
                    resource_type: z
                      .string()
                      .meta({ description: 'ceph.smb.usersgroups' })
                      .exactOptional(),
                    users_groups_id: z
                      .string()
                      .meta({ description: 'A short string identifying the usersgroups resource' })
                      .exactOptional(),
                    values: z
                      .object({
                        groups: z
                          .array(
                            z.object({
                              name: z.string().meta({ description: 'The name of the group' }),
                            }),
                          )
                          .meta({ description: 'List of group objects, each containing a name' }),
                        users: z
                          .array(
                            z.object({
                              name: z.string().meta({ description: 'The user name' }),
                              password: z
                                .string()
                                .meta({ description: 'The password for the user' }),
                            }),
                          )
                          .meta({
                            description:
                              'List of user objects, each containing a name and password',
                          }),
                      })
                      .meta({
                        description: 'Required object containing users and groups information',
                      })
                      .exactOptional(),
                  }),
                ),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                z.array(
                  z.object({
                    intent: z
                      .string()
                      .meta({
                        description: "Desired state of the resource, e.g., 'present' or 'removed'",
                      })
                      .exactOptional(),
                    linked_to_cluster: z
                      .string()
                      .meta({
                        description:
                          'Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed',
                      })
                      .exactOptional(),
                    resource_type: z
                      .string()
                      .meta({ description: 'ceph.smb.usersgroups' })
                      .exactOptional(),
                    users_groups_id: z
                      .string()
                      .meta({ description: 'A short string identifying the usersgroups resource' })
                      .exactOptional(),
                    values: z
                      .object({
                        groups: z
                          .array(
                            z.object({
                              name: z.string().meta({ description: 'The name of the group' }),
                            }),
                          )
                          .meta({ description: 'List of group objects, each containing a name' }),
                        users: z
                          .array(
                            z.object({
                              name: z.string().meta({ description: 'The user name' }),
                              password: z
                                .string()
                                .meta({ description: 'The password for the user' }),
                            }),
                          )
                          .meta({
                            description:
                              'List of user objects, each containing a name and password',
                          }),
                      })
                      .meta({
                        description: 'Required object containing users and groups information',
                      })
                      .exactOptional(),
                  }),
                ),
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
                z.object({
                  results: z
                    .array(
                      z.object({
                        resource: z
                          .object({
                            results: z
                              .array(
                                z.object({
                                  resource: z
                                    .object({
                                      auth: z
                                        .object({
                                          password: z
                                            .string()
                                            .meta({ description: 'Password for authentication' }),
                                          username: z
                                            .string()
                                            .meta({ description: 'Username for authentication' }),
                                        })
                                        .meta({ description: 'Authentication credentials' }),
                                      auth_id: z
                                        .string()
                                        .meta({
                                          description:
                                            'Unique identifier for the join auth resource',
                                        }),
                                      intent: z
                                        .string()
                                        .meta({
                                          description:
                                            "Desired state of the resource, e.g., 'present' or 'removed'",
                                        }),
                                      linked_to_cluster: z
                                        .string()
                                        .meta({
                                          description:
                                            'Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed',
                                        }),
                                      resource_type: z
                                        .string()
                                        .meta({ description: 'ceph.smb.join.auth' }),
                                    })
                                    .meta({ description: 'Resource' }),
                                  state: z
                                    .string()
                                    .meta({
                                      description:
                                        "The current state of the resource,                        e.g., 'created', 'updated', 'deleted'",
                                    }),
                                  success: z
                                    .boolean()
                                    .meta({
                                      description: 'Indicates if the operation was successful',
                                    }),
                                }),
                              )
                              .meta({ description: 'List of operation results' }),
                            success: z
                              .boolean()
                              .meta({
                                description: 'Indicates if the overall operation was successful',
                              }),
                          })
                          .meta({ description: 'Resource' }),
                        state: z
                          .string()
                          .meta({
                            description:
                              "The current state of the resource,                        e.g., 'created', 'updated', 'deleted'",
                          }),
                        success: z
                          .boolean()
                          .meta({ description: 'Indicates if the operation was successful' }),
                      }),
                    )
                    .meta({ description: 'List of operation results' }),
                  success: z
                    .boolean()
                    .meta({ description: 'Indicates if the overall operation was successful' }),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                z.object({
                  results: z
                    .array(
                      z.object({
                        resource: z
                          .object({
                            results: z
                              .array(
                                z.object({
                                  resource: z
                                    .object({
                                      auth: z
                                        .object({
                                          password: z
                                            .string()
                                            .meta({ description: 'Password for authentication' }),
                                          username: z
                                            .string()
                                            .meta({ description: 'Username for authentication' }),
                                        })
                                        .meta({ description: 'Authentication credentials' }),
                                      auth_id: z
                                        .string()
                                        .meta({
                                          description:
                                            'Unique identifier for the join auth resource',
                                        }),
                                      intent: z
                                        .string()
                                        .meta({
                                          description:
                                            "Desired state of the resource, e.g., 'present' or 'removed'",
                                        }),
                                      linked_to_cluster: z
                                        .string()
                                        .meta({
                                          description:
                                            'Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed',
                                        }),
                                      resource_type: z
                                        .string()
                                        .meta({ description: 'ceph.smb.join.auth' }),
                                    })
                                    .meta({ description: 'Resource' }),
                                  state: z
                                    .string()
                                    .meta({
                                      description:
                                        "The current state of the resource,                        e.g., 'created', 'updated', 'deleted'",
                                    }),
                                  success: z
                                    .boolean()
                                    .meta({
                                      description: 'Indicates if the operation was successful',
                                    }),
                                }),
                              )
                              .meta({ description: 'List of operation results' }),
                            success: z
                              .boolean()
                              .meta({
                                description: 'Indicates if the overall operation was successful',
                              }),
                          })
                          .meta({ description: 'Resource' }),
                        state: z
                          .string()
                          .meta({
                            description:
                              "The current state of the resource,                        e.g., 'created', 'updated', 'deleted'",
                          }),
                        success: z
                          .boolean()
                          .meta({ description: 'Indicates if the operation was successful' }),
                      }),
                    )
                    .meta({ description: 'List of operation results' }),
                  success: z
                    .boolean()
                    .meta({ description: 'Indicates if the overall operation was successful' }),
                }),
              ),
            },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('json', z.object({ usersgroups: z.string() })),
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
                z.object({
                  intent: z
                    .string()
                    .meta({
                      description: "Desired state of the resource, e.g., 'present' or 'removed'",
                    }),
                  linked_to_cluster: z
                    .string()
                    .meta({
                      description:
                        'Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed',
                    }),
                  resource_type: z.string().meta({ description: 'ceph.smb.usersgroups' }),
                  users_groups_id: z
                    .string()
                    .meta({ description: 'A short string identifying the usersgroups resource' }),
                  values: z
                    .object({
                      groups: z
                        .array(
                          z.object({
                            name: z.string().meta({ description: 'The name of the group' }),
                          }),
                        )
                        .meta({ description: 'List of group objects, each containing a name' }),
                      users: z
                        .array(
                          z.object({
                            name: z.string().meta({ description: 'The user name' }),
                            password: z.string().meta({ description: 'The password for the user' }),
                          }),
                        )
                        .meta({
                          description: 'List of user objects, each containing a name and password',
                        }),
                    })
                    .meta({
                      description: 'Required object containing users and groups information',
                    }),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                z.object({
                  intent: z
                    .string()
                    .meta({
                      description: "Desired state of the resource, e.g., 'present' or 'removed'",
                    }),
                  linked_to_cluster: z
                    .string()
                    .meta({
                      description:
                        'Optional string containing a cluster ID.     If set, the resource is linked to the cluster and will be automatically removed     when the cluster is removed',
                    }),
                  resource_type: z.string().meta({ description: 'ceph.smb.usersgroups' }),
                  users_groups_id: z
                    .string()
                    .meta({ description: 'A short string identifying the usersgroups resource' }),
                  values: z
                    .object({
                      groups: z
                        .array(
                          z.object({
                            name: z.string().meta({ description: 'The name of the group' }),
                          }),
                        )
                        .meta({ description: 'List of group objects, each containing a name' }),
                      users: z
                        .array(
                          z.object({
                            name: z.string().meta({ description: 'The user name' }),
                            password: z.string().meta({ description: 'The password for the user' }),
                          }),
                        )
                        .meta({
                          description: 'List of user objects, each containing a name and password',
                        }),
                    })
                    .meta({
                      description: 'Required object containing users and groups information',
                    }),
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
    validator('param', z.object({ users_groups_id: z.string() })),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ users_groups_id: z.string() })),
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
                z.object({
                  executing_tasks: z.array(z.string()).meta({ description: '' }),
                  finished_tasks: z
                    .array(
                      z.object({
                        begin_time: z.string().meta({ description: '' }),
                        duration: z.int().meta({ description: '' }),
                        end_time: z.string().meta({ description: '' }),
                        exception: z.string().meta({ description: '' }),
                        metadata: z
                          .object({ pool: z.int().meta({ description: '' }) })
                          .meta({ description: '' }),
                        name: z.string().meta({ description: '' }),
                        progress: z.int().meta({ description: '' }),
                        ret_value: z.string().meta({ description: '' }),
                        success: z.boolean().meta({ description: '' }),
                      }),
                    )
                    .meta({ description: '' }),
                  have_mon_connection: z.string().meta({ description: '' }),
                  health_status: z.string().meta({ description: '' }),
                  mgr_host: z.string().meta({ description: '' }),
                  mgr_id: z.string().meta({ description: '' }),
                  rbd_mirroring: z
                    .object({
                      errors: z.int().meta({ description: '' }),
                      warnings: z.int().meta({ description: '' }),
                    })
                    .meta({ description: '' }),
                  version: z.string().meta({ description: '' }),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                z.object({
                  executing_tasks: z.array(z.string()).meta({ description: '' }),
                  finished_tasks: z
                    .array(
                      z.object({
                        begin_time: z.string().meta({ description: '' }),
                        duration: z.int().meta({ description: '' }),
                        end_time: z.string().meta({ description: '' }),
                        exception: z.string().meta({ description: '' }),
                        metadata: z
                          .object({ pool: z.int().meta({ description: '' }) })
                          .meta({ description: '' }),
                        name: z.string().meta({ description: '' }),
                        progress: z.int().meta({ description: '' }),
                        ret_value: z.string().meta({ description: '' }),
                        success: z.boolean().meta({ description: '' }),
                      }),
                    )
                    .meta({ description: '' }),
                  have_mon_connection: z.string().meta({ description: '' }),
                  health_status: z.string().meta({ description: '' }),
                  mgr_host: z.string().meta({ description: '' }),
                  mgr_id: z.string().meta({ description: '' }),
                  rbd_mirroring: z
                    .object({
                      errors: z.int().meta({ description: '' }),
                      warnings: z.int().meta({ description: '' }),
                    })
                    .meta({ description: '' }),
                  version: z.string().meta({ description: '' }),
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
                z.object({
                  executing_tasks: z.string().meta({ description: 'ongoing executing tasks' }),
                  finished_tasks: z
                    .array(
                      z.object({
                        begin_time: z.string().meta({ description: 'Task begin time' }),
                        duration: z.int().meta({ description: '' }),
                        end_time: z.string().meta({ description: 'Task end time' }),
                        exception: z.boolean().meta({ description: '' }),
                        metadata: z
                          .object({ pool: z.int().meta({ description: '' }) })
                          .meta({ description: '' }),
                        name: z.string().meta({ description: 'finished tasks name' }),
                        progress: z.int().meta({ description: 'Progress of tasks' }),
                        ret_value: z.boolean().meta({ description: '' }),
                        success: z.boolean().meta({ description: '' }),
                      }),
                    )
                    .meta({ description: '' }),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                z.object({
                  executing_tasks: z.string().meta({ description: 'ongoing executing tasks' }),
                  finished_tasks: z
                    .array(
                      z.object({
                        begin_time: z.string().meta({ description: 'Task begin time' }),
                        duration: z.int().meta({ description: '' }),
                        end_time: z.string().meta({ description: 'Task end time' }),
                        exception: z.boolean().meta({ description: '' }),
                        metadata: z
                          .object({ pool: z.int().meta({ description: '' }) })
                          .meta({ description: '' }),
                        name: z.string().meta({ description: 'finished tasks name' }),
                        progress: z.int().meta({ description: 'Progress of tasks' }),
                        ret_value: z.boolean().meta({ description: '' }),
                        success: z.boolean().meta({ description: '' }),
                      }),
                    )
                    .meta({ description: '' }),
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
    validator('query', z.object({ name: z.string().exactOptional() })),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator(
      'json',
      z.object({
        enable: z.boolean().default(true).exactOptional(),
        license_name: z.string().exactOptional(),
      }),
    ),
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
                z.object({
                  device_report: z.string().meta({ description: '' }),
                  report: z
                    .object({
                      balancer: z
                        .object({
                          active: z.boolean().meta({ description: '' }),
                          mode: z.string().meta({ description: '' }),
                        })
                        .meta({ description: '' }),
                      channels: z.array(z.string()).meta({ description: '' }),
                      channels_available: z.array(z.string()).meta({ description: '' }),
                      config: z
                        .object({
                          active_changed: z.array(z.string()).meta({ description: '' }),
                          cluster_changed: z.array(z.string()).meta({ description: '' }),
                        })
                        .meta({ description: '' }),
                      crashes: z.array(z.int()).meta({ description: '' }),
                      created: z.string().meta({ description: '' }),
                      crush: z
                        .object({
                          bucket_algs: z
                            .object({ straw2: z.int().meta({ description: '' }) })
                            .meta({ description: '' }),
                          bucket_sizes: z
                            .object({
                              '1': z.int().meta({ description: '' }),
                              '3': z.int().meta({ description: '' }),
                            })
                            .meta({ description: '' }),
                          bucket_types: z
                            .object({
                              '1': z.int().meta({ description: '' }),
                              '11': z.int().meta({ description: '' }),
                            })
                            .meta({ description: '' }),
                          compat_weight_set: z.boolean().meta({ description: '' }),
                          device_classes: z.array(z.int()).meta({ description: '' }),
                          num_buckets: z.int().meta({ description: '' }),
                          num_devices: z.int().meta({ description: '' }),
                          num_rules: z.int().meta({ description: '' }),
                          num_types: z.int().meta({ description: '' }),
                          num_weight_sets: z.int().meta({ description: '' }),
                          tunables: z
                            .object({
                              allowed_bucket_algs: z.int().meta({ description: '' }),
                              choose_local_fallback_tries: z.int().meta({ description: '' }),
                              choose_local_tries: z.int().meta({ description: '' }),
                              choose_total_tries: z.int().meta({ description: '' }),
                              chooseleaf_descend_once: z.int().meta({ description: '' }),
                              chooseleaf_stable: z.int().meta({ description: '' }),
                              chooseleaf_vary_r: z.int().meta({ description: '' }),
                              has_v2_rules: z.int().meta({ description: '' }),
                              has_v3_rules: z.int().meta({ description: '' }),
                              has_v4_buckets: z.int().meta({ description: '' }),
                              has_v5_rules: z.int().meta({ description: '' }),
                              legacy_tunables: z.int().meta({ description: '' }),
                              minimum_required_version: z.string().meta({ description: '' }),
                              optimal_tunables: z.int().meta({ description: '' }),
                              profile: z.string().meta({ description: '' }),
                              require_feature_tunables: z.int().meta({ description: '' }),
                              require_feature_tunables2: z.int().meta({ description: '' }),
                              require_feature_tunables3: z.int().meta({ description: '' }),
                              require_feature_tunables5: z.int().meta({ description: '' }),
                              straw_calc_version: z.int().meta({ description: '' }),
                            })
                            .meta({ description: '' }),
                        })
                        .meta({ description: '' }),
                      fs: z
                        .object({
                          count: z.int().meta({ description: '' }),
                          feature_flags: z
                            .object({
                              enable_multiple: z.boolean().meta({ description: '' }),
                              ever_enabled_multiple: z.boolean().meta({ description: '' }),
                            })
                            .meta({ description: '' }),
                          filesystems: z.array(z.int()).meta({ description: '' }),
                          num_standby_mds: z.int().meta({ description: '' }),
                          total_num_mds: z.int().meta({ description: '' }),
                        })
                        .meta({ description: '' }),
                      hosts: z
                        .object({
                          num: z.int().meta({ description: '' }),
                          num_with_mds: z.int().meta({ description: '' }),
                          num_with_mgr: z.int().meta({ description: '' }),
                          num_with_mon: z.int().meta({ description: '' }),
                          num_with_osd: z.int().meta({ description: '' }),
                        })
                        .meta({ description: '' }),
                      leaderboard: z.boolean().meta({ description: '' }),
                      license: z.string().meta({ description: '' }),
                      metadata: z
                        .object({
                          mon: z
                            .object({
                              arch: z
                                .object({ x86_64: z.int().meta({ description: '' }) })
                                .meta({ description: '' }),
                              ceph_version: z
                                .object({
                                  'ceph version 16.0.0-3151-gf202994fcf': z
                                    .int()
                                    .meta({ description: '' }),
                                })
                                .meta({ description: '' }),
                              cpu: z
                                .object({
                                  'Intel(R) Core(TM) i7-8665U CPU @ 1.90GHz': z
                                    .int()
                                    .meta({ description: '' }),
                                })
                                .meta({ description: '' }),
                              distro: z
                                .object({ centos: z.int().meta({ description: '' }) })
                                .meta({ description: '' }),
                              distro_description: z
                                .object({
                                  'CentOS Linux 8 (Core)': z.int().meta({ description: '' }),
                                })
                                .meta({ description: '' }),
                              kernel_description: z
                                .object({
                                  '#1 SMP Wed Jul 1 19:53:01 UTC 2020': z
                                    .int()
                                    .meta({ description: '' }),
                                })
                                .meta({ description: '' }),
                              kernel_version: z
                                .object({
                                  '5.7.7-200.fc32.x86_64': z.int().meta({ description: '' }),
                                })
                                .meta({ description: '' }),
                              os: z
                                .object({ Linux: z.int().meta({ description: '' }) })
                                .meta({ description: '' }),
                            })
                            .meta({ description: '' }),
                          osd: z
                            .object({
                              arch: z
                                .object({ x86_64: z.int().meta({ description: '' }) })
                                .meta({ description: '' }),
                              ceph_version: z
                                .object({
                                  'ceph version 16.0.0-3151-gf202994fcf': z
                                    .int()
                                    .meta({ description: '' }),
                                })
                                .meta({ description: '' }),
                              cpu: z
                                .object({
                                  'Intel(R) Core(TM) i7-8665U CPU @ 1.90GHz': z
                                    .int()
                                    .meta({ description: '' }),
                                })
                                .meta({ description: '' }),
                              distro: z
                                .object({ centos: z.int().meta({ description: '' }) })
                                .meta({ description: '' }),
                              distro_description: z
                                .object({
                                  'CentOS Linux 8 (Core)': z.int().meta({ description: '' }),
                                })
                                .meta({ description: '' }),
                              kernel_description: z
                                .object({
                                  '#1 SMP Wed Jul 1 19:53:01 UTC 2020': z
                                    .int()
                                    .meta({ description: '' }),
                                })
                                .meta({ description: '' }),
                              kernel_version: z
                                .object({
                                  '5.7.7-200.fc32.x86_64': z.int().meta({ description: '' }),
                                })
                                .meta({ description: '' }),
                              os: z
                                .object({ Linux: z.int().meta({ description: '' }) })
                                .meta({ description: '' }),
                              osd_objectstore: z
                                .object({ bluestore: z.int().meta({ description: '' }) })
                                .meta({ description: '' }),
                              rotational: z
                                .object({ '1': z.int().meta({ description: '' }) })
                                .meta({ description: '' }),
                            })
                            .meta({ description: '' }),
                        })
                        .meta({ description: '' }),
                      mon: z
                        .object({
                          count: z.int().meta({ description: '' }),
                          features: z
                            .object({
                              optional: z.array(z.int()).meta({ description: '' }),
                              persistent: z.array(z.string()).meta({ description: '' }),
                            })
                            .meta({ description: '' }),
                          ipv4_addr_mons: z.int().meta({ description: '' }),
                          ipv6_addr_mons: z.int().meta({ description: '' }),
                          min_mon_release: z.int().meta({ description: '' }),
                          v1_addr_mons: z.int().meta({ description: '' }),
                          v2_addr_mons: z.int().meta({ description: '' }),
                        })
                        .meta({ description: '' }),
                      osd: z
                        .object({
                          cluster_network: z.boolean().meta({ description: '' }),
                          count: z.int().meta({ description: '' }),
                          require_min_compat_client: z.string().meta({ description: '' }),
                          require_osd_release: z.string().meta({ description: '' }),
                        })
                        .meta({ description: '' }),
                      pools: z
                        .array(
                          z.object({
                            cache_mode: z.string().meta({ description: '' }),
                            erasure_code_profile: z.string().meta({ description: '' }),
                            min_size: z.int().meta({ description: '' }),
                            pg_autoscale_mode: z.string().meta({ description: '' }),
                            pg_num: z.int().meta({ description: '' }),
                            pgp_num: z.int().meta({ description: '' }),
                            pool: z.int().meta({ description: '' }),
                            size: z.int().meta({ description: '' }),
                            target_max_bytes: z.int().meta({ description: '' }),
                            target_max_objects: z.int().meta({ description: '' }),
                            type: z.string().meta({ description: '' }),
                          }),
                        )
                        .meta({ description: '' }),
                      rbd: z
                        .object({
                          mirroring_by_pool: z.array(z.boolean()).meta({ description: '' }),
                          num_images_by_pool: z.array(z.int()).meta({ description: '' }),
                          num_pools: z.int().meta({ description: '' }),
                        })
                        .meta({ description: '' }),
                      report_id: z.string().meta({ description: '' }),
                      report_timestamp: z.string().meta({ description: '' }),
                      report_version: z.int().meta({ description: '' }),
                      rgw: z
                        .object({
                          count: z.int().meta({ description: '' }),
                          frontends: z.array(z.string()).meta({ description: '' }),
                          zonegroups: z.int().meta({ description: '' }),
                          zones: z.int().meta({ description: '' }),
                        })
                        .meta({ description: '' }),
                      services: z
                        .object({ rgw: z.int().meta({ description: '' }) })
                        .meta({ description: '' }),
                      usage: z
                        .object({
                          pg_num: z.int().meta({ description: '' }),
                          pools: z.int().meta({ description: '' }),
                          total_avail_bytes: z.int().meta({ description: '' }),
                          total_bytes: z.int().meta({ description: '' }),
                          total_used_bytes: z.int().meta({ description: '' }),
                        })
                        .meta({ description: '' }),
                    })
                    .meta({ description: '' }),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                z.object({
                  device_report: z.string().meta({ description: '' }),
                  report: z
                    .object({
                      balancer: z
                        .object({
                          active: z.boolean().meta({ description: '' }),
                          mode: z.string().meta({ description: '' }),
                        })
                        .meta({ description: '' }),
                      channels: z.array(z.string()).meta({ description: '' }),
                      channels_available: z.array(z.string()).meta({ description: '' }),
                      config: z
                        .object({
                          active_changed: z.array(z.string()).meta({ description: '' }),
                          cluster_changed: z.array(z.string()).meta({ description: '' }),
                        })
                        .meta({ description: '' }),
                      crashes: z.array(z.int()).meta({ description: '' }),
                      created: z.string().meta({ description: '' }),
                      crush: z
                        .object({
                          bucket_algs: z
                            .object({ straw2: z.int().meta({ description: '' }) })
                            .meta({ description: '' }),
                          bucket_sizes: z
                            .object({
                              '1': z.int().meta({ description: '' }),
                              '3': z.int().meta({ description: '' }),
                            })
                            .meta({ description: '' }),
                          bucket_types: z
                            .object({
                              '1': z.int().meta({ description: '' }),
                              '11': z.int().meta({ description: '' }),
                            })
                            .meta({ description: '' }),
                          compat_weight_set: z.boolean().meta({ description: '' }),
                          device_classes: z.array(z.int()).meta({ description: '' }),
                          num_buckets: z.int().meta({ description: '' }),
                          num_devices: z.int().meta({ description: '' }),
                          num_rules: z.int().meta({ description: '' }),
                          num_types: z.int().meta({ description: '' }),
                          num_weight_sets: z.int().meta({ description: '' }),
                          tunables: z
                            .object({
                              allowed_bucket_algs: z.int().meta({ description: '' }),
                              choose_local_fallback_tries: z.int().meta({ description: '' }),
                              choose_local_tries: z.int().meta({ description: '' }),
                              choose_total_tries: z.int().meta({ description: '' }),
                              chooseleaf_descend_once: z.int().meta({ description: '' }),
                              chooseleaf_stable: z.int().meta({ description: '' }),
                              chooseleaf_vary_r: z.int().meta({ description: '' }),
                              has_v2_rules: z.int().meta({ description: '' }),
                              has_v3_rules: z.int().meta({ description: '' }),
                              has_v4_buckets: z.int().meta({ description: '' }),
                              has_v5_rules: z.int().meta({ description: '' }),
                              legacy_tunables: z.int().meta({ description: '' }),
                              minimum_required_version: z.string().meta({ description: '' }),
                              optimal_tunables: z.int().meta({ description: '' }),
                              profile: z.string().meta({ description: '' }),
                              require_feature_tunables: z.int().meta({ description: '' }),
                              require_feature_tunables2: z.int().meta({ description: '' }),
                              require_feature_tunables3: z.int().meta({ description: '' }),
                              require_feature_tunables5: z.int().meta({ description: '' }),
                              straw_calc_version: z.int().meta({ description: '' }),
                            })
                            .meta({ description: '' }),
                        })
                        .meta({ description: '' }),
                      fs: z
                        .object({
                          count: z.int().meta({ description: '' }),
                          feature_flags: z
                            .object({
                              enable_multiple: z.boolean().meta({ description: '' }),
                              ever_enabled_multiple: z.boolean().meta({ description: '' }),
                            })
                            .meta({ description: '' }),
                          filesystems: z.array(z.int()).meta({ description: '' }),
                          num_standby_mds: z.int().meta({ description: '' }),
                          total_num_mds: z.int().meta({ description: '' }),
                        })
                        .meta({ description: '' }),
                      hosts: z
                        .object({
                          num: z.int().meta({ description: '' }),
                          num_with_mds: z.int().meta({ description: '' }),
                          num_with_mgr: z.int().meta({ description: '' }),
                          num_with_mon: z.int().meta({ description: '' }),
                          num_with_osd: z.int().meta({ description: '' }),
                        })
                        .meta({ description: '' }),
                      leaderboard: z.boolean().meta({ description: '' }),
                      license: z.string().meta({ description: '' }),
                      metadata: z
                        .object({
                          mon: z
                            .object({
                              arch: z
                                .object({ x86_64: z.int().meta({ description: '' }) })
                                .meta({ description: '' }),
                              ceph_version: z
                                .object({
                                  'ceph version 16.0.0-3151-gf202994fcf': z
                                    .int()
                                    .meta({ description: '' }),
                                })
                                .meta({ description: '' }),
                              cpu: z
                                .object({
                                  'Intel(R) Core(TM) i7-8665U CPU @ 1.90GHz': z
                                    .int()
                                    .meta({ description: '' }),
                                })
                                .meta({ description: '' }),
                              distro: z
                                .object({ centos: z.int().meta({ description: '' }) })
                                .meta({ description: '' }),
                              distro_description: z
                                .object({
                                  'CentOS Linux 8 (Core)': z.int().meta({ description: '' }),
                                })
                                .meta({ description: '' }),
                              kernel_description: z
                                .object({
                                  '#1 SMP Wed Jul 1 19:53:01 UTC 2020': z
                                    .int()
                                    .meta({ description: '' }),
                                })
                                .meta({ description: '' }),
                              kernel_version: z
                                .object({
                                  '5.7.7-200.fc32.x86_64': z.int().meta({ description: '' }),
                                })
                                .meta({ description: '' }),
                              os: z
                                .object({ Linux: z.int().meta({ description: '' }) })
                                .meta({ description: '' }),
                            })
                            .meta({ description: '' }),
                          osd: z
                            .object({
                              arch: z
                                .object({ x86_64: z.int().meta({ description: '' }) })
                                .meta({ description: '' }),
                              ceph_version: z
                                .object({
                                  'ceph version 16.0.0-3151-gf202994fcf': z
                                    .int()
                                    .meta({ description: '' }),
                                })
                                .meta({ description: '' }),
                              cpu: z
                                .object({
                                  'Intel(R) Core(TM) i7-8665U CPU @ 1.90GHz': z
                                    .int()
                                    .meta({ description: '' }),
                                })
                                .meta({ description: '' }),
                              distro: z
                                .object({ centos: z.int().meta({ description: '' }) })
                                .meta({ description: '' }),
                              distro_description: z
                                .object({
                                  'CentOS Linux 8 (Core)': z.int().meta({ description: '' }),
                                })
                                .meta({ description: '' }),
                              kernel_description: z
                                .object({
                                  '#1 SMP Wed Jul 1 19:53:01 UTC 2020': z
                                    .int()
                                    .meta({ description: '' }),
                                })
                                .meta({ description: '' }),
                              kernel_version: z
                                .object({
                                  '5.7.7-200.fc32.x86_64': z.int().meta({ description: '' }),
                                })
                                .meta({ description: '' }),
                              os: z
                                .object({ Linux: z.int().meta({ description: '' }) })
                                .meta({ description: '' }),
                              osd_objectstore: z
                                .object({ bluestore: z.int().meta({ description: '' }) })
                                .meta({ description: '' }),
                              rotational: z
                                .object({ '1': z.int().meta({ description: '' }) })
                                .meta({ description: '' }),
                            })
                            .meta({ description: '' }),
                        })
                        .meta({ description: '' }),
                      mon: z
                        .object({
                          count: z.int().meta({ description: '' }),
                          features: z
                            .object({
                              optional: z.array(z.int()).meta({ description: '' }),
                              persistent: z.array(z.string()).meta({ description: '' }),
                            })
                            .meta({ description: '' }),
                          ipv4_addr_mons: z.int().meta({ description: '' }),
                          ipv6_addr_mons: z.int().meta({ description: '' }),
                          min_mon_release: z.int().meta({ description: '' }),
                          v1_addr_mons: z.int().meta({ description: '' }),
                          v2_addr_mons: z.int().meta({ description: '' }),
                        })
                        .meta({ description: '' }),
                      osd: z
                        .object({
                          cluster_network: z.boolean().meta({ description: '' }),
                          count: z.int().meta({ description: '' }),
                          require_min_compat_client: z.string().meta({ description: '' }),
                          require_osd_release: z.string().meta({ description: '' }),
                        })
                        .meta({ description: '' }),
                      pools: z
                        .array(
                          z.object({
                            cache_mode: z.string().meta({ description: '' }),
                            erasure_code_profile: z.string().meta({ description: '' }),
                            min_size: z.int().meta({ description: '' }),
                            pg_autoscale_mode: z.string().meta({ description: '' }),
                            pg_num: z.int().meta({ description: '' }),
                            pgp_num: z.int().meta({ description: '' }),
                            pool: z.int().meta({ description: '' }),
                            size: z.int().meta({ description: '' }),
                            target_max_bytes: z.int().meta({ description: '' }),
                            target_max_objects: z.int().meta({ description: '' }),
                            type: z.string().meta({ description: '' }),
                          }),
                        )
                        .meta({ description: '' }),
                      rbd: z
                        .object({
                          mirroring_by_pool: z.array(z.boolean()).meta({ description: '' }),
                          num_images_by_pool: z.array(z.int()).meta({ description: '' }),
                          num_pools: z.int().meta({ description: '' }),
                        })
                        .meta({ description: '' }),
                      report_id: z.string().meta({ description: '' }),
                      report_timestamp: z.string().meta({ description: '' }),
                      report_version: z.int().meta({ description: '' }),
                      rgw: z
                        .object({
                          count: z.int().meta({ description: '' }),
                          frontends: z.array(z.string()).meta({ description: '' }),
                          zonegroups: z.int().meta({ description: '' }),
                          zones: z.int().meta({ description: '' }),
                        })
                        .meta({ description: '' }),
                      services: z
                        .object({ rgw: z.int().meta({ description: '' }) })
                        .meta({ description: '' }),
                      usage: z
                        .object({
                          pg_num: z.int().meta({ description: '' }),
                          pools: z.int().meta({ description: '' }),
                          total_avail_bytes: z.int().meta({ description: '' }),
                          total_bytes: z.int().meta({ description: '' }),
                          total_used_bytes: z.int().meta({ description: '' }),
                        })
                        .meta({ description: '' }),
                    })
                    .meta({ description: '' }),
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
                z.object({
                  email: z.string().meta({ description: 'User email address' }),
                  enabled: z.boolean().meta({ description: 'Is the user enabled?' }),
                  lastUpdate: z.int().meta({ description: 'Details last updated' }),
                  name: z.string().meta({ description: 'User Name' }),
                  pwdExpirationDate: z.string().meta({ description: 'Password Expiration date' }),
                  pwdUpdateRequired: z
                    .boolean()
                    .meta({ description: 'Is Password Update Required?' }),
                  roles: z.array(z.string()).meta({ description: 'User Roles' }),
                  username: z.string().meta({ description: 'Username of the user' }),
                }),
              ),
            },
            'application/vnd.ceph.api.v1.0+json': {
              schema: resolver(
                z.object({
                  email: z.string().meta({ description: 'User email address' }),
                  enabled: z.boolean().meta({ description: 'Is the user enabled?' }),
                  lastUpdate: z.int().meta({ description: 'Details last updated' }),
                  name: z.string().meta({ description: 'User Name' }),
                  pwdExpirationDate: z.string().meta({ description: 'Password Expiration date' }),
                  pwdUpdateRequired: z
                    .boolean()
                    .meta({ description: 'Is Password Update Required?' }),
                  roles: z.array(z.string()).meta({ description: 'User Roles' }),
                  username: z.string().meta({ description: 'Username of the user' }),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        email: z.string().exactOptional(),
        enabled: z.boolean().default(true).exactOptional(),
        name: z.string().exactOptional(),
        password: z.string().exactOptional(),
        pwdExpirationDate: z.string().exactOptional(),
        pwdUpdateRequired: z.boolean().default(true).exactOptional(),
        roles: z.string().exactOptional(),
        username: z.string().exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
      z.object({
        old_password: z.string().exactOptional(),
        password: z.string(),
        username: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/:username',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/user/:username',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource updated.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ username: z.string() })),
    validator(
      'json',
      z.object({
        email: z.string().exactOptional(),
        enabled: z.string().exactOptional(),
        name: z.string().exactOptional(),
        password: z.string().exactOptional(),
        pwdExpirationDate: z.string().exactOptional(),
        pwdUpdateRequired: z.boolean().default(false).exactOptional(),
        roles: z.string().exactOptional(),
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
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Operation is still executing. Please check the task queue.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/:username/change_password',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
          },
          description: 'Resource created.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/vnd.ceph.api.v1.0+json': { schema: resolver(z.object({})) },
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
    validator('param', z.object({ username: z.string() })),
    validator('json', z.object({ new_password: z.string(), old_password: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
