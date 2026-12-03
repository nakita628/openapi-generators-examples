import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'id?': 'string',
        'name?': 'string',
        'q?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'name__n?': 'string',
        'name__ic?': 'string',
        'name__nic?': 'string',
        'name__iew?': 'string',
        'name__niew?': 'string',
        'name__isw?': 'string',
        'name__nisw?': 'string',
        'name__ie?': 'string',
        'name__nie?': 'string',
        'name__empty?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/groups/:id/',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', GroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/groups/:id/',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/groups/:id/',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', GroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/permissions/',
    sValidator(
      'query',
      type({
        'id?': 'string',
        'name?': 'string',
        'enabled?': 'string',
        'object_types?': 'string',
        'description?': 'string',
        'q?': 'string',
        'user_id?': 'string',
        'user?': 'string',
        'group_id?': 'string',
        'group?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'name__n?': 'string',
        'name__ic?': 'string',
        'name__nic?': 'string',
        'name__iew?': 'string',
        'name__niew?': 'string',
        'name__isw?': 'string',
        'name__nisw?': 'string',
        'name__ie?': 'string',
        'name__nie?': 'string',
        'name__empty?': 'string',
        'object_types__n?': 'string',
        'description__n?': 'string',
        'description__ic?': 'string',
        'description__nic?': 'string',
        'description__iew?': 'string',
        'description__niew?': 'string',
        'description__isw?': 'string',
        'description__nisw?': 'string',
        'description__ie?': 'string',
        'description__nie?': 'string',
        'description__empty?': 'string',
        'user_id__n?': 'string',
        'user__n?': 'string',
        'group_id__n?': 'string',
        'group__n?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/permissions/:id/',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', WritableObjectPermissionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/permissions/:id/',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/permissions/:id/',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', WritableObjectPermissionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/tokens/',
    sValidator(
      'query',
      type({
        'id?': 'string',
        'key?': 'string',
        'write_enabled?': 'string',
        'description?': 'string',
        'q?': 'string',
        'user_id?': 'string',
        'user?': 'string',
        'created?': 'string',
        'created__gte?': 'string',
        'created__lte?': 'string',
        'expires?': 'string',
        'expires__gte?': 'string',
        'expires__lte?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'key__n?': 'string',
        'key__ic?': 'string',
        'key__nic?': 'string',
        'key__iew?': 'string',
        'key__niew?': 'string',
        'key__isw?': 'string',
        'key__nisw?': 'string',
        'key__ie?': 'string',
        'key__nie?': 'string',
        'key__empty?': 'string',
        'description__n?': 'string',
        'description__ic?': 'string',
        'description__nic?': 'string',
        'description__iew?': 'string',
        'description__niew?': 'string',
        'description__isw?': 'string',
        'description__nisw?': 'string',
        'description__ie?': 'string',
        'description__nie?': 'string',
        'description__empty?': 'string',
        'user_id__n?': 'string',
        'user__n?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/tokens/:id/',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', WritableTokenSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/tokens/:id/',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/tokens/:id/',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', WritableTokenSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/users/',
    sValidator(
      'query',
      type({
        'id?': 'string',
        'username?': 'string',
        'first_name?': 'string',
        'last_name?': 'string',
        'email?': 'string',
        'is_staff?': 'string',
        'is_active?': 'string',
        'q?': 'string',
        'group_id?': 'string',
        'group?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'username__n?': 'string',
        'username__ic?': 'string',
        'username__nic?': 'string',
        'username__iew?': 'string',
        'username__niew?': 'string',
        'username__isw?': 'string',
        'username__nisw?': 'string',
        'username__ie?': 'string',
        'username__nie?': 'string',
        'username__empty?': 'string',
        'first_name__n?': 'string',
        'first_name__ic?': 'string',
        'first_name__nic?': 'string',
        'first_name__iew?': 'string',
        'first_name__niew?': 'string',
        'first_name__isw?': 'string',
        'first_name__nisw?': 'string',
        'first_name__ie?': 'string',
        'first_name__nie?': 'string',
        'first_name__empty?': 'string',
        'last_name__n?': 'string',
        'last_name__ic?': 'string',
        'last_name__nic?': 'string',
        'last_name__iew?': 'string',
        'last_name__niew?': 'string',
        'last_name__isw?': 'string',
        'last_name__nisw?': 'string',
        'last_name__ie?': 'string',
        'last_name__nie?': 'string',
        'last_name__empty?': 'string',
        'email__n?': 'string',
        'email__ic?': 'string',
        'email__nic?': 'string',
        'email__iew?': 'string',
        'email__niew?': 'string',
        'email__isw?': 'string',
        'email__nisw?': 'string',
        'email__ie?': 'string',
        'email__nie?': 'string',
        'email__empty?': 'string',
        'group_id__n?': 'string',
        'group__n?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/users/:id/',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', WritableUserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/users/:id/',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/users/:id/',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', WritableUserSchema),
    (c) => { throw new Error('Not implemented') },
  )
