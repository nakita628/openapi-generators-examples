import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateServiceAccountBodyIsDisabledSchema,
  FormattedApiInstanceConnectionsSchema,
  FormattedApiInstancePluginSchema,
  FormattedApiInstanceReadinessSchema,
  FormattedApiInstanceSchema,
  GetInstancePlugins200ResponseSchema,
  GetInstances200ResponseSchema,
  InstanceUsersResponseSchema,
  NewApiKeyResultSchema,
  PostInstancesRequestSchema,
  ServiceAccountDTOSchema,
  ServiceAccountProfileDTOSchema,
  ServiceAccountSearchResponseSchema,
  TokenDTOSchema,
} from '../components'

const t = initTRPC.create()

export const instancesRouter = t.router({
  getInstances: t.procedure
    .input(
      type({
        'cluster?': 'string',
        'clusterIdIn?': 'number.integer[]',
        'cursor?': 'number.integer',
        'direction?': "'asc' | 'desc'",
        'hosted?': 'boolean',
        'id?': 'string',
        'idIn?': 'string',
        'idMin?': 'number.integer',
        'includeLabels?': 'boolean',
        'includePromCurrentActiveSeries?': 'boolean',
        'labels?': 'string[]',
        'name?': 'string',
        'nameIn?': 'string',
        'orderBy?':
          "'id' | 'name' | 'version' | 'createdAt' | 'runningVersion' | 'billingActiveUsers' | 'billingGrafanaActiveUsers' | 'billingOnCallActiveUsers' | 'currentActiveUsers' | 'currentActiveAdminUsers' | 'currentActiveEditorUsers' | 'currentActiveViewerUsers'",
        'orgId?': 'string',
        'orgIdIn?': 'string',
        'orgSlug?': 'string',
        'orgSlugIn?': 'string',
        'page?': 'number.integer',
        'pageSize?': 'number.integer',
        'plan?': 'string',
        'planIn?': 'string',
        'planNot?': 'string',
        'region?': 'string',
        'regionIn?': 'string[]',
        'slug?': 'string',
        'slugIn?': 'string',
        'status?': 'string',
        'updatedOrCreatedAtMin?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'url?': 'string',
        'version?': 'string',
        'versionIn?': 'string[]',
        'versionNot?': 'string',
        'versionNotIn?': 'string[]',
      }),
    )
    .output(GetInstances200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInstances: t.procedure
    .input(PostInstancesRequestSchema)
    .output(FormattedApiInstanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesInstanceId: t.procedure
    .input(type({ instanceId: 'string', 'config?': 'boolean' }))
    .output(FormattedApiInstanceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInstancesInstanceId: t.procedure
    .input(
      type({
        instanceId: 'string',
        'alerts?': 'boolean',
        'deleteProtection?': 'boolean',
        'description?': 'string',
        'graphite?': 'boolean',
        'issueLink?': 'string',
        'k6OrgId?': 'number.integer | null',
        'labels?': type({ '[string]': 'string' }),
        'logs?': 'boolean',
        'name?': 'string',
        'plan?':
          "'free' | 'free-trial' | 'gcloud' | 'enterprise' | 'advanced' | 'payg' | 'fedramp' | 'trial' | 'logsdemo' | 'starter' | 'starter-prom' | 'basic' | 'basic-prom' | 'bundled' | 'fog'",
        'prometheus?': 'boolean',
        'reasonType?':
          "'bug' | 'securityVulnerability' | 'customerUpgradeShy' | 'customerBreaksUseCase' | 'customerRequest' | 'other'",
        'slug?': 'string',
        'url?': 'string',
        'version?': 'string',
        'waitForReadiness?': 'boolean',
      }),
    )
    .output(FormattedApiInstanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInstancesInstanceId: t.procedure
    .input(type({ instanceId: 'string' }))
    .output(FormattedApiInstanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesInstanceIdPlugins: t.procedure
    .input(
      type({
        instanceId: 'string',
        'direction?': "'asc' | 'desc'",
        'orderBy?': "'instanceId' | 'pluginId' | 'pluginSlug' | 'pluginName'",
      }),
    )
    .output(GetInstancePlugins200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInstancesInstanceIdPlugins: t.procedure
    .input(
      type({
        instanceId: 'string',
        'noRestart?': 'boolean',
        plugin: 'string',
        'version?': 'string',
      }),
    )
    .output(FormattedApiInstancePluginSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesInstanceIdPluginsPluginSlugOrId: t.procedure
    .input(type({ instanceId: 'string', pluginSlugOrId: 'string' }))
    .output(FormattedApiInstancePluginSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInstancesInstanceIdPluginsPluginSlugOrId: t.procedure
    .input(
      type({
        instanceId: 'string',
        pluginSlugOrId: 'string',
        'noRestart?': 'boolean',
        'version?': 'string',
      }),
    )
    .output(FormattedApiInstancePluginSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInstancesInstanceIdPluginsPluginSlugOrId: t.procedure
    .input(type({ instanceId: 'string', pluginSlugOrId: 'string', 'noRestart?': 'boolean' }))
    .output(FormattedApiInstancePluginSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesInstanceIdReadiness: t.procedure
    .input(type({ instanceId: 'string' }))
    .output(FormattedApiInstanceReadinessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesInstanceIdConnections: t.procedure
    .input(type({ instanceId: type('string').describe('id or slug of the instance') }))
    .output(FormattedApiInstanceConnectionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInstancesInstanceIdApiServiceaccounts: t.procedure
    .input(
      type({
        instanceId: type('string').describe('id or slug of the instance'),
        'isDisabled?': CreateServiceAccountBodyIsDisabledSchema,
        name: type('string').describe('service account name'),
        role: type('string').describe("the service account's role"),
      }),
    )
    .output(ServiceAccountDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesInstanceIdApiServiceaccountsSearch: t.procedure
    .input(
      type({
        instanceId: type('string').describe('id or slug of the instance'),
        'perpage?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('number of service accounts per page'),
        'page?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('page number to return'),
        'query?': type('string').describe('filter by service account name or login'),
      }),
    )
    .output(ServiceAccountSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesInstanceIdApiServiceaccountsServiceAccountId: t.procedure
    .input(
      type({
        instanceId: type('string').describe('id or slug of the instance'),
        serviceAccountId: type('string').describe('id of the service account'),
      }),
    )
    .output(ServiceAccountProfileDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInstancesInstanceIdApiServiceaccountsServiceAccountId: t.procedure
    .input(
      type({
        instanceId: type('string').describe('id or slug of the instance'),
        serviceAccountId: type('string').describe('id of the service account'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesInstanceIdApiServiceaccountsServiceAccountIdTokens: t.procedure
    .input(
      type({
        instanceId: type('string').describe('id or slug of the instance'),
        serviceAccountId: type('string').describe('id of the service account'),
      }),
    )
    .output(type(TokenDTOSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInstancesInstanceIdApiServiceaccountsServiceAccountIdTokens: t.procedure
    .input(
      type({
        instanceId: type('string').describe('id or slug of the instance'),
        serviceAccountId: type('string').describe('id of the service account'),
        name: type('string').describe('service account token name'),
        'secondsToLive?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('seconds until expiry; omit for no expiry'),
      }),
    )
    .output(NewApiKeyResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInstancesInstanceIdApiServiceaccountsServiceAccountIdTokensTokenId: t.procedure
    .input(
      type({
        instanceId: type('string').describe('id or slug of the instance'),
        serviceAccountId: type('string').describe('id of the service account'),
        tokenId: type('string').describe('id of the service account token'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesInstanceIdUsers: t.procedure
    .input(
      type({
        instanceId: type('string').describe('id or slug of the instance'),
        'active?': type('string').describe(
          'only return users seen in the last month, ignored when activeSince is set',
        ),
        'activeSince?': type('string').describe('only return users seen since this timestamp'),
        'includeInternal?': type('string').describe('include Grafana Labs internal users'),
      }),
    )
    .output(InstanceUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
