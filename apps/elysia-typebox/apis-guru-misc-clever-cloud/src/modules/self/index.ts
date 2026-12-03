import { Elysia, t } from 'elysia'
import {
  AddonSchema,
  ApplicationSchema,
  AvatarSchema,
  BodySchema,
  ChangePasswordSchema,
  ConsoSchema,
  ConsumerSchema,
  ConsumerRightsSchema,
  CreditsSchema,
  DeploymentSchema,
  EnvSchema,
  FeatureSchema,
  FlavorSchema,
  InstanceSchema,
  KeySchema,
  ListEnvSchema,
  MapSchema,
  PaymentDataSchema,
  PlanSchema,
  ProviderSchema,
  RightsSchema,
  SecretSchema,
  SsoSchema,
  TokenSchema,
  URLSchema,
  UserSchema,
  VariantSchema,
  VhostSchema,
  WannabeAddonSchema,
  WannabeApplicationSchema,
  WannabeConsumerSchema,
  WannabeEnvSchema,
  WannabeOauthAppSchema,
  WannabePlanSchema,
  WannabePlanFeatureSchema,
  WannabeUserSchema,
} from '../../components/schemas'
import { SelfModel } from './model'

export const self = new Elysia()
  .model({
    Addon: AddonSchema,
    Application: ApplicationSchema,
    Avatar: AvatarSchema,
    Body: BodySchema,
    ChangePassword: ChangePasswordSchema,
    Conso: ConsoSchema,
    Consumer: ConsumerSchema,
    ConsumerRights: ConsumerRightsSchema,
    Credits: CreditsSchema,
    Deployment: DeploymentSchema,
    Env: EnvSchema,
    Feature: FeatureSchema,
    Flavor: FlavorSchema,
    Instance: InstanceSchema,
    Key: KeySchema,
    ListEnv: ListEnvSchema,
    Map: MapSchema,
    PaymentData: PaymentDataSchema,
    Plan: PlanSchema,
    Provider: ProviderSchema,
    Rights: RightsSchema,
    Secret: SecretSchema,
    Sso: SsoSchema,
    Token: TokenSchema,
    URL: URLSchema,
    User: UserSchema,
    Variant: VariantSchema,
    Vhost: VhostSchema,
    WannabeAddon: WannabeAddonSchema,
    WannabeApplication: WannabeApplicationSchema,
    WannabeConsumer: WannabeConsumerSchema,
    WannabeEnv: WannabeEnvSchema,
    WannabeOauthApp: WannabeOauthAppSchema,
    WannabePlan: WannabePlanSchema,
    WannabePlanFeature: WannabePlanFeatureSchema,
    WannabeUser: WannabeUserSchema,
  })
  .get('/self', () => { throw new Error('Not implemented') }, {
    response: { 200: 'User' },
    detail: {
      tags: ['all', 'self'],
      description: 'Get information about yourself',
      operationId: 'getSelf',
    },
  })
  .put('/self', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WannabeUser',
    response: { 200: t.Void() },
    detail: { tags: ['all', 'self'], operationId: 'putSelf' },
  })
  .delete('/self', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['all', 'self'], operationId: 'deleteSelf' },
  })
  .get('/self/addons', () => { throw new Error('Not implemented') }, {
    response: { 200: SelfModel.getSelfAddonsResponse200 },
    detail: {
      tags: ['all', 'addons', 'self'],
      summary: 'Addon',
      description: 'Get all the addons',
      operationId: 'getSelfAddons',
    },
  })
  .post('/self/addons', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WannabeAddon',
    response: { 200: t.Void() },
    detail: { tags: ['all', 'addons', 'self'], operationId: 'postSelfAddons' },
  })
  .post('/self/addons/preorders', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WannabeAddon',
    response: { 200: t.Void() },
    detail: { tags: ['all', 'addons', 'self'], operationId: 'postSelfAddonsPreorders' },
  })
  .get('/self/addons/:addonId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SelfModel.getSelfAddonsAddonIdParams,
    response: { 200: 'Addon' },
    detail: {
      tags: ['all', 'addons', 'self'],
      summary: 'Specific addon',
      description: 'Get a specific addon',
      operationId: 'getSelfAddonsAddonId',
    },
  })
  .put('/self/addons/:addonId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SelfModel.putSelfAddonsAddonIdParams,
    body: 'WannabeAddon',
    response: { 200: t.Void() },
    detail: { tags: ['all', 'addons', 'self'], operationId: 'putSelfAddonsAddonId' },
  })
  .delete('/self/addons/:addonId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SelfModel.deleteSelfAddonsAddonIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['all', 'addons', 'self'], operationId: 'deleteSelfAddonsAddonId' },
  })
  .get('/self/addons/:addonId/applications', ({ params }) => { throw new Error('Not implemented') }, {
    params: SelfModel.getSelfAddonsAddonIdApplicationsParams,
    response: { 200: SelfModel.getSelfAddonsAddonIdApplicationsResponse200 },
    detail: {
      tags: ['all', 'addons', 'applications', 'self'],
      operationId: 'getSelfAddonsAddonIdApplications',
    },
  })
  .get('/self/addons/:addonId/env', ({ params }) => { throw new Error('Not implemented') }, {
    params: SelfModel.getSelfAddonsAddonIdEnvParams,
    response: { 200: SelfModel.getSelfAddonsAddonIdEnvResponse200 },
    detail: { tags: ['all', 'addons', 'self'], operationId: 'getSelfAddonsAddonIdEnv' },
  })
  .put('/self/addons/:addonId/plan', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SelfModel.putSelfAddonsAddonIdPlanParams,
    body: 'WannabePlan',
    response: { 200: t.Void() },
    detail: { tags: ['all', 'addons', 'self'], operationId: 'putSelfAddonsAddonIdPlan' },
  })
  .get('/self/addons/:addonId/sso', ({ params }) => { throw new Error('Not implemented') }, {
    params: SelfModel.getSelfAddonsAddonIdSsoParams,
    response: { 200: 'Sso' },
    detail: { tags: ['all', 'addons', 'self'], operationId: 'getSelfAddonsAddonIdSso' },
  })
  .get('/self/addons/:addonId/tags', ({ params }) => { throw new Error('Not implemented') }, {
    params: SelfModel.getSelfAddonsAddonIdTagsParams,
    response: { 200: t.Void() },
    detail: { tags: ['all', 'addons', 'self'], operationId: 'getSelfAddonsAddonIdTags' },
  })
  .put('/self/addons/:addonId/tags/:tag', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SelfModel.putSelfAddonsAddonIdTagsTagParams,
    body: 'Body',
    response: { 200: t.Void() },
    detail: { tags: ['all', 'addons', 'self'], operationId: 'putSelfAddonsAddonIdTagsTag' },
  })
  .delete('/self/addons/:addonId/tags/:tag', ({ params }) => { throw new Error('Not implemented') }, {
    params: SelfModel.deleteSelfAddonsAddonIdTagsTagParams,
    response: { 200: t.Void() },
    detail: { tags: ['all', 'addons', 'self'], operationId: 'deleteSelfAddonsAddonIdTagsTag' },
  })
  .get('/self/applications', () => { throw new Error('Not implemented') }, {
    response: { 200: SelfModel.getSelfApplicationsResponse200 },
    detail: { tags: ['all', 'applications', 'self'], operationId: 'getSelfApplications' },
  })
  .post('/self/applications', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WannabeApplication',
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'applications', 'self'],
      description:
        'Creates an application. If you want to create a Github app, you need to replace the oauthApp field with what you will find here: https://github.com/CleverCloud/doc.clever-cloud.com/issues/179',
      operationId: 'postSelfApplications',
    },
  })
  .get('/self/applications/:appId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SelfModel.getSelfApplicationsAppIdParams,
    response: { 200: 'Application' },
    detail: { tags: ['all', 'applications', 'self'], operationId: 'getSelfApplicationsAppId' },
  })
  .put('/self/applications/:appId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SelfModel.putSelfApplicationsAppIdParams,
    body: 'WannabeApplication',
    response: { 200: t.Void() },
    detail: { tags: ['all', 'applications', 'self'], operationId: 'putSelfApplicationsAppId' },
  })
  .delete('/self/applications/:appId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SelfModel.deleteSelfApplicationsAppIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['all', 'applications', 'self'], operationId: 'deleteSelfApplicationsAppId' },
  })
  .get('/self/applications/:appId/addons', ({ params }) => { throw new Error('Not implemented') }, {
    params: SelfModel.getSelfApplicationsAppIdAddonsParams,
    response: { 200: SelfModel.getSelfApplicationsAppIdAddonsResponse200 },
    detail: {
      tags: ['all', 'addons', 'applications', 'self'],
      operationId: 'getSelfApplicationsAppIdAddons',
    },
  })
  .post('/self/applications/:appId/addons', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SelfModel.postSelfApplicationsAppIdAddonsParams,
    body: 'Body',
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'addons', 'applications', 'self'],
      operationId: 'postSelfApplicationsAppIdAddons',
    },
  })
  .get('/self/applications/:appId/addons/env', ({ params }) => { throw new Error('Not implemented') }, {
    params: SelfModel.getSelfApplicationsAppIdAddonsEnvParams,
    response: { 200: SelfModel.getSelfApplicationsAppIdAddonsEnvResponse200 },
    detail: {
      tags: ['all', 'addons', 'applications', 'self'],
      operationId: 'getSelfApplicationsAppIdAddonsEnv',
    },
  })
  .delete('/self/applications/:appId/addons/:addonId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SelfModel.deleteSelfApplicationsAppIdAddonsAddonIdParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'addons', 'applications', 'self'],
      operationId: 'deleteSelfApplicationsAppIdAddonsAddonId',
    },
  })
  .put('/self/applications/:appId/branch', ({ params }) => { throw new Error('Not implemented') }, {
    params: SelfModel.putSelfApplicationsByAppIdBranchParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'applications', 'self'],
      operationId: 'putSelfApplicationsByAppIdBranch',
    },
  })
  .get('/self/applications/:appId/branches', ({ params }) => { throw new Error('Not implemented') }, {
    params: SelfModel.getSelfApplicationsByAppIdBranchesParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'applications', 'self'],
      operationId: 'getSelfApplicationsByAppIdBranches',
    },
  })
  .put('/self/applications/:appId/buildflavor', ({ params }) => { throw new Error('Not implemented') }, {
    params: SelfModel.putSelfApplicationsByAppIdBuildflavorParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'applications', 'self'],
      operationId: 'putSelfApplicationsByAppIdBuildflavor',
    },
  })
  .get('/self/applications/:appId/dependencies', ({ params }) => { throw new Error('Not implemented') }, {
    params: SelfModel.getSelfApplicationsAppIdDependenciesParams,
    response: { 200: SelfModel.getSelfApplicationsAppIdDependenciesResponse200 },
    detail: {
      tags: ['all', 'applications', 'self'],
      operationId: 'getSelfApplicationsAppIdDependencies',
    },
  })
  .get('/self/applications/:appId/dependencies/env', ({ params }) => { throw new Error('Not implemented') }, {
    params: SelfModel.getSelfApplicationsByAppIdDependenciesEnvParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'applications', 'self'],
      operationId: 'getSelfApplicationsByAppIdDependenciesEnv',
    },
  })
  .put('/self/applications/:appId/dependencies/:dependencyId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SelfModel.getSelfApplicationsAppIdDependenciesDependencyIdParams,
    body: 'WannabeApplication',
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'applications', 'self'],
      operationId: 'getSelfApplicationsAppIdDependenciesDependencyId',
    },
  })
  .delete('/self/applications/:appId/dependencies/:dependencyId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SelfModel.deleteSelfApplicationsAppIdDependenciesDependencyIdParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'applications', 'self'],
      operationId: 'deleteSelfApplicationsAppIdDependenciesDependencyId',
    },
  })
  .get('/self/applications/:appId/dependents', ({ params }) => { throw new Error('Not implemented') }, {
    params: SelfModel.getSelfApplicationsAppIdDependentsParams,
    response: { 200: SelfModel.getSelfApplicationsAppIdDependentsResponse200 },
    detail: {
      tags: ['all', 'applications', 'self'],
      operationId: 'getSelfApplicationsAppIdDependents',
    },
  })
  .get('/self/applications/:appId/deployments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SelfModel.getSelfApplicationsAppIdDeploymentsParams,
    query: SelfModel.getSelfApplicationsAppIdDeploymentsQuery,
    response: { 200: SelfModel.getSelfApplicationsAppIdDeploymentsResponse200 },
    detail: {
      tags: ['all', 'applications', 'self'],
      operationId: 'getSelfApplicationsAppIdDeployments',
    },
  })
  .get('/self/applications/:appId/deployments/:deploymentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SelfModel.getSelfApplicationsByAppIdDeploymentsByDeploymentIdParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'applications', 'self'],
      operationId: 'getSelfApplicationsByAppIdDeploymentsByDeploymentId',
    },
  })
  .delete('/self/applications/:appId/deployments/:deploymentId/instances', ({ params }) => { throw new Error('Not implemented') }, {
    params: SelfModel.deleteSelfApplicationsAppIdDeploymentsDeploymentIdInstancesParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'applications', 'self'],
      operationId: 'deleteSelfApplicationsAppIdDeploymentsDeploymentIdInstances',
    },
  })
  .get('/self/applications/:appId/env', ({ params }) => { throw new Error('Not implemented') }, {
    params: SelfModel.getSelfApplicationsAppIdEnvParams,
    response: { 200: SelfModel.getSelfApplicationsAppIdEnvResponse200 },
    detail: { tags: ['all', 'applications', 'self'], operationId: 'getSelfApplicationsAppIdEnv' },
  })
  .put('/self/applications/:appId/env', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SelfModel.putSelfApplicationsAppIdEnvParams,
    body: 'WannabeEnv',
    response: { 200: t.Void() },
    detail: { tags: ['all', 'applications', 'self'], operationId: 'putSelfApplicationsAppIdEnv' },
  })
  .put('/self/applications/:appId/env/:envName', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SelfModel.putSelfApplicationsAppIdEnvEnvNameParams,
    body: 'WannabeEnv',
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'applications', 'self'],
      operationId: 'putSelfApplicationsAppIdEnvEnvName',
    },
  })
  .delete('/self/applications/:appId/env/:envName', ({ params }) => { throw new Error('Not implemented') }, {
    params: SelfModel.deleteSelfApplicationsAppIdEnvEnvNameParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'applications', 'self'],
      operationId: 'deleteSelfApplicationsAppIdEnvEnvName',
    },
  })
  .get('/self/applications/:appId/exposed_env', ({ params }) => { throw new Error('Not implemented') }, {
    params: SelfModel.getSelfApplicationsByAppIdExposed_envParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'applications', 'self'],
      operationId: 'getSelfApplicationsByAppIdExposed_env',
    },
  })
  .put('/self/applications/:appId/exposed_env', ({ params }) => { throw new Error('Not implemented') }, {
    params: SelfModel.putSelfApplicationsByAppIdExposed_envParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'applications', 'self'],
      operationId: 'putSelfApplicationsByAppIdExposed_env',
    },
  })
  .get('/self/applications/:appId/instances', ({ params }) => { throw new Error('Not implemented') }, {
    params: SelfModel.getSelfApplicationsAppIdInstancesParams,
    response: { 200: SelfModel.getSelfApplicationsAppIdInstancesResponse200 },
    detail: {
      tags: ['all', 'applications', 'self'],
      operationId: 'getSelfApplicationsAppIdInstances',
    },
  })
  .post('/self/applications/:appId/instances', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SelfModel.postSelfApplicationsAppIdInstancesParams,
    query: SelfModel.postSelfApplicationsAppIdInstancesQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'applications', 'self'],
      operationId: 'postSelfApplicationsAppIdInstances',
    },
  })
  .delete('/self/applications/:appId/instances', ({ params }) => { throw new Error('Not implemented') }, {
    params: SelfModel.deleteSelfApplicationsAppIdInstancesParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'applications', 'self'],
      operationId: 'deleteSelfApplicationsAppIdInstances',
    },
  })
  .get('/self/applications/:appId/instances/:instanceId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SelfModel.getSelfApplicationsByAppIdInstancesByInstanceIdParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'applications', 'self'],
      operationId: 'getSelfApplicationsByAppIdInstancesByInstanceId',
    },
  })
  .get('/self/applications/:appId/tags', ({ params }) => { throw new Error('Not implemented') }, {
    params: SelfModel.getSelfApplicationsAppIdTagsParams,
    response: { 200: t.Void() },
    detail: { tags: ['all', 'applications', 'self'], operationId: 'getSelfApplicationsAppIdTags' },
  })
  .put('/self/applications/:appId/tags/:tag', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SelfModel.putSelfApplicationsAppIdTagsTagParams,
    body: 'Body',
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'applications', 'self'],
      operationId: 'putSelfApplicationsAppIdTagsTag',
    },
  })
  .delete('/self/applications/:appId/tags/:tag', ({ params }) => { throw new Error('Not implemented') }, {
    params: SelfModel.deleteSelfApplicationsAppIdTagsTagParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'applications', 'self'],
      operationId: 'deleteSelfApplicationsAppIdTagsTag',
    },
  })
  .get('/self/applications/:appId/vhosts', ({ params }) => { throw new Error('Not implemented') }, {
    params: SelfModel.getSelfApplicationsAppIdVhostsParams,
    response: { 200: SelfModel.getSelfApplicationsAppIdVhostsResponse200 },
    detail: {
      tags: ['all', 'applications', 'self'],
      operationId: 'getSelfApplicationsAppIdVhosts',
    },
  })
  .get('/self/applications/:appId/vhosts/favourite', ({ params }) => { throw new Error('Not implemented') }, {
    params: SelfModel.getSelfApplicationsAppIdVhostsFavouriteParams,
    response: { 200: 'Vhost' },
    detail: {
      tags: ['all', 'applications', 'self'],
      operationId: 'getSelfApplicationsAppIdVhostsFavourite',
    },
  })
  .put('/self/applications/:appId/vhosts/favourite', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SelfModel.putSelfApplicationsAppIdVhostsFavouriteParams,
    body: 'Vhost',
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'applications', 'self'],
      operationId: 'putSelfApplicationsAppIdVhostsFavourite',
    },
  })
  .delete('/self/applications/:appId/vhosts/favourite', ({ params }) => { throw new Error('Not implemented') }, {
    params: SelfModel.deleteSelfApplicationsAppIdVhostsFavouriteParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'applications', 'self'],
      operationId: 'deleteSelfApplicationsAppIdVhostsFavourite',
    },
  })
  .put('/self/applications/:appId/vhosts/:domain', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SelfModel.putSelfApplicationsAppIdVhostsDomainParams,
    body: 'Vhost',
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'applications', 'self'],
      operationId: 'putSelfApplicationsAppIdVhostsDomain',
    },
  })
  .delete('/self/applications/:appId/vhosts/:domain', ({ params }) => { throw new Error('Not implemented') }, {
    params: SelfModel.deleteSelfApplicationsAppIdVhostsDomainParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'applications', 'self'],
      operationId: 'deleteSelfApplicationsAppIdVhostsDomain',
    },
  })
  .put('/self/avatar', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Avatar',
    response: { 200: t.Void() },
    detail: { tags: ['all', 'self'], operationId: 'putSelfAvatar' },
  })
  .put('/self/change_password', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ChangePassword' },
    detail: { tags: ['all', 'self'], operationId: 'putSelfChangePassword' },
  })
  .get('/self/cli_tokens', ({ query }) => { throw new Error('Not implemented') }, {
    query: SelfModel.getSelfCli_tokensQuery,
    response: { 200: t.Void() },
    detail: { tags: ['all', 'self'], operationId: 'getSelfCli_tokens' },
  })
  .get('/self/confirmation_email', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['all', 'self'], operationId: 'getSelfConfirmationEmail' },
  })
  .get('/self/consumers', () => { throw new Error('Not implemented') }, {
    response: { 200: SelfModel.getSelfConsumersResponse200 },
    detail: { tags: ['all', 'self'], operationId: 'getSelfConsumers' },
  })
  .post('/self/consumers', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WannabeConsumer',
    response: { 200: t.Void() },
    detail: { tags: ['all', 'self'], operationId: 'postSelfConsumers' },
  })
  .get('/self/consumers/:key', ({ params }) => { throw new Error('Not implemented') }, {
    params: SelfModel.getSelfConsumersKeyParams,
    response: { 200: 'Consumer' },
    detail: { tags: ['all', 'self'], operationId: 'getSelfConsumersKey' },
  })
  .put('/self/consumers/:key', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SelfModel.putSelfConsumersKeyParams,
    body: 'WannabeConsumer',
    response: { 200: t.Void() },
    detail: { tags: ['all', 'self'], operationId: 'putSelfConsumersKey' },
  })
  .delete('/self/consumers/:key', ({ params }) => { throw new Error('Not implemented') }, {
    params: SelfModel.deleteSelfConsumersKeyParams,
    response: { 200: t.Void() },
    detail: { tags: ['all', 'self'], operationId: 'deleteSelfConsumersKey' },
  })
  .get('/self/consumers/:key/secret', ({ params }) => { throw new Error('Not implemented') }, {
    params: SelfModel.getSelfConsumersKeySecretParams,
    response: { 200: 'Secret' },
    detail: { tags: ['all', 'self'], operationId: 'getSelfConsumersKeySecret' },
  })
  .get('/self/consumptions', ({ query }) => { throw new Error('Not implemented') }, {
    query: SelfModel.getSelfConsumptionsQuery,
    response: { 200: 'Conso' },
    detail: { tags: ['all', 'self'], operationId: 'getSelfConsumptions' },
  })
  .get('/self/credits', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Credits' },
    detail: { tags: ['all', 'self'], operationId: 'getSelfCredits' },
  })
  .get('/self/emails', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['all', 'self'], operationId: 'getSelfEmails' },
  })
  .put('/self/emails/:email', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SelfModel.putSelfEmailsEmailParams,
    body: 'Body',
    response: { 200: t.Void() },
    detail: { tags: ['all', 'self'], operationId: 'putSelfEmailsEmail' },
  })
  .delete('/self/emails/:email', ({ params }) => { throw new Error('Not implemented') }, {
    params: SelfModel.deleteSelfEmailsEmailParams,
    response: { 200: t.Void() },
    detail: { tags: ['all', 'self'], operationId: 'deleteSelfEmailsEmail' },
  })
  .get('/self/id', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['all', 'self'], operationId: 'getSelfId' },
  })
  .get('/self/instances', () => { throw new Error('Not implemented') }, {
    response: { 200: SelfModel.getSelfInstancesResponse200 },
    detail: { tags: ['all', 'self'], operationId: 'getSelfInstances' },
  })
  .get('/self/keys', () => { throw new Error('Not implemented') }, {
    response: { 200: SelfModel.getSelfKeysResponse200 },
    detail: { tags: ['all', 'self'], operationId: 'getSelfKeys' },
  })
  .put('/self/keys/:key', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SelfModel.putSelfKeysKeyParams,
    body: 'Body',
    response: { 200: t.Void() },
    detail: { tags: ['all', 'self'], operationId: 'putSelfKeysKey' },
  })
  .delete('/self/keys/:key', ({ params }) => { throw new Error('Not implemented') }, {
    params: SelfModel.deleteSelfKeysKeyParams,
    response: { 200: t.Void() },
    detail: { tags: ['all', 'self'], operationId: 'deleteSelfKeysKey' },
  })
  .put('/self/mfa/:kind', ({ params }) => { throw new Error('Not implemented') }, {
    params: SelfModel.putSelfMfaByKindParams,
    response: { 200: t.Void() },
    detail: { tags: ['all', 'self'], operationId: 'putSelfMfaByKind' },
  })
  .post('/self/mfa/:kind', ({ params }) => { throw new Error('Not implemented') }, {
    params: SelfModel.postSelfMfaByKindParams,
    response: { 200: t.Void() },
    detail: { tags: ['all', 'self'], operationId: 'postSelfMfaByKind' },
  })
  .delete('/self/mfa/:kind', ({ params }) => { throw new Error('Not implemented') }, {
    params: SelfModel.deleteSelfMfaByKindParams,
    response: { 200: t.Void() },
    detail: { tags: ['all', 'self'], operationId: 'deleteSelfMfaByKind' },
  })
  .get('/self/mfa/:kind/backupcodes', ({ params }) => { throw new Error('Not implemented') }, {
    params: SelfModel.getSelfMfaByKindBackupcodesParams,
    response: { 200: t.Void() },
    detail: { tags: ['all', 'self'], operationId: 'getSelfMfaByKindBackupcodes' },
  })
  .post('/self/mfa/:kind/confirmation', ({ params }) => { throw new Error('Not implemented') }, {
    params: SelfModel.postSelfMfaByKindConfirmationParams,
    response: { 200: t.Void() },
    detail: { tags: ['all', 'self'], operationId: 'postSelfMfaByKindConfirmation' },
  })
  .get('/self/payment-info', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['all', 'self'], operationId: 'getSelfPaymentInfo' },
  })
  .get('/self/payments/billings', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['all', 'payments', 'self'], operationId: 'getSelfPaymentsBillings' },
  })
  .post('/self/payments/billings', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['all', 'payments', 'self'], operationId: 'postSelfPaymentsBillings' },
  })
  .get('/self/payments/billings/:bid', ({ params }) => { throw new Error('Not implemented') }, {
    params: SelfModel.getSelfPaymentsBillingsBidParams,
    response: { 200: t.Void() },
    detail: { tags: ['all', 'payments', 'self'], operationId: 'getSelfPaymentsBillingsBid' },
  })
  .put('/self/payments/billings/:bid', ({ params }) => { throw new Error('Not implemented') }, {
    params: SelfModel.putSelfPaymentsBillingsBidParams,
    response: { 200: t.Void() },
    detail: { tags: ['all', 'payments', 'self'], operationId: 'putSelfPaymentsBillingsBid' },
  })
  .delete('/self/payments/billings/:bid', ({ params }) => { throw new Error('Not implemented') }, {
    params: SelfModel.deleteSelfPaymentsBillingsBidParams,
    response: { 200: t.Void() },
    detail: { tags: ['all', 'payments', 'self'], operationId: 'deleteSelfPaymentsBillingsBid' },
  })
  .get('/self/payments/fullprice/:price', ({ params }) => { throw new Error('Not implemented') }, {
    params: SelfModel.getSelfPaymentsFullpricePriceParams,
    response: { 200: t.Void() },
    detail: { tags: ['all', 'payments', 'self'], operationId: 'getSelfPaymentsFullpricePrice' },
  })
  .get('/self/payments/methods', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['all', 'payments', 'self'], operationId: 'getSelfPaymentsMethods' },
  })
  .post('/self/payments/methods', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['all', 'payments', 'self'], operationId: 'postSelfPaymentsMethods' },
  })
  .get('/self/payments/methods/default', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['all', 'payments', 'self'], operationId: 'getSelfPaymentsMethodsDefault' },
  })
  .put('/self/payments/methods/default', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['all', 'payments', 'self'], operationId: 'putSelfPaymentsMethodsDefault' },
  })
  .delete('/self/payments/methods/:mId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SelfModel.deleteSelfPaymentsMethodsMIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['all', 'payments', 'self'], operationId: 'deleteSelfPaymentsMethodsMId' },
  })
  .get('/self/payments/monthlyinvoice', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['all', 'payments', 'self'], operationId: 'getSelfPaymentsMonthlyinvoice' },
  })
  .put('/self/payments/monthlyinvoice/maxcredit', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'payments', 'self'],
      operationId: 'putSelfPaymentsMonthlyinvoiceMaxcredit',
    },
  })
  .get('/self/payments/recurring', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['all', 'payments', 'self'], operationId: 'getSelfPaymentsRecurring' },
  })
  .delete('/self/payments/recurring', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['all', 'payments', 'self'], operationId: 'deleteSelfPaymentsRecurring' },
  })
  .get('/self/payments/tokens/stripe', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['all', 'payments', 'self'], operationId: 'getSelfPaymentsTokensStripe' },
  })
  .get('/self/tokens', () => { throw new Error('Not implemented') }, {
    response: { 200: SelfModel.getSelfTokensResponse200 },
    detail: { tags: ['all', 'self'], operationId: 'getSelfTokens' },
  })
  .delete('/self/tokens', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['all', 'self'], operationId: 'deleteSelfTokens' },
  })
  .delete('/self/tokens/:token', ({ params }) => { throw new Error('Not implemented') }, {
    params: SelfModel.deleteSelfTokensTokenParams,
    response: { 200: t.Void() },
    detail: { tags: ['all', 'self'], operationId: 'deleteSelfTokensToken' },
  })
  .get('/self/validate_email', ({ query }) => { throw new Error('Not implemented') }, {
    query: SelfModel.getSelfValidateEmailQuery,
    response: { 200: t.Void() },
    detail: { tags: ['all', 'self'], operationId: 'getSelfValidateEmail' },
  })
