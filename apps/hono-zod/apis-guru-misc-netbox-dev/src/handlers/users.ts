import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  GroupSchema,
  WritableObjectPermissionSchema,
  WritableTokenSchema,
  WritableUserSchema,
} from '../components'

export const usersHandler = new Hono()
  .get('/users/config/', (c) => { throw new Error('Not implemented') })
  .get(
    '/users/groups/',
    sValidator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        q: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        name__empty: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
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
  .put('/users/groups/', sValidator('json', GroupSchema), (c) => { throw new Error('Not implemented') })
  .post('/users/groups/', sValidator('json', GroupSchema), (c) => { throw new Error('Not implemented') })
  .delete('/users/groups/', (c) => { throw new Error('Not implemented') })
  .patch('/users/groups/', sValidator('json', GroupSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/users/groups/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/groups/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', GroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/groups/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/groups/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', GroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/permissions/',
    sValidator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        enabled: z.string().exactOptional(),
        object_types: z.string().exactOptional(),
        description: z.string().exactOptional(),
        q: z.string().exactOptional(),
        user_id: z.string().exactOptional(),
        user: z.string().exactOptional(),
        group_id: z.string().exactOptional(),
        group: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        name__empty: z.string().exactOptional(),
        object_types__n: z.string().exactOptional(),
        description__n: z.string().exactOptional(),
        description__ic: z.string().exactOptional(),
        description__nic: z.string().exactOptional(),
        description__iew: z.string().exactOptional(),
        description__niew: z.string().exactOptional(),
        description__isw: z.string().exactOptional(),
        description__nisw: z.string().exactOptional(),
        description__ie: z.string().exactOptional(),
        description__nie: z.string().exactOptional(),
        description__empty: z.string().exactOptional(),
        user_id__n: z.string().exactOptional(),
        user__n: z.string().exactOptional(),
        group_id__n: z.string().exactOptional(),
        group__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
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
  .put('/users/permissions/', sValidator('json', WritableObjectPermissionSchema), (c) => { throw new Error('Not implemented') })
  .post('/users/permissions/', sValidator('json', WritableObjectPermissionSchema), (c) => { throw new Error('Not implemented') })
  .delete('/users/permissions/', (c) => { throw new Error('Not implemented') })
  .patch('/users/permissions/', sValidator('json', WritableObjectPermissionSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/users/permissions/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/permissions/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableObjectPermissionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/permissions/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/permissions/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableObjectPermissionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/tokens/',
    sValidator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        key: z.string().exactOptional(),
        write_enabled: z.string().exactOptional(),
        description: z.string().exactOptional(),
        q: z.string().exactOptional(),
        user_id: z.string().exactOptional(),
        user: z.string().exactOptional(),
        created: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        expires: z.string().exactOptional(),
        expires__gte: z.string().exactOptional(),
        expires__lte: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        key__n: z.string().exactOptional(),
        key__ic: z.string().exactOptional(),
        key__nic: z.string().exactOptional(),
        key__iew: z.string().exactOptional(),
        key__niew: z.string().exactOptional(),
        key__isw: z.string().exactOptional(),
        key__nisw: z.string().exactOptional(),
        key__ie: z.string().exactOptional(),
        key__nie: z.string().exactOptional(),
        key__empty: z.string().exactOptional(),
        description__n: z.string().exactOptional(),
        description__ic: z.string().exactOptional(),
        description__nic: z.string().exactOptional(),
        description__iew: z.string().exactOptional(),
        description__niew: z.string().exactOptional(),
        description__isw: z.string().exactOptional(),
        description__nisw: z.string().exactOptional(),
        description__ie: z.string().exactOptional(),
        description__nie: z.string().exactOptional(),
        description__empty: z.string().exactOptional(),
        user_id__n: z.string().exactOptional(),
        user__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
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
  .put('/users/tokens/', sValidator('json', WritableTokenSchema), (c) => { throw new Error('Not implemented') })
  .post('/users/tokens/', sValidator('json', WritableTokenSchema), (c) => { throw new Error('Not implemented') })
  .delete('/users/tokens/', (c) => { throw new Error('Not implemented') })
  .patch('/users/tokens/', sValidator('json', WritableTokenSchema), (c) => { throw new Error('Not implemented') })
  .post('/users/tokens/provision/', (c) => { throw new Error('Not implemented') })
  .get(
    '/users/tokens/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/tokens/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableTokenSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/tokens/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/tokens/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableTokenSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/users/',
    sValidator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        username: z.string().exactOptional(),
        first_name: z.string().exactOptional(),
        last_name: z.string().exactOptional(),
        email: z.string().exactOptional(),
        is_staff: z.string().exactOptional(),
        is_active: z.string().exactOptional(),
        q: z.string().exactOptional(),
        group_id: z.string().exactOptional(),
        group: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        username__n: z.string().exactOptional(),
        username__ic: z.string().exactOptional(),
        username__nic: z.string().exactOptional(),
        username__iew: z.string().exactOptional(),
        username__niew: z.string().exactOptional(),
        username__isw: z.string().exactOptional(),
        username__nisw: z.string().exactOptional(),
        username__ie: z.string().exactOptional(),
        username__nie: z.string().exactOptional(),
        username__empty: z.string().exactOptional(),
        first_name__n: z.string().exactOptional(),
        first_name__ic: z.string().exactOptional(),
        first_name__nic: z.string().exactOptional(),
        first_name__iew: z.string().exactOptional(),
        first_name__niew: z.string().exactOptional(),
        first_name__isw: z.string().exactOptional(),
        first_name__nisw: z.string().exactOptional(),
        first_name__ie: z.string().exactOptional(),
        first_name__nie: z.string().exactOptional(),
        first_name__empty: z.string().exactOptional(),
        last_name__n: z.string().exactOptional(),
        last_name__ic: z.string().exactOptional(),
        last_name__nic: z.string().exactOptional(),
        last_name__iew: z.string().exactOptional(),
        last_name__niew: z.string().exactOptional(),
        last_name__isw: z.string().exactOptional(),
        last_name__nisw: z.string().exactOptional(),
        last_name__ie: z.string().exactOptional(),
        last_name__nie: z.string().exactOptional(),
        last_name__empty: z.string().exactOptional(),
        email__n: z.string().exactOptional(),
        email__ic: z.string().exactOptional(),
        email__nic: z.string().exactOptional(),
        email__iew: z.string().exactOptional(),
        email__niew: z.string().exactOptional(),
        email__isw: z.string().exactOptional(),
        email__nisw: z.string().exactOptional(),
        email__ie: z.string().exactOptional(),
        email__nie: z.string().exactOptional(),
        email__empty: z.string().exactOptional(),
        group_id__n: z.string().exactOptional(),
        group__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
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
  .put('/users/users/', sValidator('json', WritableUserSchema), (c) => { throw new Error('Not implemented') })
  .post('/users/users/', sValidator('json', WritableUserSchema), (c) => { throw new Error('Not implemented') })
  .delete('/users/users/', (c) => { throw new Error('Not implemented') })
  .patch('/users/users/', sValidator('json', WritableUserSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/users/users/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/users/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableUserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/users/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/users/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableUserSchema),
    (c) => { throw new Error('Not implemented') },
  )
