import { Elysia, t } from 'elysia'
import {
  AuthUserSchema,
  AuthUserLimitedSchema,
  ConnectConnectorSchema,
  ConnectConnectorListSchema,
  ConnectConnectorProjectConnectionListSchema,
  ConnectConnectorUpdateDataSchema,
  ConnectConnectorUpdateResultSchema,
  ConnectErrorSchema,
  ConnectPaginationSchema,
  ConnectProjectConnectionSchema,
  ConnectProjectConnectorConnectionListSchema,
  ConnectReconsentSchema,
  ConnectServiceSyncSchema,
  ConnectServiceSyncErrorSchema,
  ConnectTriggerConfigurationSchema,
  ConnectTriggerDestinationSchema,
  ConnectUpdateConnectorRequestSchema,
  DriveSchema,
  FlagSchema,
  InvitedTeamMemberSchema,
  MarketplaceFlagSchema,
  NamedSandboxSchema,
  PaginationSchema,
  SandboxForwardRuleSchema,
  SandboxInjectionRuleSchema,
  SandboxNetworkPolicySchema,
  SandboxPublicRouteSchema,
  SandboxResponseRuleSchema,
  SessionSchema,
  SessionCommandSchema,
  SnapshotSchema,
  TeamSchema,
  TeamLimitedSchema,
} from '../../components/schemas'
import { V2Model } from './model'

export const v2 = new Elysia()
  .model({
    AuthUser: AuthUserSchema,
    AuthUserLimited: AuthUserLimitedSchema,
    ConnectConnector: ConnectConnectorSchema,
    ConnectConnectorList: ConnectConnectorListSchema,
    ConnectConnectorProjectConnectionList: ConnectConnectorProjectConnectionListSchema,
    ConnectConnectorUpdateData: ConnectConnectorUpdateDataSchema,
    ConnectConnectorUpdateResult: ConnectConnectorUpdateResultSchema,
    ConnectError: ConnectErrorSchema,
    ConnectPagination: ConnectPaginationSchema,
    ConnectProjectConnection: ConnectProjectConnectionSchema,
    ConnectProjectConnectorConnectionList: ConnectProjectConnectorConnectionListSchema,
    ConnectReconsent: ConnectReconsentSchema,
    ConnectServiceSync: ConnectServiceSyncSchema,
    ConnectServiceSyncError: ConnectServiceSyncErrorSchema,
    ConnectTriggerConfiguration: ConnectTriggerConfigurationSchema,
    ConnectTriggerDestination: ConnectTriggerDestinationSchema,
    ConnectUpdateConnectorRequest: ConnectUpdateConnectorRequestSchema,
    Drive: DriveSchema,
    Flag: FlagSchema,
    InvitedTeamMember: InvitedTeamMemberSchema,
    MarketplaceFlag: MarketplaceFlagSchema,
    NamedSandbox: NamedSandboxSchema,
    Pagination: PaginationSchema,
    SandboxForwardRule: SandboxForwardRuleSchema,
    SandboxInjectionRule: SandboxInjectionRuleSchema,
    SandboxNetworkPolicy: SandboxNetworkPolicySchema,
    SandboxPublicRoute: SandboxPublicRouteSchema,
    SandboxResponseRule: SandboxResponseRuleSchema,
    Session: SessionSchema,
    SessionCommand: SessionCommandSchema,
    Snapshot: SnapshotSchema,
    Team: TeamSchema,
    TeamLimited: TeamLimitedSchema,
  })
  .get('/v2/projects/:projectIdOrName/checks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.listProjectChecksParams,
    query: V2Model.listProjectChecksQuery,
    response: {
      200: V2Model.listProjectChecksResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['checks-v2'],
      summary: 'List all checks for a project',
      description: 'List all checks for a project, optionally filtered by target.',
      operationId: 'listProjectChecks',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v2/projects/:projectIdOrName/checks', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.createProjectCheckParams,
    query: V2Model.createProjectCheckQuery,
    body: V2Model.createProjectCheckBody,
    response: {
      200: V2Model.createProjectCheckResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['checks-v2'],
      summary: 'Create a check',
      description: 'Creates a new check for a project.',
      operationId: 'createProjectCheck',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v2/projects/:projectIdOrName/checks/:checkId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.getProjectCheckParams,
    query: V2Model.getProjectCheckQuery,
    response: {
      200: V2Model.getProjectCheckResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['checks-v2'],
      summary: 'Get a check',
      description: 'Return a detailed response for a single check.',
      operationId: 'getProjectCheck',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/v2/projects/:projectIdOrName/checks/:checkId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.deleteProjectCheckParams,
    query: V2Model.deleteProjectCheckQuery,
    response: {
      200: V2Model.deleteProjectCheckResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['checks-v2'],
      summary: 'Delete a check',
      description: 'Delete an existing check and all of its runs.',
      operationId: 'deleteProjectCheck',
      security: [{ bearerToken: [] }],
    },
  })
  .patch('/v2/projects/:projectIdOrName/checks/:checkId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.updateProjectCheckParams,
    query: V2Model.updateProjectCheckQuery,
    body: V2Model.updateProjectCheckBody,
    response: {
      200: V2Model.updateProjectCheckResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['checks-v2'],
      summary: 'Update a check',
      description: 'Update an existing check.',
      operationId: 'updateProjectCheck',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v2/projects/:projectIdOrName/checks/:checkId/runs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.listCheckRunsParams,
    query: V2Model.listCheckRunsQuery,
    response: {
      200: V2Model.listCheckRunsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['checks-v2'],
      summary: 'List runs for a check',
      description: 'List all runs associated with a given check.',
      operationId: 'listCheckRuns',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v2/deployments/:deploymentId/check-runs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.listDeploymentCheckRunsParams,
    query: V2Model.listDeploymentCheckRunsQuery,
    response: {
      200: V2Model.listDeploymentCheckRunsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['checks-v2'],
      summary: 'List check runs for a deployment',
      description: 'List all check runs for a deployment.',
      operationId: 'listDeploymentCheckRuns',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v2/deployments/:deploymentId/check-runs', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.createDeploymentCheckRunParams,
    query: V2Model.createDeploymentCheckRunQuery,
    body: V2Model.createDeploymentCheckRunBody,
    response: {
      200: V2Model.createDeploymentCheckRunResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['checks-v2'],
      summary: 'Create a check run',
      description: 'Creates a new check run for a deployment.',
      operationId: 'createDeploymentCheckRun',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v2/deployments/:deploymentId/check-runs/:checkRunId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.getDeploymentCheckRunParams,
    query: V2Model.getDeploymentCheckRunQuery,
    response: {
      200: V2Model.getDeploymentCheckRunResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['checks-v2'],
      summary: 'Get a check run',
      description: 'Return a detailed response for a single check run.',
      operationId: 'getDeploymentCheckRun',
      security: [{ bearerToken: [] }],
    },
  })
  .patch('/v2/deployments/:deploymentId/check-runs/:checkRunId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.updateDeploymentCheckRunParams,
    query: V2Model.updateDeploymentCheckRunQuery,
    body: V2Model.updateDeploymentCheckRunBody,
    response: {
      200: V2Model.updateDeploymentCheckRunResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      413: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['checks-v2'],
      summary: 'Update a check run',
      description: 'Update an existing check run for a deployment.',
      operationId: 'updateDeploymentCheckRun',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v2/connect/connectors', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.listConnectorsQuery,
    response: {
      200: 'ConnectConnectorList',
      400: 'ConnectError',
      401: 'ConnectError',
      403: 'ConnectError',
      404: 'ConnectError',
      409: 'ConnectError',
      410: 'ConnectError',
      422: 'ConnectError',
      500: 'ConnectError',
      501: t.Void(),
      504: t.Void(),
    },
    detail: {
      tags: ['connect'],
      summary: 'List connectors',
      description: 'List connectors that belong to a team.',
      operationId: 'listConnectors',
      security: [{ bearerToken: [] }],
    },
  })
  .patch('/v2/connect/connectors/:connector', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.updateConnectorParams,
    query: V2Model.updateConnectorQuery,
    body: 'ConnectUpdateConnectorRequest',
    response: {
      200: 'ConnectConnectorUpdateResult',
      400: 'ConnectError',
      401: 'ConnectError',
      403: 'ConnectError',
      404: 'ConnectError',
      409: 'ConnectError',
      410: 'ConnectError',
      422: 'ConnectError',
      500: 'ConnectError',
      501: t.Void(),
      502: 'ConnectError',
      504: t.Void(),
    },
    detail: {
      tags: ['connect'],
      summary: 'Update a connector',
      description:
        'Update a connector and return the connector with any service-side update signals that the caller must handle.',
      operationId: 'updateConnector',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v2/connect/connectors/:connector/projects', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.listConnectorProjectConnectionsParams,
    query: V2Model.listConnectorProjectConnectionsQuery,
    response: {
      200: 'ConnectConnectorProjectConnectionList',
      400: 'ConnectError',
      401: 'ConnectError',
      403: 'ConnectError',
      404: 'ConnectError',
      409: 'ConnectError',
      410: 'ConnectError',
      500: 'ConnectError',
    },
    detail: {
      tags: ['connect'],
      summary: 'List projects for a connector',
      description:
        'List the projects connected to a connector and the environments where each connection is available.',
      operationId: 'listConnectorProjectConnections',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v2/connect/projects/:projectId/connectors', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.listProjectConnectorConnectionsParams,
    query: V2Model.listProjectConnectorConnectionsQuery,
    response: {
      200: 'ConnectProjectConnectorConnectionList',
      400: 'ConnectError',
      401: 'ConnectError',
      403: 'ConnectError',
      404: 'ConnectError',
      410: 'ConnectError',
    },
    detail: {
      tags: ['connect'],
      summary: 'List connectors for a project',
      description:
        'List the connectors connected to a project and the environments where each connection is available.',
      operationId: 'listProjectConnectorConnections',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v2/domains/:domain/records', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.createRecordParams,
    query: V2Model.createRecordQuery,
    body: V2Model.createRecordBody,
    response: {
      200: V2Model.createRecordResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['dns'],
      summary: 'Create a DNS record',
      description: 'Creates a DNS record for a domain.',
      operationId: 'createRecord',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/v2/domains/:domain/records/:recordId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.removeRecordParams,
    query: V2Model.removeRecordQuery,
    response: {
      200: V2Model.removeRecordResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['dns'],
      summary: 'Delete a DNS record',
      description: 'Removes an existing DNS record from a domain name.',
      operationId: 'removeRecord',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v2/projects/:projectIdOrName/feature-flags/flags', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.listFlagsV2Params,
    query: V2Model.listFlagsV2Query,
    response: {
      200: V2Model.listFlagsV2Response200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['feature-flags'],
      summary: 'List flags',
      description: 'Retrieve feature flags for a project. Returns an opaque cursor for pagination.',
      operationId: 'listFlagsV2',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v2/teams/:teamId/feature-flags/flags', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.listTeamFlagsV2Params,
    query: V2Model.listTeamFlagsV2Query,
    response: {
      200: V2Model.listTeamFlagsV2Response200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['feature-flags'],
      summary: 'List all flags for a team',
      description:
        'Retrieve all feature flags for a team across all projects. Returns an opaque cursor for pagination.',
      operationId: 'listTeamFlagsV2',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v2/integrations/log-drains', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.getIntegrationLogDrainsQuery,
    response: {
      200: V2Model.getIntegrationLogDrainsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['logDrains'],
      summary: 'Retrieves a list of Integration log drains (deprecated)',
      description:
        'Retrieves a list of all Integration log drains that are defined for the authenticated user or team. When using an OAuth2 token, the list is limited to log drains created by the authenticated integration.',
      operationId: 'getIntegrationLogDrains',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v2/integrations/log-drains', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V2Model.createLogDrainQuery,
    body: V2Model.createLogDrainBody,
    response: {
      200: V2Model.createLogDrainResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['logDrains'],
      summary: 'Creates a new Integration Log Drain (deprecated)',
      description:
        'Creates an Integration log drain. This endpoint must be called with an OAuth2 client (integration), since log drains are tied to integrations. If it is called with a different token type it will produce a 400 error.',
      operationId: 'createLogDrain',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v2/observability/query', ({ body }) => { throw new Error('Not implemented') }, {
    body: V2Model.createObservabilityQueryBody,
    response: {
      200: V2Model.createObservabilityQueryResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      408: t.Void(),
      410: t.Void(),
      413: t.Void(),
      422: t.Void(),
      500: t.Void(),
      503: t.Void(),
    },
    detail: { tags: [], operationId: 'createObservabilityQuery' },
  })
  .get('/v2/observability/schema', () => { throw new Error('Not implemented') }, {
    response: {
      200: V2Model.getObservabilitySchemaResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: { tags: [], operationId: 'getObservabilitySchema' },
  })
  .get('/v2/observability/schema/:metricId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getObservabilitySchemaByMetricIdParams,
    response: {
      200: V2Model.getObservabilitySchemaByMetricIdResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: { tags: [], operationId: 'getObservabilitySchemaByMetricId' },
  })
  .get('/v2/sandboxes', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.listNamedSandboxesQuery,
    response: {
      200: V2Model.listNamedSandboxesResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['sandboxes'],
      summary: 'List sandboxes',
      description:
        'Retrieves a paginated list of named sandboxes belonging to a specific project. Results can be sorted by creation time or name, and optionally filtered by name prefix or status. Overdue sessions for running and stopping sandboxes are recovered before returning the page, so an entry may no longer match its queried status after recovery.',
      operationId: 'listNamedSandboxes',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v2/sandboxes', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V2Model.createSandboxesV2Query,
    body: V2Model.createSandboxesV2Body,
    response: {
      200: V2Model.createSandboxesV2Response200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
      422: t.Void(),
      429: t.Void(),
      500: t.Void(),
      502: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['sandboxes'],
      summary: 'Create a named sandbox',
      description:
        'Creates a named sandbox environment. Named sandboxes have a unique name within a project and support automatic snapshotting on shutdown.',
      operationId: 'createSandboxesV2',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v2/sandboxes/drives', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.listDrivesQuery,
    response: {
      200: V2Model.listDrivesResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['sandboxes'],
      summary:
        'Deprecated: Use GET /v1/drives. Requires the read:drive app scope instead of read:sandbox, and drive:list instead of vercelRun:read. List drives',
      description: 'Retrieves a paginated list of drives belonging to a specific project.',
      operationId: 'listDrives',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v2/sandboxes/drives/:nameOrId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.getDriveParams,
    query: V2Model.getDriveQuery,
    response: {
      200: V2Model.getDriveResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['sandboxes'],
      summary:
        'Deprecated: Use GET /v1/drives/:nameOrId. Requires the read:drive app scope instead of read:sandbox, and drive:read instead of vercelRun:read. Get a drive',
      description:
        "Gets an existing drive by project and name or drive ID. Returns 404 if doesn't exist.",
      operationId: 'getDrive',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/v2/sandboxes/drives/:nameOrId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.deleteDriveParams,
    query: V2Model.deleteDriveQuery,
    response: {
      200: V2Model.deleteDriveResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['sandboxes'],
      summary:
        'Deprecated: Use DELETE /v1/drives/:nameOrId. Requires the read-write:drive app scope instead of read-write:sandbox, and drive:delete instead of vercelRun:delete.\nEmits drive-deleted activity events instead of sandbox-drive-deleted. Delete a drive',
      description:
        'Deletes a drive by project and name or drive ID. Attached drives cannot be deleted. Stop or replace the session currently using the drive before retrying deletion.',
      operationId: 'deleteDrive',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v2/sandboxes/drives/:nameOrId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.getOrCreateDriveParams,
    query: V2Model.getOrCreateDriveQuery,
    body: V2Model.getOrCreateDriveBody,
    response: {
      200: V2Model.getOrCreateDriveResponse200,
      201: V2Model.getOrCreateDriveResponse201,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
      422: t.Void(),
      429: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['sandboxes'],
      summary:
        'Deprecated: Use POST /v1/drives/:name. Requires the read-write:drive app scope instead of read-write:sandbox, and drive:create instead of vercelRun:create.\nEmits drive-created activity events instead of sandbox-drive-created. Get or create a drive',
      description:
        'Gets an existing drive by project and name, or creates it when it does not exist.',
      operationId: 'getOrCreateDrive',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v2/sandboxes/drives/:nameOrId/fork', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.forkDriveParams,
    query: V2Model.forkDriveQuery,
    body: V2Model.forkDriveBody,
    response: {
      201: V2Model.forkDriveResponse201,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
      422: t.Void(),
      429: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['sandboxes'],
      summary:
        'Deprecated: Use POST /v1/drives/:name/fork. Requires the read-write:drive app scope instead of read-write:sandbox, and drive:read and drive:create instead of vercelRun:read and vercelRun:create.\nEmits drive-created activity events instead of sandbox-drive-created. Fork a drive',
      description:
        'Fork the provided drive into a new one with the provided name, inheriting the region and max size.',
      operationId: 'forkDrive',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v2/sandboxes/snapshots', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.listSessionSnapshotsQuery,
    response: {
      200: V2Model.listSessionSnapshotsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      422: t.Void(),
      429: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['sandboxes'],
      summary: 'List snapshots',
      description: 'Retrieves a paginated list of snapshots for a specific project.',
      operationId: 'listSessionSnapshots',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v2/sandboxes/snapshots/:snapshotId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.getSessionSnapshotParams,
    query: V2Model.getSessionSnapshotQuery,
    response: {
      200: V2Model.getSessionSnapshotResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['sandboxes'],
      summary: 'Get a snapshot',
      description:
        'Retrieves detailed information about a specific snapshot, including its creation time, size, expiration date, and the source session it was created from.',
      operationId: 'getSessionSnapshot',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/v2/sandboxes/snapshots/:snapshotId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.deleteSessionSnapshotParams,
    query: V2Model.deleteSessionSnapshotQuery,
    response: {
      200: V2Model.deleteSessionSnapshotResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['sandboxes'],
      summary: 'Delete a snapshot',
      description:
        'Permanently deletes a snapshot and frees its associated storage. This action cannot be undone. After deletion, the snapshot can no longer be used to create new sessions.',
      operationId: 'deleteSessionSnapshot',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v2/sandboxes/sessions', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.listSessionsQuery,
    response: {
      200: V2Model.listSessionsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      422: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['sandboxes'],
      summary: 'List sessions',
      description:
        'Retrieves a paginated list of sessions belonging to a specific sandbox. Results are sorted by creation time and paginated using an opaque cursor.',
      operationId: 'listSessions',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v2/sandboxes/sessions/:sessionId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.getSessionParams,
    query: V2Model.getSessionQuery,
    response: {
      200: V2Model.getSessionResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      422: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['sandboxes'],
      summary: 'Get a session',
      description:
        'Retrieves detailed information about a specific session, including its current status, resource configuration, and exposed routes.',
      operationId: 'getSession',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v2/sandboxes/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.getNamedSandboxParams,
    query: V2Model.getNamedSandboxQuery,
    response: {
      200: V2Model.getNamedSandboxResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
      422: t.Void(),
      429: t.Void(),
      500: t.Void(),
      502: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['sandboxes'],
      summary: 'Get a named sandbox',
      description:
        'Retrieves a named sandbox by name, including its current sandbox and routes. If the sandbox is stopped and resume is true, a new sandbox will be created from the most recent snapshot. Returns 404 if the named sandbox or its configuration no longer exists.',
      operationId: 'getNamedSandbox',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/v2/sandboxes/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.deleteSandboxParams,
    query: V2Model.deleteSandboxQuery,
    response: {
      200: V2Model.deleteSandboxResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['sandboxes'],
      summary: 'Delete a sandbox',
      description:
        'Deletes a sandbox by name. If sandboxes are currently running, they will be stopped first. This operation deletes all sandbox entities with the given name and the named sandbox metadata. When the config item is already missing, the returned sandbox uses stored metadata and defaults; config fields may be stale.',
      operationId: 'deleteSandbox',
      security: [{ bearerToken: [] }],
    },
  })
  .patch('/v2/sandboxes/:name', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.updateSandboxParams,
    query: V2Model.updateSandboxQuery,
    body: V2Model.updateSandboxBody,
    response: {
      200: V2Model.updateSandboxResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      422: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['sandboxes'],
      summary: 'Update a sandbox',
      description:
        'Updates the configuration of a sandbox. Only the provided fields will be modified; omitted fields remain unchanged.',
      operationId: 'updateSandbox',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v2/sandboxes/sessions/:sessionId/cmd', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.listSessionCommandsParams,
    query: V2Model.listSessionCommandsQuery,
    response: {
      200: V2Model.listSessionCommandsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['sandboxes'],
      summary: 'List commands',
      description:
        'Retrieves a list of all commands that have been executed in a session, including their current status, exit codes, and execution times, ordered from the most recent to the oldest.',
      operationId: 'listSessionCommands',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v2/sandboxes/sessions/:sessionId/cmd', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.runSessionCommandParams,
    query: V2Model.runSessionCommandQuery,
    body: V2Model.runSessionCommandBody,
    response: {
      200: V2Model.runSessionCommandResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['sandboxes'],
      summary: 'Execute a command',
      description:
        'Executes a shell command inside a running session. The command runs asynchronously and returns immediately with a command ID that can be used to track its progress and retrieve its output. Optionally, use the `wait` parameter to stream the command status until completion. When `wait` is true, send `Accept: application/vnd.vercel.sandbox.command-stream+cbor-seq` to receive the stream as a CBOR Sequence (RFC 8742) instead of ND-JSON. Each item is a two-element array `[TYPE, PAYLOAD]`. `TYPE` is `1` for stdout or `2` for stderr with the raw output as a byte string, `3` for a stream failure with a `{ code, message }` map, or `128` for the `SessionCommand` as a map, sent when the command starts and again when it finishes.',
      operationId: 'runSessionCommand',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v2/sandboxes/sessions/:sessionId/cmd/:cmdId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.getSessionCommandParams,
    query: V2Model.getSessionCommandQuery,
    response: {
      200: V2Model.getSessionCommandResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['sandboxes'],
      summary: 'Get a command',
      description:
        'Retrieves the current status and details of a command executed in a session. Without `wait`, the stored command is returned as-is: its `exitCode` is `null` unless a previous request waited for the command to finish. Set `wait` to `true` to block until the command finishes and get its exit code.',
      operationId: 'getSessionCommand',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v2/sandboxes/sessions/:sessionId/cmd/:cmdId/kill', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.killSessionCommandParams,
    query: V2Model.killSessionCommandQuery,
    body: V2Model.killSessionCommandBody,
    response: {
      200: V2Model.killSessionCommandResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['sandboxes'],
      summary: 'Kill a command',
      description:
        'Sends a signal to terminate a running command in a session. The signal can be used to gracefully stop (SIGTERM) or forcefully kill (SIGKILL) the process. The command must still be running for this operation to succeed.',
      operationId: 'killSessionCommand',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v2/sandboxes/sessions/:sessionId/cmd/:cmdId/stdin', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.writeSessionCommandStdinParams,
    query: V2Model.writeSessionCommandStdinQuery,
    body: V2Model.writeSessionCommandStdinBody,
    response: {
      200: V2Model.writeSessionCommandStdinResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
      422: t.Void(),
      429: t.Void(),
      502: t.Void(),
      504: t.Void(),
    },
    detail: {
      tags: ['sandboxes'],
      summary: 'Write to command stdin',
      description:
        'Writes data to the stdin of a running command, and optionally closes it. The command must have been started with `attachStdin` set to true. Writes are applied in the order they are received. Send them one at a time to keep the data in order. A write returns once the command has accepted the data, and fails with a 504 after 30 seconds if the command is not reading stdin. Each write counts against the sandbox control plane rate limit, so batch small writes where possible. Set `offset` to the position in stdin where `data` starts to make a request safe to resend, for example after a 502 or 504: bytes the command has already received are skipped, and an offset past them fails with a 409. The response returns `bytesWritten`, the total written so far, and a 504 includes it in the error when the sandbox reports it. A request with no `data` and no `close` writes nothing and returns it.',
      operationId: 'writeSessionCommandStdin',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v2/sandboxes/sessions/:sessionId/cmd/:cmdId/logs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.getSessionCommandLogsParams,
    query: V2Model.getSessionCommandLogsQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['sandboxes'],
      summary: 'Stream command logs',
      description:
        'Streams the output of a command in real-time using newline-delimited JSON (ND-JSON). Each entry includes the output data and stream type. Stream types include `stdout`, `stderr`, and `error` (for stream failures). Send `Accept: application/vnd.vercel.sandbox.command-stream+cbor-seq` to receive the raw output bytes as a CBOR Sequence (RFC 8742) instead. Each item is a two-element array `[TYPE, PAYLOAD]`, where `TYPE` is `1` for stdout or `2` for stderr with the raw output as a byte string, or `3` for a stream failure with a `{ code, message }` map.',
      operationId: 'getSessionCommandLogs',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v2/sandboxes/sessions/:sessionId/stop', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.stopSessionParams,
    query: V2Model.stopSessionQuery,
    response: {
      200: V2Model.stopSessionResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      422: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['sandboxes'],
      summary: 'Stop a session',
      description:
        'Stops a running session and releases its allocated resources. All running processes within the session will be terminated. This action cannot be undone. A stopped session cannot be restarted.',
      operationId: 'stopSession',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v2/sandboxes/sessions/:sessionId/extend-timeout', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.extendSessionTimeoutParams,
    query: V2Model.extendSessionTimeoutQuery,
    body: V2Model.extendSessionTimeoutBody,
    response: {
      200: V2Model.extendSessionTimeoutResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      422: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['sandboxes'],
      summary: 'Extend session timeout',
      description:
        'Extends the maximum execution time of a running session. The session must be active and able to accept commands. The total timeout cannot exceed the maximum allowed limit for your account.',
      operationId: 'extendSessionTimeout',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v2/sandboxes/sessions/:sessionId/network-policy', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.updateSessionNetworkPolicyParams,
    query: V2Model.updateSessionNetworkPolicyQuery,
    body: V2Model.updateSessionNetworkPolicyBody,
    response: {
      200: V2Model.updateSessionNetworkPolicyResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      422: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['sandboxes'],
      summary: 'Update network policy',
      description:
        'Replaces the network access policy of a running session. Use this to control which external hosts the session can communicate with. This is a full replacement. Any previously configured network rules will be overwritten.',
      operationId: 'updateSessionNetworkPolicy',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v2/sandboxes/sessions/:sessionId/fs/read', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.readSessionFileParams,
    query: V2Model.readSessionFileQuery,
    body: V2Model.readSessionFileBody,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['sandboxes'],
      summary: 'Read a file',
      description:
        "Downloads the contents of a file from a session's filesystem. The file content is returned as a binary stream with appropriate Content-Disposition headers for file download.",
      operationId: 'readSessionFile',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v2/sandboxes/sessions/:sessionId/fs/mkdir', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.createSessionDirectoryParams,
    query: V2Model.createSessionDirectoryQuery,
    body: V2Model.createSessionDirectoryBody,
    response: {
      200: V2Model.createSessionDirectoryResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['sandboxes'],
      summary: 'Create a directory',
      description:
        "Creates a new directory in a session's filesystem. By default, parent directories are created recursively if they don't exist (similar to `mkdir -p`).",
      operationId: 'createSessionDirectory',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v2/sandboxes/sessions/:sessionId/fs/write', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.writeSessionFilesParams,
    query: V2Model.writeSessionFilesQuery,
    headers: V2Model.writeSessionFilesHeaders,
    response: {
      200: V2Model.writeSessionFilesResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['sandboxes'],
      summary: 'Write files',
      description:
        "Uploads and extracts files to a session's filesystem. Files must be uploaded as a gzipped tarball (`.tar.gz`) with the `Content-Type` header set to `application/gzip`. The tarball contents are extracted to the session's working directory, or to a custom directory specified via the `x-cwd` header.",
      operationId: 'writeSessionFiles',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v2/sandboxes/sessions/:sessionId/snapshot', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.createSandboxesSessionsBySessionIdSnapshotV2Params,
    query: V2Model.createSandboxesSessionsBySessionIdSnapshotV2Query,
    body: V2Model.createSandboxesSessionsBySessionIdSnapshotV2Body,
    response: {
      201: V2Model.createSandboxesSessionsBySessionIdSnapshotV2Response201,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      422: t.Void(),
      429: t.Void(),
      500: t.Void(),
      504: t.Void(),
    },
    detail: {
      tags: ['sandboxes'],
      summary: 'Create a snapshot',
      description:
        "Creates a point-in-time snapshot of a running session's filesystem. Snapshots can be used to quickly restore a session to a previous state or to create new sessions with pre-configured environments. The session must be running and able to accept commands for a snapshot to be created. The session will be terminated after the snapshot is created.",
      operationId: 'createSandboxesSessionsBySessionIdSnapshotV2',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v2/sandboxes/:name/fork', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.createSandboxesByNameForkV2Params,
    query: V2Model.createSandboxesByNameForkV2Query,
    body: V2Model.createSandboxesByNameForkV2Body,
    response: {
      200: V2Model.createSandboxesByNameForkV2Response200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
      422: t.Void(),
      429: t.Void(),
      500: t.Void(),
      502: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['sandboxes'],
      summary: 'Fork a named sandbox',
      description:
        "Forks a named sandbox, creating a new named sandbox from the source's configuration. Resources, timeout, ports, tags, network policy, mounts, Connect network, image, persistence, snapshot settings and — unlike the SDK-side fork — environment variables are copied from the source automatically (`interactive` is not). When the source has a snapshot the fork starts from it; otherwise it starts from the source's runtime/image. Any field provided in the request body overrides the value copied from the source. Forking requires Sandbox Read and Create in the project. The caller must be allowed by any stored source principals policy, which the fork inherits. Private image overrides require registry read access unless the repository is shared with the team. Connect networks must be actively linked to the project.",
      operationId: 'createSandboxesByNameForkV2',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v2/teams/:teamId/members', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.inviteUserToTeamParams,
    query: V2Model.inviteUserToTeamQuery,
    body: V2Model.inviteUserToTeamBody,
    response: {
      200: 'InvitedTeamMember',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['teams'],
      summary: 'Invite a user',
      description:
        'Invite a user to join the team specified in the URL. The authenticated user needs to be an `OWNER` in order to successfully invoke this endpoint. The user to be invited must be specified by email.',
      operationId: 'inviteUserToTeam',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v2/teams/:teamId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.getTeamParams,
    query: V2Model.getTeamQuery,
    response: {
      200: 'Team',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['teams'],
      summary: 'Get a Team',
      description: 'Get information for the Team specified by the `teamId` parameter.',
      operationId: 'getTeam',
      security: [{ bearerToken: [] }],
    },
  })
  .patch('/v2/teams/:teamId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.patchTeamParams,
    query: V2Model.patchTeamQuery,
    body: V2Model.patchTeamBody,
    response: {
      200: 'Team',
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
      428: t.Void(),
      502: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['teams'],
      summary: 'Update a Team',
      description:
        'Update the information of a Team specified by the `teamId` parameter. The request body should contain the information that will be updated on the Team.',
      operationId: 'patchTeam',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v2/teams', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.getTeamsQuery,
    response: {
      200: V2Model.getTeamsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['teams'],
      summary: 'List all teams',
      description:
        'Get a paginated list of all the Teams the authenticated User is a member of. An app-principal token needs `read:team` and lists only the team it is bound to.',
      operationId: 'getTeams',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v2/files', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: V2Model.uploadFileQuery,
    headers: V2Model.uploadFileHeaders,
    body: V2Model.uploadFileBody,
    response: {
      200: V2Model.uploadFileResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      426: t.Void(),
    },
    detail: {
      tags: ['deployments'],
      summary: 'Upload Deployment Files',
      description:
        "Before you create a deployment you need to upload the required files for that deployment. To do it, you need to first upload each file to this endpoint. Once that's completed, you can create a new deployment with the uploaded files. The file content must be placed inside the body of the request. In the case of a successful response you'll receive a status code 200 with an empty body.",
      operationId: 'uploadFile',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v2/user', () => { throw new Error('Not implemented') }, {
    response: {
      200: V2Model.getAuthUserResponse200,
      302: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      409: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['user'],
      summary: 'Get the User',
      description: 'Retrieves information related to the currently authenticated User.',
      operationId: 'getAuthUser',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v2', () => { throw new Error('Not implemented') }, {
    response: {
      200: V2Model.getRootResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['vcr'],
      summary: 'Check registry API version support',
      description:
        'GET /v2/ Docker Registry v2 version check. Returns a 401 challenge when no credentials are provided, prompting the Docker client to send auth. With valid credentials, returns 200 so the client can proceed.',
      operationId: 'getRoot',
    },
  })
  .get('/v2/:teamSlug/:projectSlug/:repositoryName/blobs/:digest', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getByTeamSlugByProjectSlugByRepositoryNameBlobsByDigestParams,
    response: {
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      416: t.Void(),
    },
    detail: {
      tags: ['vcr'],
      summary: 'Download a blob',
      description:
        'GET /v2/:teamSlug/:projectSlug/:repositoryName/blobs/:digest Fetch a blob by digest.',
      operationId: 'getByTeamSlugByProjectSlugByRepositoryNameBlobsByDigest',
    },
  })
  .delete('/v2/:teamSlug/:projectSlug/:repositoryName/blobs/:digest', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.deleteByTeamSlugByProjectSlugByRepositoryNameBlobsByDigestParams,
    response: {
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['vcr'],
      summary: 'Delete a blob',
      description:
        'DELETE /v2/:teamSlug/:projectSlug/:repositoryName/blobs/:digest Blob deletion is intentionally not supported. Matches the behaviour of most public registries.',
      operationId: 'deleteByTeamSlugByProjectSlugByRepositoryNameBlobsByDigest',
    },
  })
  .head('/v2/:teamSlug/:projectSlug/:repositoryName/blobs/:digest', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.headByTeamSlugByProjectSlugByRepositoryNameBlobsByDigestParams,
    response: {
      200: V2Model.headByTeamSlugByProjectSlugByRepositoryNameBlobsByDigestResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['vcr'],
      summary: 'Check if a blob exists',
      description:
        'HEAD /v2/:teamSlug/:projectSlug/:repositoryName/blobs/:digest Check whether a blob exists. Used by the Docker client before pushing a layer to avoid re-uploading content that already exists.',
      operationId: 'headByTeamSlugByProjectSlugByRepositoryNameBlobsByDigest',
    },
  })
  .get('/v2/:teamSlug/:projectSlug/:repositoryName/blobs/uploads/:uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getByTeamSlugByProjectSlugByRepositoryNameBlobsUploadsByUuidParams,
    response: {
      204: V2Model.getByTeamSlugByProjectSlugByRepositoryNameBlobsUploadsByUuidResponse204,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['vcr'],
      summary: 'Get blob upload status',
      description:
        'GET /v2/:teamSlug/:projectSlug/:repositoryName/blobs/uploads/:uuid Query the status of an in-progress blob upload. Used by clients to resume a partial upload after an interruption.',
      operationId: 'getByTeamSlugByProjectSlugByRepositoryNameBlobsUploadsByUuid',
    },
  })
  .put(
    '/v2/:teamSlug/:projectSlug/:repositoryName/blobs/uploads/:uuid',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V2Model.replaceByTeamSlugByProjectSlugByRepositoryNameBlobsUploadsByUuidParams,
      query: V2Model.replaceByTeamSlugByProjectSlugByRepositoryNameBlobsUploadsByUuidQuery,
      response: {
        201: V2Model.replaceByTeamSlugByProjectSlugByRepositoryNameBlobsUploadsByUuidResponse201,
        400: t.Void(),
        401: t.Void(),
        402: t.Void(),
        403: t.Void(),
        404: t.Void(),
        408: t.Void(),
        410: t.Void(),
        413: t.Void(),
      },
      detail: {
        tags: ['vcr'],
        summary: 'Complete a blob upload',
        description:
          'PUT /v2/:teamSlug/:projectSlug/:repositoryName/blobs/uploads/:uuid?digest=<digest> Complete the blob upload. This may include a final chunk of data in the request body (monolithic upload) or just finalize a previous chunked upload.',
        operationId: 'replaceByTeamSlugByProjectSlugByRepositoryNameBlobsUploadsByUuid',
      },
    },
  )
  .delete('/v2/:teamSlug/:projectSlug/:repositoryName/blobs/uploads/:uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.deleteByTeamSlugByProjectSlugByRepositoryNameBlobsUploadsByUuidParams,
    response: {
      204: V2Model.deleteByTeamSlugByProjectSlugByRepositoryNameBlobsUploadsByUuidResponse204,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['vcr'],
      summary: 'Cancel a blob upload',
      description:
        'DELETE /v2/:teamSlug/:projectSlug/:repositoryName/blobs/uploads/:uuid Cancel an in-flight blob upload. Aborts the underlying S3 multipart upload (if one was started) and discards the session.',
      operationId: 'deleteByTeamSlugByProjectSlugByRepositoryNameBlobsUploadsByUuid',
    },
  })
  .patch('/v2/:teamSlug/:projectSlug/:repositoryName/blobs/uploads/:uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.updateByTeamSlugByProjectSlugByRepositoryNameBlobsUploadsByUuidParams,
    response: {
      202: V2Model.updateByTeamSlugByProjectSlugByRepositoryNameBlobsUploadsByUuidResponse202,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      408: t.Void(),
      410: t.Void(),
      413: t.Void(),
    },
    detail: {
      tags: ['vcr'],
      summary: 'Upload a blob chunk',
      description:
        'PATCH /v2/:teamSlug/:projectSlug/:repositoryName/blobs/uploads/:uuid Upload a chunk of blob data. The request body is streamed directly to S3 as a multipart upload part while hashing incrementally. The client may call this multiple times for chunked uploads.',
      operationId: 'updateByTeamSlugByProjectSlugByRepositoryNameBlobsUploadsByUuid',
    },
  })
  .post('/v2/:teamSlug/:projectSlug/:repositoryName/blobs/uploads', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.createByTeamSlugByProjectSlugByRepositoryNameBlobsUploadsParams,
    query: V2Model.createByTeamSlugByProjectSlugByRepositoryNameBlobsUploadsQuery,
    response: {
      202: V2Model.createByTeamSlugByProjectSlugByRepositoryNameBlobsUploadsResponse202,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['vcr'],
      summary: 'Start a blob upload',
      description:
        'POST /v2/:teamSlug/:projectSlug/:repositoryName/blobs/uploads/[?mount=<digest>&from=<repo>] Initiate a blob upload. Returns a UUID in the Location header that the client uses for subsequent PATCH (chunk) and PUT (complete) requests.',
      operationId: 'createByTeamSlugByProjectSlugByRepositoryNameBlobsUploads',
    },
  })
  .get('/v2/:teamSlug/:projectSlug/:repositoryName/manifests/:reference', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getByTeamSlugByProjectSlugByRepositoryNameManifestsByReferenceParams,
    response: {
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['vcr'],
      summary: 'Pull an image manifest',
      description:
        'GET /v2/:teamSlug/:projectSlug/:repositoryName/manifests/:reference Fetch a manifest by tag or digest.',
      operationId: 'getByTeamSlugByProjectSlugByRepositoryNameManifestsByReference',
    },
  })
  .put('/v2/:teamSlug/:projectSlug/:repositoryName/manifests/:reference', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.replaceByTeamSlugByProjectSlugByRepositoryNameManifestsByReferenceParams,
    response: {
      201: V2Model.replaceByTeamSlugByProjectSlugByRepositoryNameManifestsByReferenceResponse201,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      413: t.Void(),
    },
    detail: {
      tags: ['vcr'],
      summary: 'Push an image manifest',
      description:
        'PUT /v2/:teamSlug/:projectSlug/:repositoryName/manifests/:reference Upload an image manifest. The digest is computed from the body and returned in the Docker-Content-Digest header.',
      operationId: 'replaceByTeamSlugByProjectSlugByRepositoryNameManifestsByReference',
    },
  })
  .delete('/v2/:teamSlug/:projectSlug/:repositoryName/manifests/:reference', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.deleteByTeamSlugByProjectSlugByRepositoryNameManifestsByReferenceParams,
    response: {
      202: V2Model.deleteByTeamSlugByProjectSlugByRepositoryNameManifestsByReferenceResponse202,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['vcr'],
      summary: 'Delete an image manifest',
      description:
        'DELETE /v2/:teamSlug/:projectSlug/:repositoryName/manifests/:reference Reference must be a digest.',
      operationId: 'deleteByTeamSlugByProjectSlugByRepositoryNameManifestsByReference',
    },
  })
  .head('/v2/:teamSlug/:projectSlug/:repositoryName/manifests/:reference', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.headByTeamSlugByProjectSlugByRepositoryNameManifestsByReferenceParams,
    response: {
      200: V2Model.headByTeamSlugByProjectSlugByRepositoryNameManifestsByReferenceResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['vcr'],
      summary: 'Check if a manifest exists',
      description:
        'HEAD /v2/:teamSlug/:projectSlug/:repositoryName/manifests/:reference Check whether a manifest exists. Used by Docker client during push to determine if a manifest (or config blob referenced by digest) is already present.',
      operationId: 'headByTeamSlugByProjectSlugByRepositoryNameManifestsByReference',
    },
  })
  .get('/v2/:teamSlug/:projectSlug/:repositoryName/tags/list', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.getByTeamSlugByProjectSlugByRepositoryNameTagsListParams,
    query: V2Model.getByTeamSlugByProjectSlugByRepositoryNameTagsListQuery,
    response: {
      200: V2Model.getByTeamSlugByProjectSlugByRepositoryNameTagsListResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['vcr'],
      summary: 'List image tags',
      description:
        "GET /v2/:teamSlug/:projectSlug/:repositoryName/tags/list List the tags in a repository. The `last` parameter accepts the opaque cursor from a previous response's `Link` header. Unparseable cursors return HTTP 400 with code `invalid_cursor`.",
      operationId: 'getByTeamSlugByProjectSlugByRepositoryNameTagsList',
    },
  })
  .get('/v2/vercel-ci/invocations', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.listVercelCiInvocationsQuery,
    response: {
      200: V2Model.listVercelCiInvocationsResponse200,
      400: t.Void(),
      401: V2Model.listVercelCiInvocationsResponse401,
      403: V2Model.listVercelCiInvocationsResponse403,
      404: t.Void(),
      410: t.Void(),
      429: V2Model.listVercelCiInvocationsResponse429,
      500: V2Model.listVercelCiInvocationsResponse500,
      503: t.Void(),
    },
    detail: {
      tags: ['vercel-ci'],
      summary:
        'List invocations for a team, optionally filtered by repository and invocation metadata',
      description: 'List Invocations',
      operationId: 'listVercelCiInvocations',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v2/vercel-ci/branches', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.listVercelCiBranchesQuery,
    response: {
      200: V2Model.listVercelCiBranchesResponse200,
      400: t.Void(),
      401: V2Model.listVercelCiBranchesResponse401,
      403: V2Model.listVercelCiBranchesResponse403,
      404: t.Void(),
      410: t.Void(),
      429: V2Model.listVercelCiBranchesResponse429,
      500: V2Model.listVercelCiBranchesResponse500,
      503: t.Void(),
    },
    detail: {
      tags: ['vercel-ci'],
      summary: 'List Vercel CI branch suggestions for a team',
      description: 'List branches',
      operationId: 'listVercelCiBranches',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v2/deployments/:deploymentId/aliases', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.listDeploymentAliasesParams,
    query: V2Model.listDeploymentAliasesQuery,
    response: {
      200: V2Model.listDeploymentAliasesResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['aliases'],
      summary: 'List Deployment Aliases',
      description:
        'Retrieves all Aliases for the Deployment with the given ID. The authenticated user or team must own the deployment.',
      operationId: 'listDeploymentAliases',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v2/deployments/:deploymentId/aliases', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.assignAliasParams,
    query: V2Model.assignAliasQuery,
    body: V2Model.assignAliasBody,
    response: {
      200: V2Model.assignAliasResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['aliases'],
      summary: 'Assign an Alias',
      description:
        'Creates a new alias for the deployment resolved from the given deployment or alias ID or URL. The authenticated user or team must own this deployment. If the desired alias is already assigned to another deployment, then it will be removed from the old deployment and assigned to the new one.',
      operationId: 'assignAlias',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/v2/aliases/:aliasId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.deleteAliasParams,
    query: V2Model.deleteAliasQuery,
    response: {
      200: V2Model.deleteAliasResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['aliases'],
      summary: 'Delete an Alias',
      description: 'Delete an Alias with the specified ID.',
      operationId: 'deleteAlias',
      security: [{ bearerToken: [] }],
    },
  })
