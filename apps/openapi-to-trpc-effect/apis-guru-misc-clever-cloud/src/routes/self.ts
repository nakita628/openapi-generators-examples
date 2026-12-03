import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AddonSchema,
  ApplicationSchema,
  AvatarSchema,
  ChangePasswordSchema,
  ConsoSchema,
  ConsumerSchema,
  CreditsSchema,
  DeploymentSchema,
  EnvSchema,
  InstanceSchema,
  KeySchema,
  ListEnvSchema,
  PaymentDataSchema,
  SecretSchema,
  SsoSchema,
  TokenSchema,
  URLSchema,
  UserSchema,
  VhostSchema,
  WannabeAddonSchema,
  WannabeApplicationSchema,
  WannabeConsumerSchema,
  WannabeOauthAppSchema,
  WannabePlanFeatureSchema,
  WannabeUserSchema,
} from '../components'

const t = initTRPC.create()

export const selfRouter = t.router({
  getSelf: t.procedure.output(Schema.toStandardSchemaV1(UserSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSelf: t.procedure.input(Schema.toStandardSchemaV1(WannabeUserSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteSelf: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfAddons: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(AddonSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSelfAddons: t.procedure.input(Schema.toStandardSchemaV1(WannabeAddonSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSelfAddonsPreorders: t.procedure
    .input(Schema.toStandardSchemaV1(WannabeAddonSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfAddonsAddonId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ addonId: Schema.String })))
    .output(Schema.toStandardSchemaV1(AddonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSelfAddonsAddonId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
  deleteSelfAddonsAddonId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ addonId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfAddonsAddonIdApplications: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ addonId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(ApplicationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfAddonsAddonIdEnv: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ addonId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(ListEnvSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSelfAddonsAddonIdPlan: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          addonId: Schema.String,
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
  getSelfAddonsAddonIdSso: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ addonId: Schema.String })))
    .output(Schema.toStandardSchemaV1(SsoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfAddonsAddonIdTags: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ addonId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSelfAddonsAddonIdTagsTag: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ tag: Schema.String, addonId: Schema.String, body: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSelfAddonsAddonIdTagsTag: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ tag: Schema.String, addonId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfApplications: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ApplicationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSelfApplications: t.procedure
    .input(Schema.toStandardSchemaV1(WannabeApplicationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfApplicationsAppId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ApplicationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSelfApplicationsAppId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
  deleteSelfApplicationsAppId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfApplicationsAppIdAddons: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(AddonSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSelfApplicationsAppIdAddons: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String, body: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfApplicationsAppIdAddonsEnv: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(EnvSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSelfApplicationsAppIdAddonsAddonId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String, addonId: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSelfApplicationsAppIdBranch: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfApplicationsAppIdBranches: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSelfApplicationsAppIdBuildflavor: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfApplicationsAppIdDependencies: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(ApplicationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfApplicationsAppIdDependenciesEnv: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSelfApplicationsAppIdDependenciesDependencyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dependencyId: Schema.String,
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
  deleteSelfApplicationsAppIdDependenciesDependencyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ dependencyId: Schema.String, appId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfApplicationsAppIdDependents: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(ApplicationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfApplicationsAppIdDeployments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
  getSelfApplicationsAppIdDeploymentsDeploymentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ appId: Schema.String, deploymentId: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSelfApplicationsAppIdDeploymentsDeploymentIdInstances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ appId: Schema.String, deploymentId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfApplicationsAppIdEnv: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(ListEnvSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSelfApplicationsAppIdEnv: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ appId: Schema.String, name: Schema.String, value: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSelfApplicationsAppIdEnvEnvName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
  deleteSelfApplicationsAppIdEnvEnvName: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String, envName: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfApplicationsAppIdExposedEnv: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSelfApplicationsAppIdExposedEnv: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfApplicationsAppIdInstances: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(InstanceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSelfApplicationsAppIdInstances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ appId: Schema.String, commit: Schema.optionalKey(Schema.String) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSelfApplicationsAppIdInstances: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfApplicationsAppIdInstancesInstanceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ instanceId: Schema.String, appId: Schema.String })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfApplicationsAppIdTags: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSelfApplicationsAppIdTagsTag: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ appId: Schema.String, tag: Schema.String, body: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSelfApplicationsAppIdTagsTag: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String, tag: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfApplicationsAppIdVhosts: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(VhostSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfApplicationsAppIdVhostsFavourite: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })))
    .output(Schema.toStandardSchemaV1(VhostSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSelfApplicationsAppIdVhostsFavourite: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String, fqdn: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSelfApplicationsAppIdVhostsFavourite: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSelfApplicationsAppIdVhostsDomain: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ appId: Schema.String, domain: Schema.String, fqdn: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSelfApplicationsAppIdVhostsDomain: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String, domain: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSelfAvatar: t.procedure.input(Schema.toStandardSchemaV1(AvatarSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSelfChangePassword: t.procedure
    .output(Schema.toStandardSchemaV1(ChangePasswordSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfCliTokens: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ cli_token: Schema.optionalKey(Schema.String) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfConfirmationEmail: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfConsumers: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ConsumerSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSelfConsumers: t.procedure
    .input(Schema.toStandardSchemaV1(WannabeConsumerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfConsumersKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })))
    .output(Schema.toStandardSchemaV1(ConsumerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSelfConsumersKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
  deleteSelfConsumersKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfConsumersKeySecret: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })))
    .output(Schema.toStandardSchemaV1(SecretSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfConsumptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
  getSelfCredits: t.procedure.output(Schema.toStandardSchemaV1(CreditsSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfEmails: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSelfEmailsEmail: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.String, body: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSelfEmailsEmail: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfId: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfInstances: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(InstanceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfKeys: t.procedure.output(Schema.toStandardSchemaV1(Schema.Array(KeySchema))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSelfKeysKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, body: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSelfKeysKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSelfMfaKind: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ kind: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSelfMfaKind: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ kind: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSelfMfaKind: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ kind: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfMfaKindBackupcodes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ kind: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSelfMfaKindConfirmation: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ kind: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfPaymentInfo: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfPaymentsBillings: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSelfPaymentsBillings: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfPaymentsBillingsBid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ bid: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSelfPaymentsBillingsBid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ bid: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSelfPaymentsBillingsBid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ bid: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfPaymentsBillingsBidPdf: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ bid: Schema.String, token: Schema.optionalKey(Schema.String) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfPaymentsFullpricePrice: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ price: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfPaymentsMethods: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSelfPaymentsMethods: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfPaymentsMethodsDefault: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSelfPaymentsMethodsDefault: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteSelfPaymentsMethodsMId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ mId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfPaymentsMonthlyinvoice: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSelfPaymentsMonthlyinvoiceMaxcredit: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfPaymentsRecurring: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteSelfPaymentsRecurring: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfPaymentsTokensStripe: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfTokens: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(TokenSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSelfTokens: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteSelfTokensToken: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfValidateEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ validationKey: Schema.optionalKey(Schema.String) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
