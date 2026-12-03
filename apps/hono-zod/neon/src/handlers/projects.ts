import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  AddProjectJWKSRequestSchema,
  ProjectCreateRequestSchema,
  ProjectUpdateRequestSchema,
  GrantPermissionToProjectRequestSchema,
  BranchCreateRequestSchema,
  BranchUpdateRequestSchema,
  BranchRestoreRequestSchema,
  EndpointCreateRequestSchema,
  EndpointUpdateRequestSchema,
  VPCEndpointAssignmentSchema,
  RoleCreateRequestSchema,
  DatabaseCreateRequestSchema,
  DatabaseUpdateRequestSchema,
  AnnotationCreateValueRequestSchema,
} from '../components'

export const projectsHandler = new Hono()
  .get(
    '/projects/:project_id/operations/:operation_id',
    sValidator(
      'param',
      z.object({ project_id: z.string().regex(/^[a-z0-9-]{1,60}$/), operation_id: z.uuid() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects',
    sValidator(
      'query',
      z.object({
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(400),
          )
          .default(10)
          .exactOptional(),
        search: z.string().exactOptional(),
        org_id: z
          .string()
          .regex(/^[a-z0-9-]{1,60}$/)
          .exactOptional(),
        timeout: z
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
  .post('/projects', sValidator('json', ProjectCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/projects/shared',
    sValidator(
      'query',
      z.object({
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(400),
          )
          .default(10)
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id',
    sValidator('param', z.object({ project_id: z.string().regex(/^[a-z0-9-]{1,60}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:project_id',
    sValidator('param', z.object({ project_id: z.string().regex(/^[a-z0-9-]{1,60}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/projects/:project_id',
    sValidator('param', z.object({ project_id: z.string().regex(/^[a-z0-9-]{1,60}$/) })),
    sValidator('json', ProjectUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/operations',
    sValidator('param', z.object({ project_id: z.string().regex(/^[a-z0-9-]{1,60}$/) })),
    sValidator(
      'query',
      z.object({
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/permissions',
    sValidator('param', z.object({ project_id: z.string().regex(/^[a-z0-9-]{1,60}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/permissions',
    sValidator('param', z.object({ project_id: z.string().regex(/^[a-z0-9-]{1,60}$/) })),
    sValidator('json', GrantPermissionToProjectRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:project_id/permissions/:permission_id',
    sValidator(
      'param',
      z.object({ project_id: z.string().regex(/^[a-z0-9-]{1,60}$/), permission_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/jwks',
    sValidator('param', z.object({ project_id: z.string().regex(/^[a-z0-9-]{1,60}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/jwks',
    sValidator('param', z.object({ project_id: z.string().regex(/^[a-z0-9-]{1,60}$/) })),
    sValidator('json', AddProjectJWKSRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:project_id/jwks/:jwks_id',
    sValidator(
      'param',
      z.object({ project_id: z.string().regex(/^[a-z0-9-]{1,60}$/), jwks_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/connection_uri',
    sValidator('param', z.object({ project_id: z.string().regex(/^[a-z0-9-]{1,60}$/) })),
    sValidator(
      'query',
      z.object({
        branch_id: z
          .string()
          .regex(/^[a-z0-9-]{1,60}$/)
          .exactOptional(),
        endpoint_id: z
          .string()
          .regex(/^[a-z0-9-]{1,60}$/)
          .exactOptional(),
        database_name: z.string(),
        role_name: z.string(),
        pooled: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/branches',
    sValidator('param', z.object({ project_id: z.string().regex(/^[a-z0-9-]{1,60}$/) })),
    sValidator(
      'query',
      z.object({
        search: z.string().exactOptional(),
        sort_by: z.enum(['name', 'created_at', 'updated_at']).default('updated_at').exactOptional(),
        cursor: z.string().exactOptional(),
        sort_order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/branches',
    sValidator('param', z.object({ project_id: z.string().regex(/^[a-z0-9-]{1,60}$/) })),
    sValidator(
      'json',
      z.intersection(BranchCreateRequestSchema, AnnotationCreateValueRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/branches/count',
    sValidator('param', z.object({ project_id: z.string().regex(/^[a-z0-9-]{1,60}$/) })),
    sValidator('query', z.object({ search: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/branches/:branch_id',
    sValidator(
      'param',
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:project_id/branches/:branch_id',
    sValidator(
      'param',
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/projects/:project_id/branches/:branch_id',
    sValidator(
      'param',
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
      }),
    ),
    sValidator('json', BranchUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/branches/:branch_id/restore',
    sValidator(
      'param',
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
      }),
    ),
    sValidator('json', BranchRestoreRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/branches/:branch_id/schema',
    sValidator(
      'param',
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        db_name: z.string(),
        lsn: z.string().exactOptional(),
        timestamp: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2022-11-30T20:09:48Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/branches/:branch_id/compare_schema',
    sValidator(
      'param',
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        base_branch_id: z
          .string()
          .regex(/^[a-z0-9-]{1,60}$/)
          .exactOptional(),
        db_name: z.string(),
        lsn: z.string().exactOptional(),
        timestamp: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2022-11-30T20:09:48Z'] })
          .exactOptional(),
        base_lsn: z.string().exactOptional(),
        base_timestamp: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2022-11-30T20:09:48Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/branches/:branch_id/set_as_default',
    sValidator(
      'param',
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/branches/:branch_id/endpoints',
    sValidator(
      'param',
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/branches/:branch_id/databases',
    sValidator(
      'param',
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/branches/:branch_id/databases',
    sValidator(
      'param',
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
      }),
    ),
    sValidator('json', DatabaseCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/branches/:branch_id/databases/:database_name',
    sValidator(
      'param',
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        database_name: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:project_id/branches/:branch_id/databases/:database_name',
    sValidator(
      'param',
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        database_name: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/projects/:project_id/branches/:branch_id/databases/:database_name',
    sValidator(
      'param',
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        database_name: z.string(),
      }),
    ),
    sValidator('json', DatabaseUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/branches/:branch_id/roles',
    sValidator(
      'param',
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/branches/:branch_id/roles',
    sValidator(
      'param',
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
      }),
    ),
    sValidator('json', RoleCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/branches/:branch_id/roles/:role_name',
    sValidator(
      'param',
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        role_name: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:project_id/branches/:branch_id/roles/:role_name',
    sValidator(
      'param',
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        role_name: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/branches/:branch_id/roles/:role_name/reveal_password',
    sValidator(
      'param',
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        role_name: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/branches/:branch_id/roles/:role_name/reset_password',
    sValidator(
      'param',
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        role_name: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/vpc_endpoints',
    sValidator('param', z.object({ project_id: z.string().regex(/^[a-z0-9-]{1,60}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/vpc_endpoints/:vpc_endpoint_id',
    sValidator(
      'param',
      z.object({ project_id: z.string().regex(/^[a-z0-9-]{1,60}$/), vpc_endpoint_id: z.string() }),
    ),
    sValidator('json', VPCEndpointAssignmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:project_id/vpc_endpoints/:vpc_endpoint_id',
    sValidator(
      'param',
      z.object({ project_id: z.string().regex(/^[a-z0-9-]{1,60}$/), vpc_endpoint_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/endpoints',
    sValidator('param', z.object({ project_id: z.string().regex(/^[a-z0-9-]{1,60}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/endpoints',
    sValidator('param', z.object({ project_id: z.string().regex(/^[a-z0-9-]{1,60}$/) })),
    sValidator('json', EndpointCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/endpoints/:endpoint_id',
    sValidator(
      'param',
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        endpoint_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:project_id/endpoints/:endpoint_id',
    sValidator(
      'param',
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        endpoint_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/projects/:project_id/endpoints/:endpoint_id',
    sValidator(
      'param',
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        endpoint_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
      }),
    ),
    sValidator('json', EndpointUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/endpoints/:endpoint_id/start',
    sValidator(
      'param',
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        endpoint_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/endpoints/:endpoint_id/suspend',
    sValidator(
      'param',
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        endpoint_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/endpoints/:endpoint_id/restart',
    sValidator(
      'param',
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        endpoint_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
