import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        archived: z.stringbool().exactOptional(),
        view: z.literal('core').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/admin/projects', sValidator('json', CreateProjectSchemaSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/admin/projects/validate', sValidator('json', ValidateProjectSchemaSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/admin/projects/:projectId',
    sValidator('param', z.object({ projectId: z.string() })),
    sValidator('json', UpdateProjectSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId',
    sValidator('param', z.object({ projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/settings',
    sValidator('param', z.object({ projectId: z.string() })),
    sValidator('json', UpdateProjectEnterpriseSettingsSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/archive/:projectId',
    sValidator('param', z.object({ projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/revive/:projectId',
    sValidator('param', z.object({ projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/access',
    sValidator('param', z.object({ projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/access',
    sValidator('param', z.object({ projectId: z.string() })),
    sValidator('json', ProjectAccessConfigurationSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/access',
    sValidator('param', z.object({ projectId: z.string() })),
    sValidator('json', ProjectAddAccessSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/roles/:roleId/access',
    sValidator('param', z.object({ roleId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/users/:userId/roles',
    sValidator('param', z.object({ projectId: z.string(), userId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/users/:userId/roles',
    sValidator('param', z.object({ projectId: z.string(), userId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/groups/:groupId/roles',
    sValidator('param', z.object({ projectId: z.string(), groupId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/groups/:groupId/roles',
    sValidator('param', z.object({ projectId: z.string(), groupId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/changeProject',
    sValidator('param', z.object({ projectId: z.string(), featureName: z.string() })),
    sValidator('json', ChangeProjectSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/permissions', (c) => { throw new Error('Not implemented') })
  .get('/api/admin/metrics/rps', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/metrics/traffic',
    sValidator(
      'query',
      z.object({
        grouping: z.enum(['daily', 'monthly']).meta({ examples: ['daily'] }),
        from: z.iso.date().meta({ examples: ['2024-01-01'] }),
        to: z.iso.date().meta({ examples: ['2024-01-31'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/metrics/connection',
    sValidator(
      'query',
      z.object({
        grouping: z.enum(['daily', 'monthly']).meta({ examples: ['daily'] }),
        from: z.iso.date().meta({ examples: ['2024-01-01'] }),
        to: z.iso.date().meta({ examples: ['2024-01-31'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/metrics/request',
    sValidator(
      'query',
      z.object({
        grouping: z.enum(['daily', 'monthly']).meta({ examples: ['daily'] }),
        from: z.iso.date().meta({ examples: ['2024-01-01'] }),
        to: z.iso.date().meta({ examples: ['2024-01-31'] }),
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
      z.object({
        projects: z
          .string()
          .meta({ examples: ['project1,project2,project3'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/insights',
    sValidator(
      'query',
      z.object({
        from: z
          .string()
          .meta({ examples: ['2024-01-01'] })
          .exactOptional(),
        to: z
          .string()
          .meta({ examples: ['2024-01-31'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/email-subscription/:subscription',
    sValidator('param', z.object({ subscription: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/email-subscription/:subscription',
    sValidator('param', z.object({ subscription: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/licensed-users', (c) => { throw new Error('Not implemented') })
  .post('/api/client/metrics/edge', sValidator('json', EdgeInstanceDataSchemaSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/client/edge-licensing/heartbeat', (c) => { throw new Error('Not implemented') })
  .post('/api/admin/features/validate', sValidator('json', ValidateFeatureSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/features/:featureName/tags',
    sValidator('param', z.object({ featureName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/features/:featureName/tags',
    sValidator('param', z.object({ featureName: z.string() })),
    sValidator('json', UpdateTagsSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/features/:featureName/tags',
    sValidator('param', z.object({ featureName: z.string() })),
    sValidator('json', TagSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/features/:featureName/tags/:type/:value',
    sValidator('param', z.object({ featureName: z.string(), type: z.string(), value: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/feature-types', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/admin/feature-types/:id/lifetime',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', UpdateFeatureTypeLifetimeSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/archive/:featureName',
    sValidator('param', z.object({ featureName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/archive/revive/:featureName',
    sValidator('param', z.object({ featureName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/strategies', (c) => { throw new Error('Not implemented') })
  .post('/api/admin/strategies', sValidator('json', CreateStrategySchemaSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/strategies/:name',
    sValidator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/strategies/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator('json', UpdateStrategySchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/strategies/:name',
    sValidator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/strategies/:strategyName/deprecate',
    sValidator('param', z.object({ strategyName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/strategies/:strategyName/reactivate',
    sValidator('param', z.object({ strategyName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/events',
    sValidator('query', z.object({ project: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/events/:featureName',
    sValidator('param', z.object({ featureName: z.string() })),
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
    sValidator('param', z.object({ featureName: z.string() })),
    sValidator('json', PlaygroundFeatureRequestSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/metrics/unknown-flags', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/metrics/applications/:appName',
    sValidator('param', z.object({ appName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/metrics/applications/:appName',
    sValidator('param', z.object({ appName: z.string() })),
    sValidator('json', CreateApplicationSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/metrics/applications/:appName',
    sValidator('param', z.object({ appName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/metrics/applications',
    sValidator(
      'query',
      z.object({
        query: z
          .string()
          .meta({ examples: ['first_app'] })
          .exactOptional(),
        offset: z
          .string()
          .meta({ examples: ['50'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['50'] })
          .exactOptional(),
        sortBy: z
          .string()
          .meta({ examples: ['type'] })
          .exactOptional(),
        sortOrder: z
          .string()
          .meta({ examples: ['desc'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/metrics/applications/:appName/overview',
    sValidator('param', z.object({ appName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/metrics/instances/:appName/environment/:environment',
    sValidator('param', z.object({ appName: z.string(), environment: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/metrics/sdks/outdated', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/client-metrics/features/:name/raw',
    sValidator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/client-metrics/features/:name',
    sValidator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/user', (c) => { throw new Error('Not implemented') })
  .get('/api/admin/user/profile', (c) => { throw new Error('Not implemented') })
  .post('/api/admin/user/change-password', sValidator('json', PasswordSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/user/roles',
    sValidator('query', z.object({ projectId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/user/tokens', (c) => { throw new Error('Not implemented') })
  .post('/api/admin/user/tokens', sValidator('json', CreatePatSchemaSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/admin/user/tokens/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        include: z
          .string()
          .meta({ examples: ['project'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/admin/context', sValidator('json', CreateContextFieldSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/context/:contextField',
    sValidator('param', z.object({ contextField: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/context/:contextField',
    sValidator('param', z.object({ contextField: z.string() })),
    sValidator('json', UpdateContextFieldSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/context/:contextField',
    sValidator('param', z.object({ contextField: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/context/:contextField/strategies',
    sValidator('param', z.object({ contextField: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/context/:contextField/legal-values',
    sValidator('param', z.object({ contextField: z.string() })),
    sValidator('json', LegalValueSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/context/:contextField/legal-values/:legalValue',
    sValidator('param', z.object({ contextField: z.string(), legalValue: z.string() })),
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
  .get('/api/admin/tags/:type', sValidator('param', z.object({ type: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/tags/:type/:value',
    sValidator('param', z.object({ type: z.string(), value: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/tags/:type/:value',
    sValidator('param', z.object({ type: z.string(), value: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/tags/:type/:value/rename',
    sValidator('param', z.object({ type: z.string(), value: z.string() })),
    sValidator('json', RenameTagSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/tag-types', (c) => { throw new Error('Not implemented') })
  .post('/api/admin/tag-types', sValidator('json', TagTypeSchemaSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/admin/tag-types/validate', sValidator('json', TagTypeSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/admin/tag-types/:name', sValidator('param', z.object({ name: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/admin/tag-types/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator('json', UpdateTagTypeSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/tag-types/:name',
    sValidator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/tag-types/:name/values',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .string()
          .meta({ examples: ['50'] })
          .exactOptional(),
        offset: z
          .string()
          .meta({ examples: ['50'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/addons',
    sValidator('query', z.object({ project: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/admin/addons', sValidator('json', AddonCreateUpdateSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/admin/addons/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/admin/addons/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', AddonCreateUpdateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/admin/addons/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/addons/:id/events',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .string()
          .meta({ examples: ['50'] })
          .exactOptional(),
        offset: z
          .string()
          .meta({ examples: ['50'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/api-tokens',
    sValidator(
      'query',
      z.object({
        appName: z
          .string()
          .regex(/^IS:.+$/)
          .meta({ examples: ['IS:my-application-name'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/admin/api-tokens', sValidator('json', CreateApiTokenSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/api-tokens/:name',
    sValidator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/api-tokens/:token',
    sValidator('param', z.object({ token: z.string() })),
    sValidator('json', UpdateApiTokenSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/api-tokens/:token',
    sValidator('param', z.object({ token: z.string() })),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
    sValidator('query', z.object({ q: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/user-admin/access', (c) => { throw new Error('Not implemented') })
  .get('/api/admin/user-admin/admin-count', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/user-admin/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/user-admin/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/admin/user-admin/scim-users', (c) => { throw new Error('Not implemented') })
  .post('/api/admin/feedback', sValidator('json', FeedbackCreateSchemaSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/admin/feedback/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', FeedbackUpdateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/overview',
    sValidator('param', z.object({ projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/dora',
    sValidator('param', z.object({ projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/applications',
    sValidator('param', z.object({ projectId: z.string() })),
    sValidator(
      'query',
      z.object({
        query: z
          .string()
          .meta({ examples: ['first_app'] })
          .exactOptional(),
        offset: z
          .string()
          .meta({ examples: ['50'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['50'] })
          .exactOptional(),
        sortBy: z
          .string()
          .meta({ examples: ['type'] })
          .exactOptional(),
        sortOrder: z
          .string()
          .meta({ examples: ['desc'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/flag-creators',
    sValidator('param', z.object({ projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/sdks/outdated',
    sValidator('param', z.object({ projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment',
    sValidator(
      'param',
      z.object({ projectId: z.string(), featureName: z.string(), environment: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/off',
    sValidator(
      'param',
      z.object({ projectId: z.string(), featureName: z.string(), environment: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/on',
    sValidator(
      'param',
      z.object({ projectId: z.string(), featureName: z.string(), environment: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/bulk_features/environments/:environment/on',
    sValidator('param', z.object({ projectId: z.string(), environment: z.string() })),
    sValidator('json', BulkToggleFeaturesSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/bulk_features/environments/:environment/off',
    sValidator('param', z.object({ projectId: z.string(), environment: z.string() })),
    sValidator('json', BulkToggleFeaturesSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/strategies',
    sValidator(
      'param',
      z.object({ projectId: z.string(), featureName: z.string(), environment: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/strategies',
    sValidator(
      'param',
      z.object({ projectId: z.string(), featureName: z.string(), environment: z.string() }),
    ),
    sValidator('json', CreateFeatureStrategySchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/strategies/:strategyId',
    sValidator(
      'param',
      z.object({
        projectId: z.string(),
        featureName: z.string(),
        environment: z.string(),
        strategyId: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/strategies/:strategyId',
    sValidator(
      'param',
      z.object({
        projectId: z.string(),
        featureName: z.string(),
        environment: z.string(),
        strategyId: z.string(),
      }),
    ),
    sValidator('json', UpdateFeatureStrategySchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/strategies/:strategyId',
    sValidator(
      'param',
      z.object({
        projectId: z.string(),
        featureName: z.string(),
        environment: z.string(),
        strategyId: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/strategies/:strategyId',
    sValidator(
      'param',
      z.object({
        projectId: z.string(),
        featureName: z.string(),
        environment: z.string(),
        strategyId: z.string(),
      }),
    ),
    sValidator('json', PatchesSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/strategies/set-sort-order',
    sValidator(
      'param',
      z.object({ projectId: z.string(), featureName: z.string(), environment: z.string() }),
    ),
    sValidator('json', SetStrategySortOrderSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/features',
    sValidator('param', z.object({ projectId: z.string() })),
    sValidator('query', z.object({ view: z.literal('core').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/features',
    sValidator('param', z.object({ projectId: z.string() })),
    sValidator('json', CreateFeatureSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/clone',
    sValidator('param', z.object({ projectId: z.string(), featureName: z.string() })),
    sValidator('json', CloneFeatureSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/features/:featureName',
    sValidator('param', z.object({ projectId: z.string(), featureName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/features/:featureName',
    sValidator('param', z.object({ projectId: z.string(), featureName: z.string() })),
    sValidator('json', UpdateFeatureSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/features/:featureName',
    sValidator('param', z.object({ projectId: z.string(), featureName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/admin/projects/:projectId/features/:featureName',
    sValidator('param', z.object({ projectId: z.string(), featureName: z.string() })),
    sValidator('json', PatchesSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/stale',
    sValidator('param', z.object({ projectId: z.string() })),
    sValidator('json', BatchStaleSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/tags',
    sValidator('param', z.object({ projectId: z.string() })),
    sValidator('json', TagsBulkAddSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/features/:child/dependencies',
    sValidator('param', z.object({ projectId: z.string(), child: z.string() })),
    sValidator('json', CreateDependentFeatureSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/features/:child/dependencies',
    sValidator('param', z.object({ projectId: z.string(), child: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/features/:child/dependencies/:parent',
    sValidator('param', z.object({ projectId: z.string(), child: z.string(), parent: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/features/:child/parents',
    sValidator('param', z.object({ projectId: z.string(), child: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/features/:parent/parent-variants',
    sValidator('param', z.object({ projectId: z.string(), parent: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/dependencies',
    sValidator('param', z.object({ projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/environments',
    sValidator('param', z.object({ projectId: z.string() })),
    sValidator('json', ProjectEnvironmentSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/environments/:environment',
    sValidator('param', z.object({ projectId: z.string(), environment: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/environments/:environment/default-strategy',
    sValidator('param', z.object({ projectId: z.string(), environment: z.string() })),
    sValidator('json', CreateFeatureStrategySchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/health-report',
    sValidator('param', z.object({ projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/variants',
    sValidator(
      'param',
      z.object({ projectId: z.string(), featureName: z.string(), environment: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/variants',
    sValidator(
      'param',
      z.object({ projectId: z.string(), featureName: z.string(), environment: z.string() }),
    ),
    sValidator('json', VariantsSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/variants',
    sValidator(
      'param',
      z.object({ projectId: z.string(), featureName: z.string(), environment: z.string() }),
    ),
    sValidator('json', PatchesSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/features/:featureName/variants-batch',
    sValidator('param', z.object({ projectId: z.string(), featureName: z.string() })),
    sValidator('json', PushVariantsSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/api-tokens',
    sValidator('param', z.object({ projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/api-tokens',
    sValidator('param', z.object({ projectId: z.string() })),
    sValidator('json', CreateProjectApiTokenSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/api-tokens/:token',
    sValidator('param', z.object({ projectId: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/delete',
    sValidator('param', z.object({ projectId: z.string() })),
    sValidator('json', BatchFeaturesSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/revive',
    sValidator('param', z.object({ projectId: z.string() })),
    sValidator('json', BatchFeaturesSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/archive/validate',
    sValidator('param', z.object({ projectId: z.string() })),
    sValidator('json', BatchFeaturesSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/archive',
    sValidator('param', z.object({ projectId: z.string() })),
    sValidator('json', BatchFeaturesSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/insights',
    sValidator('param', z.object({ projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/status',
    sValidator('param', z.object({ projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/features/:featureName/lifecycle',
    sValidator('param', z.object({ projectId: z.string(), featureName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/lifecycle/complete',
    sValidator('param', z.object({ projectId: z.string(), featureName: z.string() })),
    sValidator('json', FeatureLifecycleCompletedSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/lifecycle/uncomplete',
    sValidator('param', z.object({ projectId: z.string(), featureName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/link',
    sValidator('param', z.object({ projectId: z.string(), featureName: z.string() })),
    sValidator('json', LinkSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/features/:featureName/link/:linkId',
    sValidator(
      'param',
      z.object({ projectId: z.string(), featureName: z.string(), linkId: z.string() }),
    ),
    sValidator('json', LinkSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/features/:featureName/link/:linkId',
    sValidator(
      'param',
      z.object({ projectId: z.string(), featureName: z.string(), linkId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/context',
    sValidator('param', z.object({ projectId: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['project'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/context',
    sValidator('param', z.object({ projectId: z.string() })),
    sValidator('json', CreateContextFieldSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/context/:contextField',
    sValidator('param', z.object({ projectId: z.string(), contextField: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/context/:contextField',
    sValidator('param', z.object({ projectId: z.string(), contextField: z.string() })),
    sValidator('json', UpdateContextFieldSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/context/:contextField',
    sValidator('param', z.object({ projectId: z.string(), contextField: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/context/:contextField/strategies',
    sValidator('param', z.object({ projectId: z.string(), contextField: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/context/:contextField/legal-values',
    sValidator('param', z.object({ projectId: z.string(), contextField: z.string() })),
    sValidator('json', LegalValueSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/context/:contextField/legal-values/:legalValue',
    sValidator(
      'param',
      z.object({ projectId: z.string(), contextField: z.string(), legalValue: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/context/validate',
    sValidator('param', z.object({ projectId: z.string() })),
    sValidator('json', NameSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/addons',
    sValidator('param', z.object({ projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/addons',
    sValidator('param', z.object({ projectId: z.string() })),
    sValidator('json', AddonCreateUpdateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/addons/:id',
    sValidator('param', z.object({ projectId: z.string(), id: z.string() })),
    sValidator('json', AddonCreateUpdateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/lifecycle/count', (c) => { throw new Error('Not implemented') })
  .get('/api/admin/personal-dashboard', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/personal-dashboard/:projectId',
    sValidator('param', z.object({ projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/environments', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/environments/:name',
    sValidator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/environments/project/:projectId',
    sValidator('param', z.object({ projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/api/admin/environments/sort-order', sValidator('json', SortOrderSchemaSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/admin/environments/:name/on',
    sValidator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/environments/:name/off',
    sValidator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/admin/splash/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post('/api/admin/constraints/validate', sValidator('json', ConstraintSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/admin/invite-link/tokens', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/admin/invite-link/tokens',
    sValidator('json', PublicSignupTokenCreateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/invite-link/tokens/:token',
    sValidator('param', z.object({ token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/invite-link/tokens/:token',
    sValidator('param', z.object({ token: z.string() })),
    sValidator('json', PublicSignupTokenUpdateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/instance-admin/statistics/csv', (c) => { throw new Error('Not implemented') })
  .get('/api/admin/instance-admin/statistics', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/admin/projects/:projectId/features/:featureName/favorites',
    sValidator('param', z.object({ projectId: z.string(), featureName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/features/:featureName/favorites',
    sValidator('param', z.object({ projectId: z.string(), featureName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/favorites',
    sValidator('param', z.object({ projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/favorites',
    sValidator('param', z.object({ projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/admin/segments/validate', sValidator('json', NameSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/segments/strategies/:strategyId',
    sValidator('param', z.object({ strategyId: z.string() })),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/segments/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/segments/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        query: z
          .string()
          .meta({ examples: ['feature_a'] })
          .exactOptional(),
        project: z
          .string()
          .regex(/^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$/)
          .meta({ examples: ['IS:default'] })
          .exactOptional(),
        state: z
          .string()
          .regex(/^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$/)
          .meta({ examples: ['IS:active'] })
          .exactOptional(),
        lifecycle: z
          .string()
          .regex(/^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$/)
          .meta({ examples: ['IS:initial'] })
          .exactOptional(),
        type: z
          .string()
          .regex(/^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$/)
          .meta({ examples: ['IS:release'] })
          .exactOptional(),
        createdBy: z
          .string()
          .regex(/^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$/)
          .meta({ examples: ['IS:1'] })
          .exactOptional(),
        tag: z
          .string()
          .regex(
            /^(INCLUDE|DO_NOT_INCLUDE|INCLUDE_ALL_OF|INCLUDE_ANY_OF|EXCLUDE_IF_ANY_OF|EXCLUDE_ALL):([^:,]+:.+?)(,\s*[^:,]+:.+?)*$/,
          )
          .meta({ examples: ['INCLUDE:simple:my_tag'] })
          .exactOptional(),
        segment: z
          .string()
          .regex(
            /^(INCLUDE|DO_NOT_INCLUDE|INCLUDE_ALL_OF|INCLUDE_ANY_OF|EXCLUDE_IF_ANY_OF|EXCLUDE_ALL):(.*?)(,([a-zA-Z0-9_]+))*$/,
          )
          .meta({ examples: ['INCLUDE:pro-users'] })
          .exactOptional(),
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: ['production:enabled'] })),
          )
          .exactOptional(),
        offset: z
          .string()
          .meta({ examples: ['50'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['50'] })
          .exactOptional(),
        sortBy: z
          .string()
          .meta({ examples: ['type'] })
          .exactOptional(),
        sortOrder: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['desc'] })
          .exactOptional(),
        favoritesFirst: z
          .string()
          .meta({ examples: ['true'] })
          .exactOptional(),
        archived: z
          .string()
          .regex(/^IS:(true|false)$/)
          .meta({ examples: ['IS:true'] })
          .exactOptional(),
        favorite: z
          .string()
          .regex(/^(IS|IS_ANY_OF):(true|false)(,(true|false))*$/)
          .meta({ examples: ['IS:true'] })
          .exactOptional(),
        createdAt: z
          .string()
          .regex(/^(IS_BEFORE|IS_ON_OR_AFTER):\d{4}-\d{2}-\d{2}$/)
          .meta({ examples: ['IS_ON_OR_AFTER:2023-01-28'] })
          .exactOptional(),
        lastSeenAt: z
          .string()
          .regex(/^(IS_BEFORE|IS_ON_OR_AFTER):\d{4}-\d{2}-\d{2}$/)
          .meta({ examples: ['IS_ON_OR_AFTER:2023-01-28'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/search/events',
    sValidator(
      'query',
      z.object({
        query: z
          .string()
          .meta({ examples: ['admin@example.com'] })
          .exactOptional(),
        id: z
          .string()
          .regex(/^(IS|IS_ANY_OF):(.*?)(,([0-9]+))*$/)
          .meta({ examples: ['IS:123'] })
          .exactOptional(),
        groupId: z
          .string()
          .regex(/^(IS|IS_ANY_OF):(.*?)(,([0-9]+))*$/)
          .meta({ examples: ['IS:123'] })
          .exactOptional(),
        feature: z
          .string()
          .regex(/^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$/)
          .meta({ examples: ['IS:myfeature'] })
          .exactOptional(),
        project: z
          .string()
          .regex(/^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$/)
          .meta({ examples: ['IS:default'] })
          .exactOptional(),
        type: z
          .string()
          .regex(/^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$/)
          .meta({ examples: ['IS:change-added'] })
          .exactOptional(),
        createdBy: z
          .string()
          .regex(/^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$/)
          .meta({ examples: ['IS:2'] })
          .exactOptional(),
        from: z
          .string()
          .regex(/^(IS):\d{4}-\d{2}-\d{2}$/)
          .meta({ examples: ['IS:2024-01-01'] })
          .exactOptional(),
        to: z
          .string()
          .regex(/^(IS):\d{4}-\d{2}-\d{2}$/)
          .meta({ examples: ['IS:2024-01-31'] })
          .exactOptional(),
        offset: z
          .string()
          .default('0')
          .meta({ examples: ['50'] })
          .exactOptional(),
        limit: z
          .string()
          .default('50')
          .meta({ examples: ['50'] })
          .exactOptional(),
        environment: z
          .string()
          .regex(/^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$/)
          .meta({ examples: ['IS:production'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/flag-creators',
    sValidator(
      'query',
      z.object({
        q: z
          .string()
          .meta({ examples: ['ali'] })
          .exactOptional(),
        offset: z
          .string()
          .meta({ examples: ['50'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['50'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/admin/record-ui-error', sValidator('json', RecordUiErrorSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/client/features/:featureName',
    sValidator('param', z.object({ featureName: z.string() })),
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
