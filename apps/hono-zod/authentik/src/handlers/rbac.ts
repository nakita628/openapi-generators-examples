import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        codename: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rbac/custom_permissions/', sValidator('json', CustomPermissionRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/rbac/custom_permissions/:id/',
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
    '/rbac/custom_permissions/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', CustomPermissionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rbac/custom_permissions/:id/',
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
    '/rbac/custom_permissions/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
    '/rbac/initial_permissions/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', InitialPermissionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rbac/initial_permissions/:id/',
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
    '/rbac/initial_permissions/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', PatchedInitialPermissionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rbac/initial_permissions/:id/used_by/',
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
  .get(
    '/rbac/permission_checks/',
    sValidator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rbac/permission_checks/', sValidator('json', PermissionCheckRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/rbac/permission_checks/:check_uuid/',
    sValidator('param', z.object({ check_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rbac/permission_checks/:check_uuid/',
    sValidator('param', z.object({ check_uuid: z.uuid() })),
    sValidator('json', PermissionCheckRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rbac/permission_checks/:check_uuid/',
    sValidator('param', z.object({ check_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/rbac/permission_checks/:check_uuid/',
    sValidator('param', z.object({ check_uuid: z.uuid() })),
    sValidator('json', PatchedPermissionCheckRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rbac/permission_checks/:check_uuid/used_by/',
    sValidator('param', z.object({ check_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rbac/permissions/',
    sValidator(
      'query',
      z.object({
        codename: z.string().exactOptional(),
        content_type__app_label: z.string().exactOptional(),
        content_type__model: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        role: z.string().exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rbac/permissions/:id/',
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
  .get(
    '/rbac/permissions/assigned_by_roles/',
    sValidator(
      'query',
      z.object({
        model: z.string(),
        object_pk: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rbac/permissions/assigned_by_roles/:uuid/assign/',
    sValidator('param', z.object({ uuid: z.uuid() })),
    sValidator('json', PermissionAssignRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/rbac/permissions/assigned_by_roles/:uuid/unassign/',
    sValidator('param', z.object({ uuid: z.uuid() })),
    sValidator('json', PatchedPermissionAssignRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rbac/permissions/roles/',
    sValidator(
      'query',
      z.object({
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        uuid: z.uuid().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rbac/roles/',
    sValidator(
      'query',
      z.object({
        groups: z.uuid().exactOptional(),
        inherited: z.stringbool().exactOptional(),
        managed: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        managed__isnull: z.stringbool().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        users: z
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
  .post('/rbac/roles/', sValidator('json', RoleRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/rbac/roles/:uuid/', sValidator('param', z.object({ uuid: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/rbac/roles/:uuid/',
    sValidator('param', z.object({ uuid: z.uuid() })),
    sValidator('json', RoleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/rbac/roles/:uuid/', sValidator('param', z.object({ uuid: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/rbac/roles/:uuid/',
    sValidator('param', z.object({ uuid: z.uuid() })),
    sValidator('json', PatchedRoleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rbac/roles/:uuid/add_user/',
    sValidator('param', z.object({ uuid: z.uuid() })),
    sValidator('json', UserAccountSerializerForRoleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rbac/roles/:uuid/remove_user/',
    sValidator('param', z.object({ uuid: z.uuid() })),
    sValidator('json', UserAccountSerializerForRoleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rbac/roles/:uuid/used_by/', sValidator('param', z.object({ uuid: z.uuid() })), (c) => { throw new Error('Not implemented') })
