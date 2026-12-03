import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  AddonCreateUpdateSchemaSchema,
  AdvancedPlaygroundRequestSchemaSchema,
  BatchFeaturesSchemaSchema,
  BatchStaleSchemaSchema,
  BulkMetricsSchemaSchema,
  BulkToggleFeaturesSchemaSchema,
  ClientApplicationSchemaSchema,
  ClientMetricsSchemaSchema,
  CloneFeatureSchemaSchema,
  ConstraintSchemaSchema,
  CreateApiTokenSchemaSchema,
  CreateApplicationSchemaSchema,
  CreateContextFieldSchemaSchema,
  CreateDependentFeatureSchemaSchema,
  CreateFeatureSchemaSchema,
  CreateFeatureStrategySchemaSchema,
  CreatePatSchemaSchema,
  CreateProjectApiTokenSchemaSchema,
  CreateStrategySchemaSchema,
  CreateTagSchemaSchema,
  CreateUserSchemaSchema,
  ExportQuerySchemaSchema,
  FeatureLifecycleCompletedSchemaSchema,
  FeedbackCreateSchemaSchema,
  FeedbackUpdateSchemaSchema,
  FrontendApiClientSchemaSchema,
  FrontendApiFeaturesPostSchemaSchema,
  IdSchemaSchema,
  IdsSchemaSchema,
  ImportTogglesSchemaSchema,
  LegalValueSchemaSchema,
  LinkSchemaSchema,
  NameSchemaSchema,
  PasswordSchemaSchema,
  PatchesSchemaSchema,
  PlaygroundFeatureRequestSchemaSchema,
  PlaygroundRequestSchemaSchema,
  ProjectEnvironmentSchemaSchema,
  PublicSignupTokenCreateSchemaSchema,
  PublicSignupTokenUpdateSchemaSchema,
  PushVariantsSchemaSchema,
  RecordUiErrorSchemaSchema,
  RenameTagSchemaSchema,
  SetCorsSchemaSchema,
  SetStrategySortOrderSchemaSchema,
  SortOrderSchemaSchema,
  TagSchemaSchema,
  TagTypeSchemaSchema,
  TagsBulkAddSchemaSchema,
  ToggleMaintenanceSchemaSchema,
  UpdateApiTokenSchemaSchema,
  UpdateContextFieldSchemaSchema,
  UpdateFeatureSchemaSchema,
  UpdateFeatureStrategySchemaSchema,
  UpdateFeatureStrategySegmentsSchemaSchema,
  UpdateFeatureTypeLifetimeSchemaSchema,
  UpdateStrategySchemaSchema,
  UpdateTagTypeSchemaSchema,
  UpdateTagsSchemaSchema,
  UpdateUserSchemaSchema,
  UpsertSegmentSchemaSchema,
  ValidateFeatureSchemaSchema,
  VariantsSchemaSchema,
  ChangeProjectSchemaSchema,
  CreateProjectSchemaSchema,
  ProjectAccessConfigurationSchemaSchema,
  ProjectAddAccessSchemaSchema,
  UpdateProjectSchemaSchema,
  UpdateProjectEnterpriseSettingsSchemaSchema,
  ValidateProjectSchemaSchema,
  MarkNotificationsAsReadSchemaSchema,
  EdgeInstanceDataSchemaSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/admin/projects',
    sValidator(
      'query',
      v.partial(
        v.object({
          archived: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          view: v.literal('core'),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/admin/projects', sValidator('json', CreateProjectSchemaSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/admin/projects/validate', sValidator('json', ValidateProjectSchemaSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/admin/projects/:projectId',
    sValidator('param', v.object({ projectId: v.string() })),
    sValidator('json', UpdateProjectSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId',
    sValidator('param', v.object({ projectId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/settings',
    sValidator('param', v.object({ projectId: v.string() })),
    sValidator('json', UpdateProjectEnterpriseSettingsSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/archive/:projectId',
    sValidator('param', v.object({ projectId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/revive/:projectId',
    sValidator('param', v.object({ projectId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/access',
    sValidator('param', v.object({ projectId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/access',
    sValidator('param', v.object({ projectId: v.string() })),
    sValidator('json', ProjectAccessConfigurationSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/access',
    sValidator('param', v.object({ projectId: v.string() })),
    sValidator('json', ProjectAddAccessSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/roles/:roleId/access',
    sValidator('param', v.object({ roleId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/users/:userId/roles',
    sValidator('param', v.object({ projectId: v.string(), userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/users/:userId/roles',
    sValidator('param', v.object({ projectId: v.string(), userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/groups/:groupId/roles',
    sValidator('param', v.object({ projectId: v.string(), groupId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/groups/:groupId/roles',
    sValidator('param', v.object({ projectId: v.string(), groupId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/changeProject',
    sValidator('param', v.object({ projectId: v.string(), featureName: v.string() })),
    sValidator('json', ChangeProjectSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/permissions', (c) => { throw new Error('Not implemented') })
  .get('/api/admin/metrics/rps', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/metrics/traffic',
    sValidator(
      'query',
      v.object({
        grouping: v.pipe(v.picklist(['daily', 'monthly']), v.metadata({ examples: ['daily'] })),
        from: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.metadata({ examples: ['2024-01-01'] }),
        ),
        to: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.metadata({ examples: ['2024-01-31'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/metrics/connection',
    sValidator(
      'query',
      v.object({
        grouping: v.pipe(v.picklist(['daily', 'monthly']), v.metadata({ examples: ['daily'] })),
        from: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.metadata({ examples: ['2024-01-01'] }),
        ),
        to: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.metadata({ examples: ['2024-01-31'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/metrics/request',
    sValidator(
      'query',
      v.object({
        grouping: v.pipe(v.picklist(['daily', 'monthly']), v.metadata({ examples: ['daily'] })),
        from: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.metadata({ examples: ['2024-01-01'] }),
        ),
        to: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.metadata({ examples: ['2024-01-31'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/notifications', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/admin/notifications/read',
    sValidator('json', MarkNotificationsAsReadSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/insights/lifecycle',
    sValidator(
      'query',
      v.partial(
        v.object({
          projects: v.pipe(v.string(), v.metadata({ examples: ['project1,project2,project3'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/insights',
    sValidator(
      'query',
      v.partial(
        v.object({
          from: v.pipe(v.string(), v.metadata({ examples: ['2024-01-01'] })),
          to: v.pipe(v.string(), v.metadata({ examples: ['2024-01-31'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/email-subscription/:subscription',
    sValidator('param', v.object({ subscription: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/email-subscription/:subscription',
    sValidator('param', v.object({ subscription: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/licensed-users', (c) => { throw new Error('Not implemented') })
  .post('/api/client/metrics/edge', sValidator('json', EdgeInstanceDataSchemaSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/client/edge-licensing/heartbeat', (c) => { throw new Error('Not implemented') })
  .post('/api/admin/features/validate', sValidator('json', ValidateFeatureSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/features/:featureName/tags',
    sValidator('param', v.object({ featureName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/features/:featureName/tags',
    sValidator('param', v.object({ featureName: v.string() })),
    sValidator('json', UpdateTagsSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/features/:featureName/tags',
    sValidator('param', v.object({ featureName: v.string() })),
    sValidator('json', TagSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/features/:featureName/tags/:type/:value',
    sValidator('param', v.object({ featureName: v.string(), type: v.string(), value: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/feature-types', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/admin/feature-types/:id/lifetime',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', UpdateFeatureTypeLifetimeSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/archive/:featureName',
    sValidator('param', v.object({ featureName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/archive/revive/:featureName',
    sValidator('param', v.object({ featureName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/strategies', (c) => { throw new Error('Not implemented') })
  .post('/api/admin/strategies', sValidator('json', CreateStrategySchemaSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/strategies/:name',
    sValidator('param', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/strategies/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator('json', UpdateStrategySchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/strategies/:name',
    sValidator('param', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/strategies/:strategyName/deprecate',
    sValidator('param', v.object({ strategyName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/strategies/:strategyName/reactivate',
    sValidator('param', v.object({ strategyName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/events',
    sValidator('query', v.partial(v.object({ project: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/events/:featureName',
    sValidator('param', v.object({ featureName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/event-creators', (c) => { throw new Error('Not implemented') })
  .post('/api/admin/playground', sValidator('json', PlaygroundRequestSchemaSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/admin/playground/advanced',
    sValidator('json', AdvancedPlaygroundRequestSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/playground/features/:featureName',
    sValidator('param', v.object({ featureName: v.string() })),
    sValidator('json', PlaygroundFeatureRequestSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/metrics/unknown-flags', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/metrics/applications/:appName',
    sValidator('param', v.object({ appName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/metrics/applications/:appName',
    sValidator('param', v.object({ appName: v.string() })),
    sValidator('json', CreateApplicationSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/metrics/applications/:appName',
    sValidator('param', v.object({ appName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/metrics/applications',
    sValidator(
      'query',
      v.partial(
        v.object({
          query: v.pipe(v.string(), v.metadata({ examples: ['first_app'] })),
          offset: v.pipe(v.string(), v.metadata({ examples: ['50'] })),
          limit: v.pipe(v.string(), v.metadata({ examples: ['50'] })),
          sortBy: v.pipe(v.string(), v.metadata({ examples: ['type'] })),
          sortOrder: v.pipe(v.string(), v.metadata({ examples: ['desc'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/metrics/applications/:appName/overview',
    sValidator('param', v.object({ appName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/metrics/instances/:appName/environment/:environment',
    sValidator('param', v.object({ appName: v.string(), environment: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/metrics/sdks/outdated', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/client-metrics/features/:name/raw',
    sValidator('param', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/client-metrics/features/:name',
    sValidator('param', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/user', (c) => { throw new Error('Not implemented') })
  .get('/api/admin/user/profile', (c) => { throw new Error('Not implemented') })
  .post('/api/admin/user/change-password', sValidator('json', PasswordSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/user/roles',
    sValidator('query', v.partial(v.object({ projectId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/user/tokens', (c) => { throw new Error('Not implemented') })
  .post('/api/admin/user/tokens', sValidator('json', CreatePatSchemaSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/admin/user/tokens/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/ui-config', (c) => { throw new Error('Not implemented') })
  .post('/api/admin/ui-config/cors', sValidator('json', SetCorsSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/context',
    sValidator(
      'query',
      v.partial(v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['project'] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/admin/context', sValidator('json', CreateContextFieldSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/context/:contextField',
    sValidator('param', v.object({ contextField: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/context/:contextField',
    sValidator('param', v.object({ contextField: v.string() })),
    sValidator('json', UpdateContextFieldSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/context/:contextField',
    sValidator('param', v.object({ contextField: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/context/:contextField/strategies',
    sValidator('param', v.object({ contextField: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/context/:contextField/legal-values',
    sValidator('param', v.object({ contextField: v.string() })),
    sValidator('json', LegalValueSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/context/:contextField/legal-values/:legalValue',
    sValidator('param', v.object({ contextField: v.string(), legalValue: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/admin/context/validate', sValidator('json', NameSchemaSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/admin/features-batch/export', sValidator('json', ExportQuerySchemaSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/admin/features-batch/validate',
    sValidator('json', ImportTogglesSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/features-batch/import',
    sValidator('json', ImportTogglesSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/tags', (c) => { throw new Error('Not implemented') })
  .post('/api/admin/tags', sValidator('json', CreateTagSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/admin/tags/:type', sValidator('param', v.object({ type: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/tags/:type/:value',
    sValidator('param', v.object({ type: v.string(), value: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/tags/:type/:value',
    sValidator('param', v.object({ type: v.string(), value: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/tags/:type/:value/rename',
    sValidator('param', v.object({ type: v.string(), value: v.string() })),
    sValidator('json', RenameTagSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/tag-types', (c) => { throw new Error('Not implemented') })
  .post('/api/admin/tag-types', sValidator('json', TagTypeSchemaSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/admin/tag-types/validate', sValidator('json', TagTypeSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/admin/tag-types/:name', sValidator('param', v.object({ name: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/admin/tag-types/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator('json', UpdateTagTypeSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/tag-types/:name',
    sValidator('param', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/tag-types/:name/values',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(v.string(), v.metadata({ examples: ['50'] })),
          offset: v.pipe(v.string(), v.metadata({ examples: ['50'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/addons',
    sValidator('query', v.partial(v.object({ project: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/admin/addons', sValidator('json', AddonCreateUpdateSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/admin/addons/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/admin/addons/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', AddonCreateUpdateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/admin/addons/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/addons/:id/events',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(v.string(), v.metadata({ examples: ['50'] })),
          offset: v.pipe(v.string(), v.metadata({ examples: ['50'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/api-tokens',
    sValidator(
      'query',
      v.partial(
        v.object({
          appName: v.pipe(
            v.pipe(v.string(), v.regex(/^IS:.+$/)),
            v.metadata({ examples: ['IS:my-application-name'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/admin/api-tokens', sValidator('json', CreateApiTokenSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/api-tokens/:name',
    sValidator('param', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/api-tokens/:token',
    sValidator('param', v.object({ token: v.string() })),
    sValidator('json', UpdateApiTokenSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/api-tokens/:token',
    sValidator('param', v.object({ token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/user-admin/inactive', (c) => { throw new Error('Not implemented') })
  .post('/api/admin/user-admin/inactive/delete', sValidator('json', IdsSchemaSchema), (c) => { throw new Error('Not implemented') })
  .delete('/api/admin/user-admin/inactive/delete', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/admin/user-admin/validate-password',
    sValidator('json', PasswordSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/user-admin/:id/change-password',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('json', PasswordSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/admin/user-admin/reset-password', sValidator('json', IdSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/admin/user-admin', (c) => { throw new Error('Not implemented') })
  .post('/api/admin/user-admin', sValidator('json', CreateUserSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/user-admin/search',
    sValidator('query', v.partial(v.object({ q: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/user-admin/access', (c) => { throw new Error('Not implemented') })
  .get('/api/admin/user-admin/admin-count', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/user-admin/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/user-admin/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('json', UpdateUserSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/user-admin/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/admin/user-admin/scim-users', (c) => { throw new Error('Not implemented') })
  .post('/api/admin/feedback', sValidator('json', FeedbackCreateSchemaSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/admin/feedback/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', FeedbackUpdateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/overview',
    sValidator('param', v.object({ projectId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/dora',
    sValidator('param', v.object({ projectId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/applications',
    sValidator('param', v.object({ projectId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          query: v.pipe(v.string(), v.metadata({ examples: ['first_app'] })),
          offset: v.pipe(v.string(), v.metadata({ examples: ['50'] })),
          limit: v.pipe(v.string(), v.metadata({ examples: ['50'] })),
          sortBy: v.pipe(v.string(), v.metadata({ examples: ['type'] })),
          sortOrder: v.pipe(v.string(), v.metadata({ examples: ['desc'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/flag-creators',
    sValidator('param', v.object({ projectId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/sdks/outdated',
    sValidator('param', v.object({ projectId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment',
    sValidator(
      'param',
      v.object({ projectId: v.string(), featureName: v.string(), environment: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/off',
    sValidator(
      'param',
      v.object({ projectId: v.string(), featureName: v.string(), environment: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/on',
    sValidator(
      'param',
      v.object({ projectId: v.string(), featureName: v.string(), environment: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/bulk_features/environments/:environment/on',
    sValidator('param', v.object({ projectId: v.string(), environment: v.string() })),
    sValidator('json', BulkToggleFeaturesSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/bulk_features/environments/:environment/off',
    sValidator('param', v.object({ projectId: v.string(), environment: v.string() })),
    sValidator('json', BulkToggleFeaturesSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/strategies',
    sValidator(
      'param',
      v.object({ projectId: v.string(), featureName: v.string(), environment: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/strategies',
    sValidator(
      'param',
      v.object({ projectId: v.string(), featureName: v.string(), environment: v.string() }),
    ),
    sValidator('json', CreateFeatureStrategySchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/strategies/:strategyId',
    sValidator(
      'param',
      v.object({
        projectId: v.string(),
        featureName: v.string(),
        environment: v.string(),
        strategyId: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/strategies/:strategyId',
    sValidator(
      'param',
      v.object({
        projectId: v.string(),
        featureName: v.string(),
        environment: v.string(),
        strategyId: v.string(),
      }),
    ),
    sValidator('json', UpdateFeatureStrategySchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/strategies/:strategyId',
    sValidator(
      'param',
      v.object({
        projectId: v.string(),
        featureName: v.string(),
        environment: v.string(),
        strategyId: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/strategies/:strategyId',
    sValidator(
      'param',
      v.object({
        projectId: v.string(),
        featureName: v.string(),
        environment: v.string(),
        strategyId: v.string(),
      }),
    ),
    sValidator('json', PatchesSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/strategies/set-sort-order',
    sValidator(
      'param',
      v.object({ projectId: v.string(), featureName: v.string(), environment: v.string() }),
    ),
    sValidator('json', SetStrategySortOrderSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/features',
    sValidator('param', v.object({ projectId: v.string() })),
    sValidator('query', v.partial(v.object({ view: v.literal('core') }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/features',
    sValidator('param', v.object({ projectId: v.string() })),
    sValidator('json', CreateFeatureSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/clone',
    sValidator('param', v.object({ projectId: v.string(), featureName: v.string() })),
    sValidator('json', CloneFeatureSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/features/:featureName',
    sValidator('param', v.object({ projectId: v.string(), featureName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/features/:featureName',
    sValidator('param', v.object({ projectId: v.string(), featureName: v.string() })),
    sValidator('json', UpdateFeatureSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/features/:featureName',
    sValidator('param', v.object({ projectId: v.string(), featureName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/admin/projects/:projectId/features/:featureName',
    sValidator('param', v.object({ projectId: v.string(), featureName: v.string() })),
    sValidator('json', PatchesSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/stale',
    sValidator('param', v.object({ projectId: v.string() })),
    sValidator('json', BatchStaleSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/tags',
    sValidator('param', v.object({ projectId: v.string() })),
    sValidator('json', TagsBulkAddSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/features/:child/dependencies',
    sValidator('param', v.object({ projectId: v.string(), child: v.string() })),
    sValidator('json', CreateDependentFeatureSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/features/:child/dependencies',
    sValidator('param', v.object({ projectId: v.string(), child: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/features/:child/dependencies/:parent',
    sValidator('param', v.object({ projectId: v.string(), child: v.string(), parent: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/features/:child/parents',
    sValidator('param', v.object({ projectId: v.string(), child: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/features/:parent/parent-variants',
    sValidator('param', v.object({ projectId: v.string(), parent: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/dependencies',
    sValidator('param', v.object({ projectId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/environments',
    sValidator('param', v.object({ projectId: v.string() })),
    sValidator('json', ProjectEnvironmentSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/environments/:environment',
    sValidator('param', v.object({ projectId: v.string(), environment: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/environments/:environment/default-strategy',
    sValidator('param', v.object({ projectId: v.string(), environment: v.string() })),
    sValidator('json', CreateFeatureStrategySchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/health-report',
    sValidator('param', v.object({ projectId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/variants',
    sValidator(
      'param',
      v.object({ projectId: v.string(), featureName: v.string(), environment: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/variants',
    sValidator(
      'param',
      v.object({ projectId: v.string(), featureName: v.string(), environment: v.string() }),
    ),
    sValidator('json', VariantsSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/variants',
    sValidator(
      'param',
      v.object({ projectId: v.string(), featureName: v.string(), environment: v.string() }),
    ),
    sValidator('json', PatchesSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/features/:featureName/variants-batch',
    sValidator('param', v.object({ projectId: v.string(), featureName: v.string() })),
    sValidator('json', PushVariantsSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/api-tokens',
    sValidator('param', v.object({ projectId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/api-tokens',
    sValidator('param', v.object({ projectId: v.string() })),
    sValidator('json', CreateProjectApiTokenSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/api-tokens/:token',
    sValidator('param', v.object({ projectId: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/delete',
    sValidator('param', v.object({ projectId: v.string() })),
    sValidator('json', BatchFeaturesSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/revive',
    sValidator('param', v.object({ projectId: v.string() })),
    sValidator('json', BatchFeaturesSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/archive/validate',
    sValidator('param', v.object({ projectId: v.string() })),
    sValidator('json', BatchFeaturesSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/archive',
    sValidator('param', v.object({ projectId: v.string() })),
    sValidator('json', BatchFeaturesSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/insights',
    sValidator('param', v.object({ projectId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/status',
    sValidator('param', v.object({ projectId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/features/:featureName/lifecycle',
    sValidator('param', v.object({ projectId: v.string(), featureName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/lifecycle/complete',
    sValidator('param', v.object({ projectId: v.string(), featureName: v.string() })),
    sValidator('json', FeatureLifecycleCompletedSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/lifecycle/uncomplete',
    sValidator('param', v.object({ projectId: v.string(), featureName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/link',
    sValidator('param', v.object({ projectId: v.string(), featureName: v.string() })),
    sValidator('json', LinkSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/features/:featureName/link/:linkId',
    sValidator(
      'param',
      v.object({ projectId: v.string(), featureName: v.string(), linkId: v.string() }),
    ),
    sValidator('json', LinkSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/features/:featureName/link/:linkId',
    sValidator(
      'param',
      v.object({ projectId: v.string(), featureName: v.string(), linkId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/context',
    sValidator('param', v.object({ projectId: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['project'] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/context',
    sValidator('param', v.object({ projectId: v.string() })),
    sValidator('json', CreateContextFieldSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/context/:contextField',
    sValidator('param', v.object({ projectId: v.string(), contextField: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/context/:contextField',
    sValidator('param', v.object({ projectId: v.string(), contextField: v.string() })),
    sValidator('json', UpdateContextFieldSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/context/:contextField',
    sValidator('param', v.object({ projectId: v.string(), contextField: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/context/:contextField/strategies',
    sValidator('param', v.object({ projectId: v.string(), contextField: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/context/:contextField/legal-values',
    sValidator('param', v.object({ projectId: v.string(), contextField: v.string() })),
    sValidator('json', LegalValueSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/context/:contextField/legal-values/:legalValue',
    sValidator(
      'param',
      v.object({ projectId: v.string(), contextField: v.string(), legalValue: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/context/validate',
    sValidator('param', v.object({ projectId: v.string() })),
    sValidator('json', NameSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/addons',
    sValidator('param', v.object({ projectId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/addons',
    sValidator('param', v.object({ projectId: v.string() })),
    sValidator('json', AddonCreateUpdateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/addons/:id',
    sValidator('param', v.object({ projectId: v.string(), id: v.string() })),
    sValidator('json', AddonCreateUpdateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/lifecycle/count', (c) => { throw new Error('Not implemented') })
  .get('/api/admin/personal-dashboard', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/personal-dashboard/:projectId',
    sValidator('param', v.object({ projectId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/environments', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/environments/:name',
    sValidator('param', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/environments/project/:projectId',
    sValidator('param', v.object({ projectId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/api/admin/environments/sort-order', sValidator('json', SortOrderSchemaSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/admin/environments/:name/on',
    sValidator('param', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/environments/:name/off',
    sValidator('param', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/admin/splash/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post('/api/admin/constraints/validate', sValidator('json', ConstraintSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/admin/invite-link/tokens', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/admin/invite-link/tokens',
    sValidator('json', PublicSignupTokenCreateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/invite-link/tokens/:token',
    sValidator('param', v.object({ token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/invite-link/tokens/:token',
    sValidator('param', v.object({ token: v.string() })),
    sValidator('json', PublicSignupTokenUpdateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/instance-admin/statistics/csv', (c) => { throw new Error('Not implemented') })
  .get('/api/admin/instance-admin/statistics', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/admin/projects/:projectId/features/:featureName/favorites',
    sValidator('param', v.object({ projectId: v.string(), featureName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/features/:featureName/favorites',
    sValidator('param', v.object({ projectId: v.string(), featureName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/favorites',
    sValidator('param', v.object({ projectId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/favorites',
    sValidator('param', v.object({ projectId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/admin/segments/validate', sValidator('json', NameSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/segments/strategies/:strategyId',
    sValidator('param', v.object({ strategyId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/segments/strategies',
    sValidator('json', UpdateFeatureStrategySegmentsSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/segments/:id/strategies',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/segments/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/segments/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('json', UpsertSegmentSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/segments/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/segments', (c) => { throw new Error('Not implemented') })
  .post('/api/admin/segments', sValidator('json', UpsertSegmentSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/admin/maintenance', (c) => { throw new Error('Not implemented') })
  .post('/api/admin/maintenance', sValidator('json', ToggleMaintenanceSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/admin/telemetry/settings', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/search/features',
    sValidator(
      'query',
      v.partial(
        v.object({
          query: v.pipe(v.string(), v.metadata({ examples: ['feature_a'] })),
          project: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$/),
            ),
            v.metadata({ examples: ['IS:default'] }),
          ),
          state: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$/),
            ),
            v.metadata({ examples: ['IS:active'] }),
          ),
          lifecycle: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$/),
            ),
            v.metadata({ examples: ['IS:initial'] }),
          ),
          type: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$/),
            ),
            v.metadata({ examples: ['IS:release'] }),
          ),
          createdBy: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$/),
            ),
            v.metadata({ examples: ['IS:1'] }),
          ),
          tag: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(INCLUDE|DO_NOT_INCLUDE|INCLUDE_ALL_OF|INCLUDE_ANY_OF|EXCLUDE_IF_ANY_OF|EXCLUDE_ALL):([^:,]+:.+?)(,\s*[^:,]+:.+?)*$/,
              ),
            ),
            v.metadata({ examples: ['INCLUDE:simple:my_tag'] }),
          ),
          segment: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(INCLUDE|DO_NOT_INCLUDE|INCLUDE_ALL_OF|INCLUDE_ANY_OF|EXCLUDE_IF_ANY_OF|EXCLUDE_ALL):(.*?)(,([a-zA-Z0-9_]+))*$/,
              ),
            ),
            v.metadata({ examples: ['INCLUDE:pro-users'] }),
          ),
          status: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.metadata({ examples: ['production:enabled'] }))),
          ),
          offset: v.pipe(v.string(), v.metadata({ examples: ['50'] })),
          limit: v.pipe(v.string(), v.metadata({ examples: ['50'] })),
          sortBy: v.pipe(v.string(), v.metadata({ examples: ['type'] })),
          sortOrder: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['desc'] })),
          favoritesFirst: v.pipe(v.string(), v.metadata({ examples: ['true'] })),
          archived: v.pipe(
            v.pipe(v.string(), v.regex(/^IS:(true|false)$/)),
            v.metadata({ examples: ['IS:true'] }),
          ),
          favorite: v.pipe(
            v.pipe(v.string(), v.regex(/^(IS|IS_ANY_OF):(true|false)(,(true|false))*$/)),
            v.metadata({ examples: ['IS:true'] }),
          ),
          createdAt: v.pipe(
            v.pipe(v.string(), v.regex(/^(IS_BEFORE|IS_ON_OR_AFTER):\d{4}-\d{2}-\d{2}$/)),
            v.metadata({ examples: ['IS_ON_OR_AFTER:2023-01-28'] }),
          ),
          lastSeenAt: v.pipe(
            v.pipe(v.string(), v.regex(/^(IS_BEFORE|IS_ON_OR_AFTER):\d{4}-\d{2}-\d{2}$/)),
            v.metadata({ examples: ['IS_ON_OR_AFTER:2023-01-28'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/search/events',
    sValidator(
      'query',
      v.object({
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['admin@example.com'] }))),
        id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^(IS|IS_ANY_OF):(.*?)(,([0-9]+))*$/)),
            v.metadata({ examples: ['IS:123'] }),
          ),
        ),
        groupId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^(IS|IS_ANY_OF):(.*?)(,([0-9]+))*$/)),
            v.metadata({ examples: ['IS:123'] }),
          ),
        ),
        feature: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$/)),
            v.metadata({ examples: ['IS:myfeature'] }),
          ),
        ),
        project: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$/)),
            v.metadata({ examples: ['IS:default'] }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$/)),
            v.metadata({ examples: ['IS:change-added'] }),
          ),
        ),
        createdBy: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$/)),
            v.metadata({ examples: ['IS:2'] }),
          ),
        ),
        from: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^(IS):\d{4}-\d{2}-\d{2}$/)),
            v.metadata({ examples: ['IS:2024-01-01'] }),
          ),
        ),
        to: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^(IS):\d{4}-\d{2}-\d{2}$/)),
            v.metadata({ examples: ['IS:2024-01-31'] }),
          ),
        ),
        offset: v.pipe(v.optional(v.string(), '0'), v.metadata({ examples: ['50'] })),
        limit: v.pipe(v.optional(v.string(), '50'), v.metadata({ examples: ['50'] })),
        environment: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$/)),
            v.metadata({ examples: ['IS:production'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/flag-creators',
    sValidator(
      'query',
      v.partial(
        v.object({
          q: v.pipe(v.string(), v.metadata({ examples: ['ali'] })),
          offset: v.pipe(v.string(), v.metadata({ examples: ['50'] })),
          limit: v.pipe(v.string(), v.metadata({ examples: ['50'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/admin/record-ui-error', sValidator('json', RecordUiErrorSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/client/features/:featureName',
    sValidator('param', v.object({ featureName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/client/features', (c) => { throw new Error('Not implemented') })
  .post('/api/client/metrics', sValidator('json', ClientMetricsSchemaSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/client/metrics/bulk', sValidator('json', BulkMetricsSchemaSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/client/register', sValidator('json', ClientApplicationSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/frontend', (c) => { throw new Error('Not implemented') })
  .post('/api/frontend', sValidator('json', FrontendApiFeaturesPostSchemaSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/frontend/client/metrics', sValidator('json', ClientMetricsSchemaSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/frontend/client/register',
    sValidator('json', FrontendApiClientSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
