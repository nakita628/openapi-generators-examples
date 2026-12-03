import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AddonMigrationSchema,
  AddonProviderSsoSchema,
  AddonSchema,
  AppInstanceSchema,
  ApplicationSchema,
  ConsoSchema,
  ConsumerSchema,
  CreditsSchema,
  DeploymentSchema,
  DeploymentSummarySchema,
  EnvSchema,
  FeatureSchema,
  ListEnvSchema,
  OrganisationSchema,
  PaymentDataSchema,
  PlanSchema,
  ProviderSchema,
  Schema1Schema,
  SecretSchema,
  SsoSchema,
  SupernovaInstanceViewSchema,
  URLSchema,
  VhostSchema,
  WannabeAddonProviderAPISchema,
  WannabeOauthAppSchema,
  WannabeOrganisationSchema,
  WannabePlanFeatureSchema,
} from '../components'

const t = initTRPC.create()

export const organisationsRouter = t.router({
  getOrganisations: t.procedure
    .input(type({ 'user?': 'string' }))
    .output(type(OrganisationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisations: t.procedure.input(WannabeOrganisationSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrganisationsId: t.procedure
    .input(type({ id: 'string' }))
    .output(OrganisationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsId: t.procedure
    .input(
      type({
        id: 'string',
        'VAT?': 'string',
        'address?': type('string').describe('The address of the organisation.'),
        'city?': type('string').describe('The city of the organisation.'),
        'company?': type('string').describe("The company's name of the organisation."),
        'country?': type('string').describe('The country of the organisation.'),
        description: type('string').describe('The description of the organisation.'),
        name: type('string').describe('The name of the organisation.'),
        'zipcode?': type('string').describe("The zipcode of the city's organisation."),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrganisationsIdAddonproviders: t.procedure
    .input(type({ id: 'string' }))
    .output(type(ProviderSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisationsIdAddonproviders: t.procedure
    .input(type({ id: 'string', api: WannabeAddonProviderAPISchema, name: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdAddonprovidersProviderId: t.procedure
    .input(type({ id: 'string', providerId: 'string' }))
    .output(ProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdAddonprovidersProviderId: t.procedure
    .input(
      type({
        id: 'string',
        providerId: 'string',
        api: WannabeAddonProviderAPISchema,
        name: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdAddonprovidersProviderId: t.procedure
    .input(type({ id: 'string', providerId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdAddonprovidersProviderIdFeatures: t.procedure
    .input(type({ id: 'string', providerId: 'string' }))
    .output(type(FeatureSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisationsIdAddonprovidersProviderIdFeatures: t.procedure
    .input(
      type({
        id: 'string',
        providerId: 'string',
        name: 'string',
        type: type('string').describe('BOOLEAN, INTERVAL, FILESIZE, NUMBER, PERCENTAGE'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdAddonprovidersProviderIdFeaturesFeatureId: t.procedure
    .input(type({ id: 'string', featureId: 'string', providerId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdAddonprovidersProviderIdPlans: t.procedure
    .input(type({ id: 'string', providerId: 'string' }))
    .output(type(PlanSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisationsIdAddonprovidersProviderIdPlans: t.procedure
    .input(
      type({
        id: 'string',
        providerId: 'string',
        features: type(WannabePlanFeatureSchema).array(),
        name: 'string',
        price: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        slug: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdAddonprovidersProviderIdPlansPlanId: t.procedure
    .input(type({ id: 'string', providerId: 'string', planId: 'string' }))
    .output(PlanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdAddonprovidersProviderIdPlansPlanId: t.procedure
    .input(
      type({
        id: 'string',
        providerId: 'string',
        planId: 'string',
        features: type(WannabePlanFeatureSchema).array(),
        name: 'string',
        price: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        slug: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdAddonprovidersProviderIdPlansPlanId: t.procedure
    .input(type({ id: 'string', providerId: 'string', planId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdAddonprovidersProviderIdPlansPlanIdFeaturesFeatureName: t.procedure
    .input(
      type({
        id: 'string',
        featureName: 'string',
        providerId: 'string',
        planId: 'string',
        name: 'string',
        type: 'string',
        value: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdAddonprovidersProviderIdPlansPlanIdFeaturesFeatureName: t.procedure
    .input(type({ id: 'string', featureName: 'string', providerId: 'string', planId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdAddonprovidersProviderIdSso: t.procedure
    .input(type({ providerId: 'string', id: 'string' }))
    .output(AddonProviderSsoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdAddonprovidersProviderIdTags: t.procedure
    .input(type({ id: 'string', providerId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisationsIdAddonprovidersProviderIdTesters: t.procedure
    .input(type({ id: 'string', providerId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdAddons: t.procedure
    .input(type({ id: 'string' }))
    .output(type(AddonSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisationsIdAddons: t.procedure
    .input(
      type({
        id: 'string',
        name: 'string',
        payment: PaymentDataSchema,
        plan: 'string',
        providerId: type('string').describe(''),
        region: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisationsIdAddonsPreorders: t.procedure
    .input(
      type({
        id: 'string',
        name: 'string',
        payment: PaymentDataSchema,
        plan: 'string',
        providerId: type('string').describe(''),
        region: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdAddonsAddonId: t.procedure
    .input(type({ id: 'string', addonId: 'string' }))
    .output(AddonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdAddonsAddonId: t.procedure
    .input(
      type({
        id: 'string',
        addonId: 'string',
        name: 'string',
        payment: PaymentDataSchema,
        plan: 'string',
        providerId: type('string').describe(''),
        region: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdAddonsAddonId: t.procedure
    .input(type({ id: 'string', addonId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdAddonsAddonIdApplications: t.procedure
    .input(type({ id: 'string', addonId: 'string' }))
    .output(type(ApplicationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdAddonsAddonIdEnv: t.procedure
    .input(type({ id: 'string', addonId: 'string' }))
    .output(type(ListEnvSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdAddonsAddonIdInstances: t.procedure
    .input(
      type({
        id: 'string',
        addonId: 'string',
        'deploymentId?': 'string',
        'withDeleted?': 'string',
      }),
    )
    .output(type(SupernovaInstanceViewSchema).array().describe('List of instances.'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdAddonsAddonIdInstancesInstanceId: t.procedure
    .input(type({ instanceId: 'string', id: 'string', addonId: 'string' }))
    .output(SupernovaInstanceViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdAddonsAddonIdMigrations: t.procedure
    .input(type({ id: 'string', addonId: 'string' }))
    .output(type(AddonMigrationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisationsIdAddonsAddonIdMigrations: t.procedure
    .input(
      type({
        id: 'string',
        addonId: 'string',
        'planId?': type('string').describe(
          'Id of the new plan. E.g. "plan_acddc485-79c2-4c6b-a617-c92a06c0cb0b"',
        ),
        'region?': type('string').describe('New region. E.g. "EU", "US", "Par2"'),
      }),
    )
    .output(type({}).describe('The output of the POST to the add-on API.'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdAddonsAddonIdMigrationsMigrationId: t.procedure
    .input(type({ migrationId: 'string', id: 'string', addonId: 'string' }))
    .output(AddonMigrationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdAddonsAddonIdSso: t.procedure
    .input(type({ id: 'string', addonId: 'string' }))
    .output(SsoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdAddonsAddonIdTags: t.procedure
    .input(type({ id: 'string', addonId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdAddonsAddonIdTagsTag: t.procedure
    .input(type({ id: 'string', tag: 'string', addonId: 'string', body: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdAddonsAddonIdTagsTag: t.procedure
    .input(type({ id: 'string', tag: 'string', addonId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplications: t.procedure
    .input(type({ id: 'string' }))
    .output(type(ApplicationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisationsIdApplications: t.procedure
    .input(
      type({
        id: 'string',
        'archived?': 'boolean',
        'cancelOnPush?': 'boolean',
        deploy: 'string',
        'description?': 'string',
        enabled: 'boolean',
        'favourite?': 'boolean',
        'homogeneous?': 'boolean',
        'instanceType?': 'string',
        'instanceVariant?': 'string',
        'instanceVersion?': 'string',
        'maxFlavor?': 'string',
        maxInstances: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'minFlavor?': 'string',
        minInstances: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        name: 'string',
        'oauthApp?': WannabeOauthAppSchema,
        'oauthAppId?': 'string',
        'oauthService?': 'string',
        'separateBuild?': 'boolean',
        'shutdownable?': 'boolean',
        'stickySessions?': 'boolean',
        'tags?': 'string[]',
        zone: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplicationsAppId: t.procedure
    .input(type({ id: 'string', appId: 'string' }))
    .output(ApplicationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdApplicationsAppId: t.procedure
    .input(
      type({
        id: 'string',
        appId: 'string',
        'archived?': 'boolean',
        'cancelOnPush?': 'boolean',
        deploy: 'string',
        'description?': 'string',
        enabled: 'boolean',
        'favourite?': 'boolean',
        'homogeneous?': 'boolean',
        'instanceType?': 'string',
        'instanceVariant?': 'string',
        'instanceVersion?': 'string',
        'maxFlavor?': 'string',
        maxInstances: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'minFlavor?': 'string',
        minInstances: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        name: 'string',
        'oauthApp?': WannabeOauthAppSchema,
        'oauthAppId?': 'string',
        'oauthService?': 'string',
        'separateBuild?': 'boolean',
        'shutdownable?': 'boolean',
        'stickySessions?': 'boolean',
        'tags?': 'string[]',
        zone: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdApplicationsAppId: t.procedure
    .input(type({ id: 'string', appId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplicationsAppIdAddons: t.procedure
    .input(type({ id: 'string', appId: 'string' }))
    .output(type(AddonSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisationsIdApplicationsAppIdAddons: t.procedure
    .input(type({ id: 'string', appId: 'string', body: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplicationsAppIdAddonsEnv: t.procedure
    .input(type({ id: 'string', appId: 'string' }))
    .output(type(EnvSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdApplicationsAppIdAddonsAddonId: t.procedure
    .input(type({ id: 'string', appId: 'string', addonId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdApplicationsAppIdBranch: t.procedure
    .input(type({ appId: 'string', id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplicationsAppIdBranches: t.procedure
    .input(type({ appId: 'string', id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdApplicationsAppIdBuildflavor: t.procedure
    .input(type({ appId: 'string', id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplicationsAppIdDependencies: t.procedure
    .input(type({ appId: 'string', id: 'string' }))
    .output(type(ApplicationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplicationsAppIdDependenciesEnv: t.procedure
    .input(type({ appId: 'string', id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdApplicationsAppIdDependenciesDependencyId: t.procedure
    .input(type({ dependencyId: 'string', appId: 'string', id: 'string', body: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdApplicationsAppIdDependenciesDependencyId: t.procedure
    .input(type({ dependencyId: 'string', appId: 'string', id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplicationsAppIdDependents: t.procedure
    .input(type({ appId: 'string', id: 'string' }))
    .output(type(ApplicationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplicationsAppIdDeployments: t.procedure
    .input(
      type({
        id: 'string',
        appId: 'string',
        'limit?': 'string',
        'offset?': 'string',
        'action?': 'string',
      }),
    )
    .output(type(DeploymentSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplicationsAppIdDeploymentsDeploymentId: t.procedure
    .input(type({ appId: 'string', deploymentId: 'string', id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdApplicationsAppIdDeploymentsDeploymentIdInstances: t.procedure
    .input(type({ id: 'string', appId: 'string', deploymentId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplicationsAppIdEnv: t.procedure
    .input(type({ id: 'string', appId: 'string' }))
    .output(type(ListEnvSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdApplicationsAppIdEnv: t.procedure
    .input(type({ id: 'string', appId: 'string', name: 'string', value: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdApplicationsAppIdEnvEnvName: t.procedure
    .input(
      type({ id: 'string', appId: 'string', envName: 'string', name: 'string', value: 'string' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdApplicationsAppIdEnvEnvName: t.procedure
    .input(type({ id: 'string', appId: 'string', envName: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplicationsAppIdExposedEnv: t.procedure
    .input(type({ appId: 'string', id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdApplicationsAppIdExposedEnv: t.procedure
    .input(type({ appId: 'string', id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplicationsAppIdInstances: t.procedure
    .input(type({ id: 'string', appId: 'string' }))
    .output(type(AppInstanceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisationsIdApplicationsAppIdInstances: t.procedure
    .input(type({ id: 'string', appId: 'string', 'commit?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdApplicationsAppIdInstances: t.procedure
    .input(type({ id: 'string', appId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplicationsAppIdInstancesInstanceId: t.procedure
    .input(type({ instanceId: 'string', appId: 'string', id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplicationsAppIdTags: t.procedure
    .input(type({ id: 'string', appId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdApplicationsAppIdTagsTag: t.procedure
    .input(type({ id: 'string', appId: 'string', tag: 'string', body: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdApplicationsAppIdTagsTag: t.procedure
    .input(type({ id: 'string', appId: 'string', tag: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplicationsAppIdVhosts: t.procedure
    .input(type({ id: 'string', appId: 'string' }))
    .output(type(VhostSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplicationsAppIdVhostsFavourite: t.procedure
    .input(type({ id: 'string', appId: 'string' }))
    .output(VhostSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdApplicationsAppIdVhostsFavourite: t.procedure
    .input(type({ id: 'string', appId: 'string', fqdn: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdApplicationsAppIdVhostsFavourite: t.procedure
    .input(type({ id: 'string', appId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdApplicationsAppIdVhostsDomain: t.procedure
    .input(type({ id: 'string', appId: 'string', domain: 'string', fqdn: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdApplicationsAppIdVhostsDomain: t.procedure
    .input(type({ id: 'string', appId: 'string', domain: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdAvatar: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrganisationsIdConsumers: t.procedure
    .input(type({ id: 'string' }))
    .output(type(ConsumerSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisationsIdConsumers: t.procedure
    .input(
      type({
        id: 'string',
        baseUrl: URLSchema,
        'description?': 'string',
        name: 'string',
        'picture?': type('string').describe(''),
        rights: type({ activated: 'boolean', right: 'string' }),
        url: URLSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdConsumersKey: t.procedure
    .input(type({ id: 'string', key: 'string' }))
    .output(ConsumerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdConsumersKey: t.procedure
    .input(
      type({
        id: 'string',
        key: 'string',
        baseUrl: URLSchema,
        'description?': 'string',
        name: 'string',
        'picture?': type('string').describe(''),
        rights: type({ activated: 'boolean', right: 'string' }),
        url: URLSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdConsumersKey: t.procedure
    .input(type({ id: 'string', key: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdConsumersKeySecret: t.procedure
    .input(type({ id: 'string', key: 'string' }))
    .output(SecretSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdConsumptions: t.procedure
    .input(type({ id: 'string', 'appId?': 'string', 'from?': 'string', 'to?': 'string' }))
    .output(ConsoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdCredits: t.procedure
    .input(type({ id: 'string' }))
    .output(CreditsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdDeployments: t.procedure
    .input(type({ id: 'string' }))
    .output(DeploymentSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdInstances: t.procedure
    .input(type({ id: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdMembers: t.procedure
    .input(type({ id: 'string' }))
    .output(type(Schema1Schema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisationsIdMembers: t.procedure
    .input(
      type({
        id: 'string',
        'invitationKey?': 'string',
        email: 'string',
        'job?': 'string',
        role: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdMembersUserId: t.procedure
    .input(
      type({ id: 'string', userId: 'string', email: 'string', 'job?': 'string', role: 'string' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdMembersUserId: t.procedure
    .input(type({ id: 'string', userId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdPaymentInfo: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrganisationsIdPaymentsBillings: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOrganisationsIdPaymentsBillings: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrganisationsIdPaymentsBillingsUnpaid: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrganisationsIdPaymentsBillingsBid: t.procedure
    .input(type({ id: 'string', bid: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdPaymentsBillingsBid: t.procedure
    .input(type({ id: 'string', bid: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdPaymentsBillingsBid: t.procedure
    .input(type({ id: 'string', bid: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdPaymentsBillingsBidPdf: t.procedure
    .input(type({ id: 'string', bid: 'string', 'token?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdPaymentsFullpricePrice: t.procedure
    .input(type({ id: 'string', price: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdPaymentsMethods: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOrganisationsIdPaymentsMethods: t.procedure
    .input(type({ id: 'string', body: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdPaymentsMethodsDefault: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putOrganisationsIdPaymentsMethodsDefault: t.procedure
    .input(
      type({
        id: 'string',
        'deviceData?': 'string',
        token: 'string',
        type: "'NEW_CARD' | 'EXISTING_CARD'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdPaymentsMethodsMId: t.procedure
    .input(type({ mId: 'string', id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdPaymentsMonthlyinvoice: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putOrganisationsIdPaymentsMonthlyinvoiceMaxcredit: t.procedure
    .input(type({ id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdPaymentsRecurring: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteOrganisationsIdPaymentsRecurring: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
