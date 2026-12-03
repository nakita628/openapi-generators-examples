import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator('param', z.object({ teamID: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/teams/:teamID/limits',
    sValidator('param', z.object({ teamID: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/sandboxes/:sandboxID/record',
    sValidator('param', z.object({ sandboxID: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/templates/search',
    sValidator(
      'query',
      z.object({
        search: z.string().max(256).exactOptional(),
        sort: z
          .enum(['created_at_desc', 'created_at_asc', 'updated_at_desc', 'updated_at_asc'])
          .default('created_at_desc')
          .exactOptional(),
        public: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(50)
          .exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/builds',
    sValidator(
      'query',
      z.object({
        build_id_or_template: z.string().exactOptional(),
        statuses: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(BuildStatusSchema),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(50)
          .exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/builds/statuses',
    sValidator(
      'query',
      z.object({
        build_ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()).max(100),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/builds/:buildID',
    sValidator('param', z.object({ buildID: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/admin/sandboxes/:sandboxID/overview',
    sValidator('param', z.object({ sandboxID: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/admin/sandboxes/:sandboxID/builds',
    sValidator('param', z.object({ sandboxID: z.string() })),
    sValidator(
      'query',
      z.object({
        statusGroup: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(AdminSandboxBuildStatusGroupSchema),
          )
          .exactOptional(),
        tag: z.string().min(1).default('default').exactOptional(),
        order: OrderDirectionSchema.exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/unstable/admin/sandboxes/:sandboxID/builds/restore',
    sValidator('param', z.object({ sandboxID: z.string() })),
    sValidator('json', AdminSandboxBuildRestoreRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/unstable/management/telemetry/names', (c) => { throw new Error('Not implemented') })
  .delete(
    '/unstable/management/clusters/:clusterID',
    sValidator('param', z.object({ clusterID: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/unstable/management/clusters/:clusterID/registration',
    sValidator('param', z.object({ clusterID: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/management/clusters/:clusterID/projects',
    sValidator('param', z.object({ clusterID: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/unstable/management/clusters/:clusterID/deletion',
    sValidator('param', z.object({ clusterID: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/management/clusters/:clusterID/destroy-readiness',
    sValidator('param', z.object({ clusterID: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/unstable/management/projects/:projectID',
    sValidator('param', z.object({ projectID: z.uuid() })),
    sValidator('json', ManagementProjectUpsertRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/unstable/management/projects/:projectID',
    sValidator('param', z.object({ projectID: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/unstable/management/projects/:projectID/members/:userID',
    sValidator('param', z.object({ projectID: z.uuid(), userID: z.uuid() })),
    sValidator('json', ManagementProjectMemberApplyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/unstable/management/projects/:projectID/limits',
    sValidator('param', z.object({ projectID: z.uuid() })),
    sValidator('json', ManagementProjectLimitsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/unstable/management/projects/:projectID/settings',
    sValidator('param', z.object({ projectID: z.uuid() })),
    sValidator('json', ManagementProjectSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/unstable/management/projects/:projectID/block',
    sValidator('param', z.object({ projectID: z.uuid() })),
    sValidator('json', ManagementProjectBlockRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/unstable/management/projects/:projectID/ban',
    sValidator('param', z.object({ projectID: z.uuid() })),
    sValidator('json', ManagementProjectBanRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/unstable/admin/teams/query', sValidator('json', AdminTeamListRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/unstable/admin/teams/bans', sValidator('json', AdminTeamsBanRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/unstable/admin/teams/:teamID',
    sValidator('param', z.object({ teamID: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/unstable/admin/teams/:teamID/scheduling-labels',
    sValidator('param', z.object({ teamID: z.uuid() })),
    sValidator('json', AdminTeamSchedulingLabelsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/unstable/admin/teams/:teamID/ban',
    sValidator('param', z.object({ teamID: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/unstable/admin/teams/:teamID/ban',
    sValidator('param', z.object({ teamID: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/unstable/admin/clusters/team-counts', (c) => { throw new Error('Not implemented') })
  .get(
    '/unstable/admin/clusters/:clusterID/teams',
    sValidator('param', z.object({ clusterID: z.uuid() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(0)
          .exactOptional(),
        sortBy: z.enum(['createdAt', 'name']).default('createdAt').exactOptional(),
        sortOrder: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/admin/templates/aliases',
    sValidator(
      'query',
      z.object({
        search: z.string().min(1),
        nextToken: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/unstable/admin/templates/aliases',
    sValidator('json', AdminTemplateAliasCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/unstable/admin/templates/aliases/resolve',
    sValidator('json', AdminTemplateAliasResolveRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/unstable/admin/templates/aliases/:aliasID',
    sValidator('param', z.object({ aliasID: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/unstable/admin/templates/defaults',
    sValidator('json', AdminDefaultTemplateCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/unstable/admin/templates/defaults/:templateID',
    sValidator('param', z.object({ templateID: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/unstable/admin/templates/defaults/:templateID',
    sValidator('param', z.object({ templateID: z.string() })),
    sValidator('json', AdminDefaultTemplateUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/admin/templates/lookup',
    sValidator('query', z.object({ query: z.string().min(1) })),
    (c) => { throw new Error('Not implemented') },
  )
