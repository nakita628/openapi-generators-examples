import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
    .input(Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(OrganisationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisations: t.procedure
    .input(Schema.toStandardSchemaV1(WannabeOrganisationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(OrganisationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          VAT: Schema.optionalKey(Schema.String),
          address: Schema.optionalKey(
            Schema.String.annotate({ description: 'The address of the organisation.' }),
          ),
          city: Schema.optionalKey(
            Schema.String.annotate({ description: 'The city of the organisation.' }),
          ),
          company: Schema.optionalKey(
            Schema.String.annotate({ description: "The company's name of the organisation." }),
          ),
          country: Schema.optionalKey(
            Schema.String.annotate({ description: 'The country of the organisation.' }),
          ),
          description: Schema.String.annotate({
            description: 'The description of the organisation.',
          }),
          name: Schema.String.annotate({ description: 'The name of the organisation.' }),
          zipcode: Schema.optionalKey(
            Schema.String.annotate({ description: "The zipcode of the city's organisation." }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdAddonproviders: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(ProviderSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisationsIdAddonproviders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          api: WannabeAddonProviderAPISchema,
          name: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdAddonprovidersProviderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, providerId: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(ProviderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdAddonprovidersProviderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          providerId: Schema.String,
          api: WannabeAddonProviderAPISchema,
          name: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdAddonprovidersProviderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, providerId: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdAddonprovidersProviderIdFeatures: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, providerId: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(FeatureSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisationsIdAddonprovidersProviderIdFeatures: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          providerId: Schema.String,
          name: Schema.String,
          type: Schema.String.annotate({
            description: 'BOOLEAN, INTERVAL, FILESIZE, NUMBER, PERCENTAGE',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdAddonprovidersProviderIdFeaturesFeatureId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, featureId: Schema.String, providerId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdAddonprovidersProviderIdPlans: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, providerId: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PlanSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisationsIdAddonprovidersProviderIdPlans: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          providerId: Schema.String,
          features: Schema.Array(WannabePlanFeatureSchema),
          name: Schema.String,
          price: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          slug: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdAddonprovidersProviderIdPlansPlanId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, providerId: Schema.String, planId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlanSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdAddonprovidersProviderIdPlansPlanId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          providerId: Schema.String,
          planId: Schema.String,
          features: Schema.Array(WannabePlanFeatureSchema),
          name: Schema.String,
          price: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          slug: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdAddonprovidersProviderIdPlansPlanId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, providerId: Schema.String, planId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdAddonprovidersProviderIdPlansPlanIdFeaturesFeatureName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          featureName: Schema.String,
          providerId: Schema.String,
          planId: Schema.String,
          name: Schema.String,
          type: Schema.String,
          value: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdAddonprovidersProviderIdPlansPlanIdFeaturesFeatureName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          featureName: Schema.String,
          providerId: Schema.String,
          planId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdAddonprovidersProviderIdSso: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ providerId: Schema.String, id: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(AddonProviderSsoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdAddonprovidersProviderIdTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, providerId: Schema.String })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisationsIdAddonprovidersProviderIdTesters: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, providerId: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdAddons: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(AddonSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisationsIdAddons: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          name: Schema.String,
          payment: PaymentDataSchema,
          plan: Schema.String,
          providerId: Schema.String.annotate({ description: '' }),
          region: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisationsIdAddonsPreorders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          name: Schema.String,
          payment: PaymentDataSchema,
          plan: Schema.String,
          providerId: Schema.String.annotate({ description: '' }),
          region: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdAddonsAddonId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, addonId: Schema.String })))
    .output(Schema.toStandardSchemaV1(AddonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdAddonsAddonId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          addonId: Schema.String,
          name: Schema.String,
          payment: PaymentDataSchema,
          plan: Schema.String,
          providerId: Schema.String.annotate({ description: '' }),
          region: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdAddonsAddonId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, addonId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdAddonsAddonIdApplications: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, addonId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(ApplicationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdAddonsAddonIdEnv: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, addonId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(ListEnvSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdAddonsAddonIdInstances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          addonId: Schema.String,
          deploymentId: Schema.optionalKey(Schema.String),
          withDeleted: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(SupernovaInstanceViewSchema).annotate({ description: 'List of instances.' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdAddonsAddonIdInstancesInstanceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ instanceId: Schema.String, id: Schema.String, addonId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SupernovaInstanceViewSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdAddonsAddonIdMigrations: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, addonId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(AddonMigrationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisationsIdAddonsAddonIdMigrations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          addonId: Schema.String,
          planId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Id of the new plan. E.g. "plan_acddc485-79c2-4c6b-a617-c92a06c0cb0b"',
            }),
          ),
          region: Schema.optionalKey(
            Schema.String.annotate({ description: 'New region. E.g. "EU", "US", "Par2"' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({}).annotate({ description: 'The output of the POST to the add-on API.' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdAddonsAddonIdMigrationsMigrationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ migrationId: Schema.String, id: Schema.String, addonId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AddonMigrationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdAddonsAddonIdSso: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, addonId: Schema.String })))
    .output(Schema.toStandardSchemaV1(SsoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdAddonsAddonIdTags: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, addonId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdAddonsAddonIdTagsTag: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          tag: Schema.String,
          addonId: Schema.String,
          body: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdAddonsAddonIdTagsTag: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, tag: Schema.String, addonId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplications: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(ApplicationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisationsIdApplications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          archived: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          cancelOnPush: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          deploy: Schema.String,
          description: Schema.optionalKey(Schema.String),
          enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          favourite: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          homogeneous: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          instanceType: Schema.optionalKey(Schema.String),
          instanceVariant: Schema.optionalKey(Schema.String),
          instanceVersion: Schema.optionalKey(Schema.String),
          maxFlavor: Schema.optionalKey(Schema.String),
          maxInstances: Schema.Number.check(Schema.isInt32()),
          minFlavor: Schema.optionalKey(Schema.String),
          minInstances: Schema.Number.check(Schema.isInt32()),
          name: Schema.String,
          oauthApp: Schema.optionalKey(WannabeOauthAppSchema),
          oauthAppId: Schema.optionalKey(Schema.String),
          oauthService: Schema.optionalKey(Schema.String),
          separateBuild: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          shutdownable: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          stickySessions: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          tags: Schema.optionalKey(Schema.Array(Schema.String)),
          zone: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplicationsAppId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, appId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ApplicationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdApplicationsAppId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          appId: Schema.String,
          archived: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          cancelOnPush: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          deploy: Schema.String,
          description: Schema.optionalKey(Schema.String),
          enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          favourite: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          homogeneous: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          instanceType: Schema.optionalKey(Schema.String),
          instanceVariant: Schema.optionalKey(Schema.String),
          instanceVersion: Schema.optionalKey(Schema.String),
          maxFlavor: Schema.optionalKey(Schema.String),
          maxInstances: Schema.Number.check(Schema.isInt32()),
          minFlavor: Schema.optionalKey(Schema.String),
          minInstances: Schema.Number.check(Schema.isInt32()),
          name: Schema.String,
          oauthApp: Schema.optionalKey(WannabeOauthAppSchema),
          oauthAppId: Schema.optionalKey(Schema.String),
          oauthService: Schema.optionalKey(Schema.String),
          separateBuild: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          shutdownable: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          stickySessions: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          tags: Schema.optionalKey(Schema.Array(Schema.String)),
          zone: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdApplicationsAppId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, appId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplicationsAppIdAddons: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, appId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(AddonSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisationsIdApplicationsAppIdAddons: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, appId: Schema.String, body: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplicationsAppIdAddonsEnv: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, appId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(EnvSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdApplicationsAppIdAddonsAddonId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, appId: Schema.String, addonId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdApplicationsAppIdBranch: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String, id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplicationsAppIdBranches: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String, id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdApplicationsAppIdBuildflavor: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String, id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplicationsAppIdDependencies: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(ApplicationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplicationsAppIdDependenciesEnv: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String, id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdApplicationsAppIdDependenciesDependencyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dependencyId: Schema.String,
          appId: Schema.String,
          id: Schema.String,
          body: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdApplicationsAppIdDependenciesDependencyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ dependencyId: Schema.String, appId: Schema.String, id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplicationsAppIdDependents: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(ApplicationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplicationsAppIdDeployments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          appId: Schema.String,
          limit: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.String),
          action: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(DeploymentSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplicationsAppIdDeploymentsDeploymentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ appId: Schema.String, deploymentId: Schema.String, id: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdApplicationsAppIdDeploymentsDeploymentIdInstances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, appId: Schema.String, deploymentId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplicationsAppIdEnv: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, appId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(ListEnvSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdApplicationsAppIdEnv: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          appId: Schema.String,
          name: Schema.String,
          value: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdApplicationsAppIdEnvEnvName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          appId: Schema.String,
          envName: Schema.String,
          name: Schema.String,
          value: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdApplicationsAppIdEnvEnvName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, appId: Schema.String, envName: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplicationsAppIdExposedEnv: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String, id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdApplicationsAppIdExposedEnv: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String, id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplicationsAppIdInstances: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, appId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(AppInstanceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisationsIdApplicationsAppIdInstances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          appId: Schema.String,
          commit: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdApplicationsAppIdInstances: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, appId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplicationsAppIdInstancesInstanceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ instanceId: Schema.String, appId: Schema.String, id: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplicationsAppIdTags: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, appId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdApplicationsAppIdTagsTag: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          appId: Schema.String,
          tag: Schema.String,
          body: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdApplicationsAppIdTagsTag: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, appId: Schema.String, tag: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplicationsAppIdVhosts: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, appId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(VhostSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdApplicationsAppIdVhostsFavourite: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, appId: Schema.String })))
    .output(Schema.toStandardSchemaV1(VhostSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdApplicationsAppIdVhostsFavourite: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, appId: Schema.String, fqdn: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdApplicationsAppIdVhostsFavourite: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, appId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdApplicationsAppIdVhostsDomain: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          appId: Schema.String,
          domain: Schema.String,
          fqdn: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdApplicationsAppIdVhostsDomain: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, appId: Schema.String, domain: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdAvatar: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdConsumers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(ConsumerSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisationsIdConsumers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          baseUrl: URLSchema,
          description: Schema.optionalKey(Schema.String),
          name: Schema.String,
          picture: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          rights: Schema.Struct({
            activated: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
            right: Schema.String,
          }),
          url: URLSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdConsumersKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, key: Schema.String })))
    .output(Schema.toStandardSchemaV1(ConsumerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdConsumersKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          key: Schema.String,
          baseUrl: URLSchema,
          description: Schema.optionalKey(Schema.String),
          name: Schema.String,
          picture: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          rights: Schema.Struct({
            activated: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
            right: Schema.String,
          }),
          url: URLSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdConsumersKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, key: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdConsumersKeySecret: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, key: Schema.String })))
    .output(Schema.toStandardSchemaV1(SecretSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdConsumptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          appId: Schema.optionalKey(Schema.String),
          from: Schema.optionalKey(Schema.String),
          to: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConsoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdCredits: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(CreditsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdDeployments: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeploymentSummarySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdInstances: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdMembers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema1Schema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisationsIdMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          invitationKey: Schema.optionalKey(Schema.String),
          email: Schema.String,
          job: Schema.optionalKey(Schema.String),
          role: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdMembersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          userId: Schema.String,
          email: Schema.String,
          job: Schema.optionalKey(Schema.String),
          role: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdMembersUserId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, userId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdPaymentInfo: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdPaymentsBillings: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisationsIdPaymentsBillings: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdPaymentsBillingsUnpaid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdPaymentsBillingsBid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, bid: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdPaymentsBillingsBid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, bid: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdPaymentsBillingsBid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, bid: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdPaymentsBillingsBidPdf: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          bid: Schema.String,
          token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdPaymentsFullpricePrice: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, price: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdPaymentsMethods: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisationsIdPaymentsMethods: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, body: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdPaymentsMethodsDefault: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdPaymentsMethodsDefault: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          deviceData: Schema.optionalKey(Schema.String),
          token: Schema.String,
          type: Schema.Literals(['NEW_CARD', 'EXISTING_CARD']),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdPaymentsMethodsMId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ mId: Schema.String, id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdPaymentsMonthlyinvoice: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsIdPaymentsMonthlyinvoiceMaxcredit: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsIdPaymentsRecurring: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsIdPaymentsRecurring: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
