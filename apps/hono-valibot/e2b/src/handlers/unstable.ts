import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('param', v.object({ teamID: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/teams/:teamID/limits',
    sValidator('param', v.object({ teamID: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/sandboxes/:sandboxID/record',
    sValidator('param', v.object({ sandboxID: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/templates/search',
    sValidator(
      'query',
      v.object({
        search: v.optional(v.pipe(v.string(), v.maxCodePoints(256))),
        sort: v.optional(
          v.picklist(['created_at_desc', 'created_at_asc', 'updated_at_desc', 'updated_at_asc']),
          'created_at_desc',
        ),
        public: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        cursor: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/builds',
    sValidator(
      'query',
      v.object({
        build_id_or_template: v.optional(v.string()),
        statuses: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(BuildStatusSchema),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        cursor: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/builds/statuses',
    sValidator(
      'query',
      v.object({
        build_ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.maxLength(100),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/builds/:buildID',
    sValidator('param', v.object({ buildID: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/admin/sandboxes/:sandboxID/overview',
    sValidator('param', v.object({ sandboxID: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/admin/sandboxes/:sandboxID/builds',
    sValidator('param', v.object({ sandboxID: v.string() })),
    sValidator(
      'query',
      v.object({
        statusGroup: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(AdminSandboxBuildStatusGroupSchema),
          ),
        ),
        tag: v.optional(v.pipe(v.string(), v.minCodePoints(1)), 'default'),
        order: v.optional(OrderDirectionSchema),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/unstable/admin/sandboxes/:sandboxID/builds/restore',
    sValidator('param', v.object({ sandboxID: v.string() })),
    sValidator('json', AdminSandboxBuildRestoreRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/unstable/management/telemetry/names', (c) => { throw new Error('Not implemented') })
  .delete(
    '/unstable/management/clusters/:clusterID',
    sValidator(
      'param',
      v.object({
        clusterID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/unstable/management/clusters/:clusterID/registration',
    sValidator(
      'param',
      v.object({
        clusterID: v.pipe(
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
    '/unstable/management/clusters/:clusterID/projects',
    sValidator(
      'param',
      v.object({
        clusterID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/unstable/management/clusters/:clusterID/deletion',
    sValidator(
      'param',
      v.object({
        clusterID: v.pipe(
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
    '/unstable/management/clusters/:clusterID/destroy-readiness',
    sValidator(
      'param',
      v.object({
        clusterID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/unstable/management/projects/:projectID',
    sValidator(
      'param',
      v.object({
        projectID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('json', ManagementProjectUpsertRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/unstable/management/projects/:projectID',
    sValidator(
      'param',
      v.object({
        projectID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/unstable/management/projects/:projectID/members/:userID',
    sValidator(
      'param',
      v.object({
        projectID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        userID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('json', ManagementProjectMemberApplyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/unstable/management/projects/:projectID/limits',
    sValidator(
      'param',
      v.object({
        projectID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('json', ManagementProjectLimitsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/unstable/management/projects/:projectID/settings',
    sValidator(
      'param',
      v.object({
        projectID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('json', ManagementProjectSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/unstable/management/projects/:projectID/block',
    sValidator(
      'param',
      v.object({
        projectID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('json', ManagementProjectBlockRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/unstable/management/projects/:projectID/ban',
    sValidator(
      'param',
      v.object({
        projectID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('json', ManagementProjectBanRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/unstable/admin/teams/query', sValidator('json', AdminTeamListRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/unstable/admin/teams/bans', sValidator('json', AdminTeamsBanRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/unstable/admin/teams/:teamID',
    sValidator(
      'param',
      v.object({
        teamID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/unstable/admin/teams/:teamID/scheduling-labels',
    sValidator(
      'param',
      v.object({
        teamID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('json', AdminTeamSchedulingLabelsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/unstable/admin/teams/:teamID/ban',
    sValidator(
      'param',
      v.object({
        teamID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/unstable/admin/teams/:teamID/ban',
    sValidator(
      'param',
      v.object({
        teamID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/unstable/admin/clusters/team-counts', (c) => { throw new Error('Not implemented') })
  .get(
    '/unstable/admin/clusters/:clusterID/teams',
    sValidator(
      'param',
      v.object({
        clusterID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        sortBy: v.optional(v.picklist(['createdAt', 'name']), 'createdAt'),
        sortOrder: v.optional(v.picklist(['asc', 'desc']), 'desc'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/admin/templates/aliases',
    sValidator(
      'query',
      v.object({
        search: v.pipe(v.string(), v.minCodePoints(1)),
        nextToken: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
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
    sValidator(
      'param',
      v.object({
        aliasID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/unstable/admin/templates/defaults',
    sValidator('json', AdminDefaultTemplateCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/unstable/admin/templates/defaults/:templateID',
    sValidator('param', v.object({ templateID: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/unstable/admin/templates/defaults/:templateID',
    sValidator('param', v.object({ templateID: v.string() })),
    sValidator('json', AdminDefaultTemplateUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/unstable/admin/templates/lookup',
    sValidator('query', v.object({ query: v.pipe(v.string(), v.minCodePoints(1)) })),
    (c) => { throw new Error('Not implemented') },
  )
