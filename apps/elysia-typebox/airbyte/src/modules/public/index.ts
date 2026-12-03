import { Elysia, t } from 'elysia'
import {
  ActorTypeEnumSchema,
  AirbyteApiConnectionScheduleSchema,
  ApplicationCreateSchema,
  ApplicationReadSchema,
  ApplicationReadListSchema,
  ApplicationTokenRequestWithGrantSchema,
  ConfiguredStreamMapperSchema,
  ConnectionCreateRequestSchema,
  ConnectionPatchRequestSchema,
  ConnectionResponseSchema,
  ConnectionScheduleResponseSchema,
  ConnectionStatusEnumSchema,
  ConnectionSyncModeEnumSchema,
  ConnectionsResponseSchema,
  ConnectorDefinitionResponseSchema,
  ConnectorDefinitionsResponseSchema,
  ConnectorTypeSchema,
  CreateDeclarativeSourceDefinitionRequestSchema,
  CreateDefinitionRequestSchema,
  DataplaneCreateRequestSchema,
  DataplaneCreateResponseBodySchema,
  DataplanePatchRequestSchema,
  DataplaneResponseSchema,
  DataplanesResponseSchema,
  DeclarativeManifestSchema,
  DeclarativeSourceDefinitionResponseSchema,
  DeclarativeSourceDefinitionsResponseSchema,
  DefinitionResponseSchema,
  DefinitionsResponseSchema,
  DestinationConfigurationSchema,
  DestinationCreateRequestSchema,
  DestinationPatchRequestSchema,
  DestinationPutRequestSchema,
  DestinationResponseSchema,
  DestinationsResponseSchema,
  EmailNotificationConfigSchema,
  EmbeddedOrganizationListItemSchema,
  EmbeddedOrganizationsListSchema,
  EmbeddedScopedTokenRequestSchema,
  EmbeddedScopedTokenResponseSchema,
  EmbeddedWidgetRequestSchema,
  EmbeddedWidgetResponseSchema,
  EncryptionMapperAESConfigurationSchema,
  EncryptionMapperAlgorithmSchema,
  EncryptionMapperConfigurationSchema,
  EncryptionMapperRSAConfigurationSchema,
  FieldFilteringMapperConfigurationSchema,
  FieldRenamingMapperConfigurationSchema,
  GroupCreateRequestSchema,
  GroupMemberAddRequestSchema,
  GroupMemberResponseSchema,
  GroupMembersResponseSchema,
  GroupPermissionCreateRequestSchema,
  GroupPermissionResponseSchema,
  GroupPermissionsResponseSchema,
  GroupResponseSchema,
  GroupUpdateRequestSchema,
  GroupsResponseSchema,
  HashingMapperConfigurationSchema,
  InitiateOauthRequestSchema,
  JobCreateRequestSchema,
  JobResponseSchema,
  JobStatusEnumSchema,
  JobTypeSchema,
  JobTypeEnumSchema,
  JobTypeResourceLimitSchema,
  JobsResponseSchema,
  KnownExceptionInfoSchema,
  ManifestVersionSchema,
  MapperConfigurationSchema,
  NamespaceDefinitionEnumSchema,
  NamespaceDefinitionEnumNoDefaultSchema,
  NonBreakingSchemaUpdatesBehaviorEnumSchema,
  NonBreakingSchemaUpdatesBehaviorEnumNoDefaultSchema,
  NotificationConfigSchema,
  NotificationsConfigSchema,
  OAuthConfigurationSchema,
  OAuthCredentialsConfigurationSchema,
  OAuthInputConfigurationSchema,
  OrganizationIdSchema,
  OrganizationOAuthCredentialsRequestSchema,
  OrganizationResponseSchema,
  OrganizationsResponseSchema,
  PermissionCreateRequestSchema,
  PermissionResponseSchema,
  PermissionResponseReadSchema,
  PermissionScopeSchema,
  PermissionTypeSchema,
  PermissionUpdateRequestSchema,
  PermissionsResponseSchema,
  PublicAccessTokenResponseSchema,
  PublicPermissionTypeSchema,
  RegionCreateRequestSchema,
  RegionPatchRequestSchema,
  RegionResponseSchema,
  RegionsResponseSchema,
  ResourceRequirementsSchema,
  RowFilteringMapperConfigurationSchema,
  RowFilteringOperationSchema,
  RowFilteringOperationEqualSchema,
  RowFilteringOperationNotSchema,
  RowFilteringOperationTypeSchema,
  ScheduleTypeEnumSchema,
  ScheduleTypeWithBasicEnumSchema,
  ScopedResourceRequirementsSchema,
  SelectedFieldInfoSchema,
  SelectedFieldsSchema,
  SourceConfigurationSchema,
  SourceCreateRequestSchema,
  SourcePatchRequestSchema,
  SourcePutRequestSchema,
  SourceResponseSchema,
  SourcesResponseSchema,
  StreamConfigurationSchema,
  StreamConfigurationsSchema,
  StreamMapperTypeSchema,
  StreamPropertiesSchema,
  StreamPropertiesResponseSchema,
  TagSchema,
  TagCreateRequestSchema,
  TagIdSchema,
  TagPatchRequestSchema,
  TagResponseSchema,
  TagsResponseSchema,
  UpdateDeclarativeSourceDefinitionRequestSchema,
  UpdateDefinitionRequestSchema,
  UserIdSchema,
  UserResponseSchema,
  UsersResponseSchema,
  WebhookNotificationConfigSchema,
  WorkspaceCreateRequestSchema,
  WorkspaceIdSchema,
  WorkspaceOAuthCredentialsRequestSchema,
  WorkspaceResponseSchema,
  WorkspaceUpdateRequestSchema,
  WorkspacesResponseSchema,
} from '../../components/schemas'
import { PublicModel } from './model'

export const publicModule = new Elysia()
  .model({
    ActorTypeEnum: ActorTypeEnumSchema,
    AirbyteApiConnectionSchedule: AirbyteApiConnectionScheduleSchema,
    ApplicationCreate: ApplicationCreateSchema,
    ApplicationRead: ApplicationReadSchema,
    ApplicationReadList: ApplicationReadListSchema,
    ApplicationTokenRequestWithGrant: ApplicationTokenRequestWithGrantSchema,
    ConfiguredStreamMapper: ConfiguredStreamMapperSchema,
    ConnectionCreateRequest: ConnectionCreateRequestSchema,
    ConnectionPatchRequest: ConnectionPatchRequestSchema,
    ConnectionResponse: ConnectionResponseSchema,
    ConnectionScheduleResponse: ConnectionScheduleResponseSchema,
    ConnectionStatusEnum: ConnectionStatusEnumSchema,
    ConnectionSyncModeEnum: ConnectionSyncModeEnumSchema,
    ConnectionsResponse: ConnectionsResponseSchema,
    ConnectorDefinitionResponse: ConnectorDefinitionResponseSchema,
    ConnectorDefinitionsResponse: ConnectorDefinitionsResponseSchema,
    ConnectorType: ConnectorTypeSchema,
    CreateDeclarativeSourceDefinitionRequest: CreateDeclarativeSourceDefinitionRequestSchema,
    CreateDefinitionRequest: CreateDefinitionRequestSchema,
    DataplaneCreateRequest: DataplaneCreateRequestSchema,
    DataplaneCreateResponseBody: DataplaneCreateResponseBodySchema,
    DataplanePatchRequest: DataplanePatchRequestSchema,
    DataplaneResponse: DataplaneResponseSchema,
    DataplanesResponse: DataplanesResponseSchema,
    DeclarativeManifest: DeclarativeManifestSchema,
    DeclarativeSourceDefinitionResponse: DeclarativeSourceDefinitionResponseSchema,
    DeclarativeSourceDefinitionsResponse: DeclarativeSourceDefinitionsResponseSchema,
    DefinitionResponse: DefinitionResponseSchema,
    DefinitionsResponse: DefinitionsResponseSchema,
    DestinationConfiguration: DestinationConfigurationSchema,
    DestinationCreateRequest: DestinationCreateRequestSchema,
    DestinationPatchRequest: DestinationPatchRequestSchema,
    DestinationPutRequest: DestinationPutRequestSchema,
    DestinationResponse: DestinationResponseSchema,
    DestinationsResponse: DestinationsResponseSchema,
    EmailNotificationConfig: EmailNotificationConfigSchema,
    EmbeddedOrganizationListItem: EmbeddedOrganizationListItemSchema,
    EmbeddedOrganizationsList: EmbeddedOrganizationsListSchema,
    EmbeddedScopedTokenRequest: EmbeddedScopedTokenRequestSchema,
    EmbeddedScopedTokenResponse: EmbeddedScopedTokenResponseSchema,
    EmbeddedWidgetRequest: EmbeddedWidgetRequestSchema,
    EmbeddedWidgetResponse: EmbeddedWidgetResponseSchema,
    EncryptionMapperAESConfiguration: EncryptionMapperAESConfigurationSchema,
    EncryptionMapperAlgorithm: EncryptionMapperAlgorithmSchema,
    EncryptionMapperConfiguration: EncryptionMapperConfigurationSchema,
    EncryptionMapperRSAConfiguration: EncryptionMapperRSAConfigurationSchema,
    FieldFilteringMapperConfiguration: FieldFilteringMapperConfigurationSchema,
    FieldRenamingMapperConfiguration: FieldRenamingMapperConfigurationSchema,
    GroupCreateRequest: GroupCreateRequestSchema,
    GroupMemberAddRequest: GroupMemberAddRequestSchema,
    GroupMemberResponse: GroupMemberResponseSchema,
    GroupMembersResponse: GroupMembersResponseSchema,
    GroupPermissionCreateRequest: GroupPermissionCreateRequestSchema,
    GroupPermissionResponse: GroupPermissionResponseSchema,
    GroupPermissionsResponse: GroupPermissionsResponseSchema,
    GroupResponse: GroupResponseSchema,
    GroupUpdateRequest: GroupUpdateRequestSchema,
    GroupsResponse: GroupsResponseSchema,
    HashingMapperConfiguration: HashingMapperConfigurationSchema,
    InitiateOauthRequest: InitiateOauthRequestSchema,
    JobCreateRequest: JobCreateRequestSchema,
    JobResponse: JobResponseSchema,
    JobStatusEnum: JobStatusEnumSchema,
    JobType: JobTypeSchema,
    JobTypeEnum: JobTypeEnumSchema,
    JobTypeResourceLimit: JobTypeResourceLimitSchema,
    JobsResponse: JobsResponseSchema,
    KnownExceptionInfo: KnownExceptionInfoSchema,
    ManifestVersion: ManifestVersionSchema,
    MapperConfiguration: MapperConfigurationSchema,
    NamespaceDefinitionEnum: NamespaceDefinitionEnumSchema,
    NamespaceDefinitionEnumNoDefault: NamespaceDefinitionEnumNoDefaultSchema,
    NonBreakingSchemaUpdatesBehaviorEnum: NonBreakingSchemaUpdatesBehaviorEnumSchema,
    NonBreakingSchemaUpdatesBehaviorEnumNoDefault:
      NonBreakingSchemaUpdatesBehaviorEnumNoDefaultSchema,
    NotificationConfig: NotificationConfigSchema,
    NotificationsConfig: NotificationsConfigSchema,
    OAuthConfiguration: OAuthConfigurationSchema,
    OAuthCredentialsConfiguration: OAuthCredentialsConfigurationSchema,
    OAuthInputConfiguration: OAuthInputConfigurationSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationOAuthCredentialsRequest: OrganizationOAuthCredentialsRequestSchema,
    OrganizationResponse: OrganizationResponseSchema,
    OrganizationsResponse: OrganizationsResponseSchema,
    PermissionCreateRequest: PermissionCreateRequestSchema,
    PermissionResponse: PermissionResponseSchema,
    PermissionResponseRead: PermissionResponseReadSchema,
    PermissionScope: PermissionScopeSchema,
    PermissionType: PermissionTypeSchema,
    PermissionUpdateRequest: PermissionUpdateRequestSchema,
    PermissionsResponse: PermissionsResponseSchema,
    PublicAccessTokenResponse: PublicAccessTokenResponseSchema,
    PublicPermissionType: PublicPermissionTypeSchema,
    RegionCreateRequest: RegionCreateRequestSchema,
    RegionPatchRequest: RegionPatchRequestSchema,
    RegionResponse: RegionResponseSchema,
    RegionsResponse: RegionsResponseSchema,
    ResourceRequirements: ResourceRequirementsSchema,
    RowFilteringMapperConfiguration: RowFilteringMapperConfigurationSchema,
    RowFilteringOperation: RowFilteringOperationSchema,
    RowFilteringOperationEqual: RowFilteringOperationEqualSchema,
    RowFilteringOperationNot: RowFilteringOperationNotSchema,
    RowFilteringOperationType: RowFilteringOperationTypeSchema,
    ScheduleTypeEnum: ScheduleTypeEnumSchema,
    ScheduleTypeWithBasicEnum: ScheduleTypeWithBasicEnumSchema,
    ScopedResourceRequirements: ScopedResourceRequirementsSchema,
    SelectedFieldInfo: SelectedFieldInfoSchema,
    SelectedFields: SelectedFieldsSchema,
    SourceConfiguration: SourceConfigurationSchema,
    SourceCreateRequest: SourceCreateRequestSchema,
    SourcePatchRequest: SourcePatchRequestSchema,
    SourcePutRequest: SourcePutRequestSchema,
    SourceResponse: SourceResponseSchema,
    SourcesResponse: SourcesResponseSchema,
    StreamConfiguration: StreamConfigurationSchema,
    StreamConfigurations: StreamConfigurationsSchema,
    StreamMapperType: StreamMapperTypeSchema,
    StreamProperties: StreamPropertiesSchema,
    StreamPropertiesResponse: StreamPropertiesResponseSchema,
    Tag: TagSchema,
    TagCreateRequest: TagCreateRequestSchema,
    TagId: TagIdSchema,
    TagPatchRequest: TagPatchRequestSchema,
    TagResponse: TagResponseSchema,
    TagsResponse: TagsResponseSchema,
    UpdateDeclarativeSourceDefinitionRequest: UpdateDeclarativeSourceDefinitionRequestSchema,
    UpdateDefinitionRequest: UpdateDefinitionRequestSchema,
    UserId: UserIdSchema,
    UserResponse: UserResponseSchema,
    UsersResponse: UsersResponseSchema,
    WebhookNotificationConfig: WebhookNotificationConfigSchema,
    WorkspaceCreateRequest: WorkspaceCreateRequestSchema,
    WorkspaceId: WorkspaceIdSchema,
    WorkspaceOAuthCredentialsRequest: WorkspaceOAuthCredentialsRequestSchema,
    WorkspaceResponse: WorkspaceResponseSchema,
    WorkspaceUpdateRequest: WorkspaceUpdateRequestSchema,
    WorkspacesResponse: WorkspacesResponseSchema,
  })
  .get('/public', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['public_root', 'public'],
      summary: 'Root path, currently returns a redirect to the documentation',
      operationId: 'getDocumentation',
    },
  })
  .get('/public/v1/health', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['public_health', 'public'],
      summary: 'Health Check',
      operationId: 'publicGetHealthCheck',
    },
  })
  .get('/public/v1/applications', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ApplicationReadList', 403: t.Void() },
    detail: {
      tags: ['public_applications', 'public', 'Applications'],
      summary: 'List Applications',
      operationId: 'publicListApplications',
    },
  })
  .post('/public/v1/applications', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ApplicationCreate',
    response: { 200: 'ApplicationRead', 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['public_applications', 'public', 'Applications'],
      summary: 'Create an Application',
      operationId: 'publicCreateApplication',
    },
  })
  .get('/public/v1/applications/:applicationId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PublicModel.publicGetApplicationParams,
    response: { 200: 'ApplicationRead', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['public_applications', 'public', 'Applications'],
      summary: 'Get an Application detail',
      operationId: 'publicGetApplication',
    },
  })
  .delete('/public/v1/applications/:applicationId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PublicModel.publicDeleteApplicationParams,
    response: { 200: 'ApplicationRead', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['public_applications', 'public', 'Applications'],
      summary: 'Deletes an Application',
      operationId: 'publicDeleteApplication',
    },
  })
  .post('/public/v1/applications/token', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ApplicationTokenRequestWithGrant',
    response: { 200: 'PublicAccessTokenResponse', 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['public_applications', 'public', 'Applications'],
      summary: 'Get an Access Token',
      operationId: 'publicGetAccessToken',
    },
  })
  .get('/public/v1/jobs', ({ query }) => { throw new Error('Not implemented') }, {
    query: PublicModel.listJobsQuery,
    response: { 200: 'JobsResponse', 403: t.Void() },
    detail: {
      tags: ['public_jobs', 'public', 'Jobs'],
      summary: 'List Jobs by sync type',
      operationId: 'listJobs',
    },
  })
  .post('/public/v1/jobs', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'JobCreateRequest',
    response: { 200: 'JobResponse', 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['public_jobs', 'public', 'Jobs'],
      summary: 'Trigger a sync or reset job of a connection',
      operationId: 'publicCreateJob',
    },
  })
  .get('/public/v1/jobs/:jobId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PublicModel.getJobParams,
    response: { 200: 'JobResponse', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['public_jobs', 'public', 'Jobs'],
      summary: 'Get Job status and details',
      operationId: 'getJob',
    },
  })
  .delete('/public/v1/jobs/:jobId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PublicModel.publicCancelJobParams,
    response: { 200: 'JobResponse', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['public_jobs', 'public', 'Jobs'],
      summary: 'Cancel a running Job',
      operationId: 'publicCancelJob',
    },
  })
  .get('/public/v1/regions', ({ query }) => { throw new Error('Not implemented') }, {
    query: PublicModel.publicListRegionsQuery,
    response: { 200: 'RegionsResponse', 403: t.Void() },
    detail: {
      tags: ['public_regions', 'public', 'Regions'],
      summary: 'List regions',
      operationId: 'publicListRegions',
    },
  })
  .post('/public/v1/regions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RegionCreateRequest',
    response: { 200: 'RegionResponse', 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['public_regions', 'public', 'Regions'],
      summary: 'Create a region',
      operationId: 'publicCreateRegion',
    },
  })
  .get('/public/v1/regions/:regionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PublicModel.publicGetRegionParams,
    response: { 200: 'RegionResponse', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['public_regions', 'public', 'Regions'],
      summary: 'Get a region',
      operationId: 'publicGetRegion',
    },
  })
  .delete('/public/v1/regions/:regionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PublicModel.publicDeleteRegionParams,
    response: { 200: 'RegionResponse', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['public_regions', 'public', 'Regions'],
      summary: 'Delete a region',
      operationId: 'publicDeleteRegion',
    },
  })
  .patch('/public/v1/regions/:regionId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PublicModel.publicUpdateRegionParams,
    body: 'RegionPatchRequest',
    response: { 200: 'RegionResponse', 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['public_regions', 'public', 'Regions'],
      summary: 'Update a region',
      operationId: 'publicUpdateRegion',
    },
  })
  .get('/public/v1/dataplanes', ({ query }) => { throw new Error('Not implemented') }, {
    query: PublicModel.publicListDataplanesQuery,
    response: { 200: 'DataplanesResponse', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['public_dataplanes', 'public', 'Dataplanes'],
      summary: 'List dataplanes',
      operationId: 'publicListDataplanes',
    },
  })
  .post('/public/v1/dataplanes', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DataplaneCreateRequest',
    response: { 200: 'DataplaneCreateResponseBody', 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['public_dataplanes', 'public', 'Dataplanes'],
      summary: 'Create a dataplane',
      operationId: 'publicCreateDataplane',
    },
  })
  .get('/public/v1/dataplanes/:dataplaneId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PublicModel.publicGetDataplaneParams,
    response: { 200: 'DataplaneResponse', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['public_dataplanes', 'public', 'Dataplanes'],
      summary: 'Get a dataplane',
      operationId: 'publicGetDataplane',
    },
  })
  .delete('/public/v1/dataplanes/:dataplaneId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PublicModel.publicDeleteDataplaneParams,
    response: { 200: 'DataplaneResponse', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['public_dataplanes', 'public', 'Dataplanes'],
      summary: 'Delete a dataplane',
      operationId: 'publicDeleteDataplane',
    },
  })
  .patch('/public/v1/dataplanes/:dataplaneId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PublicModel.publicUpdateDataplaneParams,
    body: 'DataplanePatchRequest',
    response: { 200: 'DataplaneResponse', 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['public_dataplanes', 'public', 'Dataplanes'],
      summary: 'Update a dataplane',
      operationId: 'publicUpdateDataplane',
    },
  })
  .get('/public/v1/connector_definitions', ({ query }) => { throw new Error('Not implemented') }, {
    query: PublicModel.listConnectorDefinitionsQuery,
    response: { 200: 'ConnectorDefinitionsResponse', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['public_connector_definitions', 'public', 'ConnectorDefinitions'],
      summary: 'List connector definitions',
      operationId: 'listConnectorDefinitions',
    },
  })
  .get('/public/v1/workspaces/:workspaceId/definitions/declarative_sources', ({ params }) => { throw new Error('Not implemented') }, {
    params: PublicModel.publicListDeclarativeSourceDefinitionsParams,
    response: { 200: 'DeclarativeSourceDefinitionsResponse', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['public_declarative_source_definitions', 'public', 'DeclarativeSourceDefinitions'],
      summary: 'List declarative source definitions.',
      operationId: 'publicListDeclarativeSourceDefinitions',
    },
  })
  .post(
    '/public/v1/workspaces/:workspaceId/definitions/declarative_sources',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: PublicModel.publicCreateDeclarativeSourceDefinitionParams,
      body: 'CreateDeclarativeSourceDefinitionRequest',
      response: { 200: 'DeclarativeSourceDefinitionResponse' },
      detail: {
        tags: ['public_declarative_source_definitions', 'public', 'DeclarativeSourceDefinitions'],
        summary: 'Create a declarative source definition.',
        operationId: 'publicCreateDeclarativeSourceDefinition',
      },
    },
  )
  .get(
    '/public/v1/workspaces/:workspaceId/definitions/declarative_sources/:definitionId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: PublicModel.publicGetDeclarativeSourceDefinitionParams,
      response: { 200: 'DeclarativeSourceDefinitionResponse', 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['public_declarative_source_definitions', 'public', 'DeclarativeSourceDefinitions'],
        summary: 'Get declarative source definition details.',
        operationId: 'publicGetDeclarativeSourceDefinition',
      },
    },
  )
  .put(
    '/public/v1/workspaces/:workspaceId/definitions/declarative_sources/:definitionId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: PublicModel.publicUpdateDeclarativeSourceDefinitionParams,
      body: 'UpdateDeclarativeSourceDefinitionRequest',
      response: { 200: 'DeclarativeSourceDefinitionResponse', 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['public_declarative_source_definitions', 'public', 'DeclarativeSourceDefinitions'],
        summary: 'Update declarative source definition details.',
        operationId: 'publicUpdateDeclarativeSourceDefinition',
      },
    },
  )
  .delete(
    '/public/v1/workspaces/:workspaceId/definitions/declarative_sources/:definitionId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: PublicModel.publicDeleteDeclarativeSourceDefinitionParams,
      response: { 200: 'DeclarativeSourceDefinitionResponse', 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['public_declarative_source_definitions', 'public', 'DeclarativeSourceDefinitions'],
        summary: 'Delete a declarative source definition.',
        operationId: 'publicDeleteDeclarativeSourceDefinition',
      },
    },
  )
  .get('/public/v1/workspaces/:workspaceId/definitions/sources', ({ params }) => { throw new Error('Not implemented') }, {
    params: PublicModel.publicListSourceDefinitionsParams,
    response: { 200: 'DefinitionsResponse', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['public_source_definitions', 'public', 'SourceDefinitions'],
      summary: 'List source definitions.',
      operationId: 'publicListSourceDefinitions',
    },
  })
  .post('/public/v1/workspaces/:workspaceId/definitions/sources', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PublicModel.publicCreateSourceDefinitionParams,
    body: 'CreateDefinitionRequest',
    response: { 200: 'DefinitionResponse' },
    detail: {
      tags: ['public_source_definitions', 'public', 'SourceDefinitions'],
      summary: 'Create a source definition.',
      operationId: 'publicCreateSourceDefinition',
    },
  })
  .get('/public/v1/workspaces/:workspaceId/definitions/sources/:definitionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PublicModel.publicGetSourceDefinitionParams,
    response: { 200: 'DefinitionResponse', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['public_source_definitions', 'public', 'SourceDefinitions'],
      summary: 'Get source definition details.',
      operationId: 'publicGetSourceDefinition',
    },
  })
  .put(
    '/public/v1/workspaces/:workspaceId/definitions/sources/:definitionId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: PublicModel.publicUpdateSourceDefinitionParams,
      body: 'UpdateDefinitionRequest',
      response: { 200: 'DefinitionResponse', 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['public_source_definitions', 'public', 'SourceDefinitions'],
        summary: 'Update source definition details.',
        operationId: 'publicUpdateSourceDefinition',
      },
    },
  )
  .delete(
    '/public/v1/workspaces/:workspaceId/definitions/sources/:definitionId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: PublicModel.publicDeleteSourceDefinitionParams,
      response: { 200: 'DefinitionResponse', 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['public_source_definitions', 'public', 'SourceDefinitions'],
        summary: 'Delete a source definition.',
        operationId: 'publicDeleteSourceDefinition',
      },
    },
  )
  .get('/public/v1/workspaces/:workspaceId/definitions/destinations', ({ params }) => { throw new Error('Not implemented') }, {
    params: PublicModel.publicListDestinationDefinitionsParams,
    response: { 200: 'DefinitionsResponse', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['public_destination_definitions', 'public', 'DestinationDefinitions'],
      summary: 'List destination definitions.',
      operationId: 'publicListDestinationDefinitions',
    },
  })
  .post('/public/v1/workspaces/:workspaceId/definitions/destinations', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PublicModel.publicCreateDestinationDefinitionParams,
    body: 'CreateDefinitionRequest',
    response: { 200: 'DefinitionResponse' },
    detail: {
      tags: ['public_destination_definitions', 'public', 'DestinationDefinitions'],
      summary: 'Create a destination definition.',
      operationId: 'publicCreateDestinationDefinition',
    },
  })
  .get(
    '/public/v1/workspaces/:workspaceId/definitions/destinations/:definitionId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: PublicModel.publicGetDestinationDefinitionParams,
      response: { 200: 'DefinitionResponse', 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['public_destination_definitions', 'public', 'DestinationDefinitions'],
        summary: 'Get destination definition details.',
        operationId: 'publicGetDestinationDefinition',
      },
    },
  )
  .put(
    '/public/v1/workspaces/:workspaceId/definitions/destinations/:definitionId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: PublicModel.publicUpdateDestinationDefinitionParams,
      body: 'UpdateDefinitionRequest',
      response: { 200: 'DefinitionResponse', 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['public_destination_definitions', 'public', 'DestinationDefinitions'],
        summary: 'Update destination definition details.',
        operationId: 'publicUpdateDestinationDefinition',
      },
    },
  )
  .delete(
    '/public/v1/workspaces/:workspaceId/definitions/destinations/:definitionId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: PublicModel.publicDeleteDestinationDefinitionParams,
      response: { 200: 'DefinitionResponse', 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['public_destination_definitions', 'public', 'DestinationDefinitions'],
        summary: 'Delete a destination definition.',
        operationId: 'publicDeleteDestinationDefinition',
      },
    },
  )
  .get('/public/v1/sources', ({ query }) => { throw new Error('Not implemented') }, {
    query: PublicModel.listSourcesQuery,
    response: { 200: 'SourcesResponse', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['public_sources', 'public', 'Sources'],
      summary: 'List sources',
      operationId: 'listSources',
    },
  })
  .post('/public/v1/sources', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SourceCreateRequest',
    response: { 200: 'SourceResponse', 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['public_sources', 'public', 'Sources'],
      summary: 'Create a source',
      description:
        'Creates a source given a name, workspace id, and a json blob containing the configuration for the source.',
      operationId: 'publicCreateSource',
    },
  })
  .get('/public/v1/sources/:sourceId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PublicModel.publicGetSourceParams,
    query: PublicModel.publicGetSourceQuery,
    response: { 200: 'SourceResponse', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['public_sources', 'public', 'Sources'],
      summary: 'Get Source details',
      operationId: 'publicGetSource',
    },
  })
  .put('/public/v1/sources/:sourceId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PublicModel.putSourceParams,
    body: 'SourcePutRequest',
    response: { 200: 'SourceResponse', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['public_sources', 'public', 'Sources'],
      summary: 'Update a Source and fully overwrite it',
      operationId: 'putSource',
    },
  })
  .delete('/public/v1/sources/:sourceId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PublicModel.publicDeleteSourceParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['public_sources', 'public', 'Sources'],
      summary: 'Delete a Source',
      operationId: 'publicDeleteSource',
    },
  })
  .patch('/public/v1/sources/:sourceId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PublicModel.patchSourceParams,
    body: 'SourcePatchRequest',
    response: { 200: 'SourceResponse', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['public_sources', 'public', 'Sources'],
      summary: 'Update a Source',
      operationId: 'patchSource',
    },
  })
  .get('/public/v1/destinations', ({ query }) => { throw new Error('Not implemented') }, {
    query: PublicModel.listDestinationsQuery,
    response: { 200: 'DestinationsResponse', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['public_destinations', 'public', 'Destinations'],
      summary: 'List destinations',
      operationId: 'listDestinations',
    },
  })
  .post('/public/v1/destinations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DestinationCreateRequest',
    response: { 200: 'DestinationResponse', 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['public_destinations', 'public', 'Destinations'],
      summary: 'Create a destination',
      description:
        'Creates a destination given a name, workspace id, and a json blob containing the configuration for the source.',
      operationId: 'publicCreateDestination',
    },
  })
  .get('/public/v1/destinations/:destinationId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PublicModel.publicGetDestinationParams,
    query: PublicModel.publicGetDestinationQuery,
    response: { 200: 'DestinationResponse', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['public_destinations', 'public', 'Destinations'],
      summary: 'Get Destination details',
      operationId: 'publicGetDestination',
    },
  })
  .put('/public/v1/destinations/:destinationId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PublicModel.putDestinationParams,
    body: 'DestinationPutRequest',
    response: { 200: 'DestinationResponse', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['public_destinations', 'public', 'Destinations'],
      summary: 'Update a Destination and fully overwrite it',
      operationId: 'putDestination',
    },
  })
  .delete('/public/v1/destinations/:destinationId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PublicModel.publicDeleteDestinationParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['public_destinations', 'public', 'Destinations'],
      summary: 'Delete a Destination',
      operationId: 'publicDeleteDestination',
    },
  })
  .patch('/public/v1/destinations/:destinationId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PublicModel.patchDestinationParams,
    body: 'DestinationPatchRequest',
    response: { 200: 'DestinationResponse', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['public_destinations', 'public', 'Destinations'],
      summary: 'Update a Destination',
      operationId: 'patchDestination',
    },
  })
  .get('/public/v1/oauth/callback', ({ query }) => { throw new Error('Not implemented') }, {
    query: PublicModel.oauthCallbackQuery,
    response: { 302: t.Void() },
    detail: {
      tags: ['public_oauth', 'public', 'OAuth'],
      summary: 'Receive OAuth callbacks',
      description: 'Redirected to by identity providers after authentication.',
      operationId: 'oauthCallback',
    },
  })
  .post('/public/v1/sources/initiateOAuth', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InitiateOauthRequest',
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['public_sources', 'public', 'Sources'],
      summary: 'Initiate OAuth for a source',
      description:
        'Given a source ID, workspace ID, and redirect URL, initiates OAuth for the source.\n\nThis returns a fully formed URL for performing user authentication against the relevant source identity provider (IdP). Once authentication has been completed, the IdP will redirect to an Airbyte endpoint which will save the access and refresh tokens off as a secret and return the secret ID to the redirect URL specified in the `secret_id` query string parameter.\n\nThat secret ID can be used to create a source with credentials in place of actual tokens. By default (`clientType=api` or omitted), callback behavior is unchanged. If `clientType=webapp`, callback redirects with provider callback query params and does not create a secret during callback.',
      operationId: 'initiateOAuth',
    },
  })
  .get('/public/v1/connections', ({ query }) => { throw new Error('Not implemented') }, {
    query: PublicModel.listConnectionsQuery,
    response: { 200: 'ConnectionsResponse', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['public_connections', 'public', 'Connections'],
      summary: 'List connections',
      operationId: 'listConnections',
    },
  })
  .post('/public/v1/connections', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectionCreateRequest',
    response: { 200: 'ConnectionResponse', 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['public_connections', 'public', 'Connections'],
      summary: 'Create a connection',
      operationId: 'publicCreateConnection',
    },
  })
  .get('/public/v1/connections/:connectionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PublicModel.publicGetConnectionParams,
    response: { 200: 'ConnectionResponse', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['public_connections', 'public', 'Connections'],
      summary: 'Get Connection details',
      operationId: 'publicGetConnection',
    },
  })
  .delete('/public/v1/connections/:connectionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PublicModel.publicDeleteConnectionParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['public_connections', 'public', 'Connections'],
      summary: 'Delete a Connection',
      operationId: 'publicDeleteConnection',
    },
  })
  .patch('/public/v1/connections/:connectionId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PublicModel.patchConnectionParams,
    body: 'ConnectionPatchRequest',
    response: { 200: 'ConnectionResponse', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['public_connections', 'public', 'Connections'],
      summary: 'Update Connection details',
      operationId: 'patchConnection',
    },
  })
  .get('/public/v1/streams', ({ query }) => { throw new Error('Not implemented') }, {
    query: PublicModel.getStreamPropertiesQuery,
    response: { 200: 'StreamPropertiesResponse', 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['public_streams', 'public', 'Streams'],
      summary: 'Get stream properties',
      operationId: 'getStreamProperties',
    },
  })
  .get('/public/v1/workspaces', ({ query }) => { throw new Error('Not implemented') }, {
    query: PublicModel.publicListWorkspacesQuery,
    response: { 200: 'WorkspacesResponse', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['public_workspaces', 'public', 'Workspaces'],
      summary: 'List workspaces',
      operationId: 'publicListWorkspaces',
    },
  })
  .post('/public/v1/workspaces', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WorkspaceCreateRequest',
    response: { 200: 'WorkspaceResponse', 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['public_workspaces', 'public', 'Workspaces'],
      summary: 'Create a workspace',
      operationId: 'publicCreateWorkspace',
    },
  })
  .get('/public/v1/workspaces/:workspaceId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PublicModel.publicGetWorkspaceParams,
    response: { 200: 'WorkspaceResponse', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['public_workspaces', 'public', 'Workspaces'],
      summary: 'Get Workspace details',
      operationId: 'publicGetWorkspace',
    },
  })
  .delete('/public/v1/workspaces/:workspaceId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PublicModel.publicDeleteWorkspaceParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['public_workspaces', 'public', 'Workspaces'],
      summary: 'Delete a Workspace',
      operationId: 'publicDeleteWorkspace',
    },
  })
  .patch('/public/v1/workspaces/:workspaceId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PublicModel.publicUpdateWorkspaceParams,
    body: 'WorkspaceUpdateRequest',
    response: { 200: 'WorkspaceResponse', 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['public_workspaces', 'public', 'Workspaces'],
      summary: 'Update a workspace',
      operationId: 'publicUpdateWorkspace',
    },
  })
  .put('/public/v1/workspaces/:workspaceId/oauthCredentials', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PublicModel.createOrUpdateWorkspaceOAuthCredentialsParams,
    body: 'WorkspaceOAuthCredentialsRequest',
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['public_workspaces', 'public', 'Workspaces'],
      summary: 'Create OAuth override credentials for a workspace and source type.',
      description:
        'Create/update a set of OAuth credentials to override the Airbyte-provided OAuth credentials used for source/destination OAuth.\nIn order to determine what the credential configuration needs to be, please see the connector specification of the relevant source/destination.',
      operationId: 'createOrUpdateWorkspaceOAuthCredentials',
    },
  })
  .delete(
    '/public/v1/workspaces/:workspaceId/oauthCredentials/:actorType/:name',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: PublicModel.deleteWorkspaceOAuthCredentialsParams,
      response: { 204: t.Void(), 400: t.Void(), 403: t.Void() },
      detail: {
        tags: ['public_workspaces', 'public', 'Workspaces'],
        summary: 'Delete OAuth override credentials for a workspace and source/destination type.',
        description:
          'Delete a set of OAuth credentials that overrides the Airbyte-provided OAuth credentials used for source/destination OAuth.\n\n> 🚧Warning > > Deleting an override that is actively used by existing sources or destinations will cause those connectors to fail on their next sync and require re-authentication.',
        operationId: 'deleteWorkspaceOAuthCredentials',
      },
    },
  )
  .get('/public/v1/permissions/:permissionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PublicModel.publicGetPermissionParams,
    response: { 200: 'PermissionResponse', 403: t.Void(), 404: t.Void(), 422: t.Void() },
    detail: {
      tags: ['public_permissions', 'public', 'Permissions'],
      summary: 'Get Permission details',
      operationId: 'publicGetPermission',
    },
  })
  .delete('/public/v1/permissions/:permissionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PublicModel.publicDeletePermissionParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void(), 422: t.Void() },
    detail: {
      tags: ['public_permissions', 'public', 'Permissions'],
      summary: 'Delete a Permission',
      operationId: 'publicDeletePermission',
    },
  })
  .patch('/public/v1/permissions/:permissionId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PublicModel.publicUpdatePermissionParams,
    body: 'PermissionUpdateRequest',
    response: {
      200: 'PermissionResponse',
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['public_permissions', 'public', 'Permissions'],
      summary: 'Update a permission',
      operationId: 'publicUpdatePermission',
    },
  })
  .get('/public/v1/permissions', ({ query }) => { throw new Error('Not implemented') }, {
    query: PublicModel.publicListPermissionsByUserIdQuery,
    response: { 200: 'PermissionsResponse', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['public_permissions', 'public', 'Permissions'],
      summary: 'List Permissions by user id',
      operationId: 'publicListPermissionsByUserId',
    },
  })
  .post('/public/v1/permissions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PermissionCreateRequest',
    response: { 200: 'PermissionResponse', 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['public_permissions', 'public', 'Permissions'],
      summary: 'Create a permission',
      operationId: 'publicCreatePermission',
    },
  })
  .get('/public/v1/organizations', () => { throw new Error('Not implemented') }, {
    response: { 200: 'OrganizationsResponse', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['public_organizations', 'public', 'Organizations'],
      summary: 'List all organizations for a user',
      description: 'Lists users organizations.',
      operationId: 'publicListOrganizationsForUser',
    },
  })
  .put('/public/v1/organizations/:organizationId/oauthCredentials', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PublicModel.createOrUpdateOrganizationOAuthCredentialsParams,
    body: 'OrganizationOAuthCredentialsRequest',
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['public_organizations', 'public', 'Organizations'],
      summary: 'Create OAuth override credentials for an organization and source type.',
      description:
        'Create/update a set of OAuth credentials to override the Airbyte-provided OAuth credentials used for source/destination OAuth.\nIn order to determine what the credential configuration needs to be, please see the connector specification of the relevant source/destination.',
      operationId: 'createOrUpdateOrganizationOAuthCredentials',
    },
  })
  .delete(
    '/public/v1/organizations/:organizationId/oauthCredentials/:actorType/:name',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: PublicModel.deleteOrganizationOAuthCredentialsParams,
      response: { 204: t.Void(), 400: t.Void(), 403: t.Void() },
      detail: {
        tags: ['public_organizations', 'public', 'Organizations'],
        summary:
          'Delete OAuth override credentials for an organization and source/destination type.',
        description:
          'Delete a set of OAuth credentials that overrides the Airbyte-provided OAuth credentials used for source/destination OAuth.\n\n> 🚧Warning > > Deleting an override that is actively used by existing sources or destinations will cause those connectors to fail on their next sync and require re-authentication.',
        operationId: 'deleteOrganizationOAuthCredentials',
      },
    },
  )
  .get('/public/v1/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: PublicModel.publicListUsersWithinAnOrganizationQuery,
    response: { 200: 'UsersResponse', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['public_users', 'public', 'Users'],
      summary: 'List all users within an organization',
      description:
        'Organization Admin user can list all users within the same organization. Also provide filtering on a list of user IDs or/and a list of user emails.',
      operationId: 'publicListUsersWithinAnOrganization',
    },
  })
  .get('/public/v1/groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: PublicModel.publicListGroupsQuery,
    response: { 200: 'GroupsResponse', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['public_groups', 'public', 'Groups'],
      summary: 'List groups',
      description: 'List all groups, optionally filtered by organization',
      operationId: 'publicListGroups',
    },
  })
  .post('/public/v1/groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GroupCreateRequest',
    response: { 200: 'GroupResponse', 400: t.Void(), 403: t.Void(), 409: t.Void() },
    detail: {
      tags: ['public_groups', 'public', 'Groups'],
      summary: 'Create group',
      description: 'Create a new group within an organization',
      operationId: 'publicCreateGroup',
    },
  })
  .get('/public/v1/groups/:groupId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PublicModel.publicGetGroupParams,
    response: { 200: 'GroupResponse', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['public_groups', 'public', 'Groups'],
      summary: 'Get group details',
      description: 'Get a specific group by ID',
      operationId: 'publicGetGroup',
    },
  })
  .delete('/public/v1/groups/:groupId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PublicModel.publicDeleteGroupParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void(), 409: t.Void() },
    detail: {
      tags: ['public_groups', 'public', 'Groups'],
      summary: 'Delete group',
      description: 'Delete a group and remove all associated memberships',
      operationId: 'publicDeleteGroup',
    },
  })
  .patch('/public/v1/groups/:groupId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PublicModel.publicUpdateGroupParams,
    body: 'GroupUpdateRequest',
    response: { 200: 'GroupResponse', 400: t.Void(), 403: t.Void(), 404: t.Void(), 409: t.Void() },
    detail: {
      tags: ['public_groups', 'public', 'Groups'],
      summary: 'Update group',
      description: 'Update an existing group',
      operationId: 'publicUpdateGroup',
    },
  })
  .get('/public/v1/groups/:groupId/members', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PublicModel.publicListGroupMembersParams,
    query: PublicModel.publicListGroupMembersQuery,
    response: { 200: 'GroupMembersResponse', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['public_group_members', 'public', 'Groups'],
      summary: 'List group members',
      description: 'Get all members of a specific group',
      operationId: 'publicListGroupMembers',
    },
  })
  .post('/public/v1/groups/:groupId/members', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PublicModel.publicAddGroupMemberParams,
    body: 'GroupMemberAddRequest',
    response: {
      200: 'GroupMemberResponse',
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
    },
    detail: {
      tags: ['public_group_members', 'public', 'Groups'],
      summary: 'Add member to group',
      description: 'Add a user to a group',
      operationId: 'publicAddGroupMember',
    },
  })
  .delete('/public/v1/groups/:groupId/members/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PublicModel.publicRemoveGroupMemberParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void(), 409: t.Void() },
    detail: {
      tags: ['public_group_members', 'public', 'Groups'],
      summary: 'Remove member from group',
      description: 'Remove a user from a group',
      operationId: 'publicRemoveGroupMember',
    },
  })
  .get('/public/v1/groups/:groupId/permissions', ({ params }) => { throw new Error('Not implemented') }, {
    params: PublicModel.publicListGroupPermissionsParams,
    response: { 200: 'GroupPermissionsResponse', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['public_group_permissions', 'public', 'Groups'],
      summary: 'List group permissions',
      description: 'Get all permissions assigned to a group',
      operationId: 'publicListGroupPermissions',
    },
  })
  .post('/public/v1/groups/:groupId/permissions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PublicModel.publicCreateGroupPermissionParams,
    body: 'GroupPermissionCreateRequest',
    response: {
      200: 'GroupPermissionResponse',
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
    },
    detail: {
      tags: ['public_group_permissions', 'public', 'Groups'],
      summary: 'Create group permission',
      description: 'Assign a permission to a group',
      operationId: 'publicCreateGroupPermission',
    },
  })
  .delete('/public/v1/groups/:groupId/permissions/:permissionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PublicModel.publicDeleteGroupPermissionParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['public_group_permissions', 'public', 'Groups'],
      summary: 'Delete group permission',
      description: 'Remove a permission from a group',
      operationId: 'publicDeleteGroupPermission',
    },
  })
  .get('/public/v1/tags', ({ query }) => { throw new Error('Not implemented') }, {
    query: PublicModel.publicListTagsQuery,
    response: { 200: 'TagsResponse', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['public_tags', 'public', 'Tags'],
      summary: 'List all tags',
      description: 'Lists all tags',
      operationId: 'publicListTags',
    },
  })
  .post('/public/v1/tags', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TagCreateRequest',
    response: { 200: 'TagResponse', 400: t.Void(), 403: t.Void(), 409: t.Void() },
    detail: {
      tags: ['public_tags', 'public', 'Tags'],
      summary: 'Create a tag',
      description: 'Create a tag',
      operationId: 'publicCreateTag',
    },
  })
  .get('/public/v1/tags/:tagId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PublicModel.publicGetTagParams,
    response: { 200: 'TagResponse', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['public_tags', 'public', 'Tags'],
      summary: 'Get a tag',
      description: 'Get a tag',
      operationId: 'publicGetTag',
    },
  })
  .delete('/public/v1/tags/:tagId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PublicModel.publicDeleteTagParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['public_tags', 'public', 'Tags'],
      summary: 'Delete a tag',
      description: 'Delete a tag',
      operationId: 'publicDeleteTag',
    },
  })
  .patch('/public/v1/tags/:tagId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PublicModel.publicUpdateTagParams,
    body: 'TagPatchRequest',
    response: { 200: 'TagResponse', 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['public_tags', 'public', 'Tags'],
      summary: 'Update a tag',
      description: 'Update a tag',
      operationId: 'publicUpdateTag',
    },
  })
  .post('/public/v1/embedded/widget_token', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EmbeddedWidgetRequest',
    response: { 200: 'EmbeddedWidgetResponse' },
    detail: {
      tags: ['public', 'embedded_widget'],
      summary: 'Get a widget token for Airbyte Embedded',
      description:
        'Get a token for the embedded widget. This endpoint is only available when Airbyte Embedded is enabled.',
      operationId: 'getEmbeddedWidget',
    },
  })
  .post('/public/v1/embedded/scoped_token', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EmbeddedScopedTokenRequest',
    response: { 200: 'EmbeddedScopedTokenResponse' },
    detail: {
      tags: ['public', 'embedded_widget'],
      summary: 'Generate a scoped token for Airbyte Embedded',
      description: 'Generate a token scoped to an end-user workspace.',
      operationId: 'generateEmbeddedScopedToken',
    },
  })
  .get('/public/v1/embedded/organizations', () => { throw new Error('Not implemented') }, {
    response: { 200: 'EmbeddedOrganizationsList', 403: 'KnownExceptionInfo' },
    detail: {
      tags: ['public', 'embedded_widget'],
      summary: 'List organizations that a user has access to that have embedded enabled.',
      operationId: 'listEmbeddedOrganizationsByUser',
    },
  })
