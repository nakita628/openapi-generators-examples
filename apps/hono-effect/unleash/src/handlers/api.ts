import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          archived: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          view: Schema.optionalKey(Schema.Literal('core')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects',
    sValidator('json', Schema.toStandardSchemaV1(CreateProjectSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/validate',
    sValidator('json', Schema.toStandardSchemaV1(ValidateProjectSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UpdateProjectSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/settings',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UpdateProjectEnterpriseSettingsSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/archive/:projectId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/revive/:projectId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/access',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/access',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ProjectAccessConfigurationSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/access',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ProjectAddAccessSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/roles/:roleId/access',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ roleId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/users/:userId/roles',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String, userId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/users/:userId/roles',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String, userId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/groups/:groupId/roles',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, groupId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/groups/:groupId/roles',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, groupId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/changeProject',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, featureName: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ChangeProjectSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/permissions', (c) => { throw new Error('Not implemented') })
  .get('/api/admin/metrics/rps', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/metrics/traffic',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          grouping: Schema.Literals(['daily', 'monthly']).annotate({
            jsonSchemaExamples: ['daily'],
          }),
          from: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({ jsonSchemaExamples: ['2024-01-01'] }),
          to: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({ jsonSchemaExamples: ['2024-01-31'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/metrics/connection',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          grouping: Schema.Literals(['daily', 'monthly']).annotate({
            jsonSchemaExamples: ['daily'],
          }),
          from: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({ jsonSchemaExamples: ['2024-01-01'] }),
          to: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({ jsonSchemaExamples: ['2024-01-31'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/metrics/request',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          grouping: Schema.Literals(['daily', 'monthly']).annotate({
            jsonSchemaExamples: ['daily'],
          }),
          from: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({ jsonSchemaExamples: ['2024-01-01'] }),
          to: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({ jsonSchemaExamples: ['2024-01-31'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/notifications', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/admin/notifications/read',
    sValidator('json', Schema.toStandardSchemaV1(MarkNotificationsAsReadSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/insights/lifecycle',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projects: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['project1,project2,project3'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/insights',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2024-01-01'] })),
          to: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2024-01-31'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/email-subscription/:subscription',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ subscription: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/email-subscription/:subscription',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ subscription: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/licensed-users', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/client/metrics/edge',
    sValidator('json', Schema.toStandardSchemaV1(EdgeInstanceDataSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/client/edge-licensing/heartbeat', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/admin/features/validate',
    sValidator('json', Schema.toStandardSchemaV1(ValidateFeatureSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/features/:featureName/tags',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ featureName: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/features/:featureName/tags',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ featureName: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UpdateTagsSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/features/:featureName/tags',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ featureName: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(TagSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/features/:featureName/tags/:type/:value',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ featureName: Schema.String, type: Schema.String, value: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/feature-types', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/admin/feature-types/:id/lifetime',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UpdateFeatureTypeLifetimeSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/archive/:featureName',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ featureName: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/archive/revive/:featureName',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ featureName: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/strategies', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/admin/strategies',
    sValidator('json', Schema.toStandardSchemaV1(CreateStrategySchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/strategies/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/strategies/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UpdateStrategySchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/strategies/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/strategies/:strategyName/deprecate',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ strategyName: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/strategies/:strategyName/reactivate',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ strategyName: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/events',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/events/:featureName',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ featureName: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/event-creators', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/admin/playground',
    sValidator('json', Schema.toStandardSchemaV1(PlaygroundRequestSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/playground/advanced',
    sValidator('json', Schema.toStandardSchemaV1(AdvancedPlaygroundRequestSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/playground/features/:featureName',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ featureName: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(PlaygroundFeatureRequestSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/metrics/unknown-flags', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/metrics/applications/:appName',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ appName: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/metrics/applications/:appName',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ appName: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CreateApplicationSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/metrics/applications/:appName',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ appName: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/metrics/applications',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_app'] })),
          offset: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['50'] })),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['50'] })),
          sortBy: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['type'] })),
          sortOrder: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['desc'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/metrics/applications/:appName/overview',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ appName: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/metrics/instances/:appName/environment/:environment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ appName: Schema.String, environment: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/metrics/sdks/outdated', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/client-metrics/features/:name/raw',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/client-metrics/features/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/user', (c) => { throw new Error('Not implemented') })
  .get('/api/admin/user/profile', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/admin/user/change-password',
    sValidator('json', Schema.toStandardSchemaV1(PasswordSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/user/roles',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/user/tokens', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/admin/user/tokens',
    sValidator('json', Schema.toStandardSchemaV1(CreatePatSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/user/tokens/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/ui-config', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/admin/ui-config/cors',
    sValidator('json', Schema.toStandardSchemaV1(SetCorsSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/context',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['project'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/context',
    sValidator('json', Schema.toStandardSchemaV1(CreateContextFieldSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/context/:contextField',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ contextField: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/context/:contextField',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ contextField: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UpdateContextFieldSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/context/:contextField',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ contextField: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/context/:contextField/strategies',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ contextField: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/context/:contextField/legal-values',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ contextField: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(LegalValueSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/context/:contextField/legal-values/:legalValue',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ contextField: Schema.String, legalValue: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/context/validate',
    sValidator('json', Schema.toStandardSchemaV1(NameSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/features-batch/export',
    sValidator('json', Schema.toStandardSchemaV1(ExportQuerySchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/features-batch/validate',
    sValidator('json', Schema.toStandardSchemaV1(ImportTogglesSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/features-batch/import',
    sValidator('json', Schema.toStandardSchemaV1(ImportTogglesSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/tags', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/admin/tags',
    sValidator('json', Schema.toStandardSchemaV1(CreateTagSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/tags/:type',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/tags/:type/:value',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String, value: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/tags/:type/:value',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String, value: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/tags/:type/:value/rename',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String, value: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RenameTagSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/tag-types', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/admin/tag-types',
    sValidator('json', Schema.toStandardSchemaV1(TagTypeSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/tag-types/validate',
    sValidator('json', Schema.toStandardSchemaV1(TagTypeSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/tag-types/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/tag-types/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UpdateTagTypeSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/tag-types/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/tag-types/:name/values',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['50'] })),
          offset: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['50'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/addons',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/addons',
    sValidator('json', Schema.toStandardSchemaV1(AddonCreateUpdateSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/addons/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/addons/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AddonCreateUpdateSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/addons/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/addons/:id/events',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['50'] })),
          offset: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['50'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/api-tokens',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appName: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^IS:.+$/)).annotate({
              jsonSchemaExamples: ['IS:my-application-name'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/api-tokens',
    sValidator('json', Schema.toStandardSchemaV1(CreateApiTokenSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/api-tokens/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/api-tokens/:token',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UpdateApiTokenSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/api-tokens/:token',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/user-admin/inactive', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/admin/user-admin/inactive/delete',
    sValidator('json', Schema.toStandardSchemaV1(IdsSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/admin/user-admin/inactive/delete', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/admin/user-admin/validate-password',
    sValidator('json', Schema.toStandardSchemaV1(PasswordSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/user-admin/:id/change-password',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PasswordSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/user-admin/reset-password',
    sValidator('json', Schema.toStandardSchemaV1(IdSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/user-admin', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/admin/user-admin',
    sValidator('json', Schema.toStandardSchemaV1(CreateUserSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/user-admin/search',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ q: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/user-admin/access', (c) => { throw new Error('Not implemented') })
  .get('/api/admin/user-admin/admin-count', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/user-admin/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/user-admin/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateUserSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/user-admin/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/admin/user-admin/scim-users', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/admin/feedback',
    sValidator('json', Schema.toStandardSchemaV1(FeedbackCreateSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/feedback/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(FeedbackUpdateSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/overview',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/dora',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/applications',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_app'] })),
          offset: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['50'] })),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['50'] })),
          sortBy: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['type'] })),
          sortOrder: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['desc'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/flag-creators',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/sdks/outdated',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          featureName: Schema.String,
          environment: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/off',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          featureName: Schema.String,
          environment: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/on',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          featureName: Schema.String,
          environment: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/bulk_features/environments/:environment/on',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, environment: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BulkToggleFeaturesSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/bulk_features/environments/:environment/off',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, environment: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BulkToggleFeaturesSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/strategies',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          featureName: Schema.String,
          environment: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/strategies',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          featureName: Schema.String,
          environment: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateFeatureStrategySchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/strategies/:strategyId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          featureName: Schema.String,
          environment: Schema.String,
          strategyId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/strategies/:strategyId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          featureName: Schema.String,
          environment: Schema.String,
          strategyId: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateFeatureStrategySchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/strategies/:strategyId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          featureName: Schema.String,
          environment: Schema.String,
          strategyId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/strategies/:strategyId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          featureName: Schema.String,
          environment: Schema.String,
          strategyId: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchesSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/strategies/set-sort-order',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          featureName: Schema.String,
          environment: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SetStrategySortOrderSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/features',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ view: Schema.optionalKey(Schema.Literal('core')) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/features',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CreateFeatureSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/clone',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, featureName: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CloneFeatureSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/features/:featureName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, featureName: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/features/:featureName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, featureName: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateFeatureSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/features/:featureName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, featureName: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/admin/projects/:projectId/features/:featureName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, featureName: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchesSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/stale',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(BatchStaleSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/tags',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(TagsBulkAddSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/features/:child/dependencies',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String, child: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateDependentFeatureSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/features/:child/dependencies',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String, child: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/features/:child/dependencies/:parent',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, child: Schema.String, parent: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/features/:child/parents',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String, child: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/features/:parent/parent-variants',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String, parent: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/dependencies',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/environments',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ProjectEnvironmentSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/environments/:environment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, environment: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/environments/:environment/default-strategy',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, environment: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateFeatureStrategySchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/health-report',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/variants',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          featureName: Schema.String,
          environment: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/variants',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          featureName: Schema.String,
          environment: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(VariantsSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/variants',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          featureName: Schema.String,
          environment: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchesSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/features/:featureName/variants-batch',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, featureName: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PushVariantsSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/api-tokens',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/api-tokens',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CreateProjectApiTokenSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/api-tokens/:token',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String, token: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/delete',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(BatchFeaturesSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/revive',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(BatchFeaturesSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/archive/validate',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(BatchFeaturesSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/archive',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(BatchFeaturesSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/insights',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/status',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/features/:featureName/lifecycle',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, featureName: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/lifecycle/complete',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, featureName: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(FeatureLifecycleCompletedSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/lifecycle/uncomplete',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, featureName: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/link',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, featureName: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(LinkSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/features/:featureName/link/:linkId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          featureName: Schema.String,
          linkId: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(LinkSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/features/:featureName/link/:linkId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          featureName: Schema.String,
          linkId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/context',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['project'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/context',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CreateContextFieldSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/context/:contextField',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, contextField: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/context/:contextField',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, contextField: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateContextFieldSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/context/:contextField',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, contextField: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/context/:contextField/strategies',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, contextField: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/context/:contextField/legal-values',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, contextField: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(LegalValueSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/context/:contextField/legal-values/:legalValue',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          contextField: Schema.String,
          legalValue: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/context/validate',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(NameSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/addons',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/addons',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AddonCreateUpdateSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/addons/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String, id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AddonCreateUpdateSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/lifecycle/count', (c) => { throw new Error('Not implemented') })
  .get('/api/admin/personal-dashboard', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/personal-dashboard/:projectId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/environments', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/environments/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/environments/project/:projectId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/environments/sort-order',
    sValidator('json', Schema.toStandardSchemaV1(SortOrderSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/environments/:name/on',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/environments/:name/off',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/splash/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/constraints/validate',
    sValidator('json', Schema.toStandardSchemaV1(ConstraintSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/invite-link/tokens', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/admin/invite-link/tokens',
    sValidator('json', Schema.toStandardSchemaV1(PublicSignupTokenCreateSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/invite-link/tokens/:token',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/invite-link/tokens/:token',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(PublicSignupTokenUpdateSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/instance-admin/statistics/csv', (c) => { throw new Error('Not implemented') })
  .get('/api/admin/instance-admin/statistics', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/admin/projects/:projectId/features/:featureName/favorites',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, featureName: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/features/:featureName/favorites',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, featureName: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/favorites',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/favorites',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/segments/validate',
    sValidator('json', Schema.toStandardSchemaV1(NameSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/segments/strategies/:strategyId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ strategyId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/segments/strategies',
    sValidator('json', Schema.toStandardSchemaV1(UpdateFeatureStrategySegmentsSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/segments/:id/strategies',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/segments/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/segments/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpsertSegmentSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/segments/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/segments', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/admin/segments',
    sValidator('json', Schema.toStandardSchemaV1(UpsertSegmentSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/maintenance', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/admin/maintenance',
    sValidator('json', Schema.toStandardSchemaV1(ToggleMaintenanceSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/admin/telemetry/settings', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/admin/search/features',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['feature_a'] })),
          project: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$/),
            ).annotate({ jsonSchemaExamples: ['IS:default'] }),
          ),
          state: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$/),
            ).annotate({ jsonSchemaExamples: ['IS:active'] }),
          ),
          lifecycle: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$/),
            ).annotate({ jsonSchemaExamples: ['IS:initial'] }),
          ),
          type: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$/),
            ).annotate({ jsonSchemaExamples: ['IS:release'] }),
          ),
          createdBy: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$/),
            ).annotate({ jsonSchemaExamples: ['IS:1'] }),
          ),
          tag: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(INCLUDE|DO_NOT_INCLUDE|INCLUDE_ALL_OF|INCLUDE_ANY_OF|EXCLUDE_IF_ANY_OF|EXCLUDE_ALL):([^:,]+:.+?)(,\s*[^:,]+:.+?)*$/,
              ),
            ).annotate({ jsonSchemaExamples: ['INCLUDE:simple:my_tag'] }),
          ),
          segment: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(INCLUDE|DO_NOT_INCLUDE|INCLUDE_ALL_OF|INCLUDE_ANY_OF|EXCLUDE_IF_ANY_OF|EXCLUDE_ALL):(.*?)(,([a-zA-Z0-9_]+))*$/,
              ),
            ).annotate({ jsonSchemaExamples: ['INCLUDE:pro-users'] }),
          ),
          status: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.annotate({ jsonSchemaExamples: ['production:enabled'] }),
                ),
              ),
            ),
          ),
          offset: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['50'] })),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['50'] })),
          sortBy: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['type'] })),
          sortOrder: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['desc'] }),
          ),
          favoritesFirst: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['true'] }),
          ),
          archived: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^IS:(true|false)$/)).annotate({
              jsonSchemaExamples: ['IS:true'],
            }),
          ),
          favorite: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(IS|IS_ANY_OF):(true|false)(,(true|false))*$/),
            ).annotate({ jsonSchemaExamples: ['IS:true'] }),
          ),
          createdAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(IS_BEFORE|IS_ON_OR_AFTER):\d{4}-\d{2}-\d{2}$/),
            ).annotate({ jsonSchemaExamples: ['IS_ON_OR_AFTER:2023-01-28'] }),
          ),
          lastSeenAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(IS_BEFORE|IS_ON_OR_AFTER):\d{4}-\d{2}-\d{2}$/),
            ).annotate({ jsonSchemaExamples: ['IS_ON_OR_AFTER:2023-01-28'] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['admin@example.com'] }),
          ),
          id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(IS|IS_ANY_OF):(.*?)(,([0-9]+))*$/)).annotate({
              jsonSchemaExamples: ['IS:123'],
            }),
          ),
          groupId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(IS|IS_ANY_OF):(.*?)(,([0-9]+))*$/)).annotate({
              jsonSchemaExamples: ['IS:123'],
            }),
          ),
          feature: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$/),
            ).annotate({ jsonSchemaExamples: ['IS:myfeature'] }),
          ),
          project: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$/),
            ).annotate({ jsonSchemaExamples: ['IS:default'] }),
          ),
          type: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$/),
            ).annotate({ jsonSchemaExamples: ['IS:change-added'] }),
          ),
          createdBy: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$/),
            ).annotate({ jsonSchemaExamples: ['IS:2'] }),
          ),
          from: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(IS):\d{4}-\d{2}-\d{2}$/)).annotate({
              jsonSchemaExamples: ['IS:2024-01-01'],
            }),
          ),
          to: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(IS):\d{4}-\d{2}-\d{2}$/)).annotate({
              jsonSchemaExamples: ['IS:2024-01-31'],
            }),
          ),
          offset: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))).annotate({
            jsonSchemaExamples: ['50'],
          }),
          limit: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('50'))).annotate({
            jsonSchemaExamples: ['50'],
          }),
          environment: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$/),
            ).annotate({ jsonSchemaExamples: ['IS:production'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/flag-creators',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ali'] })),
          offset: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['50'] })),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['50'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/record-ui-error',
    sValidator('json', Schema.toStandardSchemaV1(RecordUiErrorSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/client/features/:featureName',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ featureName: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/client/features', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/client/metrics',
    sValidator('json', Schema.toStandardSchemaV1(ClientMetricsSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/client/metrics/bulk',
    sValidator('json', Schema.toStandardSchemaV1(BulkMetricsSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/client/register',
    sValidator('json', Schema.toStandardSchemaV1(ClientApplicationSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/frontend', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/frontend',
    sValidator('json', Schema.toStandardSchemaV1(FrontendApiFeaturesPostSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/frontend/client/metrics',
    sValidator('json', Schema.toStandardSchemaV1(ClientMetricsSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/frontend/client/register',
    sValidator('json', Schema.toStandardSchemaV1(FrontendApiClientSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
