import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        operation_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects',
    sValidator(
      'query',
      v.object({
        cursor: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 400 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(400),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        search: v.optional(v.string()),
        org_id: v.optional(v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/))),
        timeout: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/projects', sValidator('json', ProjectCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/projects/shared',
    sValidator(
      'query',
      v.object({
        cursor: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 400 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(400),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        search: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id',
    sValidator('param', v.object({ project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:project_id',
    sValidator('param', v.object({ project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/projects/:project_id',
    sValidator('param', v.object({ project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) })),
    sValidator('json', ProjectUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/operations',
    sValidator('param', v.object({ project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) })),
    sValidator(
      'query',
      v.partial(
        v.object({
          cursor: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/permissions',
    sValidator('param', v.object({ project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/permissions',
    sValidator('param', v.object({ project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) })),
    sValidator('json', GrantPermissionToProjectRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:project_id/permissions/:permission_id',
    sValidator(
      'param',
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        permission_id: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/jwks',
    sValidator('param', v.object({ project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/jwks',
    sValidator('param', v.object({ project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) })),
    sValidator('json', AddProjectJWKSRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:project_id/jwks/:jwks_id',
    sValidator(
      'param',
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        jwks_id: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/connection_uri',
    sValidator('param', v.object({ project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) })),
    sValidator(
      'query',
      v.object({
        branch_id: v.optional(v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/))),
        endpoint_id: v.optional(v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/))),
        database_name: v.string(),
        role_name: v.string(),
        pooled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/branches',
    sValidator('param', v.object({ project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) })),
    sValidator(
      'query',
      v.object({
        search: v.optional(v.string()),
        sort_by: v.optional(v.picklist(['name', 'created_at', 'updated_at']), 'updated_at'),
        cursor: v.optional(v.string()),
        sort_order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(10000),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/branches',
    sValidator('param', v.object({ project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) })),
    sValidator(
      'json',
      v.intersect([BranchCreateRequestSchema, AnnotationCreateValueRequestSchema]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/branches/count',
    sValidator('param', v.object({ project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) })),
    sValidator('query', v.partial(v.object({ search: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/branches/:branch_id',
    sValidator(
      'param',
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:project_id/branches/:branch_id',
    sValidator(
      'param',
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/projects/:project_id/branches/:branch_id',
    sValidator(
      'param',
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
      }),
    ),
    sValidator('json', BranchUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/branches/:branch_id/restore',
    sValidator(
      'param',
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
      }),
    ),
    sValidator('json', BranchRestoreRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/branches/:branch_id/schema',
    sValidator(
      'param',
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        db_name: v.string(),
        lsn: v.optional(v.string()),
        timestamp: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2022-11-30T20:09:48Z'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/branches/:branch_id/compare_schema',
    sValidator(
      'param',
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        base_branch_id: v.optional(v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/))),
        db_name: v.string(),
        lsn: v.optional(v.string()),
        timestamp: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2022-11-30T20:09:48Z'] }),
          ),
        ),
        base_lsn: v.optional(v.string()),
        base_timestamp: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2022-11-30T20:09:48Z'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/branches/:branch_id/set_as_default',
    sValidator(
      'param',
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/branches/:branch_id/endpoints',
    sValidator(
      'param',
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/branches/:branch_id/databases',
    sValidator(
      'param',
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/branches/:branch_id/databases',
    sValidator(
      'param',
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
      }),
    ),
    sValidator('json', DatabaseCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/branches/:branch_id/databases/:database_name',
    sValidator(
      'param',
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        database_name: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:project_id/branches/:branch_id/databases/:database_name',
    sValidator(
      'param',
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        database_name: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/projects/:project_id/branches/:branch_id/databases/:database_name',
    sValidator(
      'param',
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        database_name: v.string(),
      }),
    ),
    sValidator('json', DatabaseUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/branches/:branch_id/roles',
    sValidator(
      'param',
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/branches/:branch_id/roles',
    sValidator(
      'param',
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
      }),
    ),
    sValidator('json', RoleCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/branches/:branch_id/roles/:role_name',
    sValidator(
      'param',
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        role_name: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:project_id/branches/:branch_id/roles/:role_name',
    sValidator(
      'param',
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        role_name: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/branches/:branch_id/roles/:role_name/reveal_password',
    sValidator(
      'param',
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        role_name: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/branches/:branch_id/roles/:role_name/reset_password',
    sValidator(
      'param',
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        role_name: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/vpc_endpoints',
    sValidator('param', v.object({ project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/vpc_endpoints/:vpc_endpoint_id',
    sValidator(
      'param',
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        vpc_endpoint_id: v.string(),
      }),
    ),
    sValidator('json', VPCEndpointAssignmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:project_id/vpc_endpoints/:vpc_endpoint_id',
    sValidator(
      'param',
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        vpc_endpoint_id: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/endpoints',
    sValidator('param', v.object({ project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/endpoints',
    sValidator('param', v.object({ project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) })),
    sValidator('json', EndpointCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/endpoints/:endpoint_id',
    sValidator(
      'param',
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        endpoint_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:project_id/endpoints/:endpoint_id',
    sValidator(
      'param',
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        endpoint_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/projects/:project_id/endpoints/:endpoint_id',
    sValidator(
      'param',
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        endpoint_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
      }),
    ),
    sValidator('json', EndpointUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/endpoints/:endpoint_id/start',
    sValidator(
      'param',
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        endpoint_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/endpoints/:endpoint_id/suspend',
    sValidator(
      'param',
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        endpoint_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/endpoints/:endpoint_id/restart',
    sValidator(
      'param',
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        endpoint_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
