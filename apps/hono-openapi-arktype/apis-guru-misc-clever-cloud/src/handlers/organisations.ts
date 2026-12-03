import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AddonSchema,
  AddonMigrationSchema,
  AddonProviderSsoSchema,
  AppInstanceSchema,
  ApplicationSchema,
  BodySchema,
  ConsoSchema,
  ConsumerSchema,
  CreditsSchema,
  DeploymentSchema,
  DeploymentSummarySchema,
  EnvSchema,
  ErrorSchema,
  FeatureSchema,
  LinkedAppEnvSchema,
  ListEnvSchema,
  OrganisationSchema,
  PaymentDataSchema,
  PlanSchema,
  ProviderSchema,
  SecretSchema,
  SsoSchema,
  SupernovaInstanceViewSchema,
  VhostSchema,
  WannabeAddonSchema,
  WannabeAddonProviderSchema,
  WannabeApplicationSchema,
  WannabeConsumerSchema,
  WannabeEnvSchema,
  WannabeFeatureSchema,
  WannabeOrganisationSchema,
  WannabePlanSchema,
  WannabePlanFeatureSchema,
  Schema1Schema,
  Schema2Schema,
} from '../components'

export const organisationsHandler = new Hono()
  .get(
    '/organisations',
    describeRoute({
      operationId: 'getOrganisations',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(OrganisationSchema).array()) } },
          description: 'getUserOrganisations',
        },
      },
      tags: ['all', 'organisations'],
    }),
    validator('query', type({ 'user?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations',
    describeRoute({
      operationId: 'postOrganisations',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(OrganisationSchema) } },
          description: 'createOrganisation',
        },
      },
      tags: ['all', 'organisations'],
    }),
    validator('json', WannabeOrganisationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id',
    describeRoute({
      operationId: 'getOrganisationsId',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OrganisationSchema) } },
          description: 'getOrganisation',
        },
      },
      tags: ['all', 'organisations'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id',
    describeRoute({
      operationId: 'putOrganisationsId',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(OrganisationSchema) } },
          description: 'editOrganisation',
        },
      },
      tags: ['all', 'organisations'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', WannabeOrganisationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id',
    describeRoute({
      operationId: 'deleteOrganisationsId',
      responses: { '200': { description: 'deleteOrganisation' } },
      tags: ['all', 'organisations'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addonproviders',
    describeRoute({
      operationId: 'getOrganisationsIdAddonproviders',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(ProviderSchema).array()) } },
          description: 'Get all informations about all providers.',
        },
      },
      tags: ['all', 'organisations'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:id/addonproviders',
    describeRoute({
      operationId: 'postOrganisationsIdAddonproviders',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(ProviderSchema) } },
          description: 'createProvider',
        },
      },
      tags: ['all', 'organisations'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', WannabeAddonProviderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addonproviders/:providerId',
    describeRoute({
      operationId: 'getOrganisationsIdAddonprovidersProviderId',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ProviderSchema) } },
          description: 'Get all informations about given provider.',
        },
      },
      tags: ['all', 'organisations'],
    }),
    validator('param', type({ id: 'string', providerId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/addonproviders/:providerId',
    describeRoute({
      operationId: 'putOrganisationsIdAddonprovidersProviderId',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(ProviderSchema) } },
          description: 'updateProviderInfos',
        },
      },
      tags: ['all', 'organisations'],
    }),
    validator('param', type({ id: 'string', providerId: 'string' })),
    validator('json', WannabeAddonProviderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/addonproviders/:providerId',
    describeRoute({
      description: 'Remove a given add-on provider. providerId must be owned by organisation {id}.',
      responses: {
        '204': { description: 'If the deletion was successful.' },
        '403': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{"type":"error","id":6200,"message":"You do not belong to this organisation so you cannot access it"}',
                },
              },
              schema: resolver(ErrorSchema),
            },
          },
          description:
            'If user has no access to organisation {id} or provider or if there still are add-ons of this provider.',
        },
        '404': { description: 'If no such organisation/provider exists.' },
      },
      summary: 'Remove an add-on provider',
      tags: ['all', 'organisations'],
    }),
    validator('param', type({ id: 'string', providerId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addonproviders/:providerId/features',
    describeRoute({
      operationId: 'getOrganisationsIdAddonprovidersProviderIdFeatures',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(FeatureSchema).array()) } },
          description: 'getProviderFeatures',
        },
      },
      tags: ['all', 'organisations'],
    }),
    validator('param', type({ id: 'string', providerId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:id/addonproviders/:providerId/features',
    describeRoute({
      operationId: 'postOrganisationsIdAddonprovidersProviderIdFeatures',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(FeatureSchema) } },
          description: 'addProviderFeature',
        },
      },
      tags: ['all', 'organisations'],
    }),
    validator('param', type({ id: 'string', providerId: 'string' })),
    validator('json', WannabeFeatureSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/addonproviders/:providerId/features/:featureId',
    describeRoute({
      operationId: 'deleteOrganisationsIdAddonprovidersProviderIdFeaturesFeatureId',
      responses: { '200': { description: 'deleteProviderFeature' } },
      tags: ['all', 'organisations'],
    }),
    validator('param', type({ id: 'string', featureId: 'string', providerId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addonproviders/:providerId/plans',
    describeRoute({
      operationId: 'getOrganisationsIdAddonprovidersProviderIdPlans',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(PlanSchema).array()) } },
          description: 'getProviderPlans',
        },
      },
      tags: ['all', 'organisations'],
    }),
    validator('param', type({ id: 'string', providerId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:id/addonproviders/:providerId/plans',
    describeRoute({
      operationId: 'postOrganisationsIdAddonprovidersProviderIdPlans',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(PlanSchema) } },
          description: 'addProviderPlan',
        },
      },
      tags: ['all', 'organisations'],
    }),
    validator('param', type({ id: 'string', providerId: 'string' })),
    validator('json', WannabePlanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addonproviders/:providerId/plans/:planId',
    describeRoute({
      operationId: 'getOrganisationsIdAddonprovidersProviderIdPlansPlanId',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PlanSchema) } },
          description: 'getProviderPlan',
        },
      },
      tags: ['all', 'organisations'],
    }),
    validator('param', type({ id: 'string', providerId: 'string', planId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/addonproviders/:providerId/plans/:planId',
    describeRoute({
      operationId: 'putOrganisationsIdAddonprovidersProviderIdPlansPlanId',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(PlanSchema) } },
          description: 'editProviderPlan',
        },
      },
      tags: ['all', 'organisations'],
    }),
    validator('param', type({ id: 'string', providerId: 'string', planId: 'string' })),
    validator('json', WannabePlanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/addonproviders/:providerId/plans/:planId',
    describeRoute({
      operationId: 'deleteOrganisationsIdAddonprovidersProviderIdPlansPlanId',
      responses: { '200': { description: 'deleteProviderPlan' } },
      tags: ['all', 'organisations'],
    }),
    validator('param', type({ id: 'string', providerId: 'string', planId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/addonproviders/:providerId/plans/:planId/features/:featureName',
    describeRoute({
      operationId: 'putOrganisationsIdAddonprovidersProviderIdPlansPlanIdFeaturesFeatureName',
      responses: { '200': { description: 'editProviderPlanFeature' } },
      tags: ['all', 'organisations'],
    }),
    validator(
      'param',
      type({ id: 'string', featureName: 'string', providerId: 'string', planId: 'string' }),
    ),
    validator('json', WannabePlanFeatureSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/addonproviders/:providerId/plans/:planId/features/:featureName',
    describeRoute({
      operationId: 'deleteOrganisationsIdAddonprovidersProviderIdPlansPlanIdFeaturesFeatureName',
      responses: { '200': { description: 'deleteProviderPlanFeature' } },
      tags: ['all', 'organisations'],
    }),
    validator(
      'param',
      type({ id: 'string', featureName: 'string', providerId: 'string', planId: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addonproviders/:providerId/sso',
    describeRoute({
      operationId: 'getOrganisationsIdAddonsAddonIdSso',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AddonProviderSsoSchema) } },
          description: 'getSSOData',
        },
      },
      tags: ['all', 'organisations'],
    }),
    validator('param', type({ providerId: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addonproviders/:providerId/tags',
    describeRoute({
      operationId: 'getOrganisationsIdAddonprovidersProviderIdTags',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(type('string[]')) } },
          description: 'getProviderTags',
        },
      },
      tags: ['all', 'organisations'],
    }),
    validator('param', type({ id: 'string', providerId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:id/addonproviders/:providerId/testers',
    describeRoute({
      operationId: 'postOrganisationsIdAddonprovidersProviderIdTesters',
      responses: { '200': { description: 'addBetaTester' } },
      tags: ['all', 'organisations'],
    }),
    validator('param', type({ id: 'string', providerId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addons',
    describeRoute({
      operationId: 'getOrganisationsIdAddons',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(AddonSchema).array()) } },
          description: 'getAddons',
        },
      },
      tags: ['all', 'addons', 'organisations'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:id/addons',
    describeRoute({
      operationId: 'postOrganisationsIdAddons',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(AddonSchema) } },
          description: 'provisionAddon',
        },
      },
      tags: ['all', 'addons', 'organisations'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', WannabeAddonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:id/addons/preorders',
    describeRoute({
      responses: { '200': { description: 'Status 200' } },
      tags: ['all', 'addons', 'organisations'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', WannabeAddonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addons/:addonId',
    describeRoute({
      operationId: 'getOrganisationsIdAddonsAddonId',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AddonSchema) } },
          description: 'getAddon',
        },
      },
      tags: ['all', 'addons', 'organisations'],
    }),
    validator('param', type({ id: 'string', addonId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/addons/:addonId',
    describeRoute({
      operationId: 'putOrganisationsIdAddonsAddonId',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(AddonSchema) } },
          description: 'Update addon information',
        },
      },
      tags: ['all', 'addons', 'organisations'],
    }),
    validator('param', type({ id: 'string', addonId: 'string' })),
    validator('json', WannabeAddonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/addons/:addonId',
    describeRoute({
      operationId: 'deleteOrganisationsIdAddonsAddonId',
      responses: { '200': { description: 'deprovisionAddon' } },
      tags: ['all', 'addons', 'organisations'],
    }),
    validator('param', type({ id: 'string', addonId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addons/:addonId/applications',
    describeRoute({
      operationId: 'getOrganisationsIdAddonsAddonIdApplications',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(ApplicationSchema).array()) } },
          description: 'getApplicationsLinkedToAddon',
        },
      },
      tags: ['all', 'addons', 'applications', 'organisations'],
    }),
    validator('param', type({ id: 'string', addonId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addons/:addonId/env',
    describeRoute({
      operationId: 'getOrganisationsIdAddonsAddonIdEnv',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(ListEnvSchema).array()) } },
          description: 'getAddonEnv',
        },
      },
      tags: ['all', 'addons', 'organisations'],
    }),
    validator('param', type({ id: 'string', addonId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addons/:addonId/instances',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(SupernovaInstanceViewSchema).array().describe('List of instances.'),
              ),
            },
          },
          description: 'The instance list',
        },
      },
      summary: 'List instances for this add-on.',
      tags: ['all', 'addons', 'organisations'],
    }),
    validator('param', type({ id: 'string', addonId: 'string' })),
    validator('query', type({ 'deploymentId?': 'string', 'withDeleted?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addons/:addonId/instances/:instanceId',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SupernovaInstanceViewSchema) } },
          description: 'An instance',
        },
      },
      summary: 'Get a specific instance for {addonId}',
      tags: ['all', 'addons', 'organisations'],
    }),
    validator('param', type({ instanceId: 'string', id: 'string', addonId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addons/:addonId/migrations',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n   "id": "<UUID>",\n   "addon_id": "addon_<uuid>",\n   "kind": "SHARED_TO_SHARED|SHARED_TO_DEDICATED|DEDICATED_TO_DEDICATED|DEDICATED_TO_SHARED",\n   "state": "??",\n   "hostname": "db.hostname",\n   "database": "dbname",\n   "port": 5432,\n   "database_user": "username",\n   "callback_url": "https://api.clever-cloud.com/v2/…",\n   "old_cluster_id": "acddc485-79c2-4c6b-a617-c92a06c0cb0b",\n   "old_cluster_label": "par2-01",\n   "old_instance_id": "acddc485-79c2-4c6b-a617-c92a06c0cb0b",\n   "old_plan": "s",\n   "old_zone": "par2",\n   "old_recipient_hostname": "postgresql-sdc-par2-clevercloud.services.clever-cloud.com", \n   "new_cluster_id": "acddc485-79c2-4c6b-a617-c92a06c0cb0b",\n   "new_cluster_label": "par2-02",\n   "new_instance_id": "acddc485-79c2-4c6b-a617-c92a06c0cb0b",\n   "new_plan": "m",\n   "new_zone": "par3",\n   "new_recipient_hostname": "postgresql-sdc-par3-clevercloud.services.clever-cloud.com", \n   "request_date": "2018-10-31T10:00:23Z",\n   "last_state_update_date":  "2018-10-31T10:00:23Z",\n   "dump_restore_start_date":  "2018-10-31T10:00:23Z",\n   "dump_restore_finished_date":  "2018-10-31T10:00:23Z",\n   "end_date":  "2018-10-31T10:00:23Z",\n   "exit_message": "Success" \n}',
                },
              },
              schema: resolver(type(AddonMigrationSchema).array()),
            },
          },
          description: 'List of migrations',
        },
      },
      summary: 'Get past migrations from add-on.',
      tags: ['all', 'addons', 'organisations'],
    }),
    validator('param', type({ id: 'string', addonId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:id/addons/:addonId/migrations',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type({}).describe('The output of the POST to the add-on API.')),
            },
          },
          description: 'Migration has started.',
        },
      },
      summary: 'Start a new add-on migration',
      tags: ['all', 'addons', 'organisations'],
    }),
    validator('param', type({ id: 'string', addonId: 'string' })),
    validator(
      'json',
      type({
        'planId?': type('string').describe(
          'Id of the new plan. E.g. "plan_acddc485-79c2-4c6b-a617-c92a06c0cb0b"',
        ),
        'region?': type('string').describe('New region. E.g. "EU", "US", "Par2"'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addons/:addonId/migrations/:migrationId',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AddonMigrationSchema) } },
          description: 'The migration object',
        },
      },
      summary: 'Get a given migration',
      tags: ['all', 'addons', 'organisations'],
    }),
    validator('param', type({ migrationId: 'string', id: 'string', addonId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addons/:addonId/sso',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SsoSchema) } },
          description: 'getSSOData',
        },
      },
      tags: ['all', 'addons', 'organisations'],
    }),
    validator('param', type({ id: 'string', addonId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addons/:addonId/tags',
    describeRoute({
      operationId: 'getOrganisationsIdAddonsAddonIdTags',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(type('string[]')) } },
          description: 'getAddonTags',
        },
      },
      tags: ['all', 'addons', 'organisations'],
    }),
    validator('param', type({ id: 'string', addonId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/addons/:addonId/tags/:tag',
    describeRoute({
      operationId: 'putOrganisationsIdAddonsAddonIdTagsTag',
      responses: { '200': { description: 'addAddonTag' } },
      tags: ['all', 'addons', 'organisations'],
    }),
    validator('param', type({ id: 'string', tag: 'string', addonId: 'string' })),
    validator('json', BodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/addons/:addonId/tags/:tag',
    describeRoute({
      operationId: 'deleteOrganisationsIdAddonsAddonIdTagsTag',
      responses: { '200': { description: 'deleteAddonTag' } },
      tags: ['all', 'addons', 'organisations'],
    }),
    validator('param', type({ id: 'string', tag: 'string', addonId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications',
    describeRoute({
      operationId: 'getOrganisationsIdApplications',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(ApplicationSchema).array()) } },
          description: 'getAllApplications',
        },
      },
      tags: ['all', 'applications', 'organisations'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:id/applications',
    describeRoute({
      description:
        'Creates an application. If you want to create a Github app, you need to replace the oauthApp field with what you will find here: https://github.com/CleverCloud/doc.clever-cloud.com/issues/179',
      operationId: 'postOrganisationsIdApplications',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(ApplicationSchema) } },
          description: 'addApplication',
        },
      },
      tags: ['all', 'applications', 'organisations'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', WannabeApplicationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId',
    describeRoute({
      operationId: 'getOrganisationsIdApplicationsAppId',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ApplicationSchema) } },
          description: 'getApplication',
        },
      },
      tags: ['all', 'applications', 'organisations'],
    }),
    validator('param', type({ id: 'string', appId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/applications/:appId',
    describeRoute({
      operationId: 'putOrganisationsIdApplicationsAppId',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(ApplicationSchema) } },
          description: 'editApplication',
        },
      },
      tags: ['all', 'applications', 'organisations'],
    }),
    validator('param', type({ id: 'string', appId: 'string' })),
    validator('json', WannabeApplicationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/applications/:appId',
    describeRoute({
      operationId: 'deleteOrganisationsIdApplicationsAppId',
      responses: { '200': { description: 'deleteApplication' } },
      tags: ['all', 'applications', 'organisations'],
    }),
    validator('param', type({ id: 'string', appId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/addons',
    describeRoute({
      operationId: 'getOrganisationsIdApplicationsAppIdAddons',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(AddonSchema).array()) } },
          description: 'getAddonsLinkedToApplication',
        },
      },
      tags: ['all', 'addons', 'applications', 'organisations'],
    }),
    validator('param', type({ id: 'string', appId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:id/applications/:appId/addons',
    describeRoute({
      operationId: 'postOrganisationsIdApplicationsAppIdAddons',
      responses: { '200': { description: 'linkAddonToApplication' } },
      tags: ['all', 'addons', 'applications', 'organisations'],
    }),
    validator('param', type({ id: 'string', appId: 'string' })),
    validator('json', BodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/addons/env',
    describeRoute({
      operationId: 'getOrganisationsIdApplicationsAppIdAddonsEnv',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(EnvSchema).array()) } },
          description: 'getEnvOfAddonsLinkedToApplication',
        },
      },
      tags: ['all', 'addons', 'applications', 'organisations'],
    }),
    validator('param', type({ id: 'string', appId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/applications/:appId/addons/:addonId',
    describeRoute({
      operationId: 'deleteOrganisationsIdApplicationsAppIdAddonsAddonId',
      responses: { '200': { description: 'unlinkAddonFromApplication' } },
      tags: ['all', 'addons', 'applications', 'organisations'],
    }),
    validator('param', type({ id: 'string', appId: 'string', addonId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/applications/:appId/branch',
    describeRoute({
      responses: { '200': { description: 'Status 200' } },
      tags: ['all', 'applications', 'organisations'],
    }),
    validator('param', type({ appId: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/branches',
    describeRoute({
      responses: { '200': { description: 'Status 200' } },
      tags: ['all', 'applications', 'organisations'],
    }),
    validator('param', type({ appId: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/applications/:appId/buildflavor',
    describeRoute({
      responses: { '200': { description: 'Status 200' } },
      tags: ['all', 'applications', 'organisations'],
    }),
    validator('param', type({ appId: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/dependencies',
    describeRoute({
      operationId: 'getOrganisationsIdApplicationsAppIdDependencies',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(ApplicationSchema).array()) } },
          description: 'getApplicationDependencies',
        },
      },
      tags: ['all', 'applications', 'organisations'],
    }),
    validator('param', type({ appId: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/dependencies/env',
    describeRoute({
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(type(LinkedAppEnvSchema).array()) } },
          description: 'Get env variables defined by application dependencies',
        },
      },
      tags: ['all', 'applications', 'organisations'],
    }),
    validator('param', type({ appId: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/applications/:appId/dependencies/:dependencyId',
    describeRoute({
      operationId: 'putOrganisationsIdApplicationsAppIdDependenciesDependencyId',
      responses: { '200': { description: 'addApplicationDependency' } },
      tags: ['all', 'applications', 'organisations'],
    }),
    validator('param', type({ dependencyId: 'string', appId: 'string', id: 'string' })),
    validator('json', BodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/applications/:appId/dependencies/:dependencyId',
    describeRoute({
      operationId: 'deleteOrganisationsIdApplicationsAppIdDependenciesDependencyId',
      responses: { '200': { description: 'deleteApplicationDependency' } },
      tags: ['all', 'applications', 'organisations'],
    }),
    validator('param', type({ dependencyId: 'string', appId: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/dependents',
    describeRoute({
      operationId: 'getOrganisationsIdApplicationsAppIdDependents',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(ApplicationSchema).array()) } },
          description: 'getApplicationDependents',
        },
      },
      tags: ['all', 'applications', 'organisations'],
    }),
    validator('param', type({ appId: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/deployments',
    describeRoute({
      operationId: 'getOrganisationsIdApplicationsAppIdDeployments',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(DeploymentSchema).array()) } },
          description: 'getApplicationDeploymentsForOrga',
        },
      },
      tags: ['all', 'applications', 'organisations'],
    }),
    validator('param', type({ id: 'string', appId: 'string' })),
    validator('query', type({ 'limit?': 'string', 'offset?': 'string', 'action?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/deployments/:deploymentId',
    describeRoute({
      responses: { '200': { description: 'Status 200' } },
      tags: ['all', 'applications', 'organisations'],
    }),
    validator('param', type({ appId: 'string', deploymentId: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/applications/:appId/deployments/:deploymentId/instances',
    describeRoute({
      operationId: 'deleteOrganisationsIdApplicationsAppIdDeploymentsDeploymentIdInstances',
      responses: { '200': { description: 'getApplicationDeploymentsForOrga' } },
      tags: ['all', 'applications', 'organisations'],
    }),
    validator('param', type({ id: 'string', appId: 'string', deploymentId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/env',
    describeRoute({
      operationId: 'getOrganisationsIdApplicationsAppIdEnv',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(ListEnvSchema).array()) } },
          description: 'getApplicationEnv',
        },
      },
      tags: ['all', 'applications', 'organisations'],
    }),
    validator('param', type({ id: 'string', appId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/applications/:appId/env',
    describeRoute({
      operationId: 'putOrganisationsIdApplicationsAppIdEnv',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(ListEnvSchema) } },
          description: 'editApplicationEnvironment',
        },
      },
      tags: ['all', 'applications', 'organisations'],
    }),
    validator('param', type({ id: 'string', appId: 'string' })),
    validator('json', WannabeEnvSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/applications/:appId/env/:envName',
    describeRoute({
      operationId: 'putOrganisationsIdApplicationsAppIdEnvEnvName',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(ListEnvSchema) } },
          description: 'editApplicationEnv',
        },
      },
      tags: ['all', 'applications', 'organisations'],
    }),
    validator('param', type({ id: 'string', appId: 'string', envName: 'string' })),
    validator('json', WannabeEnvSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/applications/:appId/env/:envName',
    describeRoute({
      operationId: 'deleteOrganisationsIdApplicationsAppIdEnvEnvName',
      responses: { '200': { description: 'removeApplicationEnv' } },
      tags: ['all', 'applications', 'organisations'],
    }),
    validator('param', type({ id: 'string', appId: 'string', envName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/exposed_env',
    describeRoute({
      responses: { '200': { description: 'Status 200' } },
      tags: ['all', 'applications', 'organisations'],
    }),
    validator('param', type({ appId: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/applications/:appId/exposed_env',
    describeRoute({
      responses: { '200': { description: 'Status 200' } },
      tags: ['all', 'applications', 'organisations'],
    }),
    validator('param', type({ appId: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/instances',
    describeRoute({
      operationId: 'getOrganisationsIdApplicationsAppIdInstances',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(AppInstanceSchema).array()) } },
          description: 'getApplicationInstances',
        },
      },
      tags: ['all', 'applications', 'organisations'],
    }),
    validator('param', type({ id: 'string', appId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:id/applications/:appId/instances',
    describeRoute({
      operationId: 'postOrganisationsIdApplicationsAppIdInstances',
      responses: { '200': { description: 'redeployApplication' } },
      tags: ['all', 'applications', 'organisations'],
    }),
    validator('param', type({ id: 'string', appId: 'string' })),
    validator('query', type({ 'commit?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/applications/:appId/instances',
    describeRoute({
      operationId: 'deleteOrganisationsIdApplicationsAppIdInstances',
      responses: { '200': { description: 'undeployApplication' } },
      tags: ['all', 'applications', 'organisations'],
    }),
    validator('param', type({ id: 'string', appId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/instances/:instanceId',
    describeRoute({
      responses: { '200': { description: 'Status 200' } },
      tags: ['all', 'applications', 'organisations'],
    }),
    validator('param', type({ instanceId: 'string', appId: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/tags',
    describeRoute({
      operationId: 'getOrganisationsIdApplicationsAppIdTags',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(type('string[]')) } },
          description: 'getApplicationTags',
        },
      },
      tags: ['all', 'applications', 'organisations'],
    }),
    validator('param', type({ id: 'string', appId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/applications/:appId/tags/:tag',
    describeRoute({
      operationId: 'putOrganisationsIdApplicationsAppIdTagsTag',
      responses: { '200': { description: 'addApplicationTag' } },
      tags: ['all', 'applications', 'organisations'],
    }),
    validator('param', type({ id: 'string', appId: 'string', tag: 'string' })),
    validator('json', BodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/applications/:appId/tags/:tag',
    describeRoute({
      operationId: 'deleteOrganisationsIdApplicationsAppIdTagsTag',
      responses: { '200': { description: 'deleteApplicationTag' } },
      tags: ['all', 'applications', 'organisations'],
    }),
    validator('param', type({ id: 'string', appId: 'string', tag: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/vhosts',
    describeRoute({
      operationId: 'getOrganisationsIdApplicationsAppIdVhosts',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(VhostSchema).array()) } },
          description: 'getVhosts',
        },
      },
      tags: ['all', 'applications', 'organisations'],
    }),
    validator('param', type({ id: 'string', appId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/vhosts/favourite',
    describeRoute({
      operationId: 'getOrganisationsIdApplicationsAppIdVhostsFavourite',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VhostSchema) } },
          description: 'getFavouriteVhost',
        },
      },
      tags: ['all', 'applications', 'organisations'],
    }),
    validator('param', type({ id: 'string', appId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/applications/:appId/vhosts/favourite',
    describeRoute({
      operationId: 'putOrganisationsIdApplicationsAppIdVhostsFavourite',
      responses: { '200': { description: 'markFavouriteVhost' } },
      tags: ['all', 'applications', 'organisations'],
    }),
    validator('param', type({ id: 'string', appId: 'string' })),
    validator('json', VhostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/applications/:appId/vhosts/favourite',
    describeRoute({
      operationId: 'deleteOrganisationsIdApplicationsAppIdVhostsFavourite',
      responses: { '200': { description: 'unmarkFavouriteVhost' } },
      tags: ['all', 'applications', 'organisations'],
    }),
    validator('param', type({ id: 'string', appId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/applications/:appId/vhosts/:domain',
    describeRoute({
      operationId: 'putOrganisationsIdApplicationsAppIdVhostsDomain',
      responses: { '200': { description: 'addVhost' } },
      tags: ['all', 'applications', 'organisations'],
    }),
    validator('param', type({ id: 'string', appId: 'string', domain: 'string' })),
    validator('json', VhostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/applications/:appId/vhosts/:domain',
    describeRoute({
      operationId: 'deleteOrganisationsIdApplicationsAppIdVhostsDomain',
      responses: { '200': { description: 'removeVhost' } },
      tags: ['all', 'applications', 'organisations'],
    }),
    validator('param', type({ id: 'string', appId: 'string', domain: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/avatar',
    describeRoute({
      description:
        'If you want to upload an image from your computer, send the image in the body of the request without anything else.',
      operationId: 'putOrganisationsIdAvatar',
      responses: { '200': { description: 'setOrgaAvatar\nsetOrgaAvatarFromSource' } },
      tags: ['all', 'organisations'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/consumers',
    describeRoute({
      operationId: 'getOrganisationsIdConsumers',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(ConsumerSchema).array()) } },
          description: 'getConsumers',
        },
      },
      tags: ['all', 'organisations'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:id/consumers',
    describeRoute({
      operationId: 'postOrganisationsIdConsumers',
      responses: { '200': { description: 'createConsumer' } },
      tags: ['all', 'organisations'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', WannabeConsumerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/consumers/:key',
    describeRoute({
      operationId: 'getOrganisationsIdConsumersKey',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConsumerSchema) } },
          description: 'getConsumer',
        },
      },
      tags: ['all', 'organisations'],
    }),
    validator('param', type({ id: 'string', key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/consumers/:key',
    describeRoute({
      operationId: 'putOrganisationsIdConsumersKey',
      responses: { '200': { description: 'PUT the same data as in POST.' } },
      tags: ['all', 'organisations'],
    }),
    validator('param', type({ id: 'string', key: 'string' })),
    validator('json', WannabeConsumerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/consumers/:key',
    describeRoute({
      operationId: 'deleteOrganisationsIdConsumersKey',
      responses: { '200': { description: 'deleteConsumer' } },
      tags: ['all', 'organisations'],
    }),
    validator('param', type({ id: 'string', key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/consumers/:key/secret',
    describeRoute({
      operationId: 'getOrganisationsIdConsumersKeySecret',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SecretSchema) } },
          description: 'getConsumerSecret',
        },
      },
      tags: ['all', 'organisations'],
    }),
    validator('param', type({ id: 'string', key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/consumptions',
    describeRoute({
      operationId: 'getOrganisationsIdConsumptions',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConsoSchema) } },
          description: 'getAmount',
        },
      },
      tags: ['all', 'organisations'],
    }),
    validator('param', type({ id: 'string' })),
    validator('query', type({ 'appId?': 'string', 'from?': 'string', 'to?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/credits',
    describeRoute({
      operationId: 'getOrganisationsIdCredits',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CreditsSchema) } },
          description: 'getAmount',
        },
      },
      tags: ['all', 'organisations'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/deployments',
    describeRoute({
      operationId: 'getOrganisationsIdDeployments',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeploymentSummarySchema) } },
          description: 'getDeploymentsForAllApps',
        },
      },
      tags: ['all', 'organisations'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/instances',
    describeRoute({
      operationId: 'getOrganisationsIdInstances',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type({})) } },
          description: 'getInstancesForAllApps',
        },
      },
      tags: ['all', 'organisations'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/members',
    describeRoute({
      operationId: 'getOrganisationsIdMembers',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(Schema1Schema).array()) } },
          description: 'getOrganisationMembers',
        },
      },
      tags: ['all', 'organisations'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:id/members',
    describeRoute({
      operationId: 'postOrganisationsIdMembers',
      responses: { '200': { description: 'addOrganisationMember' } },
      tags: ['all', 'organisations'],
    }),
    validator('param', type({ id: 'string' })),
    validator('query', type({ 'invitationKey?': 'string' })),
    validator('json', Schema2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/members/:userId',
    describeRoute({
      operationId: 'putOrganisationsIdMembersUserId',
      responses: { '200': { description: 'editOrganisationMember' } },
      tags: ['all', 'organisations'],
    }),
    validator('param', type({ id: 'string', userId: 'string' })),
    validator('json', Schema2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/members/:userId',
    describeRoute({
      operationId: 'deleteOrganisationsIdMembersUserId',
      responses: { '200': { description: 'removeOrganisationMember' } },
      tags: ['all', 'organisations'],
    }),
    validator('param', type({ id: 'string', userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/payment-info',
    describeRoute({
      operationId: 'getOrganisationsIdPaymentInfo',
      responses: { '200': { description: 'getPaymentInfo' } },
      tags: ['all', 'organisations'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/payments/billings',
    describeRoute({
      operationId: 'getOrganisationsIdPaymentsBillings',
      responses: { '200': { description: 'getInvoices' } },
      tags: ['all', 'organisations', 'payments'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:id/payments/billings',
    describeRoute({
      operationId: 'postOrganisationsIdPaymentsBillings',
      responses: { '200': { description: 'buyDrops' } },
      tags: ['all', 'organisations', 'payments'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/payments/billings/unpaid',
    describeRoute({
      responses: { '200': { description: 'Status 200' } },
      tags: ['all', 'organisations', 'payments'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/payments/billings/:bid',
    describeRoute({
      operationId: 'getOrganisationsIdPaymentsBillingsBid',
      responses: { '200': { description: 'getInvoice' } },
      tags: ['all', 'organisations', 'payments'],
    }),
    validator('param', type({ id: 'string', bid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/payments/billings/:bid',
    describeRoute({
      operationId: 'putOrganisationsIdPaymentsBillingsBid',
      responses: { '200': { description: 'choosePaymentProvider' } },
      tags: ['all', 'organisations', 'payments'],
    }),
    validator('param', type({ id: 'string', bid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/payments/billings/:bid',
    describeRoute({
      operationId: 'deleteOrganisationsIdPaymentsBillingsBid',
      responses: { '200': { description: 'deletePurchaseOrder' } },
      tags: ['all', 'organisations', 'payments'],
    }),
    validator('param', type({ id: 'string', bid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/payments/billings/:bid.pdf',
    describeRoute({
      operationId: 'getOrganisationsIdPaymentsBillingsBidPdf',
      responses: { '200': { description: 'getPdfInvoice' } },
      tags: ['all', 'organisations', 'payments'],
    }),
    validator('param', type({ id: 'string', bid: 'string' })),
    validator('query', type({ 'token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/payments/fullprice/:price',
    describeRoute({
      operationId: 'getOrganisationsIdPaymentsFullPricePrice',
      responses: { '200': { description: 'priceWithTax' } },
      tags: ['all', 'organisations', 'payments'],
    }),
    validator('param', type({ id: 'string', price: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/payments/methods',
    describeRoute({
      responses: { '200': { description: 'Status 200' } },
      tags: ['all', 'organisations', 'payments'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:id/payments/methods',
    describeRoute({
      responses: { '200': { description: 'Status 200' } },
      tags: ['all', 'organisations', 'payments'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', BodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/payments/methods/default',
    describeRoute({
      responses: { '200': { description: 'Status 200' } },
      tags: ['all', 'organisations', 'payments'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/payments/methods/default',
    describeRoute({
      responses: { '200': { description: 'Status 200' } },
      tags: ['all', 'organisations', 'payments'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', PaymentDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/payments/methods/:mId',
    describeRoute({
      responses: { '200': { description: 'Status 200' } },
      tags: ['all', 'organisations', 'payments'],
    }),
    validator('param', type({ mId: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/payments/monthlyinvoice',
    describeRoute({
      responses: { '200': { description: 'Status 200' } },
      tags: ['all', 'organisations', 'payments'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/payments/monthlyinvoice/maxcredit',
    describeRoute({
      responses: { '200': { description: 'Status 200' } },
      tags: ['all', 'organisations', 'payments'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/payments/recurring',
    describeRoute({
      responses: { '200': { description: 'Status 200' } },
      tags: ['all', 'organisations', 'payments'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/payments/recurring',
    describeRoute({
      operationId: 'deleteOrganisationsIdPaymentsRecurring',
      responses: { '200': { description: 'deleteRecurrentPayment' } },
      tags: ['all', 'organisations', 'payments'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
