import { Elysia, t } from 'elysia'
import {
  ActorCatalogWithUpdatedAtSchema,
  ActorDefinitionResourceRequirementsSchema,
  AdvancedAuthSchema,
  AirbyteCatalogSchema,
  AirbyteStreamSchema,
  AirbyteStreamAndConfigurationSchema,
  AirbyteStreamConfigurationSchema,
  AttemptFailureOriginSchema,
  AttemptFailureReasonSchema,
  AttemptFailureSummarySchema,
  AttemptFailureTypeSchema,
  AttemptInfoReadSchema,
  AttemptNormalizationStatusReadSchema,
  AttemptNormalizationStatusReadListSchema,
  AttemptNumberSchema,
  AttemptReadSchema,
  AttemptStatsSchema,
  AttemptStatusSchema,
  AttemptStreamStatsSchema,
  AttemptSyncConfigSchema,
  AuthSpecificationSchema,
  CatalogDiffSchema,
  CheckConnectionReadSchema,
  CheckOperationReadSchema,
  CompleteDestinationOAuthRequestSchema,
  CompleteOAuthResponseSchema,
  CompleteSourceOauthRequestSchema,
  ConnectionCreateSchema,
  ConnectionIdSchema,
  ConnectionIdRequestBodySchema,
  ConnectionReadSchema,
  ConnectionReadListSchema,
  ConnectionScheduleSchema,
  ConnectionScheduleDataSchema,
  ConnectionScheduleTypeSchema,
  ConnectionSearchSchema,
  ConnectionStateSchema,
  ConnectionStateCreateOrUpdateSchema,
  ConnectionStateTypeSchema,
  ConnectionStatusSchema,
  ConnectionUpdateSchema,
  CustomDestinationDefinitionCreateSchema,
  CustomSourceDefinitionCreateSchema,
  CustomerIdSchema,
  CustomerioNotificationConfigurationSchema,
  DestinationCloneConfigurationSchema,
  DestinationCloneRequestBodySchema,
  DestinationConfigurationSchema,
  DestinationCoreConfigSchema,
  DestinationCreateSchema,
  DestinationDefinitionCreateSchema,
  DestinationDefinitionIdSchema,
  DestinationDefinitionIdRequestBodySchema,
  DestinationDefinitionIdWithWorkspaceIdSchema,
  DestinationDefinitionReadSchema,
  DestinationDefinitionReadListSchema,
  DestinationDefinitionSpecificationSchema,
  DestinationDefinitionSpecificationReadSchema,
  DestinationDefinitionUpdateSchema,
  DestinationIdSchema,
  DestinationIdRequestBodySchema,
  DestinationOauthConsentRequestSchema,
  DestinationReadSchema,
  DestinationReadListSchema,
  DestinationSearchSchema,
  DestinationSnippetReadSchema,
  DestinationSyncModeSchema,
  DestinationUpdateSchema,
  DiscoverCatalogResultSchema,
  FieldAddSchema,
  FieldNameSchema,
  FieldRemoveSchema,
  FieldSchemaSchema,
  FieldSchemaUpdateSchema,
  FieldTransformSchema,
  GeographySchema,
  GlobalStateSchema,
  HealthCheckReadSchema,
  InternalOperationResultSchema,
  InvalidInputExceptionInfoSchema,
  InvalidInputPropertySchema,
  JobConfigTypeSchema,
  JobCreatedAtSchema,
  JobDebugInfoReadSchema,
  JobDebugReadSchema,
  JobIdSchema,
  JobIdRequestBodySchema,
  JobInfoLightReadSchema,
  JobInfoReadSchema,
  JobListRequestBodySchema,
  JobOptionalReadSchema,
  JobReadSchema,
  JobReadListSchema,
  JobStatusSchema,
  JobTypeSchema,
  JobTypeResourceLimitSchema,
  JobWithAttemptsReadSchema,
  KnownExceptionInfoSchema,
  LogReadSchema,
  LogTypeSchema,
  LogsRequestBodySchema,
  NamespaceDefinitionTypeSchema,
  NonBreakingChangesPreferenceSchema,
  NormalizationDestinationDefinitionConfigSchema,
  NotFoundKnownExceptionInfoSchema,
  NotificationSchema,
  NotificationReadSchema,
  NotificationTypeSchema,
  OAuth2SpecificationSchema,
  OAuthConfigSpecificationSchema,
  OAuthConfigurationSchema,
  OAuthConsentReadSchema,
  OperationCreateSchema,
  OperationIdSchema,
  OperationIdRequestBodySchema,
  OperationReadSchema,
  OperationReadListSchema,
  OperationUpdateSchema,
  OperatorConfigurationSchema,
  OperatorDbtSchema,
  OperatorNormalizationSchema,
  OperatorTypeSchema,
  OperatorWebhookSchema,
  PaginationSchema,
  PrivateDestinationDefinitionReadSchema,
  PrivateDestinationDefinitionReadListSchema,
  PrivateSourceDefinitionReadSchema,
  PrivateSourceDefinitionReadListSchema,
  ReleaseStageSchema,
  ResetConfigSchema,
  ResourceRequirementsSchema,
  SaveAttemptSyncConfigRequestBodySchema,
  SaveStatsRequestBodySchema,
  SchemaChangeSchema,
  SelectedFieldInfoSchema,
  SetInstancewideDestinationOauthParamsRequestBodySchema,
  SetInstancewideSourceOauthParamsRequestBodySchema,
  SetWorkflowInAttemptRequestBodySchema,
  SlackNotificationConfigurationSchema,
  SlugRequestBodySchema,
  SourceCloneConfigurationSchema,
  SourceCloneRequestBodySchema,
  SourceConfigurationSchema,
  SourceCoreConfigSchema,
  SourceCreateSchema,
  SourceDefinitionCreateSchema,
  SourceDefinitionIdSchema,
  SourceDefinitionIdRequestBodySchema,
  SourceDefinitionIdWithWorkspaceIdSchema,
  SourceDefinitionReadSchema,
  SourceDefinitionReadListSchema,
  SourceDefinitionSpecificationSchema,
  SourceDefinitionSpecificationReadSchema,
  SourceDefinitionUpdateSchema,
  SourceDiscoverSchemaReadSchema,
  SourceDiscoverSchemaRequestBodySchema,
  SourceDiscoverSchemaWriteRequestBodySchema,
  SourceIdSchema,
  SourceIdRequestBodySchema,
  SourceOauthConsentRequestSchema,
  SourceReadSchema,
  SourceReadListSchema,
  SourceSearchSchema,
  SourceSnippetReadSchema,
  SourceUpdateSchema,
  StateBlobSchema,
  StreamDescriptorSchema,
  StreamJsonSchemaSchema,
  StreamStateSchema,
  StreamTransformSchema,
  SyncModeSchema,
  SynchronousJobReadSchema,
  WebBackendCheckUpdatesReadSchema,
  WebBackendConnectionCreateSchema,
  WebBackendConnectionListItemSchema,
  WebBackendConnectionListRequestBodySchema,
  WebBackendConnectionReadSchema,
  WebBackendConnectionReadListSchema,
  WebBackendConnectionRequestBodySchema,
  WebBackendConnectionUpdateSchema,
  WebBackendGeographiesListResultSchema,
  WebBackendOperationCreateOrUpdateSchema,
  WebBackendWorkspaceStateSchema,
  WebBackendWorkspaceStateResultSchema,
  WebhookConfigReadSchema,
  WebhookConfigWriteSchema,
  WorkflowIdSchema,
  WorkflowStateReadSchema,
  WorkspaceCreateSchema,
  WorkspaceGiveFeedbackSchema,
  WorkspaceIdSchema,
  WorkspaceIdRequestBodySchema,
  WorkspaceReadSchema,
  WorkspaceReadListSchema,
  WorkspaceUpdateSchema,
  WorkspaceUpdateNameSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    ActorCatalogWithUpdatedAt: ActorCatalogWithUpdatedAtSchema,
    ActorDefinitionResourceRequirements: ActorDefinitionResourceRequirementsSchema,
    AdvancedAuth: AdvancedAuthSchema,
    AirbyteCatalog: AirbyteCatalogSchema,
    AirbyteStream: AirbyteStreamSchema,
    AirbyteStreamAndConfiguration: AirbyteStreamAndConfigurationSchema,
    AirbyteStreamConfiguration: AirbyteStreamConfigurationSchema,
    AttemptFailureOrigin: AttemptFailureOriginSchema,
    AttemptFailureReason: AttemptFailureReasonSchema,
    AttemptFailureSummary: AttemptFailureSummarySchema,
    AttemptFailureType: AttemptFailureTypeSchema,
    AttemptInfoRead: AttemptInfoReadSchema,
    AttemptNormalizationStatusRead: AttemptNormalizationStatusReadSchema,
    AttemptNormalizationStatusReadList: AttemptNormalizationStatusReadListSchema,
    AttemptNumber: AttemptNumberSchema,
    AttemptRead: AttemptReadSchema,
    AttemptStats: AttemptStatsSchema,
    AttemptStatus: AttemptStatusSchema,
    AttemptStreamStats: AttemptStreamStatsSchema,
    AttemptSyncConfig: AttemptSyncConfigSchema,
    AuthSpecification: AuthSpecificationSchema,
    CatalogDiff: CatalogDiffSchema,
    CheckConnectionRead: CheckConnectionReadSchema,
    CheckOperationRead: CheckOperationReadSchema,
    CompleteDestinationOAuthRequest: CompleteDestinationOAuthRequestSchema,
    CompleteOAuthResponse: CompleteOAuthResponseSchema,
    CompleteSourceOauthRequest: CompleteSourceOauthRequestSchema,
    ConnectionCreate: ConnectionCreateSchema,
    ConnectionId: ConnectionIdSchema,
    ConnectionIdRequestBody: ConnectionIdRequestBodySchema,
    ConnectionRead: ConnectionReadSchema,
    ConnectionReadList: ConnectionReadListSchema,
    ConnectionSchedule: ConnectionScheduleSchema,
    ConnectionScheduleData: ConnectionScheduleDataSchema,
    ConnectionScheduleType: ConnectionScheduleTypeSchema,
    ConnectionSearch: ConnectionSearchSchema,
    ConnectionState: ConnectionStateSchema,
    ConnectionStateCreateOrUpdate: ConnectionStateCreateOrUpdateSchema,
    ConnectionStateType: ConnectionStateTypeSchema,
    ConnectionStatus: ConnectionStatusSchema,
    ConnectionUpdate: ConnectionUpdateSchema,
    CustomDestinationDefinitionCreate: CustomDestinationDefinitionCreateSchema,
    CustomSourceDefinitionCreate: CustomSourceDefinitionCreateSchema,
    CustomerId: CustomerIdSchema,
    CustomerioNotificationConfiguration: CustomerioNotificationConfigurationSchema,
    DestinationCloneConfiguration: DestinationCloneConfigurationSchema,
    DestinationCloneRequestBody: DestinationCloneRequestBodySchema,
    DestinationConfiguration: DestinationConfigurationSchema,
    DestinationCoreConfig: DestinationCoreConfigSchema,
    DestinationCreate: DestinationCreateSchema,
    DestinationDefinitionCreate: DestinationDefinitionCreateSchema,
    DestinationDefinitionId: DestinationDefinitionIdSchema,
    DestinationDefinitionIdRequestBody: DestinationDefinitionIdRequestBodySchema,
    DestinationDefinitionIdWithWorkspaceId: DestinationDefinitionIdWithWorkspaceIdSchema,
    DestinationDefinitionRead: DestinationDefinitionReadSchema,
    DestinationDefinitionReadList: DestinationDefinitionReadListSchema,
    DestinationDefinitionSpecification: DestinationDefinitionSpecificationSchema,
    DestinationDefinitionSpecificationRead: DestinationDefinitionSpecificationReadSchema,
    DestinationDefinitionUpdate: DestinationDefinitionUpdateSchema,
    DestinationId: DestinationIdSchema,
    DestinationIdRequestBody: DestinationIdRequestBodySchema,
    DestinationOauthConsentRequest: DestinationOauthConsentRequestSchema,
    DestinationRead: DestinationReadSchema,
    DestinationReadList: DestinationReadListSchema,
    DestinationSearch: DestinationSearchSchema,
    DestinationSnippetRead: DestinationSnippetReadSchema,
    DestinationSyncMode: DestinationSyncModeSchema,
    DestinationUpdate: DestinationUpdateSchema,
    DiscoverCatalogResult: DiscoverCatalogResultSchema,
    FieldAdd: FieldAddSchema,
    FieldName: FieldNameSchema,
    FieldRemove: FieldRemoveSchema,
    FieldSchema: FieldSchemaSchema,
    FieldSchemaUpdate: FieldSchemaUpdateSchema,
    FieldTransform: FieldTransformSchema,
    Geography: GeographySchema,
    GlobalState: GlobalStateSchema,
    HealthCheckRead: HealthCheckReadSchema,
    InternalOperationResult: InternalOperationResultSchema,
    InvalidInputExceptionInfo: InvalidInputExceptionInfoSchema,
    InvalidInputProperty: InvalidInputPropertySchema,
    JobConfigType: JobConfigTypeSchema,
    JobCreatedAt: JobCreatedAtSchema,
    JobDebugInfoRead: JobDebugInfoReadSchema,
    JobDebugRead: JobDebugReadSchema,
    JobId: JobIdSchema,
    JobIdRequestBody: JobIdRequestBodySchema,
    JobInfoLightRead: JobInfoLightReadSchema,
    JobInfoRead: JobInfoReadSchema,
    JobListRequestBody: JobListRequestBodySchema,
    JobOptionalRead: JobOptionalReadSchema,
    JobRead: JobReadSchema,
    JobReadList: JobReadListSchema,
    JobStatus: JobStatusSchema,
    JobType: JobTypeSchema,
    JobTypeResourceLimit: JobTypeResourceLimitSchema,
    JobWithAttemptsRead: JobWithAttemptsReadSchema,
    KnownExceptionInfo: KnownExceptionInfoSchema,
    LogRead: LogReadSchema,
    LogType: LogTypeSchema,
    LogsRequestBody: LogsRequestBodySchema,
    NamespaceDefinitionType: NamespaceDefinitionTypeSchema,
    NonBreakingChangesPreference: NonBreakingChangesPreferenceSchema,
    NormalizationDestinationDefinitionConfig: NormalizationDestinationDefinitionConfigSchema,
    NotFoundKnownExceptionInfo: NotFoundKnownExceptionInfoSchema,
    Notification: NotificationSchema,
    NotificationRead: NotificationReadSchema,
    NotificationType: NotificationTypeSchema,
    OAuth2Specification: OAuth2SpecificationSchema,
    OAuthConfigSpecification: OAuthConfigSpecificationSchema,
    OAuthConfiguration: OAuthConfigurationSchema,
    OAuthConsentRead: OAuthConsentReadSchema,
    OperationCreate: OperationCreateSchema,
    OperationId: OperationIdSchema,
    OperationIdRequestBody: OperationIdRequestBodySchema,
    OperationRead: OperationReadSchema,
    OperationReadList: OperationReadListSchema,
    OperationUpdate: OperationUpdateSchema,
    OperatorConfiguration: OperatorConfigurationSchema,
    OperatorDbt: OperatorDbtSchema,
    OperatorNormalization: OperatorNormalizationSchema,
    OperatorType: OperatorTypeSchema,
    OperatorWebhook: OperatorWebhookSchema,
    Pagination: PaginationSchema,
    PrivateDestinationDefinitionRead: PrivateDestinationDefinitionReadSchema,
    PrivateDestinationDefinitionReadList: PrivateDestinationDefinitionReadListSchema,
    PrivateSourceDefinitionRead: PrivateSourceDefinitionReadSchema,
    PrivateSourceDefinitionReadList: PrivateSourceDefinitionReadListSchema,
    ReleaseStage: ReleaseStageSchema,
    ResetConfig: ResetConfigSchema,
    ResourceRequirements: ResourceRequirementsSchema,
    SaveAttemptSyncConfigRequestBody: SaveAttemptSyncConfigRequestBodySchema,
    SaveStatsRequestBody: SaveStatsRequestBodySchema,
    SchemaChange: SchemaChangeSchema,
    SelectedFieldInfo: SelectedFieldInfoSchema,
    SetInstancewideDestinationOauthParamsRequestBody:
      SetInstancewideDestinationOauthParamsRequestBodySchema,
    SetInstancewideSourceOauthParamsRequestBody: SetInstancewideSourceOauthParamsRequestBodySchema,
    SetWorkflowInAttemptRequestBody: SetWorkflowInAttemptRequestBodySchema,
    SlackNotificationConfiguration: SlackNotificationConfigurationSchema,
    SlugRequestBody: SlugRequestBodySchema,
    SourceCloneConfiguration: SourceCloneConfigurationSchema,
    SourceCloneRequestBody: SourceCloneRequestBodySchema,
    SourceConfiguration: SourceConfigurationSchema,
    SourceCoreConfig: SourceCoreConfigSchema,
    SourceCreate: SourceCreateSchema,
    SourceDefinitionCreate: SourceDefinitionCreateSchema,
    SourceDefinitionId: SourceDefinitionIdSchema,
    SourceDefinitionIdRequestBody: SourceDefinitionIdRequestBodySchema,
    SourceDefinitionIdWithWorkspaceId: SourceDefinitionIdWithWorkspaceIdSchema,
    SourceDefinitionRead: SourceDefinitionReadSchema,
    SourceDefinitionReadList: SourceDefinitionReadListSchema,
    SourceDefinitionSpecification: SourceDefinitionSpecificationSchema,
    SourceDefinitionSpecificationRead: SourceDefinitionSpecificationReadSchema,
    SourceDefinitionUpdate: SourceDefinitionUpdateSchema,
    SourceDiscoverSchemaRead: SourceDiscoverSchemaReadSchema,
    SourceDiscoverSchemaRequestBody: SourceDiscoverSchemaRequestBodySchema,
    SourceDiscoverSchemaWriteRequestBody: SourceDiscoverSchemaWriteRequestBodySchema,
    SourceId: SourceIdSchema,
    SourceIdRequestBody: SourceIdRequestBodySchema,
    SourceOauthConsentRequest: SourceOauthConsentRequestSchema,
    SourceRead: SourceReadSchema,
    SourceReadList: SourceReadListSchema,
    SourceSearch: SourceSearchSchema,
    SourceSnippetRead: SourceSnippetReadSchema,
    SourceUpdate: SourceUpdateSchema,
    StateBlob: StateBlobSchema,
    StreamDescriptor: StreamDescriptorSchema,
    StreamJsonSchema: StreamJsonSchemaSchema,
    StreamState: StreamStateSchema,
    StreamTransform: StreamTransformSchema,
    SyncMode: SyncModeSchema,
    SynchronousJobRead: SynchronousJobReadSchema,
    WebBackendCheckUpdatesRead: WebBackendCheckUpdatesReadSchema,
    WebBackendConnectionCreate: WebBackendConnectionCreateSchema,
    WebBackendConnectionListItem: WebBackendConnectionListItemSchema,
    WebBackendConnectionListRequestBody: WebBackendConnectionListRequestBodySchema,
    WebBackendConnectionRead: WebBackendConnectionReadSchema,
    WebBackendConnectionReadList: WebBackendConnectionReadListSchema,
    WebBackendConnectionRequestBody: WebBackendConnectionRequestBodySchema,
    WebBackendConnectionUpdate: WebBackendConnectionUpdateSchema,
    WebBackendGeographiesListResult: WebBackendGeographiesListResultSchema,
    WebBackendOperationCreateOrUpdate: WebBackendOperationCreateOrUpdateSchema,
    WebBackendWorkspaceState: WebBackendWorkspaceStateSchema,
    WebBackendWorkspaceStateResult: WebBackendWorkspaceStateResultSchema,
    WebhookConfigRead: WebhookConfigReadSchema,
    WebhookConfigWrite: WebhookConfigWriteSchema,
    WorkflowId: WorkflowIdSchema,
    WorkflowStateRead: WorkflowStateReadSchema,
    WorkspaceCreate: WorkspaceCreateSchema,
    WorkspaceGiveFeedback: WorkspaceGiveFeedbackSchema,
    WorkspaceId: WorkspaceIdSchema,
    WorkspaceIdRequestBody: WorkspaceIdRequestBodySchema,
    WorkspaceRead: WorkspaceReadSchema,
    WorkspaceReadList: WorkspaceReadListSchema,
    WorkspaceUpdate: WorkspaceUpdateSchema,
    WorkspaceUpdateName: WorkspaceUpdateNameSchema,
  })
  .post('/v1/attempt/save_stats', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SaveStatsRequestBody',
    response: { 200: 'InternalOperationResult' },
    detail: {
      tags: ['attempt', 'internal'],
      summary: 'For worker to set sync stats of a running attempt.',
      operationId: 'saveStats',
    },
  })
  .post('/v1/attempt/save_sync_config', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SaveAttemptSyncConfigRequestBody',
    response: { 200: 'InternalOperationResult' },
    detail: {
      tags: ['attempt', 'internal'],
      summary: 'For worker to save the AttemptSyncConfig for an attempt.',
      operationId: 'saveSyncConfig',
    },
  })
  .post('/v1/attempt/set_workflow_in_attempt', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SetWorkflowInAttemptRequestBody',
    response: { 200: 'InternalOperationResult' },
    detail: {
      tags: ['attempt', 'internal'],
      summary: 'For worker to register the workflow id in attempt.',
      operationId: 'setWorkflowInAttempt',
    },
  })
  .post('/v1/connections/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectionCreate',
    response: { 200: 'ConnectionRead', 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['connection'],
      summary: 'Create a connection between a source and a destination',
      operationId: 'createConnection',
    },
  })
  .post('/v1/connections/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectionIdRequestBody',
    response: {
      204: t.Void(),
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['connection'],
      summary: 'Delete a connection',
      operationId: 'deleteConnection',
    },
  })
  .post('/v1/connections/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectionIdRequestBody',
    response: {
      200: 'ConnectionRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: { tags: ['connection'], summary: 'Get a connection', operationId: 'getConnection' },
  })
  .post('/v1/connections/list', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WorkspaceIdRequestBody',
    response: {
      200: 'ConnectionReadList',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['connection'],
      summary: 'Returns all connections for a workspace.',
      description: 'List connections for workspace. Does not return deleted connections.',
      operationId: 'listConnectionsForWorkspace',
    },
  })
  .post('/v1/connections/list_all', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WorkspaceIdRequestBody',
    response: {
      200: 'ConnectionReadList',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['connection'],
      summary: 'Returns all connections for a workspace, including deleted connections.',
      description: 'List connections for workspace, including deleted connections.',
      operationId: 'listAllConnectionsForWorkspace',
    },
  })
  .post('/v1/connections/reset', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectionIdRequestBody',
    response: {
      200: 'JobInfoRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['connection'],
      summary:
        'Reset the data for the connection. Deletes data generated by the connection in the destination. Resets any cursors back to initial state.',
      operationId: 'resetConnection',
    },
  })
  .post('/v1/connections/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectionSearch',
    response: { 200: 'ConnectionReadList', 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['connection'],
      summary: 'Search connections',
      operationId: 'searchConnections',
    },
  })
  .post('/v1/connections/sync', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectionIdRequestBody',
    response: {
      200: 'JobInfoRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['connection'],
      summary: 'Trigger a manual sync of the connection',
      operationId: 'syncConnection',
    },
  })
  .post('/v1/connections/update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectionUpdate',
    response: { 200: 'ConnectionRead', 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['connection'],
      summary: 'Update a connection',
      description:
        "Apply a patch-style update to a connection. Only fields present on the update request body will be updated.\nNote that if a catalog is present in the request body, the connection's entire catalog will be replaced\nwith the catalog from the request. This means that to modify a single stream, the entire new catalog\ncontaining the updated stream needs to be sent.\n",
      operationId: 'updateConnection',
    },
  })
  .post('/v1/destination_definition_specifications/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DestinationDefinitionIdWithWorkspaceId',
    response: {
      200: 'DestinationDefinitionSpecificationRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['destination_definition_specification'],
      summary: 'Get specification for a destinationDefinition',
      operationId: 'getDestinationDefinitionSpecification',
    },
  })
  .post('/v1/destination_definitions/create_custom', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CustomDestinationDefinitionCreate',
    response: { 200: 'DestinationDefinitionRead', 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['destination_definition'],
      summary: 'Creates a custom destinationDefinition for the given workspace',
      operationId: 'createCustomDestinationDefinition',
    },
  })
  .post('/v1/destination_definitions/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DestinationDefinitionIdRequestBody',
    response: {
      204: t.Void(),
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['destination_definition'],
      summary: 'Delete a destination definition',
      operationId: 'deleteDestinationDefinition',
    },
  })
  .post('/v1/destination_definitions/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DestinationDefinitionIdRequestBody',
    response: {
      200: 'DestinationDefinitionRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['destination_definition'],
      summary: 'Get destinationDefinition',
      operationId: 'getDestinationDefinition',
    },
  })
  .post('/v1/destination_definitions/get_for_workspace', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DestinationDefinitionIdWithWorkspaceId',
    response: {
      200: 'DestinationDefinitionRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['destination_definition'],
      summary: 'Get a destinationDefinition that is configured for the given workspace',
      operationId: 'getDestinationDefinitionForWorkspace',
    },
  })
  .post('/v1/destination_definitions/grant_definition', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DestinationDefinitionIdWithWorkspaceId',
    response: {
      200: 'PrivateDestinationDefinitionRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['destination_definition'],
      summary: 'grant a private, non-custom destinationDefinition to a given workspace',
      operationId: 'grantDestinationDefinitionToWorkspace',
    },
  })
  .post('/v1/destination_definitions/list', () => { throw new Error('Not implemented') }, {
    response: { 200: 'DestinationDefinitionReadList' },
    detail: {
      tags: ['destination_definition'],
      summary:
        'List all the destinationDefinitions the current Airbyte deployment is configured to use',
      operationId: 'listDestinationDefinitions',
    },
  })
  .post('/v1/destination_definitions/list_for_workspace', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WorkspaceIdRequestBody',
    response: { 200: 'DestinationDefinitionReadList' },
    detail: {
      tags: ['destination_definition'],
      summary: 'List all the destinationDefinitions the given workspace is configured to use',
      operationId: 'listDestinationDefinitionsForWorkspace',
    },
  })
  .post('/v1/destination_definitions/list_latest', () => { throw new Error('Not implemented') }, {
    response: { 200: 'DestinationDefinitionReadList' },
    detail: {
      tags: ['destination_definition'],
      summary: 'List the latest destinationDefinitions Airbyte supports',
      description: 'Guaranteed to retrieve the latest information on supported destinations.',
      operationId: 'listLatestDestinationDefinitions',
    },
  })
  .post('/v1/destination_definitions/list_private', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WorkspaceIdRequestBody',
    response: { 200: 'PrivateDestinationDefinitionReadList' },
    detail: {
      tags: ['destination_definition'],
      summary:
        "List all private, non-custom destinationDefinitions, and for each indicate whether the given workspace has a grant for using the definition. Used by admins to view and modify a given workspace's grants.",
      operationId: 'listPrivateDestinationDefinitions',
    },
  })
  .post('/v1/destination_definitions/revoke_definition', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DestinationDefinitionIdWithWorkspaceId',
    response: {
      204: t.Void(),
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['destination_definition'],
      summary:
        'revoke a grant to a private, non-custom destinationDefinition from a given workspace',
      operationId: 'revokeDestinationDefinitionFromWorkspace',
    },
  })
  .post('/v1/destination_definitions/update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DestinationDefinitionUpdate',
    response: {
      200: 'DestinationDefinitionRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['destination_definition'],
      summary: 'Update destinationDefinition',
      operationId: 'updateDestinationDefinition',
    },
  })
  .post('/v1/destination_oauths/complete_oauth', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CompleteDestinationOAuthRequest',
    response: {
      200: 'CompleteOAuthResponse',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['destination_oauth'],
      summary: 'Given a destination def ID generate an access/refresh token etc.',
      operationId: 'completeDestinationOAuth',
    },
  })
  .post('/v1/destination_oauths/get_consent_url', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DestinationOauthConsentRequest',
    response: {
      200: 'OAuthConsentRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['destination_oauth'],
      summary:
        'Given a destination connector definition ID, return the URL to the consent screen where to redirect the user to.',
      operationId: 'getDestinationOAuthConsent',
    },
  })
  .post('/v1/destination_oauths/oauth_params/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SetInstancewideDestinationOauthParamsRequestBody',
    response: { 200: t.Void(), 400: 'KnownExceptionInfo', 404: 'NotFoundKnownExceptionInfo' },
    detail: {
      tags: ['destination_oauth'],
      summary:
        "Sets instancewide variables to be used for the oauth flow when creating this destination. When set, these variables will be injected into a connector's configuration before any interaction with the connector image itself. This enables running oauth flows with consistent variables e.g: the company's Google Ads developer_token, client_id, and client_secret without the user having to know about these variables.\n",
      operationId: 'setInstancewideDestinationOauthParams',
    },
  })
  .post('/v1/destinations/check_connection', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DestinationIdRequestBody',
    response: {
      200: 'CheckConnectionRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['destination'],
      summary: 'Check connection to the destination',
      operationId: 'checkConnectionToDestination',
    },
  })
  .post('/v1/destinations/check_connection_for_update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DestinationUpdate',
    response: {
      200: 'CheckConnectionRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['destination'],
      summary: 'Check connection for a proposed update to a destination',
      operationId: 'checkConnectionToDestinationForUpdate',
    },
  })
  .post('/v1/destinations/clone', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DestinationCloneRequestBody',
    response: {
      200: 'DestinationRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['destination'],
      summary: 'Clone destination',
      operationId: 'cloneDestination',
    },
  })
  .post('/v1/destinations/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DestinationCreate',
    response: { 200: 'DestinationRead', 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['destination'],
      summary: 'Create a destination',
      operationId: 'createDestination',
    },
  })
  .post('/v1/destinations/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DestinationIdRequestBody',
    response: {
      204: t.Void(),
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['destination'],
      summary: 'Delete the destination',
      operationId: 'deleteDestination',
    },
  })
  .post('/v1/destinations/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DestinationIdRequestBody',
    response: {
      200: 'DestinationRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['destination'],
      summary: 'Get configured destination',
      operationId: 'getDestination',
    },
  })
  .post('/v1/destinations/list', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WorkspaceIdRequestBody',
    response: {
      200: 'DestinationReadList',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['destination'],
      summary: 'List configured destinations for a workspace',
      operationId: 'listDestinationsForWorkspace',
    },
  })
  .post('/v1/destinations/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DestinationSearch',
    response: { 200: 'DestinationReadList', 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['destination'],
      summary: 'Search destinations',
      operationId: 'searchDestinations',
    },
  })
  .post('/v1/destinations/update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DestinationUpdate',
    response: { 200: 'DestinationRead', 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['destination'],
      summary: 'Update a destination',
      operationId: 'updateDestination',
    },
  })
  .get('/v1/health', () => { throw new Error('Not implemented') }, {
    response: { 200: 'HealthCheckRead' },
    detail: { tags: ['health'], summary: 'Health Check', operationId: 'getHealthCheck' },
  })
  .post('/v1/jobs/cancel', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'JobIdRequestBody',
    response: {
      200: 'JobInfoRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: { tags: ['jobs'], summary: 'Cancels a job', operationId: 'cancelJob' },
  })
  .post('/v1/jobs/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'JobIdRequestBody',
    response: {
      200: 'JobInfoRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: { tags: ['jobs'], summary: 'Get information about a job', operationId: 'getJobInfo' },
  })
  .post('/v1/jobs/get_debug_info', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'JobIdRequestBody',
    response: {
      200: 'JobDebugInfoRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['jobs'],
      summary: 'Gets all information needed to debug this job',
      operationId: 'getJobDebugInfo',
    },
  })
  .post('/v1/jobs/get_last_replication_job', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectionIdRequestBody',
    response: {
      200: 'JobOptionalRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: { tags: ['jobs'], operationId: 'getLastReplicationJob' },
  })
  .post('/v1/jobs/get_light', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'JobIdRequestBody',
    response: {
      200: 'JobInfoLightRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['jobs'],
      summary: 'Get information about a job excluding attempt info and logs',
      operationId: 'getJobInfoLight',
    },
  })
  .post('/v1/jobs/get_normalization_status', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'JobIdRequestBody',
    response: { 200: 'AttemptNormalizationStatusReadList' },
    detail: {
      tags: ['jobs', 'internal'],
      summary: 'Get normalization status to determine if we can bypass normalization phase',
      operationId: 'getAttemptNormalizationStatusesForJob',
    },
  })
  .post('/v1/jobs/list', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'JobListRequestBody',
    response: {
      200: 'JobReadList',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['jobs'],
      summary:
        'Returns recent jobs for a connection. Jobs are returned in descending order by createdAt.',
      operationId: 'listJobsFor',
    },
  })
  .post('/v1/logs/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'LogsRequestBody',
    response: {
      200: t.Void(),
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: { tags: ['logs'], summary: 'Get logs', operationId: 'getLogs' },
  })
  .post('/v1/notifications/try', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Notification',
    response: {
      200: 'NotificationRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['notifications'],
      summary: 'Try sending a notifications',
      operationId: 'tryNotificationConfig',
    },
  })
  .get('/v1/openapi', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['openapi'],
      summary: 'Returns the openapi specification',
      operationId: 'getOpenApiSpec',
    },
  })
  .post('/v1/operations/check', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OperatorConfiguration',
    response: { 200: 'CheckOperationRead', 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['operation'],
      summary: 'Check if an operation to be created is valid',
      operationId: 'checkOperation',
    },
  })
  .post('/v1/operations/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OperationCreate',
    response: { 200: 'OperationRead', 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['operation'],
      summary: 'Create an operation to be applied as part of a connection pipeline',
      operationId: 'createOperation',
    },
  })
  .post('/v1/operations/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OperationIdRequestBody',
    response: {
      204: t.Void(),
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: { tags: ['operation'], summary: 'Delete an operation', operationId: 'deleteOperation' },
  })
  .post('/v1/operations/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OperationIdRequestBody',
    response: {
      200: 'OperationRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: { tags: ['operation'], summary: 'Returns an operation', operationId: 'getOperation' },
  })
  .post('/v1/operations/list', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectionIdRequestBody',
    response: {
      200: 'OperationReadList',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['operation'],
      summary: 'Returns all operations for a connection.',
      description: 'List operations for connection.',
      operationId: 'listOperationsForConnection',
    },
  })
  .post('/v1/operations/update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OperationUpdate',
    response: { 200: 'OperationRead', 422: 'InvalidInputExceptionInfo' },
    detail: { tags: ['operation'], summary: 'Update an operation', operationId: 'updateOperation' },
  })
  .post('/v1/scheduler/destinations/check_connection', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DestinationCoreConfig',
    response: { 200: 'CheckConnectionRead', 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['scheduler'],
      summary: 'Run check connection for a given destination configuration',
      operationId: 'executeDestinationCheckConnection',
    },
  })
  .post('/v1/scheduler/sources/check_connection', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SourceCoreConfig',
    response: { 200: 'CheckConnectionRead', 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['scheduler'],
      summary: 'Run check connection for a given source configuration',
      operationId: 'executeSourceCheckConnection',
    },
  })
  .post('/v1/scheduler/sources/discover_schema', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SourceCoreConfig',
    response: { 200: 'SourceDiscoverSchemaRead', 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['scheduler'],
      summary: 'Run discover schema for a given source a source configuration',
      operationId: 'executeSourceDiscoverSchema',
    },
  })
  .post('/v1/source_definition_specifications/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SourceDefinitionIdWithWorkspaceId',
    response: {
      200: 'SourceDefinitionSpecificationRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['source_definition_specification'],
      summary: 'Get specification for a SourceDefinition.',
      operationId: 'getSourceDefinitionSpecification',
    },
  })
  .post('/v1/source_definitions/create_custom', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CustomSourceDefinitionCreate',
    response: { 200: 'SourceDefinitionRead', 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['source_definition'],
      summary: 'Creates a custom sourceDefinition for the given workspace',
      operationId: 'createCustomSourceDefinition',
    },
  })
  .post('/v1/source_definitions/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SourceDefinitionIdRequestBody',
    response: {
      204: t.Void(),
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['source_definition'],
      summary: 'Delete a source definition',
      operationId: 'deleteSourceDefinition',
    },
  })
  .post('/v1/source_definitions/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SourceDefinitionIdRequestBody',
    response: {
      200: 'SourceDefinitionRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['source_definition'],
      summary: 'Get source',
      operationId: 'getSourceDefinition',
    },
  })
  .post('/v1/source_definitions/get_for_workspace', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SourceDefinitionIdWithWorkspaceId',
    response: {
      200: 'SourceDefinitionRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['source_definition'],
      summary: 'Get a sourceDefinition that is configured for the given workspace',
      operationId: 'getSourceDefinitionForWorkspace',
    },
  })
  .post('/v1/source_definitions/grant_definition', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SourceDefinitionIdWithWorkspaceId',
    response: {
      200: 'PrivateSourceDefinitionRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['source_definition'],
      summary: 'grant a private, non-custom sourceDefinition to a given workspace',
      operationId: 'grantSourceDefinitionToWorkspace',
    },
  })
  .post('/v1/source_definitions/list', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SourceDefinitionReadList' },
    detail: {
      tags: ['source_definition'],
      summary: 'List all the sourceDefinitions the current Airbyte deployment is configured to use',
      operationId: 'listSourceDefinitions',
    },
  })
  .post('/v1/source_definitions/list_for_workspace', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WorkspaceIdRequestBody',
    response: { 200: 'SourceDefinitionReadList' },
    detail: {
      tags: ['source_definition'],
      summary: 'List all the sourceDefinitions the given workspace is configured to use',
      operationId: 'listSourceDefinitionsForWorkspace',
    },
  })
  .post('/v1/source_definitions/list_latest', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SourceDefinitionReadList' },
    detail: {
      tags: ['source_definition'],
      summary: 'List the latest sourceDefinitions Airbyte supports',
      description: 'Guaranteed to retrieve the latest information on supported sources.',
      operationId: 'listLatestSourceDefinitions',
    },
  })
  .post('/v1/source_definitions/list_private', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WorkspaceIdRequestBody',
    response: { 200: 'PrivateSourceDefinitionReadList' },
    detail: {
      tags: ['source_definition'],
      summary:
        "List all private, non-custom sourceDefinitions, and for each indicate whether the given workspace has a grant for using the definition. Used by admins to view and modify a given workspace's grants.",
      operationId: 'listPrivateSourceDefinitions',
    },
  })
  .post('/v1/source_definitions/revoke_definition', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SourceDefinitionIdWithWorkspaceId',
    response: {
      204: t.Void(),
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['source_definition'],
      summary: 'revoke a grant to a private, non-custom sourceDefinition from a given workspace',
      operationId: 'revokeSourceDefinitionFromWorkspace',
    },
  })
  .post('/v1/source_definitions/update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SourceDefinitionUpdate',
    response: {
      200: 'SourceDefinitionRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['source_definition'],
      summary: 'Update a sourceDefinition',
      operationId: 'updateSourceDefinition',
    },
  })
  .post('/v1/source_oauths/complete_oauth', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CompleteSourceOauthRequest',
    response: {
      200: 'CompleteOAuthResponse',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['source_oauth'],
      summary: 'Given a source def ID generate an access/refresh token etc.',
      operationId: 'completeSourceOAuth',
    },
  })
  .post('/v1/source_oauths/get_consent_url', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SourceOauthConsentRequest',
    response: {
      200: 'OAuthConsentRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['source_oauth'],
      summary:
        'Given a source connector definition ID, return the URL to the consent screen where to redirect the user to.',
      operationId: 'getSourceOAuthConsent',
    },
  })
  .post('/v1/source_oauths/oauth_params/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SetInstancewideSourceOauthParamsRequestBody',
    response: { 200: t.Void(), 400: 'KnownExceptionInfo', 404: 'NotFoundKnownExceptionInfo' },
    detail: {
      tags: ['source_oauth'],
      summary:
        "Sets instancewide variables to be used for the oauth flow when creating this source. When set, these variables will be injected into a connector's configuration before any interaction with the connector image itself. This enables running oauth flows with consistent variables e.g: the company's Google Ads developer_token, client_id, and client_secret without the user having to know about these variables.\n",
      operationId: 'setInstancewideSourceOauthParams',
    },
  })
  .post('/v1/sources/check_connection', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SourceIdRequestBody',
    response: {
      200: 'CheckConnectionRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['source'],
      summary: 'Check connection to the source',
      operationId: 'checkConnectionToSource',
    },
  })
  .post('/v1/sources/check_connection_for_update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SourceUpdate',
    response: {
      200: 'CheckConnectionRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['source'],
      summary: 'Check connection for a proposed update to a source',
      operationId: 'checkConnectionToSourceForUpdate',
    },
  })
  .post('/v1/sources/clone', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SourceCloneRequestBody',
    response: {
      200: 'SourceRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: { tags: ['source'], summary: 'Clone source', operationId: 'cloneSource' },
  })
  .post('/v1/sources/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SourceCreate',
    response: { 200: 'SourceRead', 422: 'InvalidInputExceptionInfo' },
    detail: { tags: ['source'], summary: 'Create a source', operationId: 'createSource' },
  })
  .post('/v1/sources/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SourceIdRequestBody',
    response: {
      204: t.Void(),
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: { tags: ['source'], summary: 'Delete a source', operationId: 'deleteSource' },
  })
  .post('/v1/sources/discover_schema', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SourceDiscoverSchemaRequestBody',
    response: {
      200: 'SourceDiscoverSchemaRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['source'],
      summary: 'Discover the schema catalog of the source',
      operationId: 'discoverSchemaForSource',
    },
  })
  .post('/v1/sources/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SourceIdRequestBody',
    response: {
      200: 'SourceRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: { tags: ['source'], summary: 'Get source', operationId: 'getSource' },
  })
  .post('/v1/sources/list', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WorkspaceIdRequestBody',
    response: {
      200: 'SourceReadList',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['source'],
      summary: 'List sources for workspace',
      description: 'List sources for workspace. Does not return deleted sources.',
      operationId: 'listSourcesForWorkspace',
    },
  })
  .post('/v1/sources/most_recent_source_actor_catalog', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SourceIdRequestBody',
    response: {
      200: 'ActorCatalogWithUpdatedAt',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['source'],
      summary: 'Get most recent ActorCatalog for source',
      operationId: 'getMostRecentSourceActorCatalog',
    },
  })
  .post('/v1/sources/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SourceSearch',
    response: { 200: 'SourceReadList', 422: 'InvalidInputExceptionInfo' },
    detail: { tags: ['source'], summary: 'Search sources', operationId: 'searchSources' },
  })
  .post('/v1/sources/update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SourceUpdate',
    response: {
      200: 'SourceRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: { tags: ['source'], summary: 'Update a source', operationId: 'updateSource' },
  })
  .post('/v1/sources/write_discover_catalog_result', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SourceDiscoverSchemaWriteRequestBody',
    response: { 200: 'DiscoverCatalogResult' },
    detail: {
      tags: ['source', 'internal'],
      summary: 'Should only called from worker, to write result from discover activity back to DB.',
      operationId: 'writeDiscoverCatalogResult',
    },
  })
  .post('/v1/state/create_or_update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectionStateCreateOrUpdate',
    response: {
      200: 'ConnectionState',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['state', 'internal'],
      summary: 'Create or update the state for a connection.',
      operationId: 'createOrUpdateState',
    },
  })
  .post('/v1/state/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectionIdRequestBody',
    response: {
      200: 'ConnectionState',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['state'],
      summary: 'Fetch the current state for a connection.',
      operationId: 'getState',
    },
  })
  .post('/v1/web_backend/check_updates', () => { throw new Error('Not implemented') }, {
    response: { 200: 'WebBackendCheckUpdatesRead' },
    detail: {
      tags: ['web_backend'],
      summary: 'Returns a summary of source and destination definitions that could be updated.',
      operationId: 'webBackendCheckUpdates',
    },
  })
  .post('/v1/web_backend/connections/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WebBackendConnectionCreate',
    response: { 200: 'WebBackendConnectionRead', 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['web_backend'],
      summary: 'Create a connection',
      operationId: 'webBackendCreateConnection',
    },
  })
  .post('/v1/web_backend/connections/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WebBackendConnectionRequestBody',
    response: {
      200: 'WebBackendConnectionRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['web_backend'],
      summary: 'Get a connection',
      operationId: 'webBackendGetConnection',
    },
  })
  .post('/v1/web_backend/connections/list', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WebBackendConnectionListRequestBody',
    response: {
      200: 'WebBackendConnectionReadList',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['web_backend'],
      summary: 'Returns all non-deleted connections for a workspace.',
      operationId: 'webBackendListConnectionsForWorkspace',
    },
  })
  .post('/v1/web_backend/connections/update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WebBackendConnectionUpdate',
    response: { 200: 'WebBackendConnectionRead', 422: 'InvalidInputExceptionInfo' },
    detail: {
      tags: ['web_backend'],
      summary: 'Update a connection',
      description:
        "Apply a patch-style update to a connection. Only fields present on the update request body will be updated.\nAny operations that lack an ID will be created. Then, the newly created operationId will be applied to the\nconnection along with the rest of the operationIds in the request body.\nApply a patch-style update to a connection. Only fields present on the update request body will be updated.\nNote that if a catalog is present in the request body, the connection's entire catalog will be replaced\nwith the catalog from the request. This means that to modify a single stream, the entire new catalog\ncontaining the updated stream needs to be sent.\n",
      operationId: 'webBackendUpdateConnection',
    },
  })
  .post('/v1/web_backend/geographies/list', () => { throw new Error('Not implemented') }, {
    response: { 200: 'WebBackendGeographiesListResult' },
    detail: {
      tags: ['web_backend'],
      summary:
        "Returns available geographies can be selected to run data syncs in a particular geography.\nThe 'auto' entry indicates that the sync will be automatically assigned to a geography according\nto the platform default behavior. Entries other than 'auto' are two-letter country codes that\nfollow the ISO 3166-1 alpha-2 standard.\n",
      description: 'Returns all available geographies in which a data sync can run.',
      operationId: 'webBackendListGeographies',
    },
  })
  .post('/v1/web_backend/state/get_type', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectionIdRequestBody',
    response: {
      200: 'ConnectionStateType',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['web_backend'],
      summary: 'Fetch the current state type for a connection.',
      operationId: 'getStateType',
    },
  })
  .post('/v1/web_backend/workspace/state', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WebBackendWorkspaceState',
    response: {
      200: 'WebBackendWorkspaceStateResult',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['web_backend'],
      summary: 'Returns the current state of a workspace',
      operationId: 'webBackendGetWorkspaceState',
    },
  })
  .post('/v1/workspaces/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WorkspaceCreate',
    response: { 200: 'WorkspaceRead', 422: 'InvalidInputExceptionInfo' },
    detail: { tags: ['workspace'], summary: 'Creates a workspace', operationId: 'createWorkspace' },
  })
  .post('/v1/workspaces/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WorkspaceIdRequestBody',
    response: {
      204: t.Void(),
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: { tags: ['workspace'], summary: 'Deletes a workspace', operationId: 'deleteWorkspace' },
  })
  .post('/v1/workspaces/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WorkspaceIdRequestBody',
    response: {
      200: 'WorkspaceRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: { tags: ['workspace'], summary: 'Find workspace by ID', operationId: 'getWorkspace' },
  })
  .post('/v1/workspaces/get_by_connection_id', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectionIdRequestBody',
    response: {
      200: 'WorkspaceRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['workspace'],
      summary: 'Find workspace by connection id',
      operationId: 'getWorkspaceByConnectionId',
    },
  })
  .post('/v1/workspaces/get_by_slug', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SlugRequestBody',
    response: {
      200: 'WorkspaceRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['workspace'],
      summary: 'Find workspace by slug',
      operationId: 'getWorkspaceBySlug',
    },
  })
  .post('/v1/workspaces/list', () => { throw new Error('Not implemented') }, {
    response: { 200: 'WorkspaceReadList' },
    detail: {
      tags: ['workspace'],
      summary: 'List all workspaces registered in the current Airbyte deployment',
      operationId: 'listWorkspaces',
    },
  })
  .post('/v1/workspaces/tag_feedback_status_as_done', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WorkspaceGiveFeedback',
    response: { 204: t.Void(), 404: 'NotFoundKnownExceptionInfo' },
    detail: {
      tags: ['workspace'],
      summary: 'Update workspace feedback state',
      operationId: 'updateWorkspaceFeedback',
    },
  })
  .post('/v1/workspaces/update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WorkspaceUpdate',
    response: {
      200: 'WorkspaceRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['workspace'],
      summary: 'Update workspace state',
      operationId: 'updateWorkspace',
    },
  })
  .post('/v1/workspaces/update_name', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WorkspaceUpdateName',
    response: {
      200: 'WorkspaceRead',
      404: 'NotFoundKnownExceptionInfo',
      422: 'InvalidInputExceptionInfo',
    },
    detail: {
      tags: ['workspace'],
      summary: 'Update workspace name',
      operationId: 'updateWorkspaceName',
    },
  })
