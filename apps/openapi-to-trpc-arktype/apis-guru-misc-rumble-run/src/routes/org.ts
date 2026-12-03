import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  APIKeySchema,
  AgentSchema,
  AssetSchema,
  AssetTagsWithSearchSchema,
  OrgOptionsSchema,
  OrganizationSchema,
  SearchSchema,
  ServiceSchema,
  SiteOptionsSchema,
  SiteSchema,
  TaskSchema,
  WirelessSchema,
} from '../components'

const t = initTRPC.create()

export const orgRouter = t.router({
  getOrg: t.procedure.output(OrganizationSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchOrg: t.procedure
    .input(OrgOptionsSchema)
    .output(OrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgAgents: t.procedure.output(type(AgentSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrgAgentsAgentId: t.procedure
    .input(type({ agent_id: 'string.uuid' }))
    .output(AgentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgAgentsAgentId: t.procedure.input(type({ agent_id: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchOrgAgentsAgentId: t.procedure
    .input(type({ agent_id: 'string.uuid', site_id: 'string.uuid' }))
    .output(AgentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgAgentsAgentIdUpdate: t.procedure.input(type({ agent_id: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrgAssets: t.procedure
    .input(type({ 'search?': 'string' }))
    .output(type(AssetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgAssetsBulkClearTags: t.procedure
    .input(SearchSchema)
    .output(StatusMessageResponse)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrgAssetsBulkTags: t.procedure
    .input(AssetTagsWithSearchSchema)
    .output(StatusMessageResponse)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgAssetsTopHwCsv: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrgAssetsTopOsCsv: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrgAssetsTopTagsCsv: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrgAssetsTopTypesCsv: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrgAssetsAssetId: t.procedure
    .input(type({ asset_id: 'string.uuid' }))
    .output(AssetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgAssetsAssetId: t.procedure.input(type({ asset_id: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchOrgAssetsAssetIdComments: t.procedure
    .input(type({ asset_id: 'string.uuid', comments: 'string' }))
    .output(AssetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrgAssetsAssetIdTags: t.procedure
    .input(type({ asset_id: 'string.uuid', tags: 'string' }))
    .output(AssetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgKey: t.procedure.output(APIKeySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteOrgKey: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchOrgKeyRotate: t.procedure.output(APIKeySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrgServices: t.procedure
    .input(type({ 'search?': 'string' }))
    .output(type(ServiceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgServicesSubnetStatsCsv: t.procedure.input(type({ 'mask?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrgServicesTopProductsCsv: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrgServicesTopProtocolsCsv: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrgServicesTopTcpCsv: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrgServicesTopUdpCsv: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrgServicesServiceId: t.procedure
    .input(type({ service_id: 'string.uuid' }))
    .output(ServiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgServicesServiceId: t.procedure
    .input(type({ service_id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgSites: t.procedure.output(type(SiteSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putOrgSites: t.procedure
    .input(SiteOptionsSchema)
    .output(SiteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgSitesSiteId: t.procedure
    .input(type({ site_id: 'string.uuid' }))
    .output(SiteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgSitesSiteId: t.procedure.input(type({ site_id: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchOrgSitesSiteId: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'description?': 'string',
        'excludes?': 'string',
        name: 'string',
        'scope?': 'string',
      }),
    )
    .output(SiteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrgSitesSiteIdImport: t.procedure
    .input(type({ site_id: 'string.uuid' }))
    .output(TaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrgSitesSiteIdImportNessus: t.procedure
    .input(type({ site_id: 'string.uuid' }))
    .output(TaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrgSitesSiteIdScan: t.procedure
    .input(
      type({
        site_id: 'string.uuid',
        'agent?': 'string.uuid',
        'excludes?': 'string',
        'host-ping?': 'string',
        'max-attempts?': 'string',
        'max-group-size?': 'string',
        'max-host-rate?': 'string',
        'max-sockets?': 'string',
        'max-ttl?': 'string',
        'nameservers?': 'string',
        'passes?': 'string',
        'probes?': type('string').describe('Optional probe list, otherwise all probes are used'),
        'rate?': 'string',
        'scan-description?': 'string',
        'scan-frequency?': "'once' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'continuous'",
        'scan-grace-period?': 'string',
        'scan-name?': 'string',
        'scan-start?': 'string',
        'scan-tags?': 'string',
        'screenshots?': 'string',
        'subnet-ping?': 'string',
        'subnet-ping-net-size?': 'string',
        'subnet-ping-sample-rate?': 'string',
        targets: 'string',
        'tcp-excludes?': 'string',
        'tcp-ports?': 'string',
      }),
    )
    .output(TaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgTasks: t.procedure
    .input(type({ 'status?': 'string', 'search?': 'string' }))
    .output(type(TaskSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgTasksTaskId: t.procedure
    .input(type({ task_id: 'string.uuid' }))
    .output(TaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrgTasksTaskId: t.procedure
    .input(
      type({
        task_id: 'string.uuid',
        'agent_id?': 'string.uuid',
        'client_id?': 'string.uuid',
        'created_at?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'created_by?': 'string.email',
        'created_by_user_id?': 'string.uuid',
        'cruncher_id?': 'string.uuid',
        'description?': 'string',
        'error?': 'string',
        'hidden?': 'boolean',
        id: 'string.uuid',
        'name?': 'string',
        'organization_id?': 'string.uuid',
        'params?': type({ '[string]': 'string' }),
        'parent_id?': 'string.uuid',
        'recur?': 'boolean',
        'recur_frequency?': 'string',
        'recur_last?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'recur_last_task_id?': 'string.uuid',
        'recur_next?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'site_id?': 'string.uuid',
        'start_time?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'stats?': 'unknown',
        'status?': 'string',
        'template_id?': 'string.uuid',
        'type?': 'string',
        'updated_at?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(TaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgTasksTaskIdChanges: t.procedure.input(type({ task_id: 'string.uuid' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrgTasksTaskIdData: t.procedure.input(type({ task_id: 'string.uuid' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOrgTasksTaskIdHide: t.procedure.input(type({ task_id: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrgTasksTaskIdLog: t.procedure.input(type({ task_id: 'string.uuid' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOrgTasksTaskIdStop: t.procedure.input(type({ task_id: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrgWireless: t.procedure
    .input(type({ 'search?': 'string' }))
    .output(type(WirelessSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgWirelessWirelessId: t.procedure
    .input(type({ wireless_id: 'string.uuid' }))
    .output(WirelessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgWirelessWirelessId: t.procedure
    .input(type({ wireless_id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
