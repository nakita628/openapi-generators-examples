import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({ project_id: type('string').and(/^[a-z0-9-]{1,60}$/), operation_id: 'string.uuid' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects',
    sValidator(
      'query',
      type({
        'cursor?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 400'),
        'search?': 'string',
        'org_id?': type('string').and(/^[a-z0-9-]{1,60}$/),
        'timeout?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/projects', sValidator('json', ProjectCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/projects/shared',
    sValidator(
      'query',
      type({
        'cursor?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 400'),
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id',
    sValidator('param', type({ project_id: type('string').and(/^[a-z0-9-]{1,60}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:project_id',
    sValidator('param', type({ project_id: type('string').and(/^[a-z0-9-]{1,60}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/projects/:project_id',
    sValidator('param', type({ project_id: type('string').and(/^[a-z0-9-]{1,60}$/) })),
    sValidator('json', ProjectUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/operations',
    sValidator('param', type({ project_id: type('string').and(/^[a-z0-9-]{1,60}$/) })),
    sValidator(
      'query',
      type({
        'cursor?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/permissions',
    sValidator('param', type({ project_id: type('string').and(/^[a-z0-9-]{1,60}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/permissions',
    sValidator('param', type({ project_id: type('string').and(/^[a-z0-9-]{1,60}$/) })),
    sValidator('json', GrantPermissionToProjectRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:project_id/permissions/:permission_id',
    sValidator(
      'param',
      type({ project_id: type('string').and(/^[a-z0-9-]{1,60}$/), permission_id: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/jwks',
    sValidator('param', type({ project_id: type('string').and(/^[a-z0-9-]{1,60}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/jwks',
    sValidator('param', type({ project_id: type('string').and(/^[a-z0-9-]{1,60}$/) })),
    sValidator('json', AddProjectJWKSRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:project_id/jwks/:jwks_id',
    sValidator(
      'param',
      type({ project_id: type('string').and(/^[a-z0-9-]{1,60}$/), jwks_id: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/connection_uri',
    sValidator('param', type({ project_id: type('string').and(/^[a-z0-9-]{1,60}$/) })),
    sValidator(
      'query',
      type({
        'branch_id?': type('string').and(/^[a-z0-9-]{1,60}$/),
        'endpoint_id?': type('string').and(/^[a-z0-9-]{1,60}$/),
        database_name: 'string',
        role_name: 'string',
        'pooled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/branches',
    sValidator('param', type({ project_id: type('string').and(/^[a-z0-9-]{1,60}$/) })),
    sValidator(
      'query',
      type({
        'search?': 'string',
        'sort_by?': "'name' | 'created_at' | 'updated_at'",
        'cursor?': 'string',
        'sort_order?': "'asc' | 'desc'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 10000'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/branches',
    sValidator('param', type({ project_id: type('string').and(/^[a-z0-9-]{1,60}$/) })),
    sValidator('json', type(BranchCreateRequestSchema).and(AnnotationCreateValueRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/branches/count',
    sValidator('param', type({ project_id: type('string').and(/^[a-z0-9-]{1,60}$/) })),
    sValidator('query', type({ 'search?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/branches/:branch_id',
    sValidator(
      'param',
      type({
        project_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        branch_id: type('string').and(/^[a-z0-9-]{1,60}$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:project_id/branches/:branch_id',
    sValidator(
      'param',
      type({
        project_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        branch_id: type('string').and(/^[a-z0-9-]{1,60}$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/projects/:project_id/branches/:branch_id',
    sValidator(
      'param',
      type({
        project_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        branch_id: type('string').and(/^[a-z0-9-]{1,60}$/),
      }),
    ),
    sValidator('json', BranchUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/branches/:branch_id/restore',
    sValidator(
      'param',
      type({
        project_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        branch_id: type('string').and(/^[a-z0-9-]{1,60}$/),
      }),
    ),
    sValidator('json', BranchRestoreRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/branches/:branch_id/schema',
    sValidator(
      'param',
      type({
        project_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        branch_id: type('string').and(/^[a-z0-9-]{1,60}$/),
      }),
    ),
    sValidator(
      'query',
      type({
        db_name: 'string',
        'lsn?': 'string',
        'timestamp?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/branches/:branch_id/compare_schema',
    sValidator(
      'param',
      type({
        project_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        branch_id: type('string').and(/^[a-z0-9-]{1,60}$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'base_branch_id?': type('string').and(/^[a-z0-9-]{1,60}$/),
        db_name: 'string',
        'lsn?': 'string',
        'timestamp?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'base_lsn?': 'string',
        'base_timestamp?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/branches/:branch_id/set_as_default',
    sValidator(
      'param',
      type({
        project_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        branch_id: type('string').and(/^[a-z0-9-]{1,60}$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/branches/:branch_id/endpoints',
    sValidator(
      'param',
      type({
        project_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        branch_id: type('string').and(/^[a-z0-9-]{1,60}$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/branches/:branch_id/databases',
    sValidator(
      'param',
      type({
        project_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        branch_id: type('string').and(/^[a-z0-9-]{1,60}$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/branches/:branch_id/databases',
    sValidator(
      'param',
      type({
        project_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        branch_id: type('string').and(/^[a-z0-9-]{1,60}$/),
      }),
    ),
    sValidator('json', DatabaseCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/branches/:branch_id/databases/:database_name',
    sValidator(
      'param',
      type({
        project_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        branch_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        database_name: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:project_id/branches/:branch_id/databases/:database_name',
    sValidator(
      'param',
      type({
        project_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        branch_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        database_name: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/projects/:project_id/branches/:branch_id/databases/:database_name',
    sValidator(
      'param',
      type({
        project_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        branch_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        database_name: 'string',
      }),
    ),
    sValidator('json', DatabaseUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/branches/:branch_id/roles',
    sValidator(
      'param',
      type({
        project_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        branch_id: type('string').and(/^[a-z0-9-]{1,60}$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/branches/:branch_id/roles',
    sValidator(
      'param',
      type({
        project_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        branch_id: type('string').and(/^[a-z0-9-]{1,60}$/),
      }),
    ),
    sValidator('json', RoleCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/branches/:branch_id/roles/:role_name',
    sValidator(
      'param',
      type({
        project_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        branch_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        role_name: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:project_id/branches/:branch_id/roles/:role_name',
    sValidator(
      'param',
      type({
        project_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        branch_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        role_name: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/branches/:branch_id/roles/:role_name/reveal_password',
    sValidator(
      'param',
      type({
        project_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        branch_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        role_name: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/branches/:branch_id/roles/:role_name/reset_password',
    sValidator(
      'param',
      type({
        project_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        branch_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        role_name: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/vpc_endpoints',
    sValidator('param', type({ project_id: type('string').and(/^[a-z0-9-]{1,60}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/vpc_endpoints/:vpc_endpoint_id',
    sValidator(
      'param',
      type({ project_id: type('string').and(/^[a-z0-9-]{1,60}$/), vpc_endpoint_id: 'string' }),
    ),
    sValidator('json', VPCEndpointAssignmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:project_id/vpc_endpoints/:vpc_endpoint_id',
    sValidator(
      'param',
      type({ project_id: type('string').and(/^[a-z0-9-]{1,60}$/), vpc_endpoint_id: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/endpoints',
    sValidator('param', type({ project_id: type('string').and(/^[a-z0-9-]{1,60}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/endpoints',
    sValidator('param', type({ project_id: type('string').and(/^[a-z0-9-]{1,60}$/) })),
    sValidator('json', EndpointCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/endpoints/:endpoint_id',
    sValidator(
      'param',
      type({
        project_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        endpoint_id: type('string').and(/^[a-z0-9-]{1,60}$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:project_id/endpoints/:endpoint_id',
    sValidator(
      'param',
      type({
        project_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        endpoint_id: type('string').and(/^[a-z0-9-]{1,60}$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/projects/:project_id/endpoints/:endpoint_id',
    sValidator(
      'param',
      type({
        project_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        endpoint_id: type('string').and(/^[a-z0-9-]{1,60}$/),
      }),
    ),
    sValidator('json', EndpointUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/endpoints/:endpoint_id/start',
    sValidator(
      'param',
      type({
        project_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        endpoint_id: type('string').and(/^[a-z0-9-]{1,60}$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/endpoints/:endpoint_id/suspend',
    sValidator(
      'param',
      type({
        project_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        endpoint_id: type('string').and(/^[a-z0-9-]{1,60}$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/endpoints/:endpoint_id/restart',
    sValidator(
      'param',
      type({
        project_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        endpoint_id: type('string').and(/^[a-z0-9-]{1,60}$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
