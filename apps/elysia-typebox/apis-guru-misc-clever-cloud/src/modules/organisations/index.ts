import { Elysia, t } from 'elysia'
import {
  AddonSchema,
  AddonMigrationSchema,
  AddonProviderSsoSchema,
  AppInstanceSchema,
  ApplicationSchema,
  BodySchema,
  ConsoSchema,
  ConsumerSchema,
  ConsumerRightsSchema,
  CreditsSchema,
  DeploymentSchema,
  DeploymentSummarySchema,
  DeploymentViewSchema,
  EnvSchema,
  ErrorSchema,
  FeatureSchema,
  FlavorSchema,
  InstanceSchema,
  ListEnvSchema,
  MapSchema,
  OrganisationSchema,
  PaymentDataSchema,
  PlanSchema,
  ProviderSchema,
  SecretSchema,
  SsoSchema,
  SupernovaInstanceViewSchema,
  URLSchema,
  VariantSchema,
  VhostSchema,
  WannabeAddonSchema,
  WannabeAddonProviderSchema,
  WannabeAddonProviderAPISchema,
  WannabeAddonProviderAPIUrlSchema,
  WannabeApplicationSchema,
  WannabeConsumerSchema,
  WannabeEnvSchema,
  WannabeFeatureSchema,
  WannabeOauthAppSchema,
  WannabeOrganisationSchema,
  WannabePlanSchema,
  WannabePlanFeatureSchema,
  Schema1Schema,
  Schema2Schema,
} from '../../components/schemas'
import { OrganisationsModel } from './model'

export const organisations = new Elysia()
  .model({
    Addon: AddonSchema,
    AddonMigration: AddonMigrationSchema,
    AddonProviderSso: AddonProviderSsoSchema,
    AppInstance: AppInstanceSchema,
    Application: ApplicationSchema,
    Body: BodySchema,
    Conso: ConsoSchema,
    Consumer: ConsumerSchema,
    ConsumerRights: ConsumerRightsSchema,
    Credits: CreditsSchema,
    Deployment: DeploymentSchema,
    DeploymentSummary: DeploymentSummarySchema,
    DeploymentView: DeploymentViewSchema,
    Env: EnvSchema,
    Error: ErrorSchema,
    Feature: FeatureSchema,
    Flavor: FlavorSchema,
    Instance: InstanceSchema,
    ListEnv: ListEnvSchema,
    Map: MapSchema,
    Organisation: OrganisationSchema,
    PaymentData: PaymentDataSchema,
    Plan: PlanSchema,
    Provider: ProviderSchema,
    Secret: SecretSchema,
    Sso: SsoSchema,
    SupernovaInstanceView: SupernovaInstanceViewSchema,
    URL: URLSchema,
    Variant: VariantSchema,
    Vhost: VhostSchema,
    WannabeAddon: WannabeAddonSchema,
    WannabeAddonProvider: WannabeAddonProviderSchema,
    WannabeAddonProviderAPI: WannabeAddonProviderAPISchema,
    WannabeAddonProviderAPIUrl: WannabeAddonProviderAPIUrlSchema,
    WannabeApplication: WannabeApplicationSchema,
    WannabeConsumer: WannabeConsumerSchema,
    WannabeEnv: WannabeEnvSchema,
    WannabeFeature: WannabeFeatureSchema,
    WannabeOauthApp: WannabeOauthAppSchema,
    WannabeOrganisation: WannabeOrganisationSchema,
    WannabePlan: WannabePlanSchema,
    WannabePlanFeature: WannabePlanFeatureSchema,
    Schema1: Schema1Schema,
    Schema2: Schema2Schema,
  })
  .get('/organisations', ({ query }) => { throw new Error('Not implemented') }, {
    query: OrganisationsModel.getOrganisationsQuery,
    response: { 200: OrganisationsModel.getOrganisationsResponse200 },
    detail: { tags: ['all', 'organisations'], operationId: 'getOrganisations' },
  })
  .post('/organisations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WannabeOrganisation',
    response: { 200: t.Void() },
    detail: { tags: ['all', 'organisations'], operationId: 'postOrganisations' },
  })
  .get('/organisations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.getOrganisationsIdParams,
    response: { 200: 'Organisation' },
    detail: { tags: ['all', 'organisations'], operationId: 'getOrganisationsId' },
  })
  .put('/organisations/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.putOrganisationsIdParams,
    body: 'WannabeOrganisation',
    response: { 200: t.Void() },
    detail: { tags: ['all', 'organisations'], operationId: 'putOrganisationsId' },
  })
  .delete('/organisations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.deleteOrganisationsIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['all', 'organisations'], operationId: 'deleteOrganisationsId' },
  })
  .get('/organisations/:id/addonproviders', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.getOrganisationsIdAddonprovidersParams,
    response: { 200: OrganisationsModel.getOrganisationsIdAddonprovidersResponse200 },
    detail: { tags: ['all', 'organisations'], operationId: 'getOrganisationsIdAddonproviders' },
  })
  .post('/organisations/:id/addonproviders', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.postOrganisationsIdAddonprovidersParams,
    body: 'WannabeAddonProvider',
    response: { 200: t.Void() },
    detail: { tags: ['all', 'organisations'], operationId: 'postOrganisationsIdAddonproviders' },
  })
  .get('/organisations/:id/addonproviders/:providerId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.getOrganisationsIdAddonprovidersProviderIdParams,
    response: { 200: 'Provider' },
    detail: {
      tags: ['all', 'organisations'],
      operationId: 'getOrganisationsIdAddonprovidersProviderId',
    },
  })
  .put('/organisations/:id/addonproviders/:providerId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.putOrganisationsIdAddonprovidersProviderIdParams,
    body: 'WannabeAddonProvider',
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'organisations'],
      operationId: 'putOrganisationsIdAddonprovidersProviderId',
    },
  })
  .delete('/organisations/:id/addonproviders/:providerId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.deleteOrganisationsByIdAddonprovidersByProviderIdParams,
    response: { 204: t.Void(), 403: 'Error', 404: t.Void() },
    detail: {
      tags: ['all', 'organisations'],
      summary: 'Remove an add-on provider',
      description: 'Remove a given add-on provider. providerId must be owned by organisation {id}.',
      operationId: 'deleteOrganisationsByIdAddonprovidersByProviderId',
    },
  })
  .get('/organisations/:id/addonproviders/:providerId/features', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.getOrganisationsIdAddonprovidersProviderIdFeaturesParams,
    response: {
      200: OrganisationsModel.getOrganisationsIdAddonprovidersProviderIdFeaturesResponse200,
    },
    detail: {
      tags: ['all', 'organisations'],
      operationId: 'getOrganisationsIdAddonprovidersProviderIdFeatures',
    },
  })
  .post('/organisations/:id/addonproviders/:providerId/features', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.postOrganisationsIdAddonprovidersProviderIdFeaturesParams,
    body: 'WannabeFeature',
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'organisations'],
      operationId: 'postOrganisationsIdAddonprovidersProviderIdFeatures',
    },
  })
  .delete('/organisations/:id/addonproviders/:providerId/features/:featureId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.deleteOrganisationsIdAddonprovidersProviderIdFeaturesFeatureIdParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'organisations'],
      operationId: 'deleteOrganisationsIdAddonprovidersProviderIdFeaturesFeatureId',
    },
  })
  .get('/organisations/:id/addonproviders/:providerId/plans', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.getOrganisationsIdAddonprovidersProviderIdPlansParams,
    response: {
      200: OrganisationsModel.getOrganisationsIdAddonprovidersProviderIdPlansResponse200,
    },
    detail: {
      tags: ['all', 'organisations'],
      operationId: 'getOrganisationsIdAddonprovidersProviderIdPlans',
    },
  })
  .post('/organisations/:id/addonproviders/:providerId/plans', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.postOrganisationsIdAddonprovidersProviderIdPlansParams,
    body: 'WannabePlan',
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'organisations'],
      operationId: 'postOrganisationsIdAddonprovidersProviderIdPlans',
    },
  })
  .get('/organisations/:id/addonproviders/:providerId/plans/:planId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.getOrganisationsIdAddonprovidersProviderIdPlansPlanIdParams,
    response: { 200: 'Plan' },
    detail: {
      tags: ['all', 'organisations'],
      operationId: 'getOrganisationsIdAddonprovidersProviderIdPlansPlanId',
    },
  })
  .put('/organisations/:id/addonproviders/:providerId/plans/:planId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.putOrganisationsIdAddonprovidersProviderIdPlansPlanIdParams,
    body: 'WannabePlan',
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'organisations'],
      operationId: 'putOrganisationsIdAddonprovidersProviderIdPlansPlanId',
    },
  })
  .delete('/organisations/:id/addonproviders/:providerId/plans/:planId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.deleteOrganisationsIdAddonprovidersProviderIdPlansPlanIdParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'organisations'],
      operationId: 'deleteOrganisationsIdAddonprovidersProviderIdPlansPlanId',
    },
  })
  .put(
    '/organisations/:id/addonproviders/:providerId/plans/:planId/features/:featureName',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        OrganisationsModel.putOrganisationsIdAddonprovidersProviderIdPlansPlanIdFeaturesFeatureNameParams,
      body: 'WannabePlanFeature',
      response: { 200: t.Void() },
      detail: {
        tags: ['all', 'organisations'],
        operationId: 'putOrganisationsIdAddonprovidersProviderIdPlansPlanIdFeaturesFeatureName',
      },
    },
  )
  .delete(
    '/organisations/:id/addonproviders/:providerId/plans/:planId/features/:featureName',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        OrganisationsModel.deleteOrganisationsIdAddonprovidersProviderIdPlansPlanIdFeaturesFeatureNameParams,
      response: { 200: t.Void() },
      detail: {
        tags: ['all', 'organisations'],
        operationId: 'deleteOrganisationsIdAddonprovidersProviderIdPlansPlanIdFeaturesFeatureName',
      },
    },
  )
  .get('/organisations/:id/addonproviders/:providerId/sso', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.getOrganisationsIdAddonsAddonIdSsoParams,
    response: { 200: 'AddonProviderSso' },
    detail: { tags: ['all', 'organisations'], operationId: 'getOrganisationsIdAddonsAddonIdSso' },
  })
  .get('/organisations/:id/addonproviders/:providerId/tags', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.getOrganisationsIdAddonprovidersProviderIdTagsParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'organisations'],
      operationId: 'getOrganisationsIdAddonprovidersProviderIdTags',
    },
  })
  .post('/organisations/:id/addonproviders/:providerId/testers', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.postOrganisationsIdAddonprovidersProviderIdTestersParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'organisations'],
      operationId: 'postOrganisationsIdAddonprovidersProviderIdTesters',
    },
  })
  .get('/organisations/:id/addons', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.getOrganisationsIdAddonsParams,
    response: { 200: OrganisationsModel.getOrganisationsIdAddonsResponse200 },
    detail: { tags: ['all', 'addons', 'organisations'], operationId: 'getOrganisationsIdAddons' },
  })
  .post('/organisations/:id/addons', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.postOrganisationsIdAddonsParams,
    body: 'WannabeAddon',
    response: { 200: t.Void() },
    detail: { tags: ['all', 'addons', 'organisations'], operationId: 'postOrganisationsIdAddons' },
  })
  .post('/organisations/:id/addons/preorders', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.postOrganisationsByIdAddonsPreordersParams,
    body: 'WannabeAddon',
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'addons', 'organisations'],
      operationId: 'postOrganisationsByIdAddonsPreorders',
    },
  })
  .get('/organisations/:id/addons/:addonId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.getOrganisationsIdAddonsAddonIdParams,
    response: { 200: 'Addon' },
    detail: {
      tags: ['all', 'addons', 'organisations'],
      operationId: 'getOrganisationsIdAddonsAddonId',
    },
  })
  .put('/organisations/:id/addons/:addonId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.putOrganisationsIdAddonsAddonIdParams,
    body: 'WannabeAddon',
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'addons', 'organisations'],
      operationId: 'putOrganisationsIdAddonsAddonId',
    },
  })
  .delete('/organisations/:id/addons/:addonId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.deleteOrganisationsIdAddonsAddonIdParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'addons', 'organisations'],
      operationId: 'deleteOrganisationsIdAddonsAddonId',
    },
  })
  .get('/organisations/:id/addons/:addonId/applications', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.getOrganisationsIdAddonsAddonIdApplicationsParams,
    response: { 200: OrganisationsModel.getOrganisationsIdAddonsAddonIdApplicationsResponse200 },
    detail: {
      tags: ['all', 'addons', 'applications', 'organisations'],
      operationId: 'getOrganisationsIdAddonsAddonIdApplications',
    },
  })
  .get('/organisations/:id/addons/:addonId/env', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.getOrganisationsIdAddonsAddonIdEnvParams,
    response: { 200: OrganisationsModel.getOrganisationsIdAddonsAddonIdEnvResponse200 },
    detail: {
      tags: ['all', 'addons', 'organisations'],
      operationId: 'getOrganisationsIdAddonsAddonIdEnv',
    },
  })
  .get('/organisations/:id/addons/:addonId/instances', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.getOrganisationsByIdAddonsByAddonIdInstancesParams,
    query: OrganisationsModel.getOrganisationsByIdAddonsByAddonIdInstancesQuery,
    response: { 200: OrganisationsModel.getOrganisationsByIdAddonsByAddonIdInstancesResponse200 },
    detail: {
      tags: ['all', 'addons', 'organisations'],
      summary: 'List instances for this add-on.',
      operationId: 'getOrganisationsByIdAddonsByAddonIdInstances',
    },
  })
  .get('/organisations/:id/addons/:addonId/instances/:instanceId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.getOrganisationsByIdAddonsByAddonIdInstancesByInstanceIdParams,
    response: { 200: 'SupernovaInstanceView' },
    detail: {
      tags: ['all', 'addons', 'organisations'],
      summary: 'Get a specific instance for {addonId}',
      operationId: 'getOrganisationsByIdAddonsByAddonIdInstancesByInstanceId',
    },
  })
  .get('/organisations/:id/addons/:addonId/migrations', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.getOrganisationsByIdAddonsByAddonIdMigrationsParams,
    response: { 200: OrganisationsModel.getOrganisationsByIdAddonsByAddonIdMigrationsResponse200 },
    detail: {
      tags: ['all', 'addons', 'organisations'],
      summary: 'Get past migrations from add-on.',
      operationId: 'getOrganisationsByIdAddonsByAddonIdMigrations',
    },
  })
  .post('/organisations/:id/addons/:addonId/migrations', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.postOrganisationsByIdAddonsByAddonIdMigrationsParams,
    body: OrganisationsModel.postOrganisationsByIdAddonsByAddonIdMigrationsBody,
    response: { 200: OrganisationsModel.postOrganisationsByIdAddonsByAddonIdMigrationsResponse200 },
    detail: {
      tags: ['all', 'addons', 'organisations'],
      summary: 'Start a new add-on migration',
      operationId: 'postOrganisationsByIdAddonsByAddonIdMigrations',
    },
  })
  .get('/organisations/:id/addons/:addonId/migrations/:migrationId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.getOrganisationsByIdAddonsByAddonIdMigrationsByMigrationIdParams,
    response: { 200: 'AddonMigration' },
    detail: {
      tags: ['all', 'addons', 'organisations'],
      summary: 'Get a given migration',
      operationId: 'getOrganisationsByIdAddonsByAddonIdMigrationsByMigrationId',
    },
  })
  .get('/organisations/:id/addons/:addonId/sso', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.getOrganisationsByIdAddonsByAddonIdSsoParams,
    response: { 200: 'Sso' },
    detail: {
      tags: ['all', 'addons', 'organisations'],
      operationId: 'getOrganisationsByIdAddonsByAddonIdSso',
    },
  })
  .get('/organisations/:id/addons/:addonId/tags', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.getOrganisationsIdAddonsAddonIdTagsParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'addons', 'organisations'],
      operationId: 'getOrganisationsIdAddonsAddonIdTags',
    },
  })
  .put('/organisations/:id/addons/:addonId/tags/:tag', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.putOrganisationsIdAddonsAddonIdTagsTagParams,
    body: 'Body',
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'addons', 'organisations'],
      operationId: 'putOrganisationsIdAddonsAddonIdTagsTag',
    },
  })
  .delete('/organisations/:id/addons/:addonId/tags/:tag', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.deleteOrganisationsIdAddonsAddonIdTagsTagParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'addons', 'organisations'],
      operationId: 'deleteOrganisationsIdAddonsAddonIdTagsTag',
    },
  })
  .get('/organisations/:id/applications', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.getOrganisationsIdApplicationsParams,
    response: { 200: OrganisationsModel.getOrganisationsIdApplicationsResponse200 },
    detail: {
      tags: ['all', 'applications', 'organisations'],
      operationId: 'getOrganisationsIdApplications',
    },
  })
  .post('/organisations/:id/applications', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.postOrganisationsIdApplicationsParams,
    body: 'WannabeApplication',
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'applications', 'organisations'],
      description:
        'Creates an application. If you want to create a Github app, you need to replace the oauthApp field with what you will find here: https://github.com/CleverCloud/doc.clever-cloud.com/issues/179',
      operationId: 'postOrganisationsIdApplications',
    },
  })
  .get('/organisations/:id/applications/:appId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.getOrganisationsIdApplicationsAppIdParams,
    response: { 200: 'Application' },
    detail: {
      tags: ['all', 'applications', 'organisations'],
      operationId: 'getOrganisationsIdApplicationsAppId',
    },
  })
  .put('/organisations/:id/applications/:appId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.putOrganisationsIdApplicationsAppIdParams,
    body: 'WannabeApplication',
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'applications', 'organisations'],
      operationId: 'putOrganisationsIdApplicationsAppId',
    },
  })
  .delete('/organisations/:id/applications/:appId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.deleteOrganisationsIdApplicationsAppIdParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'applications', 'organisations'],
      operationId: 'deleteOrganisationsIdApplicationsAppId',
    },
  })
  .get('/organisations/:id/applications/:appId/addons', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.getOrganisationsIdApplicationsAppIdAddonsParams,
    response: { 200: OrganisationsModel.getOrganisationsIdApplicationsAppIdAddonsResponse200 },
    detail: {
      tags: ['all', 'addons', 'applications', 'organisations'],
      operationId: 'getOrganisationsIdApplicationsAppIdAddons',
    },
  })
  .post('/organisations/:id/applications/:appId/addons', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.postOrganisationsIdApplicationsAppIdAddonsParams,
    body: 'Body',
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'addons', 'applications', 'organisations'],
      operationId: 'postOrganisationsIdApplicationsAppIdAddons',
    },
  })
  .get('/organisations/:id/applications/:appId/addons/env', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.getOrganisationsIdApplicationsAppIdAddonsEnvParams,
    response: { 200: OrganisationsModel.getOrganisationsIdApplicationsAppIdAddonsEnvResponse200 },
    detail: {
      tags: ['all', 'addons', 'applications', 'organisations'],
      operationId: 'getOrganisationsIdApplicationsAppIdAddonsEnv',
    },
  })
  .delete('/organisations/:id/applications/:appId/addons/:addonId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.deleteOrganisationsIdApplicationsAppIdAddonsAddonIdParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'addons', 'applications', 'organisations'],
      operationId: 'deleteOrganisationsIdApplicationsAppIdAddonsAddonId',
    },
  })
  .put('/organisations/:id/applications/:appId/branch', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.putOrganisationsByIdApplicationsByAppIdBranchParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'applications', 'organisations'],
      operationId: 'putOrganisationsByIdApplicationsByAppIdBranch',
    },
  })
  .get('/organisations/:id/applications/:appId/branches', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.getOrganisationsByIdApplicationsByAppIdBranchesParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'applications', 'organisations'],
      operationId: 'getOrganisationsByIdApplicationsByAppIdBranches',
    },
  })
  .put('/organisations/:id/applications/:appId/buildflavor', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.putOrganisationsByIdApplicationsByAppIdBuildflavorParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'applications', 'organisations'],
      operationId: 'putOrganisationsByIdApplicationsByAppIdBuildflavor',
    },
  })
  .get('/organisations/:id/applications/:appId/dependencies', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.getOrganisationsIdApplicationsAppIdDependenciesParams,
    response: {
      200: OrganisationsModel.getOrganisationsIdApplicationsAppIdDependenciesResponse200,
    },
    detail: {
      tags: ['all', 'applications', 'organisations'],
      operationId: 'getOrganisationsIdApplicationsAppIdDependencies',
    },
  })
  .get('/organisations/:id/applications/:appId/dependencies/env', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.getOrganisationsByIdApplicationsByAppIdDependenciesEnvParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'applications', 'organisations'],
      operationId: 'getOrganisationsByIdApplicationsByAppIdDependenciesEnv',
    },
  })
  .put(
    '/organisations/:id/applications/:appId/dependencies/:dependencyId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganisationsModel.putOrganisationsIdApplicationsAppIdDependenciesDependencyIdParams,
      body: 'Body',
      response: { 200: t.Void() },
      detail: {
        tags: ['all', 'applications', 'organisations'],
        operationId: 'putOrganisationsIdApplicationsAppIdDependenciesDependencyId',
      },
    },
  )
  .delete('/organisations/:id/applications/:appId/dependencies/:dependencyId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.deleteOrganisationsIdApplicationsAppIdDependenciesDependencyIdParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'applications', 'organisations'],
      operationId: 'deleteOrganisationsIdApplicationsAppIdDependenciesDependencyId',
    },
  })
  .get('/organisations/:id/applications/:appId/dependents', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.getOrganisationsIdApplicationsAppIdDependentsParams,
    response: { 200: OrganisationsModel.getOrganisationsIdApplicationsAppIdDependentsResponse200 },
    detail: {
      tags: ['all', 'applications', 'organisations'],
      operationId: 'getOrganisationsIdApplicationsAppIdDependents',
    },
  })
  .get('/organisations/:id/applications/:appId/deployments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.getOrganisationsIdApplicationsAppIdDeploymentsParams,
    query: OrganisationsModel.getOrganisationsIdApplicationsAppIdDeploymentsQuery,
    response: { 200: OrganisationsModel.getOrganisationsIdApplicationsAppIdDeploymentsResponse200 },
    detail: {
      tags: ['all', 'applications', 'organisations'],
      operationId: 'getOrganisationsIdApplicationsAppIdDeployments',
    },
  })
  .get('/organisations/:id/applications/:appId/deployments/:deploymentId', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      OrganisationsModel.getOrganisationsByIdApplicationsByAppIdDeploymentsByDeploymentIdParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'applications', 'organisations'],
      operationId: 'getOrganisationsByIdApplicationsByAppIdDeploymentsByDeploymentId',
    },
  })
  .delete(
    '/organisations/:id/applications/:appId/deployments/:deploymentId/instances',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        OrganisationsModel.deleteOrganisationsIdApplicationsAppIdDeploymentsDeploymentIdInstancesParams,
      response: { 200: t.Void() },
      detail: {
        tags: ['all', 'applications', 'organisations'],
        operationId: 'deleteOrganisationsIdApplicationsAppIdDeploymentsDeploymentIdInstances',
      },
    },
  )
  .get('/organisations/:id/applications/:appId/env', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.getOrganisationsIdApplicationsAppIdEnvParams,
    response: { 200: OrganisationsModel.getOrganisationsIdApplicationsAppIdEnvResponse200 },
    detail: {
      tags: ['all', 'applications', 'organisations'],
      operationId: 'getOrganisationsIdApplicationsAppIdEnv',
    },
  })
  .put('/organisations/:id/applications/:appId/env', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.putOrganisationsIdApplicationsAppIdEnvParams,
    body: 'WannabeEnv',
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'applications', 'organisations'],
      operationId: 'putOrganisationsIdApplicationsAppIdEnv',
    },
  })
  .put('/organisations/:id/applications/:appId/env/:envName', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.putOrganisationsIdApplicationsAppIdEnvEnvNameParams,
    body: 'WannabeEnv',
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'applications', 'organisations'],
      operationId: 'putOrganisationsIdApplicationsAppIdEnvEnvName',
    },
  })
  .delete('/organisations/:id/applications/:appId/env/:envName', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.deleteOrganisationsIdApplicationsAppIdEnvEnvNameParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'applications', 'organisations'],
      operationId: 'deleteOrganisationsIdApplicationsAppIdEnvEnvName',
    },
  })
  .get('/organisations/:id/applications/:appId/exposed_env', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.getOrganisationsByIdApplicationsByAppIdExposed_envParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'applications', 'organisations'],
      operationId: 'getOrganisationsByIdApplicationsByAppIdExposed_env',
    },
  })
  .put('/organisations/:id/applications/:appId/exposed_env', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.putOrganisationsByIdApplicationsByAppIdExposed_envParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'applications', 'organisations'],
      operationId: 'putOrganisationsByIdApplicationsByAppIdExposed_env',
    },
  })
  .get('/organisations/:id/applications/:appId/instances', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.getOrganisationsIdApplicationsAppIdInstancesParams,
    response: { 200: OrganisationsModel.getOrganisationsIdApplicationsAppIdInstancesResponse200 },
    detail: {
      tags: ['all', 'applications', 'organisations'],
      operationId: 'getOrganisationsIdApplicationsAppIdInstances',
    },
  })
  .post('/organisations/:id/applications/:appId/instances', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.postOrganisationsIdApplicationsAppIdInstancesParams,
    query: OrganisationsModel.postOrganisationsIdApplicationsAppIdInstancesQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'applications', 'organisations'],
      operationId: 'postOrganisationsIdApplicationsAppIdInstances',
    },
  })
  .delete('/organisations/:id/applications/:appId/instances', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.deleteOrganisationsIdApplicationsAppIdInstancesParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'applications', 'organisations'],
      operationId: 'deleteOrganisationsIdApplicationsAppIdInstances',
    },
  })
  .get('/organisations/:id/applications/:appId/instances/:instanceId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.getOrganisationsByIdApplicationsByAppIdInstancesByInstanceIdParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'applications', 'organisations'],
      operationId: 'getOrganisationsByIdApplicationsByAppIdInstancesByInstanceId',
    },
  })
  .get('/organisations/:id/applications/:appId/tags', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.getOrganisationsIdApplicationsAppIdTagsParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'applications', 'organisations'],
      operationId: 'getOrganisationsIdApplicationsAppIdTags',
    },
  })
  .put('/organisations/:id/applications/:appId/tags/:tag', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.putOrganisationsIdApplicationsAppIdTagsTagParams,
    body: 'Body',
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'applications', 'organisations'],
      operationId: 'putOrganisationsIdApplicationsAppIdTagsTag',
    },
  })
  .delete('/organisations/:id/applications/:appId/tags/:tag', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.deleteOrganisationsIdApplicationsAppIdTagsTagParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'applications', 'organisations'],
      operationId: 'deleteOrganisationsIdApplicationsAppIdTagsTag',
    },
  })
  .get('/organisations/:id/applications/:appId/vhosts', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.getOrganisationsIdApplicationsAppIdVhostsParams,
    response: { 200: OrganisationsModel.getOrganisationsIdApplicationsAppIdVhostsResponse200 },
    detail: {
      tags: ['all', 'applications', 'organisations'],
      operationId: 'getOrganisationsIdApplicationsAppIdVhosts',
    },
  })
  .get('/organisations/:id/applications/:appId/vhosts/favourite', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.getOrganisationsIdApplicationsAppIdVhostsFavouriteParams,
    response: { 200: 'Vhost' },
    detail: {
      tags: ['all', 'applications', 'organisations'],
      operationId: 'getOrganisationsIdApplicationsAppIdVhostsFavourite',
    },
  })
  .put('/organisations/:id/applications/:appId/vhosts/favourite', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.putOrganisationsIdApplicationsAppIdVhostsFavouriteParams,
    body: 'Vhost',
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'applications', 'organisations'],
      operationId: 'putOrganisationsIdApplicationsAppIdVhostsFavourite',
    },
  })
  .delete('/organisations/:id/applications/:appId/vhosts/favourite', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.deleteOrganisationsIdApplicationsAppIdVhostsFavouriteParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'applications', 'organisations'],
      operationId: 'deleteOrganisationsIdApplicationsAppIdVhostsFavourite',
    },
  })
  .put('/organisations/:id/applications/:appId/vhosts/:domain', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.putOrganisationsIdApplicationsAppIdVhostsDomainParams,
    body: 'Vhost',
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'applications', 'organisations'],
      operationId: 'putOrganisationsIdApplicationsAppIdVhostsDomain',
    },
  })
  .delete('/organisations/:id/applications/:appId/vhosts/:domain', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.deleteOrganisationsIdApplicationsAppIdVhostsDomainParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'applications', 'organisations'],
      operationId: 'deleteOrganisationsIdApplicationsAppIdVhostsDomain',
    },
  })
  .put('/organisations/:id/avatar', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.putOrganisationsIdAvatarParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'organisations'],
      description:
        'If you want to upload an image from your computer, send the image in the body of the request without anything else.',
      operationId: 'putOrganisationsIdAvatar',
    },
  })
  .get('/organisations/:id/consumers', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.getOrganisationsIdConsumersParams,
    response: { 200: OrganisationsModel.getOrganisationsIdConsumersResponse200 },
    detail: { tags: ['all', 'organisations'], operationId: 'getOrganisationsIdConsumers' },
  })
  .post('/organisations/:id/consumers', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.postOrganisationsIdConsumersParams,
    body: 'WannabeConsumer',
    response: { 200: t.Void() },
    detail: { tags: ['all', 'organisations'], operationId: 'postOrganisationsIdConsumers' },
  })
  .get('/organisations/:id/consumers/:key', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.getOrganisationsIdConsumersKeyParams,
    response: { 200: 'Consumer' },
    detail: { tags: ['all', 'organisations'], operationId: 'getOrganisationsIdConsumersKey' },
  })
  .put('/organisations/:id/consumers/:key', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.putOrganisationsIdConsumersKeyParams,
    body: 'WannabeConsumer',
    response: { 200: t.Void() },
    detail: { tags: ['all', 'organisations'], operationId: 'putOrganisationsIdConsumersKey' },
  })
  .delete('/organisations/:id/consumers/:key', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.deleteOrganisationsIdConsumersKeyParams,
    response: { 200: t.Void() },
    detail: { tags: ['all', 'organisations'], operationId: 'deleteOrganisationsIdConsumersKey' },
  })
  .get('/organisations/:id/consumers/:key/secret', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.getOrganisationsIdConsumersKeySecretParams,
    response: { 200: 'Secret' },
    detail: { tags: ['all', 'organisations'], operationId: 'getOrganisationsIdConsumersKeySecret' },
  })
  .get('/organisations/:id/consumptions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.getOrganisationsIdConsumptionsParams,
    query: OrganisationsModel.getOrganisationsIdConsumptionsQuery,
    response: { 200: 'Conso' },
    detail: { tags: ['all', 'organisations'], operationId: 'getOrganisationsIdConsumptions' },
  })
  .get('/organisations/:id/credits', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.getOrganisationsIdCreditsParams,
    response: { 200: 'Credits' },
    detail: { tags: ['all', 'organisations'], operationId: 'getOrganisationsIdCredits' },
  })
  .get('/organisations/:id/deployments', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.getOrganisationsIdDeploymentsParams,
    response: { 200: 'DeploymentSummary' },
    detail: { tags: ['all', 'organisations'], operationId: 'getOrganisationsIdDeployments' },
  })
  .get('/organisations/:id/instances', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.getOrganisationsIdInstancesParams,
    response: { 200: OrganisationsModel.getOrganisationsIdInstancesResponse200 },
    detail: { tags: ['all', 'organisations'], operationId: 'getOrganisationsIdInstances' },
  })
  .get('/organisations/:id/members', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.getOrganisationsIdMembersParams,
    response: { 200: OrganisationsModel.getOrganisationsIdMembersResponse200 },
    detail: { tags: ['all', 'organisations'], operationId: 'getOrganisationsIdMembers' },
  })
  .post('/organisations/:id/members', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.postOrganisationsIdMembersParams,
    query: OrganisationsModel.postOrganisationsIdMembersQuery,
    body: 'Schema2',
    response: { 200: t.Void() },
    detail: { tags: ['all', 'organisations'], operationId: 'postOrganisationsIdMembers' },
  })
  .put('/organisations/:id/members/:userId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.putOrganisationsIdMembersUserIdParams,
    body: 'Schema2',
    response: { 200: t.Void() },
    detail: { tags: ['all', 'organisations'], operationId: 'putOrganisationsIdMembersUserId' },
  })
  .delete('/organisations/:id/members/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.deleteOrganisationsIdMembersUserIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['all', 'organisations'], operationId: 'deleteOrganisationsIdMembersUserId' },
  })
  .get('/organisations/:id/payment-info', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.getOrganisationsIdPaymentInfoParams,
    response: { 200: t.Void() },
    detail: { tags: ['all', 'organisations'], operationId: 'getOrganisationsIdPaymentInfo' },
  })
  .get('/organisations/:id/payments/billings', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.getOrganisationsIdPaymentsBillingsParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'organisations', 'payments'],
      operationId: 'getOrganisationsIdPaymentsBillings',
    },
  })
  .post('/organisations/:id/payments/billings', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.postOrganisationsIdPaymentsBillingsParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'organisations', 'payments'],
      operationId: 'postOrganisationsIdPaymentsBillings',
    },
  })
  .get('/organisations/:id/payments/billings/unpaid', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.getOrganisationsByIdPaymentsBillingsUnpaidParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'organisations', 'payments'],
      operationId: 'getOrganisationsByIdPaymentsBillingsUnpaid',
    },
  })
  .get('/organisations/:id/payments/billings/:bid', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.getOrganisationsIdPaymentsBillingsBidParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'organisations', 'payments'],
      operationId: 'getOrganisationsIdPaymentsBillingsBid',
    },
  })
  .put('/organisations/:id/payments/billings/:bid', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.putOrganisationsIdPaymentsBillingsBidParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'organisations', 'payments'],
      operationId: 'putOrganisationsIdPaymentsBillingsBid',
    },
  })
  .delete('/organisations/:id/payments/billings/:bid', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.deleteOrganisationsIdPaymentsBillingsBidParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'organisations', 'payments'],
      operationId: 'deleteOrganisationsIdPaymentsBillingsBid',
    },
  })
  .get('/organisations/:id/payments/fullprice/:price', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.getOrganisationsIdPaymentsFullPricePriceParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'organisations', 'payments'],
      operationId: 'getOrganisationsIdPaymentsFullPricePrice',
    },
  })
  .get('/organisations/:id/payments/methods', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.getOrganisationsByIdPaymentsMethodsParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'organisations', 'payments'],
      operationId: 'getOrganisationsByIdPaymentsMethods',
    },
  })
  .post('/organisations/:id/payments/methods', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.postOrganisationsByIdPaymentsMethodsParams,
    body: 'Body',
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'organisations', 'payments'],
      operationId: 'postOrganisationsByIdPaymentsMethods',
    },
  })
  .get('/organisations/:id/payments/methods/default', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.getOrganisationsByIdPaymentsMethodsDefaultParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'organisations', 'payments'],
      operationId: 'getOrganisationsByIdPaymentsMethodsDefault',
    },
  })
  .put('/organisations/:id/payments/methods/default', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.putOrganisationsByIdPaymentsMethodsDefaultParams,
    body: 'PaymentData',
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'organisations', 'payments'],
      operationId: 'putOrganisationsByIdPaymentsMethodsDefault',
    },
  })
  .delete('/organisations/:id/payments/methods/:mId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.deleteOrganisationsByIdPaymentsMethodsByMIdParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'organisations', 'payments'],
      operationId: 'deleteOrganisationsByIdPaymentsMethodsByMId',
    },
  })
  .get('/organisations/:id/payments/monthlyinvoice', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.getOrganisationsByIdPaymentsMonthlyinvoiceParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'organisations', 'payments'],
      operationId: 'getOrganisationsByIdPaymentsMonthlyinvoice',
    },
  })
  .put('/organisations/:id/payments/monthlyinvoice/maxcredit', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.putOrganisationsByIdPaymentsMonthlyinvoiceMaxcreditParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'organisations', 'payments'],
      operationId: 'putOrganisationsByIdPaymentsMonthlyinvoiceMaxcredit',
    },
  })
  .get('/organisations/:id/payments/recurring', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.getOrganisationsByIdPaymentsRecurringParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'organisations', 'payments'],
      operationId: 'getOrganisationsByIdPaymentsRecurring',
    },
  })
  .delete('/organisations/:id/payments/recurring', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.deleteOrganisationsIdPaymentsRecurringParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'organisations', 'payments'],
      operationId: 'deleteOrganisationsIdPaymentsRecurring',
    },
  })
