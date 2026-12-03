import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'view?': "'core'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/admin/projects', sValidator('json', CreateProjectSchemaSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/admin/projects/validate', sValidator('json', ValidateProjectSchemaSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/admin/projects/:projectId',
    sValidator('param', type({ projectId: 'string' })),
    sValidator('json', UpdateProjectSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId',
    sValidator('param', type({ projectId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/settings',
    sValidator('param', type({ projectId: 'string' })),
    sValidator('json', UpdateProjectEnterpriseSettingsSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/archive/:projectId',
    sValidator('param', type({ projectId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/revive/:projectId',
    sValidator('param', type({ projectId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/access',
    sValidator('param', type({ projectId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/access',
    sValidator('param', type({ projectId: 'string' })),
    sValidator('json', ProjectAccessConfigurationSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/access',
    sValidator('param', type({ projectId: 'string' })),
    sValidator('json', ProjectAddAccessSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/roles/:roleId/access',
    sValidator('param', type({ roleId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/users/:userId/roles',
    sValidator('param', type({ projectId: 'string', userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/users/:userId/roles',
    sValidator('param', type({ projectId: 'string', userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/groups/:groupId/roles',
    sValidator('param', type({ projectId: 'string', groupId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/groups/:groupId/roles',
    sValidator('param', type({ projectId: 'string', groupId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/changeProject',
    sValidator('param', type({ projectId: 'string', featureName: 'string' })),
    sValidator('json', ChangeProjectSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/permissions', (c) => { throw new Error('Not implemented') })
  .get('/api/admin/metrics/rps', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/metrics/traffic',
    sValidator(
      'query',
      type({
        grouping: "'daily' | 'monthly'",
        from: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        to: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/metrics/connection',
    sValidator(
      'query',
      type({
        grouping: "'daily' | 'monthly'",
        from: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        to: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/metrics/request',
    sValidator(
      'query',
      type({
        grouping: "'daily' | 'monthly'",
        from: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        to: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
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
    sValidator('query', type({ 'projects?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/insights',
    sValidator('query', type({ 'from?': 'string', 'to?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/email-subscription/:subscription',
    sValidator('param', type({ subscription: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/email-subscription/:subscription',
    sValidator('param', type({ subscription: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/licensed-users', (c) => { throw new Error('Not implemented') })
  .post('/api/client/metrics/edge', sValidator('json', EdgeInstanceDataSchemaSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/client/edge-licensing/heartbeat', (c) => { throw new Error('Not implemented') })
  .post('/api/admin/features/validate', sValidator('json', ValidateFeatureSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/features/:featureName/tags',
    sValidator('param', type({ featureName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/features/:featureName/tags',
    sValidator('param', type({ featureName: 'string' })),
    sValidator('json', UpdateTagsSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/features/:featureName/tags',
    sValidator('param', type({ featureName: 'string' })),
    sValidator('json', TagSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/features/:featureName/tags/:type/:value',
    sValidator('param', type({ featureName: 'string', type: 'string', value: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/feature-types', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/admin/feature-types/:id/lifetime',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', UpdateFeatureTypeLifetimeSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/archive/:featureName',
    sValidator('param', type({ featureName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/archive/revive/:featureName',
    sValidator('param', type({ featureName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/strategies', (c) => { throw new Error('Not implemented') })
  .post('/api/admin/strategies', sValidator('json', CreateStrategySchemaSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/admin/strategies/:name', sValidator('param', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/admin/strategies/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator('json', UpdateStrategySchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/admin/strategies/:name', sValidator('param', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/admin/strategies/:strategyName/deprecate',
    sValidator('param', type({ strategyName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/strategies/:strategyName/reactivate',
    sValidator('param', type({ strategyName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/events', sValidator('query', type({ 'project?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/events/:featureName',
    sValidator('param', type({ featureName: 'string' })),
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
    sValidator('param', type({ featureName: 'string' })),
    sValidator('json', PlaygroundFeatureRequestSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/metrics/unknown-flags', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/metrics/applications/:appName',
    sValidator('param', type({ appName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/metrics/applications/:appName',
    sValidator('param', type({ appName: 'string' })),
    sValidator('json', CreateApplicationSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/metrics/applications/:appName',
    sValidator('param', type({ appName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/metrics/applications',
    sValidator(
      'query',
      type({
        'query?': 'string',
        'offset?': 'string',
        'limit?': 'string',
        'sortBy?': 'string',
        'sortOrder?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/metrics/applications/:appName/overview',
    sValidator('param', type({ appName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/metrics/instances/:appName/environment/:environment',
    sValidator('param', type({ appName: 'string', environment: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/metrics/sdks/outdated', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/client-metrics/features/:name/raw',
    sValidator('param', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/client-metrics/features/:name',
    sValidator('param', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/user', (c) => { throw new Error('Not implemented') })
  .get('/api/admin/user/profile', (c) => { throw new Error('Not implemented') })
  .post('/api/admin/user/change-password', sValidator('json', PasswordSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/admin/user/roles', sValidator('query', type({ 'projectId?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/admin/user/tokens', (c) => { throw new Error('Not implemented') })
  .post('/api/admin/user/tokens', sValidator('json', CreatePatSchemaSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/admin/user/tokens/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/ui-config', (c) => { throw new Error('Not implemented') })
  .post('/api/admin/ui-config/cors', sValidator('json', SetCorsSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/admin/context', sValidator('query', type({ 'include?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/api/admin/context', sValidator('json', CreateContextFieldSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/context/:contextField',
    sValidator('param', type({ contextField: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/context/:contextField',
    sValidator('param', type({ contextField: 'string' })),
    sValidator('json', UpdateContextFieldSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/context/:contextField',
    sValidator('param', type({ contextField: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/context/:contextField/strategies',
    sValidator('param', type({ contextField: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/context/:contextField/legal-values',
    sValidator('param', type({ contextField: 'string' })),
    sValidator('json', LegalValueSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/context/:contextField/legal-values/:legalValue',
    sValidator('param', type({ contextField: 'string', legalValue: 'string' })),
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
  .get('/api/admin/tags/:type', sValidator('param', type({ type: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/tags/:type/:value',
    sValidator('param', type({ type: 'string', value: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/tags/:type/:value',
    sValidator('param', type({ type: 'string', value: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/tags/:type/:value/rename',
    sValidator('param', type({ type: 'string', value: 'string' })),
    sValidator('json', RenameTagSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/tag-types', (c) => { throw new Error('Not implemented') })
  .post('/api/admin/tag-types', sValidator('json', TagTypeSchemaSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/admin/tag-types/validate', sValidator('json', TagTypeSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/admin/tag-types/:name', sValidator('param', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/admin/tag-types/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator('json', UpdateTagTypeSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/admin/tag-types/:name', sValidator('param', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/tag-types/:name/values',
    sValidator('param', type({ name: 'string' })),
    sValidator('query', type({ 'limit?': 'string', 'offset?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/addons', sValidator('query', type({ 'project?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/api/admin/addons', sValidator('json', AddonCreateUpdateSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/admin/addons/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/admin/addons/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', AddonCreateUpdateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/admin/addons/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/addons/:id/events',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'limit?': 'string', 'offset?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/api-tokens',
    sValidator('query', type({ 'appName?': type('string').and(/^IS:.+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/admin/api-tokens', sValidator('json', CreateApiTokenSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/admin/api-tokens/:name', sValidator('param', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/admin/api-tokens/:token',
    sValidator('param', type({ token: 'string' })),
    sValidator('json', UpdateApiTokenSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/admin/api-tokens/:token', sValidator('param', type({ token: 'string' })), (c) => { throw new Error('Not implemented') })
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', PasswordSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/admin/user-admin/reset-password', sValidator('json', IdSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/admin/user-admin', (c) => { throw new Error('Not implemented') })
  .post('/api/admin/user-admin', sValidator('json', CreateUserSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/admin/user-admin/search', sValidator('query', type({ 'q?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/admin/user-admin/access', (c) => { throw new Error('Not implemented') })
  .get('/api/admin/user-admin/admin-count', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/user-admin/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/user-admin/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', UpdateUserSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/user-admin/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/admin/user-admin/scim-users', (c) => { throw new Error('Not implemented') })
  .post('/api/admin/feedback', sValidator('json', FeedbackCreateSchemaSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/admin/feedback/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', FeedbackUpdateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/overview',
    sValidator('param', type({ projectId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/dora',
    sValidator('param', type({ projectId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/applications',
    sValidator('param', type({ projectId: 'string' })),
    sValidator(
      'query',
      type({
        'query?': 'string',
        'offset?': 'string',
        'limit?': 'string',
        'sortBy?': 'string',
        'sortOrder?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/flag-creators',
    sValidator('param', type({ projectId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/sdks/outdated',
    sValidator('param', type({ projectId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment',
    sValidator(
      'param',
      type({ projectId: 'string', featureName: 'string', environment: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/off',
    sValidator(
      'param',
      type({ projectId: 'string', featureName: 'string', environment: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/on',
    sValidator(
      'param',
      type({ projectId: 'string', featureName: 'string', environment: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/bulk_features/environments/:environment/on',
    sValidator('param', type({ projectId: 'string', environment: 'string' })),
    sValidator('json', BulkToggleFeaturesSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/bulk_features/environments/:environment/off',
    sValidator('param', type({ projectId: 'string', environment: 'string' })),
    sValidator('json', BulkToggleFeaturesSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/strategies',
    sValidator(
      'param',
      type({ projectId: 'string', featureName: 'string', environment: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/strategies',
    sValidator(
      'param',
      type({ projectId: 'string', featureName: 'string', environment: 'string' }),
    ),
    sValidator('json', CreateFeatureStrategySchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/strategies/:strategyId',
    sValidator(
      'param',
      type({
        projectId: 'string',
        featureName: 'string',
        environment: 'string',
        strategyId: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/strategies/:strategyId',
    sValidator(
      'param',
      type({
        projectId: 'string',
        featureName: 'string',
        environment: 'string',
        strategyId: 'string',
      }),
    ),
    sValidator('json', UpdateFeatureStrategySchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/strategies/:strategyId',
    sValidator(
      'param',
      type({
        projectId: 'string',
        featureName: 'string',
        environment: 'string',
        strategyId: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/strategies/:strategyId',
    sValidator(
      'param',
      type({
        projectId: 'string',
        featureName: 'string',
        environment: 'string',
        strategyId: 'string',
      }),
    ),
    sValidator('json', PatchesSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/strategies/set-sort-order',
    sValidator(
      'param',
      type({ projectId: 'string', featureName: 'string', environment: 'string' }),
    ),
    sValidator('json', SetStrategySortOrderSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/features',
    sValidator('param', type({ projectId: 'string' })),
    sValidator('query', type({ 'view?': "'core'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/features',
    sValidator('param', type({ projectId: 'string' })),
    sValidator('json', CreateFeatureSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/clone',
    sValidator('param', type({ projectId: 'string', featureName: 'string' })),
    sValidator('json', CloneFeatureSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/features/:featureName',
    sValidator('param', type({ projectId: 'string', featureName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/features/:featureName',
    sValidator('param', type({ projectId: 'string', featureName: 'string' })),
    sValidator('json', UpdateFeatureSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/features/:featureName',
    sValidator('param', type({ projectId: 'string', featureName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/admin/projects/:projectId/features/:featureName',
    sValidator('param', type({ projectId: 'string', featureName: 'string' })),
    sValidator('json', PatchesSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/stale',
    sValidator('param', type({ projectId: 'string' })),
    sValidator('json', BatchStaleSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/tags',
    sValidator('param', type({ projectId: 'string' })),
    sValidator('json', TagsBulkAddSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/features/:child/dependencies',
    sValidator('param', type({ projectId: 'string', child: 'string' })),
    sValidator('json', CreateDependentFeatureSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/features/:child/dependencies',
    sValidator('param', type({ projectId: 'string', child: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/features/:child/dependencies/:parent',
    sValidator('param', type({ projectId: 'string', child: 'string', parent: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/features/:child/parents',
    sValidator('param', type({ projectId: 'string', child: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/features/:parent/parent-variants',
    sValidator('param', type({ projectId: 'string', parent: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/dependencies',
    sValidator('param', type({ projectId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/environments',
    sValidator('param', type({ projectId: 'string' })),
    sValidator('json', ProjectEnvironmentSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/environments/:environment',
    sValidator('param', type({ projectId: 'string', environment: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/environments/:environment/default-strategy',
    sValidator('param', type({ projectId: 'string', environment: 'string' })),
    sValidator('json', CreateFeatureStrategySchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/health-report',
    sValidator('param', type({ projectId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/variants',
    sValidator(
      'param',
      type({ projectId: 'string', featureName: 'string', environment: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/variants',
    sValidator(
      'param',
      type({ projectId: 'string', featureName: 'string', environment: 'string' }),
    ),
    sValidator('json', VariantsSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/variants',
    sValidator(
      'param',
      type({ projectId: 'string', featureName: 'string', environment: 'string' }),
    ),
    sValidator('json', PatchesSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/features/:featureName/variants-batch',
    sValidator('param', type({ projectId: 'string', featureName: 'string' })),
    sValidator('json', PushVariantsSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/api-tokens',
    sValidator('param', type({ projectId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/api-tokens',
    sValidator('param', type({ projectId: 'string' })),
    sValidator('json', CreateProjectApiTokenSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/api-tokens/:token',
    sValidator('param', type({ projectId: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/delete',
    sValidator('param', type({ projectId: 'string' })),
    sValidator('json', BatchFeaturesSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/revive',
    sValidator('param', type({ projectId: 'string' })),
    sValidator('json', BatchFeaturesSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/archive/validate',
    sValidator('param', type({ projectId: 'string' })),
    sValidator('json', BatchFeaturesSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/archive',
    sValidator('param', type({ projectId: 'string' })),
    sValidator('json', BatchFeaturesSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/insights',
    sValidator('param', type({ projectId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/status',
    sValidator('param', type({ projectId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/features/:featureName/lifecycle',
    sValidator('param', type({ projectId: 'string', featureName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/lifecycle/complete',
    sValidator('param', type({ projectId: 'string', featureName: 'string' })),
    sValidator('json', FeatureLifecycleCompletedSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/lifecycle/uncomplete',
    sValidator('param', type({ projectId: 'string', featureName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/link',
    sValidator('param', type({ projectId: 'string', featureName: 'string' })),
    sValidator('json', LinkSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/features/:featureName/link/:linkId',
    sValidator('param', type({ projectId: 'string', featureName: 'string', linkId: 'string' })),
    sValidator('json', LinkSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/features/:featureName/link/:linkId',
    sValidator('param', type({ projectId: 'string', featureName: 'string', linkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/context',
    sValidator('param', type({ projectId: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/context',
    sValidator('param', type({ projectId: 'string' })),
    sValidator('json', CreateContextFieldSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/context/:contextField',
    sValidator('param', type({ projectId: 'string', contextField: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/context/:contextField',
    sValidator('param', type({ projectId: 'string', contextField: 'string' })),
    sValidator('json', UpdateContextFieldSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/context/:contextField',
    sValidator('param', type({ projectId: 'string', contextField: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/context/:contextField/strategies',
    sValidator('param', type({ projectId: 'string', contextField: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/context/:contextField/legal-values',
    sValidator('param', type({ projectId: 'string', contextField: 'string' })),
    sValidator('json', LegalValueSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/context/:contextField/legal-values/:legalValue',
    sValidator(
      'param',
      type({ projectId: 'string', contextField: 'string', legalValue: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/context/validate',
    sValidator('param', type({ projectId: 'string' })),
    sValidator('json', NameSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/addons',
    sValidator('param', type({ projectId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/addons',
    sValidator('param', type({ projectId: 'string' })),
    sValidator('json', AddonCreateUpdateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/addons/:id',
    sValidator('param', type({ projectId: 'string', id: 'string' })),
    sValidator('json', AddonCreateUpdateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/lifecycle/count', (c) => { throw new Error('Not implemented') })
  .get('/api/admin/personal-dashboard', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/personal-dashboard/:projectId',
    sValidator('param', type({ projectId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/environments', (c) => { throw new Error('Not implemented') })
  .get('/api/admin/environments/:name', sValidator('param', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/environments/project/:projectId',
    sValidator('param', type({ projectId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/api/admin/environments/sort-order', sValidator('json', SortOrderSchemaSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/admin/environments/:name/on',
    sValidator('param', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/environments/:name/off',
    sValidator('param', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/admin/splash/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/api/admin/constraints/validate', sValidator('json', ConstraintSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/admin/invite-link/tokens', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/admin/invite-link/tokens',
    sValidator('json', PublicSignupTokenCreateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/invite-link/tokens/:token',
    sValidator('param', type({ token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/invite-link/tokens/:token',
    sValidator('param', type({ token: 'string' })),
    sValidator('json', PublicSignupTokenUpdateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/instance-admin/statistics/csv', (c) => { throw new Error('Not implemented') })
  .get('/api/admin/instance-admin/statistics', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/admin/projects/:projectId/features/:featureName/favorites',
    sValidator('param', type({ projectId: 'string', featureName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/features/:featureName/favorites',
    sValidator('param', type({ projectId: 'string', featureName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/favorites',
    sValidator('param', type({ projectId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/favorites',
    sValidator('param', type({ projectId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/admin/segments/validate', sValidator('json', NameSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/segments/strategies/:strategyId',
    sValidator('param', type({ strategyId: 'string' })),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/segments/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/segments/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', UpsertSegmentSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/segments/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        'query?': 'string',
        'project?': type('string').and(
          /^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$/,
        ),
        'state?': type('string').and(/^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$/),
        'lifecycle?': type('string').and(
          /^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$/,
        ),
        'type?': type('string').and(/^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$/),
        'createdBy?': type('string').and(
          /^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$/,
        ),
        'tag?': type('string').and(
          /^(INCLUDE|DO_NOT_INCLUDE|INCLUDE_ALL_OF|INCLUDE_ANY_OF|EXCLUDE_IF_ANY_OF|EXCLUDE_ALL):([^:,]+:.+?)(,\s*[^:,]+:.+?)*$/,
        ),
        'segment?': type('string').and(
          /^(INCLUDE|DO_NOT_INCLUDE|INCLUDE_ALL_OF|INCLUDE_ANY_OF|EXCLUDE_IF_ANY_OF|EXCLUDE_ALL):(.*?)(,([a-zA-Z0-9_]+))*$/,
        ),
        'status?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'offset?': 'string',
        'limit?': 'string',
        'sortBy?': 'string',
        'sortOrder?': "'asc' | 'desc'",
        'favoritesFirst?': 'string',
        'archived?': type('string').and(/^IS:(true|false)$/),
        'favorite?': type('string').and(/^(IS|IS_ANY_OF):(true|false)(,(true|false))*$/),
        'createdAt?': type('string').and(/^(IS_BEFORE|IS_ON_OR_AFTER):\d{4}-\d{2}-\d{2}$/),
        'lastSeenAt?': type('string').and(/^(IS_BEFORE|IS_ON_OR_AFTER):\d{4}-\d{2}-\d{2}$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/search/events',
    sValidator(
      'query',
      type({
        'query?': 'string',
        'id?': type('string').and(/^(IS|IS_ANY_OF):(.*?)(,([0-9]+))*$/),
        'groupId?': type('string').and(/^(IS|IS_ANY_OF):(.*?)(,([0-9]+))*$/),
        'feature?': type('string').and(/^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$/),
        'project?': type('string').and(/^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$/),
        'type?': type('string').and(/^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$/),
        'createdBy?': type('string').and(/^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$/),
        'from?': type('string').and(/^(IS):\d{4}-\d{2}-\d{2}$/),
        'to?': type('string').and(/^(IS):\d{4}-\d{2}-\d{2}$/),
        'offset?': 'string',
        'limit?': 'string',
        'environment?': type('string').and(/^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/flag-creators',
    sValidator('query', type({ 'q?': 'string', 'offset?': 'string', 'limit?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/admin/record-ui-error', sValidator('json', RecordUiErrorSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/client/features/:featureName',
    sValidator('param', type({ featureName: 'string' })),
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
