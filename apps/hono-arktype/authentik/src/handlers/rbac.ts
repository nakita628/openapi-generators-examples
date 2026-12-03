import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CustomPermissionRequestSchema,
  InitialPermissionsRequestSchema,
  PatchedCustomPermissionRequestSchema,
  PatchedInitialPermissionsRequestSchema,
  PatchedPermissionAssignRequestSchema,
  PatchedPermissionCheckRequestSchema,
  PatchedRoleRequestSchema,
  PermissionAssignRequestSchema,
  PermissionCheckRequestSchema,
  RoleRequestSchema,
  UserAccountSerializerForRoleRequestSchema,
} from '../components'

export const rbacHandler = new Hono()
  .get(
    '/rbac/custom_permissions/',
    sValidator(
      'query',
      type({
        'codename?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rbac/custom_permissions/', sValidator('json', CustomPermissionRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/rbac/custom_permissions/:id/',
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
    '/rbac/custom_permissions/:id/',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', CustomPermissionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rbac/custom_permissions/:id/',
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
    '/rbac/custom_permissions/:id/',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', PatchedCustomPermissionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rbac/endpoints/', (c) => { throw new Error('Not implemented') })
  .get(
    '/rbac/initial_permissions/',
    sValidator(
      'query',
      type({
        'name?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rbac/initial_permissions/',
    sValidator('json', InitialPermissionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rbac/initial_permissions/:id/',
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
    '/rbac/initial_permissions/:id/',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', InitialPermissionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rbac/initial_permissions/:id/',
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
    '/rbac/initial_permissions/:id/',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', PatchedInitialPermissionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rbac/initial_permissions/:id/used_by/',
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
  .get(
    '/rbac/permission_checks/',
    sValidator(
      'query',
      type({
        'name?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rbac/permission_checks/', sValidator('json', PermissionCheckRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/rbac/permission_checks/:check_uuid/',
    sValidator('param', type({ check_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rbac/permission_checks/:check_uuid/',
    sValidator('param', type({ check_uuid: 'string.uuid' })),
    sValidator('json', PermissionCheckRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rbac/permission_checks/:check_uuid/',
    sValidator('param', type({ check_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/rbac/permission_checks/:check_uuid/',
    sValidator('param', type({ check_uuid: 'string.uuid' })),
    sValidator('json', PatchedPermissionCheckRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rbac/permission_checks/:check_uuid/used_by/',
    sValidator('param', type({ check_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rbac/permissions/',
    sValidator(
      'query',
      type({
        'codename?': 'string',
        'content_type__app_label?': 'string',
        'content_type__model?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'role?': 'string',
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rbac/permissions/:id/',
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
  .get(
    '/rbac/permissions/assigned_by_roles/',
    sValidator(
      'query',
      type({
        model: 'string',
        'object_pk?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rbac/permissions/assigned_by_roles/:uuid/assign/',
    sValidator('param', type({ uuid: 'string.uuid' })),
    sValidator('json', PermissionAssignRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/rbac/permissions/assigned_by_roles/:uuid/unassign/',
    sValidator('param', type({ uuid: 'string.uuid' })),
    sValidator('json', PatchedPermissionAssignRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rbac/permissions/roles/',
    sValidator(
      'query',
      type({
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
        'uuid?': 'string.uuid',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rbac/roles/',
    sValidator(
      'query',
      type({
        'groups?': 'string.uuid',
        'inherited?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'managed?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'managed__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'name?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
        'users?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rbac/roles/', sValidator('json', RoleRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/rbac/roles/:uuid/', sValidator('param', type({ uuid: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/rbac/roles/:uuid/',
    sValidator('param', type({ uuid: 'string.uuid' })),
    sValidator('json', RoleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/rbac/roles/:uuid/', sValidator('param', type({ uuid: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/rbac/roles/:uuid/',
    sValidator('param', type({ uuid: 'string.uuid' })),
    sValidator('json', PatchedRoleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rbac/roles/:uuid/add_user/',
    sValidator('param', type({ uuid: 'string.uuid' })),
    sValidator('json', UserAccountSerializerForRoleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rbac/roles/:uuid/remove_user/',
    sValidator('param', type({ uuid: 'string.uuid' })),
    sValidator('json', UserAccountSerializerForRoleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rbac/roles/:uuid/used_by/', sValidator('param', type({ uuid: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
