import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CustomPermissionSchema,
  CustomPermissionRequestSchema,
  EndpointSchema,
  InitialPermissionsSchema,
  InitialPermissionsRequestSchema,
  PaginatedCustomPermissionListSchema,
  PaginatedExtraRoleObjectPermissionListSchema,
  PaginatedInitialPermissionsListSchema,
  PaginatedPermissionCheckListSchema,
  PaginatedPermissionListSchema,
  PaginatedRoleAssignedObjectPermissionListSchema,
  PaginatedRoleListSchema,
  PatchedCustomPermissionRequestSchema,
  PatchedInitialPermissionsRequestSchema,
  PatchedPermissionAssignRequestSchema,
  PatchedPermissionCheckRequestSchema,
  PatchedRoleRequestSchema,
  PermissionSchema,
  PermissionAssignRequestSchema,
  PermissionAssignResultSchema,
  PermissionCheckSchema,
  PermissionCheckRequestSchema,
  RoleSchema,
  RoleRequestSchema,
  UsedBySchema,
  UserAccountSerializerForRoleRequestSchema,
  GenericErrorResponseResponse,
  ValidationErrorResponseResponse,
} from '../components'

export const rbacHandler = new Hono()
  .get(
    '/rbac/custom_permissions/',
    describeRoute({
      operationId: 'rbac_custom_permissions_list',
      description: 'Custom permissions',
      tags: ['rbac'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaginatedCustomPermissionListSchema) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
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
  .post(
    '/rbac/custom_permissions/',
    describeRoute({
      operationId: 'rbac_custom_permissions_create',
      description: 'Custom permissions',
      tags: ['rbac'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(CustomPermissionSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', CustomPermissionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rbac/custom_permissions/:id/',
    describeRoute({
      operationId: 'rbac_custom_permissions_retrieve',
      description: 'Custom permissions',
      tags: ['rbac'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CustomPermissionSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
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
    describeRoute({
      operationId: 'rbac_custom_permissions_update',
      description: 'Custom permissions',
      tags: ['rbac'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CustomPermissionSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', CustomPermissionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rbac/custom_permissions/:id/',
    describeRoute({
      operationId: 'rbac_custom_permissions_destroy',
      description: 'Custom permissions',
      tags: ['rbac'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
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
    describeRoute({
      operationId: 'rbac_custom_permissions_partial_update',
      description: 'Custom permissions',
      tags: ['rbac'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CustomPermissionSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', PatchedCustomPermissionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rbac/endpoints/',
    describeRoute({
      operationId: 'rbac_endpoints_list',
      tags: ['rbac'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(EndpointSchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rbac/initial_permissions/',
    describeRoute({
      operationId: 'rbac_initial_permissions_list',
      description: 'InitialPermissions viewset',
      tags: ['rbac'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaginatedInitialPermissionsListSchema) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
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
    describeRoute({
      operationId: 'rbac_initial_permissions_create',
      description: 'InitialPermissions viewset',
      tags: ['rbac'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(InitialPermissionsSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', InitialPermissionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rbac/initial_permissions/:id/',
    describeRoute({
      operationId: 'rbac_initial_permissions_retrieve',
      description: 'InitialPermissions viewset',
      tags: ['rbac'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InitialPermissionsSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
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
    describeRoute({
      operationId: 'rbac_initial_permissions_update',
      description: 'InitialPermissions viewset',
      tags: ['rbac'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InitialPermissionsSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', InitialPermissionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rbac/initial_permissions/:id/',
    describeRoute({
      operationId: 'rbac_initial_permissions_destroy',
      description: 'InitialPermissions viewset',
      tags: ['rbac'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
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
    describeRoute({
      operationId: 'rbac_initial_permissions_partial_update',
      description: 'InitialPermissions viewset',
      tags: ['rbac'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InitialPermissionsSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', PatchedInitialPermissionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rbac/initial_permissions/:id/used_by/',
    describeRoute({
      operationId: 'rbac_initial_permissions_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['rbac'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(UsedBySchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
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
    describeRoute({
      operationId: 'rbac_permission_checks_list',
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      tags: ['rbac'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedPermissionCheckListSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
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
    '/rbac/permission_checks/',
    describeRoute({
      operationId: 'rbac_permission_checks_create',
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      tags: ['rbac'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(PermissionCheckSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', PermissionCheckRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rbac/permission_checks/:check_uuid/',
    describeRoute({
      operationId: 'rbac_permission_checks_retrieve',
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      tags: ['rbac'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PermissionCheckSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ check_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rbac/permission_checks/:check_uuid/',
    describeRoute({
      operationId: 'rbac_permission_checks_update',
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      tags: ['rbac'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PermissionCheckSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ check_uuid: z.uuid() })),
    validator('json', PermissionCheckRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rbac/permission_checks/:check_uuid/',
    describeRoute({
      operationId: 'rbac_permission_checks_destroy',
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      tags: ['rbac'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ check_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/rbac/permission_checks/:check_uuid/',
    describeRoute({
      operationId: 'rbac_permission_checks_partial_update',
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      tags: ['rbac'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PermissionCheckSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ check_uuid: z.uuid() })),
    validator('json', PatchedPermissionCheckRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rbac/permission_checks/:check_uuid/used_by/',
    describeRoute({
      operationId: 'rbac_permission_checks_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['rbac'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(UsedBySchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ check_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rbac/permissions/',
    describeRoute({
      operationId: 'rbac_permissions_list',
      description: 'Read-only list of all permissions, filterable by model and app',
      tags: ['rbac'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedPermissionListSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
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
    describeRoute({
      operationId: 'rbac_permissions_retrieve',
      description: 'Read-only list of all permissions, filterable by model and app',
      tags: ['rbac'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PermissionSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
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
    describeRoute({
      operationId: 'rbac_permissions_assigned_by_roles_list',
      description: 'Get assigned object permissions for a single object',
      tags: ['rbac'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(PaginatedRoleAssignedObjectPermissionListSchema),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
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
    describeRoute({
      operationId: 'rbac_permissions_assigned_by_roles_assign',
      description:
        'Assign permission(s) to role. When `object_pk` is set, the permissions\nare only assigned to the specific object, otherwise they are assigned globally.',
      tags: ['rbac'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(PermissionAssignResultSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ uuid: z.uuid() })),
    validator('json', PermissionAssignRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/rbac/permissions/assigned_by_roles/:uuid/unassign/',
    describeRoute({
      operationId: 'rbac_permissions_assigned_by_roles_unassign_partial_update',
      description:
        'Unassign permission(s) to role. When `object_pk` is set, the permissions\nare only assigned to the specific object, otherwise they are assigned globally.',
      tags: ['rbac'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'Successfully unassigned' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ uuid: z.uuid() })),
    validator('json', PatchedPermissionAssignRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rbac/permissions/roles/',
    describeRoute({
      operationId: 'rbac_permissions_roles_list',
      description: "Get a role's assigned object permissions",
      tags: ['rbac'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaginatedExtraRoleObjectPermissionListSchema) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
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
    describeRoute({
      operationId: 'rbac_roles_list',
      description: 'Role viewset',
      tags: ['rbac'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedRoleListSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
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
  .post(
    '/rbac/roles/',
    describeRoute({
      operationId: 'rbac_roles_create',
      description: 'Role viewset',
      tags: ['rbac'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(RoleSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', RoleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rbac/roles/:uuid/',
    describeRoute({
      operationId: 'rbac_roles_retrieve',
      description: 'Role viewset',
      tags: ['rbac'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RoleSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rbac/roles/:uuid/',
    describeRoute({
      operationId: 'rbac_roles_update',
      description: 'Role viewset',
      tags: ['rbac'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RoleSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ uuid: z.uuid() })),
    validator('json', RoleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rbac/roles/:uuid/',
    describeRoute({
      operationId: 'rbac_roles_destroy',
      description: 'Role viewset',
      tags: ['rbac'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/rbac/roles/:uuid/',
    describeRoute({
      operationId: 'rbac_roles_partial_update',
      description: 'Role viewset',
      tags: ['rbac'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RoleSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ uuid: z.uuid() })),
    validator('json', PatchedRoleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rbac/roles/:uuid/add_user/',
    describeRoute({
      operationId: 'rbac_roles_add_user_create',
      description: 'Add user to role',
      tags: ['rbac'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'User added' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
        '404': { description: 'User not found' },
      },
    }),
    validator('param', z.object({ uuid: z.uuid() })),
    validator('json', UserAccountSerializerForRoleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rbac/roles/:uuid/remove_user/',
    describeRoute({
      operationId: 'rbac_roles_remove_user_create',
      description: 'Remove user from role',
      tags: ['rbac'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'User removed' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
        '404': { description: 'User not found' },
      },
    }),
    validator('param', z.object({ uuid: z.uuid() })),
    validator('json', UserAccountSerializerForRoleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rbac/roles/:uuid/used_by/',
    describeRoute({
      operationId: 'rbac_roles_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['rbac'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(UsedBySchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
