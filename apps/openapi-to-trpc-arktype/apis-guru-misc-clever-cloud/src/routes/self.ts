import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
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
  getSelf: t.procedure.output(UserSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSelf: t.procedure.input(WannabeUserSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteSelf: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfAddons: t.procedure.output(type(AddonSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSelfAddons: t.procedure.input(WannabeAddonSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSelfAddonsPreorders: t.procedure.input(WannabeAddonSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfAddonsAddonId: t.procedure
    .input(type({ addonId: 'string' }))
    .output(AddonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSelfAddonsAddonId: t.procedure
    .input(
      type({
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
  deleteSelfAddonsAddonId: t.procedure.input(type({ addonId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfAddonsAddonIdApplications: t.procedure
    .input(type({ addonId: 'string' }))
    .output(type(ApplicationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfAddonsAddonIdEnv: t.procedure
    .input(type({ addonId: 'string' }))
    .output(type(ListEnvSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSelfAddonsAddonIdPlan: t.procedure
    .input(
      type({
        addonId: 'string',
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
  getSelfAddonsAddonIdSso: t.procedure
    .input(type({ addonId: 'string' }))
    .output(SsoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfAddonsAddonIdTags: t.procedure.input(type({ addonId: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSelfAddonsAddonIdTagsTag: t.procedure
    .input(type({ tag: 'string', addonId: 'string', body: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSelfAddonsAddonIdTagsTag: t.procedure
    .input(type({ tag: 'string', addonId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfApplications: t.procedure.output(type(ApplicationSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSelfApplications: t.procedure.input(WannabeApplicationSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfApplicationsAppId: t.procedure
    .input(type({ appId: 'string' }))
    .output(ApplicationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSelfApplicationsAppId: t.procedure
    .input(
      type({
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
  deleteSelfApplicationsAppId: t.procedure.input(type({ appId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfApplicationsAppIdAddons: t.procedure
    .input(type({ appId: 'string' }))
    .output(type(AddonSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSelfApplicationsAppIdAddons: t.procedure
    .input(type({ appId: 'string', body: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfApplicationsAppIdAddonsEnv: t.procedure
    .input(type({ appId: 'string' }))
    .output(type(EnvSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSelfApplicationsAppIdAddonsAddonId: t.procedure
    .input(type({ appId: 'string', addonId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSelfApplicationsAppIdBranch: t.procedure.input(type({ appId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfApplicationsAppIdBranches: t.procedure.input(type({ appId: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSelfApplicationsAppIdBuildflavor: t.procedure.input(type({ appId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfApplicationsAppIdDependencies: t.procedure
    .input(type({ appId: 'string' }))
    .output(type(ApplicationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfApplicationsAppIdDependenciesEnv: t.procedure
    .input(type({ appId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSelfApplicationsAppIdDependenciesDependencyId: t.procedure
    .input(
      type({
        dependencyId: 'string',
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
  deleteSelfApplicationsAppIdDependenciesDependencyId: t.procedure
    .input(type({ dependencyId: 'string', appId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfApplicationsAppIdDependents: t.procedure
    .input(type({ appId: 'string' }))
    .output(type(ApplicationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfApplicationsAppIdDeployments: t.procedure
    .input(type({ appId: 'string', 'limit?': 'string', 'offset?': 'string', 'action?': 'string' }))
    .output(type(DeploymentSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfApplicationsAppIdDeploymentsDeploymentId: t.procedure
    .input(type({ appId: 'string', deploymentId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSelfApplicationsAppIdDeploymentsDeploymentIdInstances: t.procedure
    .input(type({ appId: 'string', deploymentId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfApplicationsAppIdEnv: t.procedure
    .input(type({ appId: 'string' }))
    .output(type(ListEnvSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSelfApplicationsAppIdEnv: t.procedure
    .input(type({ appId: 'string', name: 'string', value: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSelfApplicationsAppIdEnvEnvName: t.procedure
    .input(type({ appId: 'string', envName: 'string', name: 'string', value: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSelfApplicationsAppIdEnvEnvName: t.procedure
    .input(type({ appId: 'string', envName: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfApplicationsAppIdExposedEnv: t.procedure.input(type({ appId: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSelfApplicationsAppIdExposedEnv: t.procedure.input(type({ appId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfApplicationsAppIdInstances: t.procedure
    .input(type({ appId: 'string' }))
    .output(type(InstanceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSelfApplicationsAppIdInstances: t.procedure
    .input(type({ appId: 'string', 'commit?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSelfApplicationsAppIdInstances: t.procedure
    .input(type({ appId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfApplicationsAppIdInstancesInstanceId: t.procedure
    .input(type({ instanceId: 'string', appId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfApplicationsAppIdTags: t.procedure.input(type({ appId: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSelfApplicationsAppIdTagsTag: t.procedure
    .input(type({ appId: 'string', tag: 'string', body: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSelfApplicationsAppIdTagsTag: t.procedure
    .input(type({ appId: 'string', tag: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfApplicationsAppIdVhosts: t.procedure
    .input(type({ appId: 'string' }))
    .output(type(VhostSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfApplicationsAppIdVhostsFavourite: t.procedure
    .input(type({ appId: 'string' }))
    .output(VhostSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSelfApplicationsAppIdVhostsFavourite: t.procedure
    .input(type({ appId: 'string', fqdn: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSelfApplicationsAppIdVhostsFavourite: t.procedure
    .input(type({ appId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSelfApplicationsAppIdVhostsDomain: t.procedure
    .input(type({ appId: 'string', domain: 'string', fqdn: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSelfApplicationsAppIdVhostsDomain: t.procedure
    .input(type({ appId: 'string', domain: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSelfAvatar: t.procedure.input(AvatarSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSelfChangePassword: t.procedure.output(ChangePasswordSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfCliTokens: t.procedure.input(type({ 'cli_token?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfConfirmationEmail: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfConsumers: t.procedure.output(type(ConsumerSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSelfConsumers: t.procedure.input(WannabeConsumerSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfConsumersKey: t.procedure
    .input(type({ key: 'string' }))
    .output(ConsumerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSelfConsumersKey: t.procedure
    .input(
      type({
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
  deleteSelfConsumersKey: t.procedure.input(type({ key: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfConsumersKeySecret: t.procedure
    .input(type({ key: 'string' }))
    .output(SecretSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfConsumptions: t.procedure
    .input(type({ 'appId?': 'string', 'from?': 'string', 'to?': 'string' }))
    .output(ConsoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfCredits: t.procedure.output(CreditsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfEmails: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSelfEmailsEmail: t.procedure.input(type({ email: 'string', body: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteSelfEmailsEmail: t.procedure.input(type({ email: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfId: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfInstances: t.procedure.output(type(InstanceSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfKeys: t.procedure.output(type(KeySchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSelfKeysKey: t.procedure.input(type({ key: 'string', body: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteSelfKeysKey: t.procedure.input(type({ key: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSelfMfaKind: t.procedure.input(type({ kind: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSelfMfaKind: t.procedure.input(type({ kind: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteSelfMfaKind: t.procedure.input(type({ kind: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfMfaKindBackupcodes: t.procedure.input(type({ kind: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSelfMfaKindConfirmation: t.procedure.input(type({ kind: 'string' })).mutation(() => {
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
  getSelfPaymentsBillingsBid: t.procedure.input(type({ bid: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSelfPaymentsBillingsBid: t.procedure.input(type({ bid: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteSelfPaymentsBillingsBid: t.procedure.input(type({ bid: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfPaymentsBillingsBidPdf: t.procedure
    .input(type({ bid: 'string', 'token?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfPaymentsFullpricePrice: t.procedure.input(type({ price: 'string' })).query(() => {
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
  deleteSelfPaymentsMethodsMId: t.procedure.input(type({ mId: 'string' })).mutation(() => {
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
  getSelfTokens: t.procedure.output(type(TokenSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteSelfTokens: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteSelfTokensToken: t.procedure.input(type({ token: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfValidateEmail: t.procedure.input(type({ 'validationKey?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
