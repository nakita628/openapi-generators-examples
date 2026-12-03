import { Elysia, t } from 'elysia'
import {
  EdgeDeployerOptionsPayloadSchema,
  EdgeRegistryCredentialsSchema,
  EdgeStackPayloadSchema,
  EndpointsEnvironmentSummaryCountsResponseSchema,
  EndpointsDockerhubStatusResponseSchema,
  EndpointsEndpointDeleteBatchPartialResponseSchema,
  EndpointsEndpointDeleteBatchPayloadSchema,
  EndpointsEndpointDeleteRequestSchema,
  EndpointsEndpointSettingsUpdatePayloadSchema,
  EndpointsEndpointUpdatePayloadSchema,
  EndpointsEndpointUpdateRelationsPayloadSchema,
  EndpointsForceUpdateServicePayloadSchema,
  EndpointsGroupCountSchema,
  EndpointsHealthCountsSchema,
  EndpointsPlatformCountsSchema,
  EndpointsRegistryAccessPayloadSchema,
  FilesystemDirEntrySchema,
  GithubComPortainerPortainerPkgLibhelmReleaseHookSchema,
  HelmInstallChartPayloadSchema,
  PortainerAccessPolicySchema,
  PortainerAzureCredentialsSchema,
  PortainerDiagnosticsDataSchema,
  PortainerDockerSnapshotSchema,
  PortainerDockerSnapshotRawSchema,
  PortainerEcrDataSchema,
  PortainerEndpointSchema,
  PortainerEndpointSecuritySettingsSchema,
  PortainerEndpointStatusSchema,
  PortainerEndpointTypeSchema,
  PortainerEnvironmentAgentDataSchema,
  PortainerEnvironmentEdgeSettingsSchema,
  PortainerGithubRegistryDataSchema,
  PortainerGitlabRegistryDataSchema,
  PortainerHelmConfigSchema,
  PortainerKubernetesConfigurationSchema,
  PortainerKubernetesDataSchema,
  PortainerKubernetesFlagsSchema,
  PortainerKubernetesIngressClassConfigSchema,
  PortainerKubernetesSnapshotSchema,
  PortainerKubernetesStorageClassConfigSchema,
  PortainerPairSchema,
  PortainerPerformanceMetricsSchema,
  PortainerQuayRegistryDataSchema,
  PortainerRegistrySchema,
  PortainerRegistryAccessPoliciesSchema,
  PortainerRegistryAccessesSchema,
  PortainerRegistryManagementConfigurationSchema,
  PortainerRegistryTypeSchema,
  PortainerTLSConfigurationSchema,
  PortainerTeamAccessPoliciesSchema,
  PortainerUserAccessPoliciesSchema,
  ReleaseChartSchema,
  ReleaseChartReferenceSchema,
  ReleaseDependencySchema,
  ReleaseFileSchema,
  ReleaseHookExecutionSchema,
  ReleaseInfoSchema,
  ReleaseLockSchema,
  ReleaseMaintainerSchema,
  ReleaseMetadataSchema,
  ReleaseReleaseSchema,
  ReleaseReleaseElementSchema,
  ReleaseValuesSchema,
  SwarmServiceUpdateResponseSchema,
  UnstructuredUnstructuredSchema,
} from '../../components/schemas'
import { EndpointsModel } from './model'

export const endpoints = new Elysia()
  .model({
    EdgeDeployerOptionsPayload: EdgeDeployerOptionsPayloadSchema,
    EdgeRegistryCredentials: EdgeRegistryCredentialsSchema,
    EdgeStackPayload: EdgeStackPayloadSchema,
    EndpointsEnvironmentSummaryCountsResponse: EndpointsEnvironmentSummaryCountsResponseSchema,
    EndpointsDockerhubStatusResponse: EndpointsDockerhubStatusResponseSchema,
    EndpointsEndpointDeleteBatchPartialResponse: EndpointsEndpointDeleteBatchPartialResponseSchema,
    EndpointsEndpointDeleteBatchPayload: EndpointsEndpointDeleteBatchPayloadSchema,
    EndpointsEndpointDeleteRequest: EndpointsEndpointDeleteRequestSchema,
    EndpointsEndpointSettingsUpdatePayload: EndpointsEndpointSettingsUpdatePayloadSchema,
    EndpointsEndpointUpdatePayload: EndpointsEndpointUpdatePayloadSchema,
    EndpointsEndpointUpdateRelationsPayload: EndpointsEndpointUpdateRelationsPayloadSchema,
    EndpointsForceUpdateServicePayload: EndpointsForceUpdateServicePayloadSchema,
    EndpointsGroupCount: EndpointsGroupCountSchema,
    EndpointsHealthCounts: EndpointsHealthCountsSchema,
    EndpointsPlatformCounts: EndpointsPlatformCountsSchema,
    EndpointsRegistryAccessPayload: EndpointsRegistryAccessPayloadSchema,
    FilesystemDirEntry: FilesystemDirEntrySchema,
    GithubComPortainerPortainerPkgLibhelmReleaseHook:
      GithubComPortainerPortainerPkgLibhelmReleaseHookSchema,
    HelmInstallChartPayload: HelmInstallChartPayloadSchema,
    PortainerAccessPolicy: PortainerAccessPolicySchema,
    PortainerAzureCredentials: PortainerAzureCredentialsSchema,
    PortainerDiagnosticsData: PortainerDiagnosticsDataSchema,
    PortainerDockerSnapshot: PortainerDockerSnapshotSchema,
    PortainerDockerSnapshotRaw: PortainerDockerSnapshotRawSchema,
    PortainerEcrData: PortainerEcrDataSchema,
    PortainerEndpoint: PortainerEndpointSchema,
    PortainerEndpointSecuritySettings: PortainerEndpointSecuritySettingsSchema,
    PortainerEndpointStatus: PortainerEndpointStatusSchema,
    PortainerEndpointType: PortainerEndpointTypeSchema,
    PortainerEnvironmentAgentData: PortainerEnvironmentAgentDataSchema,
    PortainerEnvironmentEdgeSettings: PortainerEnvironmentEdgeSettingsSchema,
    PortainerGithubRegistryData: PortainerGithubRegistryDataSchema,
    PortainerGitlabRegistryData: PortainerGitlabRegistryDataSchema,
    PortainerHelmConfig: PortainerHelmConfigSchema,
    PortainerKubernetesConfiguration: PortainerKubernetesConfigurationSchema,
    PortainerKubernetesData: PortainerKubernetesDataSchema,
    PortainerKubernetesFlags: PortainerKubernetesFlagsSchema,
    PortainerKubernetesIngressClassConfig: PortainerKubernetesIngressClassConfigSchema,
    PortainerKubernetesSnapshot: PortainerKubernetesSnapshotSchema,
    PortainerKubernetesStorageClassConfig: PortainerKubernetesStorageClassConfigSchema,
    PortainerPair: PortainerPairSchema,
    PortainerPerformanceMetrics: PortainerPerformanceMetricsSchema,
    PortainerQuayRegistryData: PortainerQuayRegistryDataSchema,
    PortainerRegistry: PortainerRegistrySchema,
    PortainerRegistryAccessPolicies: PortainerRegistryAccessPoliciesSchema,
    PortainerRegistryAccesses: PortainerRegistryAccessesSchema,
    PortainerRegistryManagementConfiguration: PortainerRegistryManagementConfigurationSchema,
    PortainerRegistryType: PortainerRegistryTypeSchema,
    PortainerTLSConfiguration: PortainerTLSConfigurationSchema,
    PortainerTeamAccessPolicies: PortainerTeamAccessPoliciesSchema,
    PortainerUserAccessPolicies: PortainerUserAccessPoliciesSchema,
    ReleaseChart: ReleaseChartSchema,
    ReleaseChartReference: ReleaseChartReferenceSchema,
    ReleaseDependency: ReleaseDependencySchema,
    ReleaseFile: ReleaseFileSchema,
    ReleaseHookExecution: ReleaseHookExecutionSchema,
    ReleaseInfo: ReleaseInfoSchema,
    ReleaseLock: ReleaseLockSchema,
    ReleaseMaintainer: ReleaseMaintainerSchema,
    ReleaseMetadata: ReleaseMetadataSchema,
    ReleaseRelease: ReleaseReleaseSchema,
    ReleaseReleaseElement: ReleaseReleaseElementSchema,
    ReleaseValues: ReleaseValuesSchema,
    SwarmServiceUpdateResponse: SwarmServiceUpdateResponseSchema,
    UnstructuredUnstructured: UnstructuredUnstructuredSchema,
  })
  .get('/endpoints', ({ query }) => { throw new Error('Not implemented') }, {
    query: EndpointsModel.EndpointListQuery,
    response: { 200: EndpointsModel.EndpointListResponse200, 500: t.Void() },
    detail: {
      tags: ['endpoints'],
      summary: 'List environments(endpoints)',
      description:
        'List all environments(endpoints) based on the current user authorizations. Will\nreturn all environments(endpoints) if using an administrator or team leader account otherwise it will\nonly return authorized environments(endpoints).\n**Access policy**: restricted',
      operationId: 'EndpointList',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .post('/endpoints', ({ body }) => { throw new Error('Not implemented') }, {
    body: EndpointsModel.EndpointCreateBody,
    response: { 200: 'PortainerEndpoint', 400: t.Void(), 409: t.Void(), 500: t.Void() },
    detail: {
      tags: ['endpoints'],
      summary: 'Create a new environment(endpoint)',
      description:
        'Create a new environment(endpoint) that will be used to manage an environment(endpoint).\n**Access policy**: administrator',
      operationId: 'EndpointCreate',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .delete('/endpoints', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EndpointsEndpointDeleteBatchPayload',
    response: {
      204: t.Void(),
      207: 'EndpointsEndpointDeleteBatchPartialResponse',
      400: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['endpoints'],
      summary: 'Remove multiple environments',
      description:
        'Deprecated: use the `POST` endpoint instead.\nRemove multiple environments and optionally clean-up associated resources.\n**Access policy**: Administrator only.',
      operationId: 'EndpointDeleteBatchDeprecated',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .get('/endpoints/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.EndpointInspectParams,
    query: EndpointsModel.EndpointInspectQuery,
    response: { 200: 'PortainerEndpoint', 400: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['endpoints'],
      summary: 'Inspect an environment(endpoint)',
      description:
        'Retrieve details about an environment(endpoint).\n**Access policy**: restricted',
      operationId: 'EndpointInspect',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .put('/endpoints/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.EndpointUpdateParams,
    body: 'EndpointsEndpointUpdatePayload',
    response: {
      200: 'PortainerEndpoint',
      400: t.Void(),
      404: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['endpoints'],
      summary: 'Update an environment(endpoint)',
      description: 'Update an environment(endpoint).\n**Access policy**: authenticated',
      operationId: 'EndpointUpdate',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .delete('/endpoints/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.EndpointDeleteParams,
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['endpoints'],
      summary: 'Remove an environment',
      description:
        'Remove the environment associated to the specified identifier and optionally clean-up associated resources.\n**Access policy**: Administrator only.',
      operationId: 'EndpointDelete',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .put('/endpoints/:id/association', ({ params }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.EndpointAssociationDeleteParams,
    response: { 204: t.Void(), 400: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['endpoints'],
      summary: 'De-association an edge environment(endpoint)',
      description:
        'De-association an edge environment(endpoint).\n**Access policy**: administrator',
      operationId: 'EndpointAssociationDelete',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .post('/endpoints/:id/docker/v2/browse/put', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.postEndpointsByIdDockerV2BrowsePutParams,
    query: EndpointsModel.postEndpointsByIdDockerV2BrowsePutQuery,
    body: EndpointsModel.postEndpointsByIdDockerV2BrowsePutBody,
    response: { 204: t.Void(), 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['endpoints'],
      summary:
        'Upload a file under a specific path on the file system of an environment (endpoint)',
      description:
        'Use this environment(endpoint) to upload TLS files.\n**Access policy**: administrator',
      operationId: 'postEndpointsByIdDockerV2BrowsePut',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .get('/endpoints/:id/dockerhub/:registryId', ({ params }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.endpointDockerhubStatusParams,
    response: {
      200: 'EndpointsDockerhubStatusResponse',
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['endpoints'],
      summary: 'fetch docker pull limits',
      description:
        'get docker pull limits for a docker hub registry in the environment\n**Access policy**:',
      operationId: 'endpointDockerhubStatus',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .post('/endpoints/:id/edge/jobs/:jobID/logs', ({ params }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.postEndpointsByIdEdgeJobsByJobIDLogsParams,
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['edge_agent'],
      summary: 'Update the logs collected from an Edge Job',
      description: '**Access policy**: Edge agent only — requires X-PortainerAgent-EdgeID header',
      operationId: 'postEndpointsByIdEdgeJobsByJobIDLogs',
    },
  })
  .get('/endpoints/:id/edge/stacks/:stackId', ({ params }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.getEndpointsByIdEdgeStacksByStackIdParams,
    response: { 200: 'EdgeStackPayload', 400: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['edge_agent', 'edge_stacks'],
      summary: 'Inspect an Edge Stack for an Environment',
      description: '**Access policy**: Edge agent only — requires X-PortainerAgent-EdgeID header',
      operationId: 'getEndpointsByIdEdgeStacksByStackId',
    },
  })
  .get('/endpoints/:id/edge/status', ({ params }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.EndpointEdgeStatusInspectParams,
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['edge_agent'],
      summary: 'Get environment status',
      description:
        'Endpoint for edge agent to check status of environment\n**Access policy**: Edge agent only — requires X-PortainerAgent-EdgeID header',
      operationId: 'EndpointEdgeStatusInspect',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .put('/endpoints/:id/forceupdateservice', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.endpointForceUpdateServiceParams,
    body: 'EndpointsForceUpdateServicePayload',
    response: {
      200: 'SwarmServiceUpdateResponse',
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['endpoints'],
      summary: 'force update a docker service',
      description: 'force update a docker service\n**Access policy**: authenticated',
      operationId: 'endpointForceUpdateService',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .get('/endpoints/:id/kubernetes/helm', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.HelmListParams,
    query: EndpointsModel.HelmListQuery,
    response: {
      200: EndpointsModel.HelmListResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['helm'],
      summary: 'List Helm Releases',
      description: '**Access policy**: authenticated',
      operationId: 'HelmList',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .post('/endpoints/:id/kubernetes/helm', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.HelmInstallParams,
    query: EndpointsModel.HelmInstallQuery,
    body: 'HelmInstallChartPayload',
    response: { 201: 'ReleaseRelease', 400: t.Void(), 401: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['helm'],
      summary: 'Install Helm Chart',
      description: '**Access policy**: authenticated',
      operationId: 'HelmInstall',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .get('/endpoints/:id/kubernetes/helm/:release', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.HelmGetParams,
    query: EndpointsModel.HelmGetQuery,
    response: {
      200: 'ReleaseRelease',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['helm'],
      summary: 'Get a helm release',
      description:
        'Get details of a helm release by release name\n**Access policy**: authenticated',
      operationId: 'HelmGet',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .delete('/endpoints/:id/kubernetes/helm/:release', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.HelmDeleteParams,
    query: EndpointsModel.HelmDeleteQuery,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['helm'],
      summary: 'Delete Helm Release',
      description: '**Access policy**: authenticated',
      operationId: 'HelmDelete',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .get('/endpoints/:id/kubernetes/helm/:release/history', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.HelmGetHistoryParams,
    query: EndpointsModel.HelmGetHistoryQuery,
    response: {
      200: EndpointsModel.HelmGetHistoryResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['helm'],
      summary: 'Get a historical list of releases',
      description:
        'Get a historical list of releases by release name\n**Access policy**: authenticated',
      operationId: 'HelmGetHistory',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .post('/endpoints/:id/kubernetes/helm/:release/rollback', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.HelmRollbackParams,
    query: EndpointsModel.HelmRollbackQuery,
    response: {
      200: 'ReleaseRelease',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['helm'],
      summary: 'Rollback a helm release',
      description:
        'Rollback a helm release to a previous revision\n**Access policy**: authenticated',
      operationId: 'HelmRollback',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .get('/endpoints/:id/registries', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.endpointRegistriesListParams,
    query: EndpointsModel.endpointRegistriesListQuery,
    response: { 200: EndpointsModel.endpointRegistriesListResponse200, 500: t.Void() },
    detail: {
      tags: ['endpoints'],
      summary: 'List Registries on environment',
      description:
        'List all registries based on the current user authorizations in current environment.\n**Access policy**: authenticated',
      operationId: 'endpointRegistriesList',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .put('/endpoints/:id/registries/:registryId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.endpointRegistryAccessParams,
    body: 'EndpointsRegistryAccessPayload',
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['endpoints'],
      summary: 'update registry access for environment',
      description: '**Access policy**: authenticated',
      operationId: 'endpointRegistryAccess',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .put('/endpoints/:id/settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.EndpointSettingsUpdateParams,
    body: 'EndpointsEndpointSettingsUpdatePayload',
    response: { 200: 'PortainerEndpoint', 400: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['endpoints'],
      summary: 'Update settings for an environment(endpoint)',
      description:
        'Update settings for an environment(endpoint).\n**Access policy**: authenticated',
      operationId: 'EndpointSettingsUpdate',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .post('/endpoints/:id/snapshot', ({ params }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.EndpointSnapshotParams,
    response: { 204: t.Void(), 400: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['endpoints'],
      summary: 'Snapshots an environment(endpoint)',
      description: 'Snapshots an environment(endpoint)\n**Access policy**: administrator',
      operationId: 'EndpointSnapshot',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .post('/endpoints/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EndpointsEndpointDeleteBatchPayload',
    response: {
      204: t.Void(),
      207: 'EndpointsEndpointDeleteBatchPartialResponse',
      400: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['endpoints'],
      summary: 'Remove multiple environments',
      description:
        'Remove multiple environments and optionally clean-up associated resources.\n**Access policy**: Administrator only.',
      operationId: 'EndpointDeleteBatch',
      security: [{ ApiKeyAuth: [], jwt: [] }],
    },
  })
  .post('/endpoints/global-key', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['endpoints'],
      summary: 'Create or retrieve the endpoint for an EdgeID',
      operationId: 'EndpointCreateGlobalKey',
    },
  })
  .put('/endpoints/relations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EndpointsEndpointUpdateRelationsPayload',
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['endpoints'],
      summary: 'Update relations for a list of environments',
      description:
        'Update relations for a list of environments\nEdge groups, tags and environment group can be updated.\n\n**Access policy**: administrator',
      operationId: 'EndpointUpdateRelations',
      security: [{ jwt: [] }],
    },
  })
  .post('/endpoints/snapshot', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), 500: t.Void() },
    detail: {
      tags: ['endpoints'],
      summary: 'Snapshot all environments(endpoints)',
      description: 'Snapshot all environments(endpoints)\n**Access policy**: administrator',
      operationId: 'EndpointSnapshots',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .get('/endpoints/summary', () => { throw new Error('Not implemented') }, {
    response: { 200: 'EndpointsEnvironmentSummaryCountsResponse', 500: t.Void() },
    detail: {
      tags: ['endpoints'],
      summary: 'Get environment summary counts',
      description:
        'Returns counts of environments by status (up, down) and ungrouped environments (unassigned), plus breakdowns by group, type, and health.\n**Access policy**: restricted',
      operationId: 'EndpointSummaryCounts',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
