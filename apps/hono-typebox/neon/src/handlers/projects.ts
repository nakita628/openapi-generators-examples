import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
        operation_id: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 400,
              () => 'must be <= 400',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        search: Type.Optional(Type.String()),
        org_id: Type.Optional(Type.String({ pattern: '^[a-z0-9-]{1,60}$' })),
        timeout: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/projects', tbValidator('json', ProjectCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/projects/shared',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 400,
              () => 'must be <= 400',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        search: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id',
    tbValidator(
      'param',
      Type.Object({ project_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:project_id',
    tbValidator(
      'param',
      Type.Object({ project_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/projects/:project_id',
    tbValidator(
      'param',
      Type.Object({ project_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }) }),
    ),
    tbValidator('json', ProjectUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/operations',
    tbValidator(
      'param',
      Type.Object({ project_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/permissions',
    tbValidator(
      'param',
      Type.Object({ project_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/permissions',
    tbValidator(
      'param',
      Type.Object({ project_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }) }),
    ),
    tbValidator('json', GrantPermissionToProjectRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:project_id/permissions/:permission_id',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
        permission_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/jwks',
    tbValidator(
      'param',
      Type.Object({ project_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/jwks',
    tbValidator(
      'param',
      Type.Object({ project_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }) }),
    ),
    tbValidator('json', AddProjectJWKSRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:project_id/jwks/:jwks_id',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
        jwks_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/connection_uri',
    tbValidator(
      'param',
      Type.Object({ project_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        branch_id: Type.Optional(Type.String({ pattern: '^[a-z0-9-]{1,60}$' })),
        endpoint_id: Type.Optional(Type.String({ pattern: '^[a-z0-9-]{1,60}$' })),
        database_name: Type.String(),
        role_name: Type.String(),
        pooled: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/branches',
    tbValidator(
      'param',
      Type.Object({ project_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        search: Type.Optional(Type.String()),
        sort_by: Type.Optional(
          Type.Union(
            [Type.Literal('name'), Type.Literal('created_at'), Type.Literal('updated_at')],
            { default: 'updated_at' },
          ),
        ),
        cursor: Type.Optional(Type.String()),
        sort_order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 10000,
              () => 'must be <= 10000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/branches',
    tbValidator(
      'param',
      Type.Object({ project_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }) }),
    ),
    tbValidator(
      'json',
      Type.Intersect([BranchCreateRequestSchema, AnnotationCreateValueRequestSchema]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/branches/count',
    tbValidator(
      'param',
      Type.Object({ project_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }) }),
    ),
    tbValidator('query', Type.Object({ search: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/branches/:branch_id',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
        branch_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:project_id/branches/:branch_id',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
        branch_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/projects/:project_id/branches/:branch_id',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
        branch_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
      }),
    ),
    tbValidator('json', BranchUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/branches/:branch_id/restore',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
        branch_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
      }),
    ),
    tbValidator('json', BranchRestoreRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/branches/:branch_id/schema',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
        branch_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        db_name: Type.String(),
        lsn: Type.Optional(Type.String()),
        timestamp: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2022-11-30T20:09:48Z'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/branches/:branch_id/compare_schema',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
        branch_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        base_branch_id: Type.Optional(Type.String({ pattern: '^[a-z0-9-]{1,60}$' })),
        db_name: Type.String(),
        lsn: Type.Optional(Type.String()),
        timestamp: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2022-11-30T20:09:48Z'] }),
        ),
        base_lsn: Type.Optional(Type.String()),
        base_timestamp: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2022-11-30T20:09:48Z'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/branches/:branch_id/set_as_default',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
        branch_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/branches/:branch_id/endpoints',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
        branch_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/branches/:branch_id/databases',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
        branch_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/branches/:branch_id/databases',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
        branch_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
      }),
    ),
    tbValidator('json', DatabaseCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/branches/:branch_id/databases/:database_name',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
        branch_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
        database_name: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:project_id/branches/:branch_id/databases/:database_name',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
        branch_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
        database_name: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/projects/:project_id/branches/:branch_id/databases/:database_name',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
        branch_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
        database_name: Type.String(),
      }),
    ),
    tbValidator('json', DatabaseUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/branches/:branch_id/roles',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
        branch_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/branches/:branch_id/roles',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
        branch_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
      }),
    ),
    tbValidator('json', RoleCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/branches/:branch_id/roles/:role_name',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
        branch_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
        role_name: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:project_id/branches/:branch_id/roles/:role_name',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
        branch_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
        role_name: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/branches/:branch_id/roles/:role_name/reveal_password',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
        branch_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
        role_name: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/branches/:branch_id/roles/:role_name/reset_password',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
        branch_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
        role_name: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/vpc_endpoints',
    tbValidator(
      'param',
      Type.Object({ project_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/vpc_endpoints/:vpc_endpoint_id',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
        vpc_endpoint_id: Type.String(),
      }),
    ),
    tbValidator('json', VPCEndpointAssignmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:project_id/vpc_endpoints/:vpc_endpoint_id',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
        vpc_endpoint_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/endpoints',
    tbValidator(
      'param',
      Type.Object({ project_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/endpoints',
    tbValidator(
      'param',
      Type.Object({ project_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }) }),
    ),
    tbValidator('json', EndpointCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/endpoints/:endpoint_id',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
        endpoint_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:project_id/endpoints/:endpoint_id',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
        endpoint_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/projects/:project_id/endpoints/:endpoint_id',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
        endpoint_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
      }),
    ),
    tbValidator('json', EndpointUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/endpoints/:endpoint_id/start',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
        endpoint_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/endpoints/:endpoint_id/suspend',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
        endpoint_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/endpoints/:endpoint_id/restart',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
        endpoint_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
