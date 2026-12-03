import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EdgeStackPayloadSchema,
  EndpointsDockerhubStatusResponseSchema,
  EndpointsEndpointDeleteBatchPartialResponseSchema,
  EndpointsEndpointDeleteBatchPayloadSchema,
  EndpointsEndpointUpdateRelationsPayloadSchema,
  EndpointsEnvironmentSummaryCountsResponseSchema,
  PortainerEndpointSchema,
  PortainerKubernetesDataSchema,
  PortainerPairSchema,
  PortainerRegistrySchema,
  PortainerTeamAccessPoliciesSchema,
  PortainerUserAccessPoliciesSchema,
  ReleaseReleaseElementSchema,
  ReleaseReleaseSchema,
  SwarmServiceUpdateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const endpointsRouter = t.router({
  getEndpoints: t.procedure
    .input(
      type({
        'start?': 'number.integer',
        'limit?': 'number.integer',
        'sort?':
          "'Name' | 'Group' | 'Status' | 'LastCheckIn' | 'EdgeID' | 'PlatformType' | 'Health' | 'Id'",
        'order?': 'string',
        'search?': 'string',
        'groupIds?': 'number.integer[]',
        'status?': 'number.integer[]',
        'types?': type('0 | 1 | 2 | 3 | 4 | 5 | 6 | 7').array(),
        'platformTypes?': type('0 | 1 | 2 | 3 | 4').array(),
        'outdated?': 'boolean',
        'excludeGroupIds?': 'number.integer[]',
        'tagIds?': 'number.integer[]',
        'tagsPartialMatch?': 'boolean',
        'endpointIds?': 'number.integer[]',
        'excludeIds?': 'number.integer[]',
        'agentVersions?': 'string[]',
        'edgeAsync?': 'boolean',
        'edgeDeviceUntrusted?': 'boolean',
        'edgeCheckInPassedSeconds?': 'number',
        'excludeSnapshots?': 'boolean',
        'name?': 'string',
        'edgeStackId?': 'number.integer',
        'edgeStackStatus?': type.enumerated(0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13),
        'edgeGroupIds?': 'number.integer[]',
        'excludeEdgeGroupIds?': 'number.integer[]',
      }),
    )
    .output(type(PortainerEndpointSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpoints: t.procedure.output(PortainerEndpointSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteEndpoints: t.procedure
    .input(EndpointsEndpointDeleteBatchPayloadSchema)
    .output(EndpointsEndpointDeleteBatchPartialResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsId: t.procedure
    .input(type({ id: 'number.integer', 'excludeSnapshot?': 'boolean' }))
    .output(PortainerEndpointSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEndpointsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'AzureApplicationID?': type('string').describe('Azure application ID'),
        'AzureAuthenticationKey?': type('string').describe('Azure authentication key'),
        'AzureTenantID?': type('string').describe('Azure tenant ID'),
        'EdgeCheckinInterval?': type('number.integer').describe(
          'The check in interval for edge agent (in seconds)',
        ),
        'Gpus?': type(PortainerPairSchema).array().describe('GPUs information'),
        'GroupID?': type('number.integer').describe('Group identifier'),
        'Kubernetes?': PortainerKubernetesDataSchema.describe('Associated Kubernetes data'),
        'Name?': type('string').describe(
          'Name that will be used to identify this environment(endpoint)',
        ),
        'PublicURL?': type('string').describe(
          'URL or IP address where exposed containers will be reachable.\\\nDefaults to URL if not specified',
        ),
        'Status?': type('number.integer').describe(
          'The status of the environment(endpoint) (1 - up, 2 - down)',
        ),
        'TLS?': type('boolean').describe(
          'Require TLS to connect against this environment(endpoint)',
        ),
        'TLSSkipClientVerify?': type('boolean').describe('Skip client verification when using TLS'),
        'TLSSkipVerify?': type('boolean').describe('Skip server verification when using TLS'),
        'TagIDs?': type('number.integer[]').describe(
          'List of tag identifiers to which this environment(endpoint) is associated',
        ),
        'TeamAccessPolicies?': PortainerTeamAccessPoliciesSchema,
        'URL?': type('string').describe('URL or IP address of a Docker host'),
        'UserAccessPolicies?': PortainerUserAccessPoliciesSchema,
      }),
    )
    .output(PortainerEndpointSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEndpointsId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putEndpointsIdAssociation: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postEndpointsIdDockerV2BrowsePut: t.procedure
    .input(type({ id: 'number.integer', 'volumeID?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsIdDockerhubRegistryId: t.procedure
    .input(type({ id: 'number.integer', registryId: 'number.integer' }))
    .output(EndpointsDockerhubStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsIdEdgeJobsJobIDLogs: t.procedure
    .input(type({ id: 'number.integer', jobID: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsIdEdgeStacksStackId: t.procedure
    .input(type({ id: 'number.integer', stackId: 'number.integer' }))
    .output(EdgeStackPayloadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsIdEdgeStatus: t.procedure.input(type({ id: 'number.integer' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putEndpointsIdForceupdateservice: t.procedure
    .input(
      type({
        id: 'number.integer',
        'PullImage?': type('boolean').describe('PullImage if true will pull the image'),
        'ServiceID?': type('string').describe('ServiceId to update'),
      }),
    )
    .output(SwarmServiceUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsIdKubernetesHelm: t.procedure
    .input(
      type({
        id: 'number.integer',
        'namespace?': 'string',
        'filter?': 'string',
        'selector?': 'string',
      }),
    )
    .output(type(ReleaseReleaseElementSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsIdKubernetesHelm: t.procedure
    .input(
      type({
        id: 'number.integer',
        'dryRun?': 'boolean',
        'atomic?': 'boolean',
        'chart?': 'string',
        'name?': 'string',
        'namespace?': 'string',
        'repo?': 'string',
        'values?': 'string',
        'version?': 'string',
      }),
    )
    .output(ReleaseReleaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsIdKubernetesHelmRelease: t.procedure
    .input(
      type({
        id: 'number.integer',
        release: 'string',
        'namespace?': 'string',
        'showResources?': 'boolean',
        'revision?': 'number.integer',
      }),
    )
    .output(ReleaseReleaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEndpointsIdKubernetesHelmRelease: t.procedure
    .input(type({ id: 'number.integer', release: 'string', 'namespace?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsIdKubernetesHelmReleaseHistory: t.procedure
    .input(type({ id: 'number.integer', release: 'string', 'namespace?': 'string' }))
    .output(type(ReleaseReleaseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsIdKubernetesHelmReleaseRollback: t.procedure
    .input(
      type({
        id: 'number.integer',
        release: 'string',
        'namespace?': 'string',
        'revision?': 'number.integer',
        'wait?': 'boolean',
        'waitForJobs?': 'boolean',
        'recreate?': 'boolean',
        'force?': 'boolean',
        'timeout?': 'number.integer',
      }),
    )
    .output(ReleaseReleaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsIdRegistries: t.procedure
    .input(type({ 'namespace?': 'string', id: 'number.integer' }))
    .output(type(PortainerRegistrySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEndpointsIdRegistriesRegistryId: t.procedure
    .input(
      type({
        id: 'number.integer',
        registryId: 'number.integer',
        'Namespaces?': 'string[]',
        'TeamAccessPolicies?': PortainerTeamAccessPoliciesSchema,
        'UserAccessPolicies?': PortainerUserAccessPoliciesSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEndpointsIdSettings: t.procedure
    .input(
      type({
        id: 'number.integer',
        'allowBindMountsForRegularUsers?': type('boolean').describe(
          'Whether non-administrator should be able to use bind mounts when creating containers',
        ),
        'allowContainerCapabilitiesForRegularUsers?': type('boolean').describe(
          'Whether non-administrator should be able to use container capabilities',
        ),
        'allowDeviceMappingForRegularUsers?': type('boolean').describe(
          'Whether non-administrator should be able to use device mapping',
        ),
        'allowHostNamespaceForRegularUsers?': type('boolean').describe(
          'Whether non-administrator should be able to use the host pid',
        ),
        'allowPrivilegedModeForRegularUsers?': type('boolean').describe(
          'Whether non-administrator should be able to use privileged mode when creating containers',
        ),
        'allowSecurityOptForRegularUsers?': type('boolean').describe(
          'Whether non-administrator should be able to use security-opt settings',
        ),
        'allowStackManagementForRegularUsers?': type('boolean').describe(
          'Whether non-administrator should be able to manage stacks',
        ),
        'allowSysctlSettingForRegularUsers?': type('boolean').describe(
          'Whether non-administrator should be able to use sysctl settings',
        ),
        'allowVolumeBrowserForRegularUsers?': type('boolean').describe(
          'Whether non-administrator should be able to browse volumes',
        ),
        'enableGPUManagement?': 'boolean',
        'enableHostManagementFeatures?': type('boolean').describe(
          'Whether host management features are enabled',
        ),
        'gpus?': type(PortainerPairSchema).array(),
      }),
    )
    .output(PortainerEndpointSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsIdSnapshot: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postEndpointsDelete: t.procedure
    .input(EndpointsEndpointDeleteBatchPayloadSchema)
    .output(EndpointsEndpointDeleteBatchPartialResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsGlobalKey: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putEndpointsRelations: t.procedure
    .input(EndpointsEndpointUpdateRelationsPayloadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsSnapshot: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEndpointsSummary: t.procedure
    .output(EndpointsEnvironmentSummaryCountsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
