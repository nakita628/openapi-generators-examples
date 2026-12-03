import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        archived: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        view: Type.Optional(Type.Literal('core')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/admin/projects', tbValidator('json', CreateProjectSchemaSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/admin/projects/validate', tbValidator('json', ValidateProjectSchemaSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/admin/projects/:projectId',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    tbValidator('json', UpdateProjectSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/settings',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    tbValidator('json', UpdateProjectEnterpriseSettingsSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/archive/:projectId',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/revive/:projectId',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/access',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/access',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    tbValidator('json', ProjectAccessConfigurationSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/access',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    tbValidator('json', ProjectAddAccessSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/roles/:roleId/access',
    tbValidator('param', Type.Object({ roleId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/users/:userId/roles',
    tbValidator('param', Type.Object({ projectId: Type.String(), userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/users/:userId/roles',
    tbValidator('param', Type.Object({ projectId: Type.String(), userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/groups/:groupId/roles',
    tbValidator('param', Type.Object({ projectId: Type.String(), groupId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/groups/:groupId/roles',
    tbValidator('param', Type.Object({ projectId: Type.String(), groupId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/changeProject',
    tbValidator('param', Type.Object({ projectId: Type.String(), featureName: Type.String() })),
    tbValidator('json', ChangeProjectSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/permissions', (c) => { throw new Error('Not implemented') })
  .get('/api/admin/metrics/rps', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/metrics/traffic',
    tbValidator(
      'query',
      Type.Object({
        grouping: Type.Union([Type.Literal('daily'), Type.Literal('monthly')], {
          examples: ['daily'],
        }),
        from: Type.String({ format: 'date', examples: ['2024-01-01'] }),
        to: Type.String({ format: 'date', examples: ['2024-01-31'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/metrics/connection',
    tbValidator(
      'query',
      Type.Object({
        grouping: Type.Union([Type.Literal('daily'), Type.Literal('monthly')], {
          examples: ['daily'],
        }),
        from: Type.String({ format: 'date', examples: ['2024-01-01'] }),
        to: Type.String({ format: 'date', examples: ['2024-01-31'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/metrics/request',
    tbValidator(
      'query',
      Type.Object({
        grouping: Type.Union([Type.Literal('daily'), Type.Literal('monthly')], {
          examples: ['daily'],
        }),
        from: Type.String({ format: 'date', examples: ['2024-01-01'] }),
        to: Type.String({ format: 'date', examples: ['2024-01-31'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/notifications', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/admin/notifications/read',
    tbValidator('json', MarkNotificationsAsReadSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/insights/lifecycle',
    tbValidator(
      'query',
      Type.Object({
        projects: Type.Optional(Type.String({ examples: ['project1,project2,project3'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/insights',
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(Type.String({ examples: ['2024-01-01'] })),
        to: Type.Optional(Type.String({ examples: ['2024-01-31'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/email-subscription/:subscription',
    tbValidator('param', Type.Object({ subscription: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/email-subscription/:subscription',
    tbValidator('param', Type.Object({ subscription: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/licensed-users', (c) => { throw new Error('Not implemented') })
  .post('/api/client/metrics/edge', tbValidator('json', EdgeInstanceDataSchemaSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/client/edge-licensing/heartbeat', (c) => { throw new Error('Not implemented') })
  .post('/api/admin/features/validate', tbValidator('json', ValidateFeatureSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/features/:featureName/tags',
    tbValidator('param', Type.Object({ featureName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/features/:featureName/tags',
    tbValidator('param', Type.Object({ featureName: Type.String() })),
    tbValidator('json', UpdateTagsSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/features/:featureName/tags',
    tbValidator('param', Type.Object({ featureName: Type.String() })),
    tbValidator('json', TagSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/features/:featureName/tags/:type/:value',
    tbValidator(
      'param',
      Type.Object({ featureName: Type.String(), type: Type.String(), value: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/feature-types', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/admin/feature-types/:id/lifetime',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', UpdateFeatureTypeLifetimeSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/archive/:featureName',
    tbValidator('param', Type.Object({ featureName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/archive/revive/:featureName',
    tbValidator('param', Type.Object({ featureName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/strategies', (c) => { throw new Error('Not implemented') })
  .post('/api/admin/strategies', tbValidator('json', CreateStrategySchemaSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/strategies/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/strategies/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator('json', UpdateStrategySchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/strategies/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/strategies/:strategyName/deprecate',
    tbValidator('param', Type.Object({ strategyName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/strategies/:strategyName/reactivate',
    tbValidator('param', Type.Object({ strategyName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/events',
    tbValidator('query', Type.Object({ project: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/events/:featureName',
    tbValidator('param', Type.Object({ featureName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/event-creators', (c) => { throw new Error('Not implemented') })
  .post('/api/admin/playground', tbValidator('json', PlaygroundRequestSchemaSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/admin/playground/advanced',
    tbValidator('json', AdvancedPlaygroundRequestSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/playground/features/:featureName',
    tbValidator('param', Type.Object({ featureName: Type.String() })),
    tbValidator('json', PlaygroundFeatureRequestSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/metrics/unknown-flags', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/metrics/applications/:appName',
    tbValidator('param', Type.Object({ appName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/metrics/applications/:appName',
    tbValidator('param', Type.Object({ appName: Type.String() })),
    tbValidator('json', CreateApplicationSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/metrics/applications/:appName',
    tbValidator('param', Type.Object({ appName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/metrics/applications',
    tbValidator(
      'query',
      Type.Object({
        query: Type.Optional(Type.String({ examples: ['first_app'] })),
        offset: Type.Optional(Type.String({ examples: ['50'] })),
        limit: Type.Optional(Type.String({ examples: ['50'] })),
        sortBy: Type.Optional(Type.String({ examples: ['type'] })),
        sortOrder: Type.Optional(Type.String({ examples: ['desc'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/metrics/applications/:appName/overview',
    tbValidator('param', Type.Object({ appName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/metrics/instances/:appName/environment/:environment',
    tbValidator('param', Type.Object({ appName: Type.String(), environment: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/metrics/sdks/outdated', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/client-metrics/features/:name/raw',
    tbValidator('param', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/client-metrics/features/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/user', (c) => { throw new Error('Not implemented') })
  .get('/api/admin/user/profile', (c) => { throw new Error('Not implemented') })
  .post('/api/admin/user/change-password', tbValidator('json', PasswordSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/user/roles',
    tbValidator('query', Type.Object({ projectId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/user/tokens', (c) => { throw new Error('Not implemented') })
  .post('/api/admin/user/tokens', tbValidator('json', CreatePatSchemaSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/admin/user/tokens/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/ui-config', (c) => { throw new Error('Not implemented') })
  .post('/api/admin/ui-config/cors', tbValidator('json', SetCorsSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/context',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['project'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/admin/context', tbValidator('json', CreateContextFieldSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/context/:contextField',
    tbValidator('param', Type.Object({ contextField: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/context/:contextField',
    tbValidator('param', Type.Object({ contextField: Type.String() })),
    tbValidator('json', UpdateContextFieldSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/context/:contextField',
    tbValidator('param', Type.Object({ contextField: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/context/:contextField/strategies',
    tbValidator('param', Type.Object({ contextField: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/context/:contextField/legal-values',
    tbValidator('param', Type.Object({ contextField: Type.String() })),
    tbValidator('json', LegalValueSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/context/:contextField/legal-values/:legalValue',
    tbValidator('param', Type.Object({ contextField: Type.String(), legalValue: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/admin/context/validate', tbValidator('json', NameSchemaSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/admin/features-batch/export', tbValidator('json', ExportQuerySchemaSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/admin/features-batch/validate',
    tbValidator('json', ImportTogglesSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/features-batch/import',
    tbValidator('json', ImportTogglesSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/tags', (c) => { throw new Error('Not implemented') })
  .post('/api/admin/tags', tbValidator('json', CreateTagSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/tags/:type',
    tbValidator('param', Type.Object({ type: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/tags/:type/:value',
    tbValidator('param', Type.Object({ type: Type.String(), value: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/tags/:type/:value',
    tbValidator('param', Type.Object({ type: Type.String(), value: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/tags/:type/:value/rename',
    tbValidator('param', Type.Object({ type: Type.String(), value: Type.String() })),
    tbValidator('json', RenameTagSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/tag-types', (c) => { throw new Error('Not implemented') })
  .post('/api/admin/tag-types', tbValidator('json', TagTypeSchemaSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/admin/tag-types/validate', tbValidator('json', TagTypeSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/tag-types/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/tag-types/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator('json', UpdateTagTypeSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/tag-types/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/tag-types/:name/values',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(Type.String({ examples: ['50'] })),
        offset: Type.Optional(Type.String({ examples: ['50'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/addons',
    tbValidator('query', Type.Object({ project: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/admin/addons', tbValidator('json', AddonCreateUpdateSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/admin/addons/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/admin/addons/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', AddonCreateUpdateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/addons/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/addons/:id/events',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(Type.String({ examples: ['50'] })),
        offset: Type.Optional(Type.String({ examples: ['50'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/api-tokens',
    tbValidator(
      'query',
      Type.Object({
        appName: Type.Optional(
          Type.String({ pattern: '^IS:.+$', examples: ['IS:my-application-name'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/admin/api-tokens', tbValidator('json', CreateApiTokenSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/api-tokens/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/api-tokens/:token',
    tbValidator('param', Type.Object({ token: Type.String() })),
    tbValidator('json', UpdateApiTokenSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/api-tokens/:token',
    tbValidator('param', Type.Object({ token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/user-admin/inactive', (c) => { throw new Error('Not implemented') })
  .post('/api/admin/user-admin/inactive/delete', tbValidator('json', IdsSchemaSchema), (c) => { throw new Error('Not implemented') })
  .delete('/api/admin/user-admin/inactive/delete', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/admin/user-admin/validate-password',
    tbValidator('json', PasswordSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/user-admin/:id/change-password',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', PasswordSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/admin/user-admin/reset-password', tbValidator('json', IdSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/admin/user-admin', (c) => { throw new Error('Not implemented') })
  .post('/api/admin/user-admin', tbValidator('json', CreateUserSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/user-admin/search',
    tbValidator('query', Type.Object({ q: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/user-admin/access', (c) => { throw new Error('Not implemented') })
  .get('/api/admin/user-admin/admin-count', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/user-admin/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/user-admin/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', UpdateUserSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/user-admin/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/admin/user-admin/scim-users', (c) => { throw new Error('Not implemented') })
  .post('/api/admin/feedback', tbValidator('json', FeedbackCreateSchemaSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/admin/feedback/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', FeedbackUpdateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/overview',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/dora',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/applications',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        query: Type.Optional(Type.String({ examples: ['first_app'] })),
        offset: Type.Optional(Type.String({ examples: ['50'] })),
        limit: Type.Optional(Type.String({ examples: ['50'] })),
        sortBy: Type.Optional(Type.String({ examples: ['type'] })),
        sortOrder: Type.Optional(Type.String({ examples: ['desc'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/flag-creators',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/sdks/outdated',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment',
    tbValidator(
      'param',
      Type.Object({
        projectId: Type.String(),
        featureName: Type.String(),
        environment: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/off',
    tbValidator(
      'param',
      Type.Object({
        projectId: Type.String(),
        featureName: Type.String(),
        environment: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/on',
    tbValidator(
      'param',
      Type.Object({
        projectId: Type.String(),
        featureName: Type.String(),
        environment: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/bulk_features/environments/:environment/on',
    tbValidator('param', Type.Object({ projectId: Type.String(), environment: Type.String() })),
    tbValidator('json', BulkToggleFeaturesSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/bulk_features/environments/:environment/off',
    tbValidator('param', Type.Object({ projectId: Type.String(), environment: Type.String() })),
    tbValidator('json', BulkToggleFeaturesSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/strategies',
    tbValidator(
      'param',
      Type.Object({
        projectId: Type.String(),
        featureName: Type.String(),
        environment: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/strategies',
    tbValidator(
      'param',
      Type.Object({
        projectId: Type.String(),
        featureName: Type.String(),
        environment: Type.String(),
      }),
    ),
    tbValidator('json', CreateFeatureStrategySchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/strategies/:strategyId',
    tbValidator(
      'param',
      Type.Object({
        projectId: Type.String(),
        featureName: Type.String(),
        environment: Type.String(),
        strategyId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/strategies/:strategyId',
    tbValidator(
      'param',
      Type.Object({
        projectId: Type.String(),
        featureName: Type.String(),
        environment: Type.String(),
        strategyId: Type.String(),
      }),
    ),
    tbValidator('json', UpdateFeatureStrategySchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/strategies/:strategyId',
    tbValidator(
      'param',
      Type.Object({
        projectId: Type.String(),
        featureName: Type.String(),
        environment: Type.String(),
        strategyId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/strategies/:strategyId',
    tbValidator(
      'param',
      Type.Object({
        projectId: Type.String(),
        featureName: Type.String(),
        environment: Type.String(),
        strategyId: Type.String(),
      }),
    ),
    tbValidator('json', PatchesSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/strategies/set-sort-order',
    tbValidator(
      'param',
      Type.Object({
        projectId: Type.String(),
        featureName: Type.String(),
        environment: Type.String(),
      }),
    ),
    tbValidator('json', SetStrategySortOrderSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/features',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    tbValidator('query', Type.Object({ view: Type.Optional(Type.Literal('core')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/features',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    tbValidator('json', CreateFeatureSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/clone',
    tbValidator('param', Type.Object({ projectId: Type.String(), featureName: Type.String() })),
    tbValidator('json', CloneFeatureSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/features/:featureName',
    tbValidator('param', Type.Object({ projectId: Type.String(), featureName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/features/:featureName',
    tbValidator('param', Type.Object({ projectId: Type.String(), featureName: Type.String() })),
    tbValidator('json', UpdateFeatureSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/features/:featureName',
    tbValidator('param', Type.Object({ projectId: Type.String(), featureName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/admin/projects/:projectId/features/:featureName',
    tbValidator('param', Type.Object({ projectId: Type.String(), featureName: Type.String() })),
    tbValidator('json', PatchesSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/stale',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    tbValidator('json', BatchStaleSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/tags',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    tbValidator('json', TagsBulkAddSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/features/:child/dependencies',
    tbValidator('param', Type.Object({ projectId: Type.String(), child: Type.String() })),
    tbValidator('json', CreateDependentFeatureSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/features/:child/dependencies',
    tbValidator('param', Type.Object({ projectId: Type.String(), child: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/features/:child/dependencies/:parent',
    tbValidator(
      'param',
      Type.Object({ projectId: Type.String(), child: Type.String(), parent: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/features/:child/parents',
    tbValidator('param', Type.Object({ projectId: Type.String(), child: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/features/:parent/parent-variants',
    tbValidator('param', Type.Object({ projectId: Type.String(), parent: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/dependencies',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/environments',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    tbValidator('json', ProjectEnvironmentSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/environments/:environment',
    tbValidator('param', Type.Object({ projectId: Type.String(), environment: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/environments/:environment/default-strategy',
    tbValidator('param', Type.Object({ projectId: Type.String(), environment: Type.String() })),
    tbValidator('json', CreateFeatureStrategySchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/health-report',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/variants',
    tbValidator(
      'param',
      Type.Object({
        projectId: Type.String(),
        featureName: Type.String(),
        environment: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/variants',
    tbValidator(
      'param',
      Type.Object({
        projectId: Type.String(),
        featureName: Type.String(),
        environment: Type.String(),
      }),
    ),
    tbValidator('json', VariantsSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/variants',
    tbValidator(
      'param',
      Type.Object({
        projectId: Type.String(),
        featureName: Type.String(),
        environment: Type.String(),
      }),
    ),
    tbValidator('json', PatchesSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/features/:featureName/variants-batch',
    tbValidator('param', Type.Object({ projectId: Type.String(), featureName: Type.String() })),
    tbValidator('json', PushVariantsSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/api-tokens',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/api-tokens',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    tbValidator('json', CreateProjectApiTokenSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/api-tokens/:token',
    tbValidator('param', Type.Object({ projectId: Type.String(), token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/delete',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    tbValidator('json', BatchFeaturesSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/revive',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    tbValidator('json', BatchFeaturesSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/archive/validate',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    tbValidator('json', BatchFeaturesSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/archive',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    tbValidator('json', BatchFeaturesSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/insights',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/status',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/features/:featureName/lifecycle',
    tbValidator('param', Type.Object({ projectId: Type.String(), featureName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/lifecycle/complete',
    tbValidator('param', Type.Object({ projectId: Type.String(), featureName: Type.String() })),
    tbValidator('json', FeatureLifecycleCompletedSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/lifecycle/uncomplete',
    tbValidator('param', Type.Object({ projectId: Type.String(), featureName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/link',
    tbValidator('param', Type.Object({ projectId: Type.String(), featureName: Type.String() })),
    tbValidator('json', LinkSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/features/:featureName/link/:linkId',
    tbValidator(
      'param',
      Type.Object({ projectId: Type.String(), featureName: Type.String(), linkId: Type.String() }),
    ),
    tbValidator('json', LinkSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/features/:featureName/link/:linkId',
    tbValidator(
      'param',
      Type.Object({ projectId: Type.String(), featureName: Type.String(), linkId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/context',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.String({ examples: ['project'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/context',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    tbValidator('json', CreateContextFieldSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/context/:contextField',
    tbValidator('param', Type.Object({ projectId: Type.String(), contextField: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/context/:contextField',
    tbValidator('param', Type.Object({ projectId: Type.String(), contextField: Type.String() })),
    tbValidator('json', UpdateContextFieldSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/context/:contextField',
    tbValidator('param', Type.Object({ projectId: Type.String(), contextField: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/context/:contextField/strategies',
    tbValidator('param', Type.Object({ projectId: Type.String(), contextField: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/context/:contextField/legal-values',
    tbValidator('param', Type.Object({ projectId: Type.String(), contextField: Type.String() })),
    tbValidator('json', LegalValueSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/context/:contextField/legal-values/:legalValue',
    tbValidator(
      'param',
      Type.Object({
        projectId: Type.String(),
        contextField: Type.String(),
        legalValue: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/context/validate',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    tbValidator('json', NameSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/addons',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/addons',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    tbValidator('json', AddonCreateUpdateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/addons/:id',
    tbValidator('param', Type.Object({ projectId: Type.String(), id: Type.String() })),
    tbValidator('json', AddonCreateUpdateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/lifecycle/count', (c) => { throw new Error('Not implemented') })
  .get('/api/admin/personal-dashboard', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/personal-dashboard/:projectId',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/environments', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/environments/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/environments/project/:projectId',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/api/admin/environments/sort-order', tbValidator('json', SortOrderSchemaSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/admin/environments/:name/on',
    tbValidator('param', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/environments/:name/off',
    tbValidator('param', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/splash/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/admin/constraints/validate', tbValidator('json', ConstraintSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/admin/invite-link/tokens', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/admin/invite-link/tokens',
    tbValidator('json', PublicSignupTokenCreateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/invite-link/tokens/:token',
    tbValidator('param', Type.Object({ token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/invite-link/tokens/:token',
    tbValidator('param', Type.Object({ token: Type.String() })),
    tbValidator('json', PublicSignupTokenUpdateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/instance-admin/statistics/csv', (c) => { throw new Error('Not implemented') })
  .get('/api/admin/instance-admin/statistics', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/admin/projects/:projectId/features/:featureName/favorites',
    tbValidator('param', Type.Object({ projectId: Type.String(), featureName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/features/:featureName/favorites',
    tbValidator('param', Type.Object({ projectId: Type.String(), featureName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/favorites',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/favorites',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/admin/segments/validate', tbValidator('json', NameSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/segments/strategies/:strategyId',
    tbValidator('param', Type.Object({ strategyId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/segments/strategies',
    tbValidator('json', UpdateFeatureStrategySegmentsSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/segments/:id/strategies',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/segments/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/segments/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', UpsertSegmentSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/segments/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/segments', (c) => { throw new Error('Not implemented') })
  .post('/api/admin/segments', tbValidator('json', UpsertSegmentSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/admin/maintenance', (c) => { throw new Error('Not implemented') })
  .post('/api/admin/maintenance', tbValidator('json', ToggleMaintenanceSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/admin/telemetry/settings', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/search/features',
    tbValidator(
      'query',
      Type.Object({
        query: Type.Optional(Type.String({ examples: ['feature_a'] })),
        project: Type.Optional(
          Type.String({
            pattern: '^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$',
            examples: ['IS:default'],
          }),
        ),
        state: Type.Optional(
          Type.String({
            pattern: '^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$',
            examples: ['IS:active'],
          }),
        ),
        lifecycle: Type.Optional(
          Type.String({
            pattern: '^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$',
            examples: ['IS:initial'],
          }),
        ),
        type: Type.Optional(
          Type.String({
            pattern: '^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$',
            examples: ['IS:release'],
          }),
        ),
        createdBy: Type.Optional(
          Type.String({
            pattern: '^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$',
            examples: ['IS:1'],
          }),
        ),
        tag: Type.Optional(
          Type.String({
            pattern:
              '^(INCLUDE|DO_NOT_INCLUDE|INCLUDE_ALL_OF|INCLUDE_ANY_OF|EXCLUDE_IF_ANY_OF|EXCLUDE_ALL):([^:,]+:.+?)(,\\s*[^:,]+:.+?)*$',
            examples: ['INCLUDE:simple:my_tag'],
          }),
        ),
        segment: Type.Optional(
          Type.String({
            pattern:
              '^(INCLUDE|DO_NOT_INCLUDE|INCLUDE_ALL_OF|INCLUDE_ANY_OF|EXCLUDE_IF_ANY_OF|EXCLUDE_ALL):(.*?)(,([a-zA-Z0-9_]+))*$',
            examples: ['INCLUDE:pro-users'],
          }),
        ),
        status: Type.Optional(Type.Array(Type.String({ examples: ['production:enabled'] }))),
        offset: Type.Optional(Type.String({ examples: ['50'] })),
        limit: Type.Optional(Type.String({ examples: ['50'] })),
        sortBy: Type.Optional(Type.String({ examples: ['type'] })),
        sortOrder: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { examples: ['desc'] }),
        ),
        favoritesFirst: Type.Optional(Type.String({ examples: ['true'] })),
        archived: Type.Optional(
          Type.String({ pattern: '^IS:(true|false)$', examples: ['IS:true'] }),
        ),
        favorite: Type.Optional(
          Type.String({
            pattern: '^(IS|IS_ANY_OF):(true|false)(,(true|false))*$',
            examples: ['IS:true'],
          }),
        ),
        createdAt: Type.Optional(
          Type.String({
            pattern: '^(IS_BEFORE|IS_ON_OR_AFTER):\\d{4}-\\d{2}-\\d{2}$',
            examples: ['IS_ON_OR_AFTER:2023-01-28'],
          }),
        ),
        lastSeenAt: Type.Optional(
          Type.String({
            pattern: '^(IS_BEFORE|IS_ON_OR_AFTER):\\d{4}-\\d{2}-\\d{2}$',
            examples: ['IS_ON_OR_AFTER:2023-01-28'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/search/events',
    tbValidator(
      'query',
      Type.Object({
        query: Type.Optional(Type.String({ examples: ['admin@example.com'] })),
        id: Type.Optional(
          Type.String({ pattern: '^(IS|IS_ANY_OF):(.*?)(,([0-9]+))*$', examples: ['IS:123'] }),
        ),
        groupId: Type.Optional(
          Type.String({ pattern: '^(IS|IS_ANY_OF):(.*?)(,([0-9]+))*$', examples: ['IS:123'] }),
        ),
        feature: Type.Optional(
          Type.String({
            pattern: '^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$',
            examples: ['IS:myfeature'],
          }),
        ),
        project: Type.Optional(
          Type.String({
            pattern: '^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$',
            examples: ['IS:default'],
          }),
        ),
        type: Type.Optional(
          Type.String({
            pattern: '^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$',
            examples: ['IS:change-added'],
          }),
        ),
        createdBy: Type.Optional(
          Type.String({ pattern: '^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$', examples: ['IS:2'] }),
        ),
        from: Type.Optional(
          Type.String({ pattern: '^(IS):\\d{4}-\\d{2}-\\d{2}$', examples: ['IS:2024-01-01'] }),
        ),
        to: Type.Optional(
          Type.String({ pattern: '^(IS):\\d{4}-\\d{2}-\\d{2}$', examples: ['IS:2024-01-31'] }),
        ),
        offset: Type.Optional(Type.String({ examples: ['50'], default: '0' })),
        limit: Type.Optional(Type.String({ examples: ['50'], default: '50' })),
        environment: Type.Optional(
          Type.String({
            pattern: '^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$',
            examples: ['IS:production'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/flag-creators',
    tbValidator(
      'query',
      Type.Object({
        q: Type.Optional(Type.String({ examples: ['ali'] })),
        offset: Type.Optional(Type.String({ examples: ['50'] })),
        limit: Type.Optional(Type.String({ examples: ['50'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/admin/record-ui-error', tbValidator('json', RecordUiErrorSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/client/features/:featureName',
    tbValidator('param', Type.Object({ featureName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/client/features', (c) => { throw new Error('Not implemented') })
  .post('/api/client/metrics', tbValidator('json', ClientMetricsSchemaSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/client/metrics/bulk', tbValidator('json', BulkMetricsSchemaSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/client/register', tbValidator('json', ClientApplicationSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/frontend', (c) => { throw new Error('Not implemented') })
  .post('/api/frontend', tbValidator('json', FrontendApiFeaturesPostSchemaSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/frontend/client/metrics', tbValidator('json', ClientMetricsSchemaSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/frontend/client/register',
    tbValidator('json', FrontendApiClientSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
