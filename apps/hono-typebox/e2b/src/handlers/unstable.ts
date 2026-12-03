import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  OrderDirectionSchema,
  AdminSandboxBuildStatusGroupSchema,
  AdminSandboxBuildRestoreRequestSchema,
  AdminTeamListRequestSchema,
  AdminTeamSchedulingLabelsSchema,
  AdminTeamsBanRequestSchema,
  AdminTemplateAliasResolveRequestSchema,
  AdminTemplateAliasCreateRequestSchema,
  AdminDefaultTemplateCreateRequestSchema,
  AdminDefaultTemplateUpdateRequestSchema,
  BuildStatusSchema,
  ManagementProjectSettingsRequestSchema,
  ManagementProjectUpsertRequestSchema,
  ManagementProjectMemberApplyRequestSchema,
  ManagementProjectBlockRequestSchema,
  ManagementProjectBanRequestSchema,
  ManagementProjectLimitsSchema,
} from '../components'

export const unstableHandler = new Hono()
  .get(
    '/unstable/teams/:teamID/status',
    tbValidator('param', Type.Object({ teamID: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/teams/:teamID/limits',
    tbValidator('param', Type.Object({ teamID: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/sandboxes/:sandboxID/record',
    tbValidator('param', Type.Object({ sandboxID: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/templates/search',
    tbValidator(
      'query',
      Type.Object({
        search: Type.Optional(Type.String({ maxLength: 256 })),
        sort: Type.Optional(
          Type.Union(
            [
              Type.Literal('created_at_desc'),
              Type.Literal('created_at_asc'),
              Type.Literal('updated_at_desc'),
              Type.Literal('updated_at_asc'),
            ],
            { default: 'created_at_desc' },
          ),
        ),
        public: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/builds',
    tbValidator(
      'query',
      Type.Object({
        build_id_or_template: Type.Optional(Type.String()),
        statuses: Type.Optional(Type.Array(BuildStatusSchema)),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/builds/statuses',
    tbValidator(
      'query',
      Type.Object({ build_ids: Type.Array(Type.String({ format: 'uuid' }), { maxItems: 100 }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/builds/:buildID',
    tbValidator('param', Type.Object({ buildID: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/admin/sandboxes/:sandboxID/overview',
    tbValidator('param', Type.Object({ sandboxID: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/admin/sandboxes/:sandboxID/builds',
    tbValidator('param', Type.Object({ sandboxID: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        statusGroup: Type.Optional(Type.Array(AdminSandboxBuildStatusGroupSchema)),
        tag: Type.Optional(Type.String({ minLength: 1, default: 'default' })),
        order: Type.Optional(OrderDirectionSchema),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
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
    '/unstable/admin/sandboxes/:sandboxID/builds/restore',
    tbValidator('param', Type.Object({ sandboxID: Type.String() })),
    tbValidator('json', AdminSandboxBuildRestoreRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/unstable/management/telemetry/names', (c) => { throw new Error('Not implemented') })
  .delete(
    '/unstable/management/clusters/:clusterID',
    tbValidator('param', Type.Object({ clusterID: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/unstable/management/clusters/:clusterID/registration',
    tbValidator('param', Type.Object({ clusterID: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/management/clusters/:clusterID/projects',
    tbValidator('param', Type.Object({ clusterID: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/unstable/management/clusters/:clusterID/deletion',
    tbValidator('param', Type.Object({ clusterID: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/management/clusters/:clusterID/destroy-readiness',
    tbValidator('param', Type.Object({ clusterID: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/unstable/management/projects/:projectID',
    tbValidator('param', Type.Object({ projectID: Type.String({ format: 'uuid' }) })),
    tbValidator('json', ManagementProjectUpsertRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/unstable/management/projects/:projectID',
    tbValidator('param', Type.Object({ projectID: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/unstable/management/projects/:projectID/members/:userID',
    tbValidator(
      'param',
      Type.Object({
        projectID: Type.String({ format: 'uuid' }),
        userID: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', ManagementProjectMemberApplyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/unstable/management/projects/:projectID/limits',
    tbValidator('param', Type.Object({ projectID: Type.String({ format: 'uuid' }) })),
    tbValidator('json', ManagementProjectLimitsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/unstable/management/projects/:projectID/settings',
    tbValidator('param', Type.Object({ projectID: Type.String({ format: 'uuid' }) })),
    tbValidator('json', ManagementProjectSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/unstable/management/projects/:projectID/block',
    tbValidator('param', Type.Object({ projectID: Type.String({ format: 'uuid' }) })),
    tbValidator('json', ManagementProjectBlockRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/unstable/management/projects/:projectID/ban',
    tbValidator('param', Type.Object({ projectID: Type.String({ format: 'uuid' }) })),
    tbValidator('json', ManagementProjectBanRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/unstable/admin/teams/query', tbValidator('json', AdminTeamListRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/unstable/admin/teams/bans', tbValidator('json', AdminTeamsBanRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/unstable/admin/teams/:teamID',
    tbValidator('param', Type.Object({ teamID: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/unstable/admin/teams/:teamID/scheduling-labels',
    tbValidator('param', Type.Object({ teamID: Type.String({ format: 'uuid' }) })),
    tbValidator('json', AdminTeamSchedulingLabelsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/unstable/admin/teams/:teamID/ban',
    tbValidator('param', Type.Object({ teamID: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/unstable/admin/teams/:teamID/ban',
    tbValidator('param', Type.Object({ teamID: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/unstable/admin/clusters/team-counts', (c) => { throw new Error('Not implemented') })
  .get(
    '/unstable/admin/clusters/:clusterID/teams',
    tbValidator('param', Type.Object({ clusterID: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sortBy: Type.Optional(
          Type.Union([Type.Literal('createdAt'), Type.Literal('name')], { default: 'createdAt' }),
        ),
        sortOrder: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/admin/templates/aliases',
    tbValidator(
      'query',
      Type.Object({
        search: Type.String({ minLength: 1 }),
        nextToken: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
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
    '/unstable/admin/templates/aliases',
    tbValidator('json', AdminTemplateAliasCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/unstable/admin/templates/aliases/resolve',
    tbValidator('json', AdminTemplateAliasResolveRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/unstable/admin/templates/aliases/:aliasID',
    tbValidator('param', Type.Object({ aliasID: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/unstable/admin/templates/defaults',
    tbValidator('json', AdminDefaultTemplateCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/unstable/admin/templates/defaults/:templateID',
    tbValidator('param', Type.Object({ templateID: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/unstable/admin/templates/defaults/:templateID',
    tbValidator('param', Type.Object({ templateID: Type.String() })),
    tbValidator('json', AdminDefaultTemplateUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/admin/templates/lookup',
    tbValidator('query', Type.Object({ query: Type.String({ minLength: 1 }) })),
    (c) => { throw new Error('Not implemented') },
  )
