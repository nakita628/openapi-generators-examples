import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AddonSchema,
  ApplicationSchema,
  AvatarSchema,
  BodySchema,
  ChangePasswordSchema,
  ConsoSchema,
  ConsumerSchema,
  CreditsSchema,
  DeploymentSchema,
  EnvSchema,
  InstanceSchema,
  KeySchema,
  LinkedAppEnvSchema,
  ListEnvSchema,
  SecretSchema,
  SsoSchema,
  TokenSchema,
  UserSchema,
  VhostSchema,
  WannabeAddonSchema,
  WannabeApplicationSchema,
  WannabeConsumerSchema,
  WannabeEnvSchema,
  WannabePlanSchema,
  WannabeUserSchema,
} from '../components'

export const selfHandler = new Hono()
  .get(
    '/self',
    describeRoute({
      description: 'Get information about yourself',
      operationId: 'getSelf',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserSchema) } },
          description: 'getUser',
        },
      },
      summary: '',
      tags: ['all', 'self'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self',
    describeRoute({
      operationId: 'putSelf',
      responses: { '200': { description: 'editUser' } },
      tags: ['all', 'self'],
    }),
    validator('json', WannabeUserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self',
    describeRoute({
      operationId: 'deleteSelf',
      responses: { '200': { description: 'deleteUser' } },
      tags: ['all', 'self'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/addons',
    describeRoute({
      description: 'Get all the addons',
      operationId: 'getSelfAddons',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(AddonSchema)) } },
          description: 'getAddons',
        },
      },
      summary: 'Addon',
      tags: ['all', 'addons', 'self'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/self/addons',
    describeRoute({
      operationId: 'postSelfAddons',
      responses: { '200': { description: 'provisionAddon' } },
      tags: ['all', 'addons', 'self'],
    }),
    validator('json', WannabeAddonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/self/addons/preorders',
    describeRoute({
      responses: { '200': { description: 'Status 200' } },
      tags: ['all', 'addons', 'self'],
    }),
    validator('json', WannabeAddonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/addons/:addonId',
    describeRoute({
      description: 'Get a specific addon',
      operationId: 'getSelfAddonsAddonId',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AddonSchema) } },
          description: 'getAddon',
        },
      },
      summary: 'Specific addon',
      tags: ['all', 'addons', 'self'],
    }),
    validator('param', z.object({ addonId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/addons/:addonId',
    describeRoute({
      operationId: 'putSelfAddonsAddonId',
      responses: { '200': { description: 'Update addon informations' } },
      tags: ['all', 'addons', 'self'],
    }),
    validator('param', z.object({ addonId: z.string() })),
    validator('json', WannabeAddonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/addons/:addonId',
    describeRoute({
      operationId: 'deleteSelfAddonsAddonId',
      responses: { '200': { description: 'deprovisionAddon' } },
      tags: ['all', 'addons', 'self'],
    }),
    validator('param', z.object({ addonId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/addons/:addonId/applications',
    describeRoute({
      operationId: 'getSelfAddonsAddonIdApplications',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(ApplicationSchema)) } },
          description: 'getApplicationsLinkedToAddon',
        },
      },
      tags: ['all', 'addons', 'applications', 'self'],
    }),
    validator('param', z.object({ addonId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/addons/:addonId/env',
    describeRoute({
      operationId: 'getSelfAddonsAddonIdEnv',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(ListEnvSchema)) } },
          description: 'getAddonEnv',
        },
      },
      tags: ['all', 'addons', 'self'],
    }),
    validator('param', z.object({ addonId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/addons/:addonId/plan',
    describeRoute({
      operationId: 'putSelfAddonsAddonIdPlan',
      responses: { '200': { description: 'Update plan of an add-on.' } },
      tags: ['all', 'addons', 'self'],
    }),
    validator('param', z.object({ addonId: z.string() })),
    validator('json', WannabePlanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/addons/:addonId/sso',
    describeRoute({
      operationId: 'getSelfAddonsAddonIdSso',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SsoSchema) } },
          description: 'getSSOData',
        },
      },
      tags: ['all', 'addons', 'self'],
    }),
    validator('param', z.object({ addonId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/addons/:addonId/tags',
    describeRoute({
      operationId: 'getSelfAddonsAddonIdTags',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.array(z.string())) } },
          description: 'getAddonTags',
        },
      },
      tags: ['all', 'addons', 'self'],
    }),
    validator('param', z.object({ addonId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/addons/:addonId/tags/:tag',
    describeRoute({
      operationId: 'putSelfAddonsAddonIdTagsTag',
      responses: { '200': { description: 'addAddonTag' } },
      tags: ['all', 'addons', 'self'],
    }),
    validator('param', z.object({ tag: z.string(), addonId: z.string() })),
    validator('json', BodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/addons/:addonId/tags/:tag',
    describeRoute({
      operationId: 'deleteSelfAddonsAddonIdTagsTag',
      responses: { '200': { description: 'deleteAddonTag' } },
      tags: ['all', 'addons', 'self'],
    }),
    validator('param', z.object({ tag: z.string(), addonId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications',
    describeRoute({
      operationId: 'getSelfApplications',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(ApplicationSchema)) } },
          description: 'getApplications',
        },
      },
      tags: ['all', 'applications', 'self'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/self/applications',
    describeRoute({
      description:
        'Creates an application. If you want to create a Github app, you need to replace the oauthApp field with what you will find here: https://github.com/CleverCloud/doc.clever-cloud.com/issues/179',
      operationId: 'postSelfApplications',
      responses: { '200': { description: 'addApplication' } },
      tags: ['all', 'applications', 'self'],
    }),
    validator('json', WannabeApplicationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId',
    describeRoute({
      operationId: 'getSelfApplicationsAppId',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ApplicationSchema) } },
          description: 'getApplication',
        },
      },
      tags: ['all', 'applications', 'self'],
    }),
    validator('param', z.object({ appId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/applications/:appId',
    describeRoute({
      operationId: 'putSelfApplicationsAppId',
      responses: { '200': { description: 'editApplication' } },
      tags: ['all', 'applications', 'self'],
    }),
    validator('param', z.object({ appId: z.string() })),
    validator('json', WannabeApplicationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/applications/:appId',
    describeRoute({
      operationId: 'deleteSelfApplicationsAppId',
      responses: { '200': { description: 'deleteApplication' } },
      tags: ['all', 'applications', 'self'],
    }),
    validator('param', z.object({ appId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/addons',
    describeRoute({
      operationId: 'getSelfApplicationsAppIdAddons',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(AddonSchema)) } },
          description: 'getAddonsLinkedToApplication',
        },
      },
      tags: ['all', 'addons', 'applications', 'self'],
    }),
    validator('param', z.object({ appId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/self/applications/:appId/addons',
    describeRoute({
      operationId: 'postSelfApplicationsAppIdAddons',
      responses: { '200': { description: 'linkAddonToApplication' } },
      tags: ['all', 'addons', 'applications', 'self'],
    }),
    validator('param', z.object({ appId: z.string() })),
    validator('json', BodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/addons/env',
    describeRoute({
      operationId: 'getSelfApplicationsAppIdAddonsEnv',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(EnvSchema)) } },
          description: 'getEnvOfAddonsLinkedToApplication',
        },
      },
      tags: ['all', 'addons', 'applications', 'self'],
    }),
    validator('param', z.object({ appId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/applications/:appId/addons/:addonId',
    describeRoute({
      operationId: 'deleteSelfApplicationsAppIdAddonsAddonId',
      responses: { '200': { description: 'unlinkAddonFromApplication' } },
      tags: ['all', 'addons', 'applications', 'self'],
    }),
    validator('param', z.object({ appId: z.string(), addonId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/applications/:appId/branch',
    describeRoute({
      responses: { '200': { description: 'Status 200' } },
      tags: ['all', 'applications', 'self'],
    }),
    validator('param', z.object({ appId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/branches',
    describeRoute({
      responses: { '200': { description: 'Status 200' } },
      tags: ['all', 'applications', 'self'],
    }),
    validator('param', z.object({ appId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/applications/:appId/buildflavor',
    describeRoute({
      responses: { '200': { description: 'Status 200' } },
      tags: ['all', 'applications', 'self'],
    }),
    validator('param', z.object({ appId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/dependencies',
    describeRoute({
      operationId: 'getSelfApplicationsAppIdDependencies',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(ApplicationSchema)) } },
          description: 'getApplicationDependencies',
        },
      },
      tags: ['all', 'applications', 'self'],
    }),
    validator('param', z.object({ appId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/dependencies/env',
    describeRoute({
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.array(LinkedAppEnvSchema)) } },
          description: 'Get env variables defined by application dependencies',
        },
      },
      tags: ['all', 'applications', 'self'],
    }),
    validator('param', z.object({ appId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/applications/:appId/dependencies/:dependencyId',
    describeRoute({
      operationId: 'getSelfApplicationsAppIdDependenciesDependencyId',
      responses: { '200': { description: 'addApplicationDependency' } },
      tags: ['all', 'applications', 'self'],
    }),
    validator('param', z.object({ dependencyId: z.string(), appId: z.string() })),
    validator('json', WannabeApplicationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/applications/:appId/dependencies/:dependencyId',
    describeRoute({
      operationId: 'deleteSelfApplicationsAppIdDependenciesDependencyId',
      responses: { '200': { description: 'deleteApplicationDependency' } },
      tags: ['all', 'applications', 'self'],
    }),
    validator('param', z.object({ dependencyId: z.string(), appId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/dependents',
    describeRoute({
      operationId: 'getSelfApplicationsAppIdDependents',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(ApplicationSchema)) } },
          description: 'getApplicationDependents',
        },
      },
      tags: ['all', 'applications', 'self'],
    }),
    validator('param', z.object({ appId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/deployments',
    describeRoute({
      operationId: 'getSelfApplicationsAppIdDeployments',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(DeploymentSchema)) } },
          description: 'getApplicationDeployments',
        },
      },
      tags: ['all', 'applications', 'self'],
    }),
    validator('param', z.object({ appId: z.string() })),
    validator(
      'query',
      z.object({
        limit: z.string().exactOptional(),
        offset: z.string().exactOptional(),
        action: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/deployments/:deploymentId',
    describeRoute({
      responses: { '200': { description: 'Status 200' } },
      tags: ['all', 'applications', 'self'],
    }),
    validator('param', z.object({ appId: z.string(), deploymentId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/applications/:appId/deployments/:deploymentId/instances',
    describeRoute({
      operationId: 'deleteSelfApplicationsAppIdDeploymentsDeploymentIdInstances',
      responses: { '200': { description: 'cancelDeploy' } },
      tags: ['all', 'applications', 'self'],
    }),
    validator('param', z.object({ appId: z.string(), deploymentId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/env',
    describeRoute({
      operationId: 'getSelfApplicationsAppIdEnv',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(ListEnvSchema)) } },
          description: 'editApplicationEnv',
        },
      },
      tags: ['all', 'applications', 'self'],
    }),
    validator('param', z.object({ appId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/applications/:appId/env',
    describeRoute({
      operationId: 'putSelfApplicationsAppIdEnv',
      responses: { '200': { description: 'editApplicationEnvironment' } },
      tags: ['all', 'applications', 'self'],
    }),
    validator('param', z.object({ appId: z.string() })),
    validator('json', WannabeEnvSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/applications/:appId/env/:envName',
    describeRoute({
      operationId: 'putSelfApplicationsAppIdEnvEnvName',
      responses: { '200': { description: 'editApplicationEnv' } },
      tags: ['all', 'applications', 'self'],
    }),
    validator('param', z.object({ appId: z.string(), envName: z.string() })),
    validator('json', WannabeEnvSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/applications/:appId/env/:envName',
    describeRoute({
      operationId: 'deleteSelfApplicationsAppIdEnvEnvName',
      responses: { '200': { description: 'removeApplicationEnv' } },
      tags: ['all', 'applications', 'self'],
    }),
    validator('param', z.object({ appId: z.string(), envName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/exposed_env',
    describeRoute({
      responses: { '200': { description: 'Status 200' } },
      tags: ['all', 'applications', 'self'],
    }),
    validator('param', z.object({ appId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/applications/:appId/exposed_env',
    describeRoute({
      responses: { '200': { description: 'Status 200' } },
      tags: ['all', 'applications', 'self'],
    }),
    validator('param', z.object({ appId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/instances',
    describeRoute({
      operationId: 'getSelfApplicationsAppIdInstances',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(InstanceSchema)) } },
          description: 'getApplicationInstances',
        },
      },
      tags: ['all', 'applications', 'self'],
    }),
    validator('param', z.object({ appId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/self/applications/:appId/instances',
    describeRoute({
      operationId: 'postSelfApplicationsAppIdInstances',
      responses: { '200': { description: 'redeployApplication' } },
      tags: ['all', 'applications', 'self'],
    }),
    validator('param', z.object({ appId: z.string() })),
    validator('query', z.object({ commit: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/applications/:appId/instances',
    describeRoute({
      operationId: 'deleteSelfApplicationsAppIdInstances',
      responses: { '200': { description: 'undeployApplication' } },
      tags: ['all', 'applications', 'self'],
    }),
    validator('param', z.object({ appId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/instances/:instanceId',
    describeRoute({
      responses: { '200': { description: 'Status 200' } },
      tags: ['all', 'applications', 'self'],
    }),
    validator('param', z.object({ instanceId: z.string(), appId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/tags',
    describeRoute({
      operationId: 'getSelfApplicationsAppIdTags',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.array(z.string())) } },
          description: 'getApplicationTags',
        },
      },
      tags: ['all', 'applications', 'self'],
    }),
    validator('param', z.object({ appId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/applications/:appId/tags/:tag',
    describeRoute({
      operationId: 'putSelfApplicationsAppIdTagsTag',
      responses: { '200': { description: 'addApplicationTag' } },
      tags: ['all', 'applications', 'self'],
    }),
    validator('param', z.object({ appId: z.string(), tag: z.string() })),
    validator('json', BodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/applications/:appId/tags/:tag',
    describeRoute({
      operationId: 'deleteSelfApplicationsAppIdTagsTag',
      responses: { '200': { description: 'deleteApplicationTag' } },
      tags: ['all', 'applications', 'self'],
    }),
    validator('param', z.object({ appId: z.string(), tag: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/vhosts',
    describeRoute({
      operationId: 'getSelfApplicationsAppIdVhosts',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(VhostSchema)) } },
          description: 'getVhosts',
        },
      },
      tags: ['all', 'applications', 'self'],
    }),
    validator('param', z.object({ appId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/vhosts/favourite',
    describeRoute({
      operationId: 'getSelfApplicationsAppIdVhostsFavourite',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VhostSchema) } },
          description: 'getFavouriteVhost',
        },
      },
      tags: ['all', 'applications', 'self'],
    }),
    validator('param', z.object({ appId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/applications/:appId/vhosts/favourite',
    describeRoute({
      operationId: 'putSelfApplicationsAppIdVhostsFavourite',
      responses: { '200': { description: 'markFavouriteVhost' } },
      tags: ['all', 'applications', 'self'],
    }),
    validator('param', z.object({ appId: z.string() })),
    validator('json', VhostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/applications/:appId/vhosts/favourite',
    describeRoute({
      operationId: 'deleteSelfApplicationsAppIdVhostsFavourite',
      responses: { '200': { description: 'unmarkFavouriteVhost' } },
      tags: ['all', 'applications', 'self'],
    }),
    validator('param', z.object({ appId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/applications/:appId/vhosts/:domain',
    describeRoute({
      operationId: 'putSelfApplicationsAppIdVhostsDomain',
      responses: { '200': { description: 'addVhost' } },
      tags: ['all', 'applications', 'self'],
    }),
    validator('param', z.object({ appId: z.string(), domain: z.string() })),
    validator('json', VhostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/applications/:appId/vhosts/:domain',
    describeRoute({
      operationId: 'deleteSelfApplicationsAppIdVhostsDomain',
      responses: { '200': { description: 'removeVhost' } },
      tags: ['all', 'applications', 'self'],
    }),
    validator('param', z.object({ appId: z.string(), domain: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/avatar',
    describeRoute({
      operationId: 'putSelfAvatar',
      responses: { '200': { description: 'setUserAvatar\nsetUserAvatarFromSource' } },
      tags: ['all', 'self'],
    }),
    validator('json', AvatarSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/change_password',
    describeRoute({
      operationId: 'putSelfChangePassword',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ChangePasswordSchema) } },
          description: 'changeUserPassword',
        },
      },
      tags: ['all', 'self'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/cli_tokens',
    describeRoute({ responses: { '200': { description: 'Status 200' } }, tags: ['all', 'self'] }),
    validator('query', z.object({ cli_token: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/confirmation_email',
    describeRoute({
      operationId: 'getSelfConfirmationEmail',
      responses: { '200': { description: 'getConfirmationEmail' } },
      tags: ['all', 'self'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/consumers',
    describeRoute({
      operationId: 'getSelfConsumers',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(ConsumerSchema)) } },
          description: 'getConsumers',
        },
      },
      tags: ['all', 'self'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/self/consumers',
    describeRoute({
      operationId: 'postSelfConsumers',
      responses: { '200': { description: 'createConsumer' } },
      tags: ['all', 'self'],
    }),
    validator('json', WannabeConsumerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/consumers/:key',
    describeRoute({
      operationId: 'getSelfConsumersKey',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConsumerSchema) } },
          description: 'getConsumer',
        },
      },
      tags: ['all', 'self'],
    }),
    validator('param', z.object({ key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/consumers/:key',
    describeRoute({
      operationId: 'putSelfConsumersKey',
      responses: { '200': { description: 'PUT same consumer data as in POST.' } },
      tags: ['all', 'self'],
    }),
    validator('param', z.object({ key: z.string() })),
    validator('json', WannabeConsumerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/consumers/:key',
    describeRoute({
      operationId: 'deleteSelfConsumersKey',
      responses: { '200': { description: 'deleteConsumer' } },
      tags: ['all', 'self'],
    }),
    validator('param', z.object({ key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/consumers/:key/secret',
    describeRoute({
      operationId: 'getSelfConsumersKeySecret',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SecretSchema) } },
          description: 'getConsumerSecret',
        },
      },
      tags: ['all', 'self'],
    }),
    validator('param', z.object({ key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/consumptions',
    describeRoute({
      operationId: 'getSelfConsumptions',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConsoSchema) } },
          description: 'getConsumptions',
        },
      },
      tags: ['all', 'self'],
    }),
    validator(
      'query',
      z.object({
        appId: z.string().exactOptional(),
        from: z.string().exactOptional(),
        to: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/credits',
    describeRoute({
      operationId: 'getSelfCredits',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CreditsSchema) } },
          description: 'getAmount',
        },
      },
      tags: ['all', 'self'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/emails',
    describeRoute({
      operationId: 'getSelfEmails',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.array(z.string())) } },
          description: 'getEmailAddresses',
        },
      },
      tags: ['all', 'self'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/emails/:email',
    describeRoute({
      operationId: 'putSelfEmailsEmail',
      responses: { '200': { description: 'addEmailAddress' } },
      tags: ['all', 'self'],
    }),
    validator('param', z.object({ email: z.string() })),
    validator('json', BodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/emails/:email',
    describeRoute({
      operationId: 'deleteSelfEmailsEmail',
      responses: { '200': { description: 'removeEmailAddress' } },
      tags: ['all', 'self'],
    }),
    validator('param', z.object({ email: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/id',
    describeRoute({
      operationId: 'getSelfId',
      responses: {
        '200': { content: { '*/*': { schema: resolver(z.string()) } }, description: 'getId' },
      },
      tags: ['all', 'self'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/instances',
    describeRoute({
      operationId: 'getSelfInstances',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(InstanceSchema)) } },
          description: 'getInstancesForAllApps',
        },
      },
      tags: ['all', 'self'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/keys',
    describeRoute({
      operationId: 'getSelfKeys',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(KeySchema)) } },
          description: 'getSshKeys',
        },
      },
      tags: ['all', 'self'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/keys/:key',
    describeRoute({
      operationId: 'putSelfKeysKey',
      responses: { '200': { description: 'addSshKey' } },
      tags: ['all', 'self'],
    }),
    validator('param', z.object({ key: z.string() })),
    validator('json', BodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/keys/:key',
    describeRoute({
      operationId: 'deleteSelfKeysKey',
      responses: { '200': { description: 'removeSshKey' } },
      tags: ['all', 'self'],
    }),
    validator('param', z.object({ key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/mfa/:kind',
    describeRoute({ responses: { '200': { description: 'Status 200' } }, tags: ['all', 'self'] }),
    validator('param', z.object({ kind: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/self/mfa/:kind',
    describeRoute({ responses: { '200': { description: 'Status 200' } }, tags: ['all', 'self'] }),
    validator('param', z.object({ kind: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/mfa/:kind',
    describeRoute({ responses: { '200': { description: 'Status 200' } }, tags: ['all', 'self'] }),
    validator('param', z.object({ kind: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/mfa/:kind/backupcodes',
    describeRoute({ responses: { '200': { description: 'Status 200' } }, tags: ['all', 'self'] }),
    validator('param', z.object({ kind: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/self/mfa/:kind/confirmation',
    describeRoute({ responses: { '200': { description: 'Status 200' } }, tags: ['all', 'self'] }),
    validator('param', z.object({ kind: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/payment-info',
    describeRoute({
      operationId: 'getSelfPaymentInfo',
      responses: { '200': { description: 'getPaymentInfo' } },
      tags: ['all', 'self'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/payments/billings',
    describeRoute({
      operationId: 'getSelfPaymentsBillings',
      responses: { '200': { description: 'getInvoices' } },
      tags: ['all', 'payments', 'self'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/self/payments/billings',
    describeRoute({
      operationId: 'postSelfPaymentsBillings',
      responses: { '200': { description: 'buyDrops' } },
      tags: ['all', 'payments', 'self'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/payments/billings/:bid',
    describeRoute({
      operationId: 'getSelfPaymentsBillingsBid',
      responses: { '200': { description: 'getInvoice' } },
      tags: ['all', 'payments', 'self'],
    }),
    validator('param', z.object({ bid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/payments/billings/:bid',
    describeRoute({
      operationId: 'putSelfPaymentsBillingsBid',
      responses: { '200': { description: 'choosePaymentProvider' } },
      tags: ['all', 'payments', 'self'],
    }),
    validator('param', z.object({ bid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/payments/billings/:bid',
    describeRoute({
      operationId: 'deleteSelfPaymentsBillingsBid',
      responses: { '200': { description: 'deletePurchaseOrder' } },
      tags: ['all', 'payments', 'self'],
    }),
    validator('param', z.object({ bid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/payments/billings/:bid.pdf',
    describeRoute({
      operationId: 'getSelfPaymentsBillingsBidPdf',
      responses: { '200': { description: 'getPdfInvoice' } },
      tags: ['all', 'payments', 'self'],
    }),
    validator('param', z.object({ bid: z.string() })),
    validator('query', z.object({ token: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/payments/fullprice/:price',
    describeRoute({
      operationId: 'getSelfPaymentsFullpricePrice',
      responses: { '200': { description: 'priceWithTax' } },
      tags: ['all', 'payments', 'self'],
    }),
    validator('param', z.object({ price: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/payments/methods',
    describeRoute({
      operationId: 'getSelfPaymentsMethods',
      responses: { '200': { description: 'getUserPaymentMethods' } },
      tags: ['all', 'payments', 'self'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/self/payments/methods',
    describeRoute({
      operationId: 'postSelfPaymentsMethods',
      responses: { '200': { description: 'addUserMethod' } },
      tags: ['all', 'payments', 'self'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/payments/methods/default',
    describeRoute({
      responses: { '200': { description: 'Status 200' } },
      tags: ['all', 'payments', 'self'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/payments/methods/default',
    describeRoute({
      responses: { '200': { description: 'Status 200' } },
      tags: ['all', 'payments', 'self'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/payments/methods/:mId',
    describeRoute({
      operationId: 'deleteSelfPaymentsMethodsMId',
      responses: { '200': { description: 'deleteUserCard' } },
      tags: ['all', 'payments', 'self'],
    }),
    validator('param', z.object({ mId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/payments/monthlyinvoice',
    describeRoute({
      responses: { '200': { description: 'Status 200' } },
      tags: ['all', 'payments', 'self'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/payments/monthlyinvoice/maxcredit',
    describeRoute({
      responses: { '200': { description: 'Status 200' } },
      tags: ['all', 'payments', 'self'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/payments/recurring',
    describeRoute({
      responses: { '200': { description: 'Status 200' } },
      tags: ['all', 'payments', 'self'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/payments/recurring',
    describeRoute({
      operationId: 'deleteSelfPaymentsRecurring',
      responses: { '200': { description: 'deleteRecurrentPayment' } },
      tags: ['all', 'payments', 'self'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/payments/tokens/stripe',
    describeRoute({
      responses: { '200': { description: 'Status 200' } },
      tags: ['all', 'payments', 'self'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/tokens',
    describeRoute({
      operationId: 'getSelfTokens',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(TokenSchema)) } },
          description: 'getSelfTokens',
        },
      },
      tags: ['all', 'self'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/tokens',
    describeRoute({
      operationId: 'deleteSelfTokens',
      responses: { '200': { description: 'revokeAllTokens' } },
      tags: ['all', 'self'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/tokens/:token',
    describeRoute({
      operationId: 'deleteSelfTokensToken',
      responses: { '200': { description: 'revokeToken' } },
      tags: ['all', 'self'],
    }),
    validator('param', z.object({ token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/validate_email',
    describeRoute({
      operationId: 'getSelfValidateEmail',
      responses: { '200': { description: 'validateEmail' } },
      tags: ['all', 'self'],
    }),
    validator('query', z.object({ validationKey: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
