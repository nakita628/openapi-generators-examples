import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
  .get('/unstable/teams/:teamID/status', sValidator('param', type({ teamID: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/unstable/teams/:teamID/limits', sValidator('param', type({ teamID: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/unstable/sandboxes/:sandboxID/record',
    sValidator('param', type({ sandboxID: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/templates/search',
    sValidator(
      'query',
      type({
        'search?': type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
        'sort?': "'created_at_desc' | 'created_at_asc' | 'updated_at_desc' | 'updated_at_asc'",
        'public?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'cursor?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/builds',
    sValidator(
      'query',
      type({
        'build_id_or_template?': 'string',
        'statuses?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(BuildStatusSchema).array(),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'cursor?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/builds/statuses',
    sValidator(
      'query',
      type({
        build_ids: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string.uuid[]').and(type('unknown[] <= 100')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/unstable/builds/:buildID', sValidator('param', type({ buildID: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/unstable/admin/sandboxes/:sandboxID/overview',
    sValidator('param', type({ sandboxID: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/admin/sandboxes/:sandboxID/builds',
    sValidator('param', type({ sandboxID: 'string' })),
    sValidator(
      'query',
      type({
        'statusGroup?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(AdminSandboxBuildStatusGroupSchema).array(),
        ),
        'tag?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'order?': OrderDirectionSchema,
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/unstable/admin/sandboxes/:sandboxID/builds/restore',
    sValidator('param', type({ sandboxID: 'string' })),
    sValidator('json', AdminSandboxBuildRestoreRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/unstable/management/telemetry/names', (c) => { throw new Error('Not implemented') })
  .delete(
    '/unstable/management/clusters/:clusterID',
    sValidator('param', type({ clusterID: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/unstable/management/clusters/:clusterID/registration',
    sValidator('param', type({ clusterID: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/management/clusters/:clusterID/projects',
    sValidator('param', type({ clusterID: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/unstable/management/clusters/:clusterID/deletion',
    sValidator('param', type({ clusterID: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/management/clusters/:clusterID/destroy-readiness',
    sValidator('param', type({ clusterID: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/unstable/management/projects/:projectID',
    sValidator('param', type({ projectID: 'string.uuid' })),
    sValidator('json', ManagementProjectUpsertRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/unstable/management/projects/:projectID',
    sValidator('param', type({ projectID: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/unstable/management/projects/:projectID/members/:userID',
    sValidator('param', type({ projectID: 'string.uuid', userID: 'string.uuid' })),
    sValidator('json', ManagementProjectMemberApplyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/unstable/management/projects/:projectID/limits',
    sValidator('param', type({ projectID: 'string.uuid' })),
    sValidator('json', ManagementProjectLimitsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/unstable/management/projects/:projectID/settings',
    sValidator('param', type({ projectID: 'string.uuid' })),
    sValidator('json', ManagementProjectSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/unstable/management/projects/:projectID/block',
    sValidator('param', type({ projectID: 'string.uuid' })),
    sValidator('json', ManagementProjectBlockRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/unstable/management/projects/:projectID/ban',
    sValidator('param', type({ projectID: 'string.uuid' })),
    sValidator('json', ManagementProjectBanRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/unstable/admin/teams/query', sValidator('json', AdminTeamListRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/unstable/admin/teams/bans', sValidator('json', AdminTeamsBanRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/unstable/admin/teams/:teamID',
    sValidator('param', type({ teamID: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/unstable/admin/teams/:teamID/scheduling-labels',
    sValidator('param', type({ teamID: 'string.uuid' })),
    sValidator('json', AdminTeamSchedulingLabelsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/unstable/admin/teams/:teamID/ban',
    sValidator('param', type({ teamID: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/unstable/admin/teams/:teamID/ban',
    sValidator('param', type({ teamID: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/unstable/admin/clusters/team-counts', (c) => { throw new Error('Not implemented') })
  .get(
    '/unstable/admin/clusters/:clusterID/teams',
    sValidator('param', type({ clusterID: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
        'sortBy?': "'createdAt' | 'name'",
        'sortOrder?': "'asc' | 'desc'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/admin/templates/aliases',
    sValidator(
      'query',
      type({
        search: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'nextToken?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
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
    sValidator('param', type({ aliasID: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/unstable/admin/templates/defaults',
    sValidator('json', AdminDefaultTemplateCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/unstable/admin/templates/defaults/:templateID',
    sValidator('param', type({ templateID: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/unstable/admin/templates/defaults/:templateID',
    sValidator('param', type({ templateID: 'string' })),
    sValidator('json', AdminDefaultTemplateUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/admin/templates/lookup',
    sValidator(
      'query',
      type({
        query: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
