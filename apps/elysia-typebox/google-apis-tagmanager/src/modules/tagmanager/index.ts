import { Elysia, t } from 'elysia'
import {
  AccountSchema,
  AccountAccessSchema,
  AccountFeaturesSchema,
  BuiltInVariableSchema,
  ClientSchema,
  ConditionSchema,
  ContainerSchema,
  ContainerAccessSchema,
  ContainerFeaturesSchema,
  ContainerVersionSchema,
  ContainerVersionHeaderSchema,
  CreateBuiltInVariableResponseSchema,
  CustomTemplateSchema,
  DestinationSchema,
  EntitySchema,
  EnvironmentSchema,
  FolderSchema,
  GalleryReferenceSchema,
  GetWorkspaceStatusResponseSchema,
  GtagConfigSchema,
  ListAccountsResponseSchema,
  ListClientsResponseSchema,
  ListContainerVersionsResponseSchema,
  ListContainersResponseSchema,
  ListDestinationsResponseSchema,
  ListEnabledBuiltInVariablesResponseSchema,
  ListEnvironmentsResponseSchema,
  ListFoldersResponseSchema,
  ListGtagConfigResponseSchema,
  ListTagsResponseSchema,
  ListTemplatesResponseSchema,
  ListTriggersResponseSchema,
  ListUserPermissionsResponseSchema,
  ListVariablesResponseSchema,
  ListWorkspacesResponseSchema,
  ListZonesResponseSchema,
  MergeConflictSchema,
  ParameterSchema,
  RevertBuiltInVariableResponseSchema,
  SetupTagSchema,
  TagSchema,
  TagConsentSettingSchema,
  TeardownTagSchema,
  TriggerSchema,
  UserPermissionSchema,
  VariableSchema,
  VariableFormatValueSchema,
  WorkspaceSchema,
  ZoneSchema,
  ZoneBoundarySchema,
  ZoneChildContainerSchema,
  ZoneTypeRestrictionSchema,
} from '../../components/schemas'
import { TagmanagerModel } from './model'

export const tagmanager = new Elysia()
  .model({
    Account: AccountSchema,
    AccountAccess: AccountAccessSchema,
    AccountFeatures: AccountFeaturesSchema,
    BuiltInVariable: BuiltInVariableSchema,
    Client: ClientSchema,
    Condition: ConditionSchema,
    Container: ContainerSchema,
    ContainerAccess: ContainerAccessSchema,
    ContainerFeatures: ContainerFeaturesSchema,
    ContainerVersion: ContainerVersionSchema,
    ContainerVersionHeader: ContainerVersionHeaderSchema,
    CreateBuiltInVariableResponse: CreateBuiltInVariableResponseSchema,
    CustomTemplate: CustomTemplateSchema,
    Destination: DestinationSchema,
    Entity: EntitySchema,
    Environment: EnvironmentSchema,
    Folder: FolderSchema,
    GalleryReference: GalleryReferenceSchema,
    GetWorkspaceStatusResponse: GetWorkspaceStatusResponseSchema,
    GtagConfig: GtagConfigSchema,
    ListAccountsResponse: ListAccountsResponseSchema,
    ListClientsResponse: ListClientsResponseSchema,
    ListContainerVersionsResponse: ListContainerVersionsResponseSchema,
    ListContainersResponse: ListContainersResponseSchema,
    ListDestinationsResponse: ListDestinationsResponseSchema,
    ListEnabledBuiltInVariablesResponse: ListEnabledBuiltInVariablesResponseSchema,
    ListEnvironmentsResponse: ListEnvironmentsResponseSchema,
    ListFoldersResponse: ListFoldersResponseSchema,
    ListGtagConfigResponse: ListGtagConfigResponseSchema,
    ListTagsResponse: ListTagsResponseSchema,
    ListTemplatesResponse: ListTemplatesResponseSchema,
    ListTriggersResponse: ListTriggersResponseSchema,
    ListUserPermissionsResponse: ListUserPermissionsResponseSchema,
    ListVariablesResponse: ListVariablesResponseSchema,
    ListWorkspacesResponse: ListWorkspacesResponseSchema,
    ListZonesResponse: ListZonesResponseSchema,
    MergeConflict: MergeConflictSchema,
    Parameter: ParameterSchema,
    RevertBuiltInVariableResponse: RevertBuiltInVariableResponseSchema,
    SetupTag: SetupTagSchema,
    Tag: TagSchema,
    TagConsentSetting: TagConsentSettingSchema,
    TeardownTag: TeardownTagSchema,
    Trigger: TriggerSchema,
    UserPermission: UserPermissionSchema,
    Variable: VariableSchema,
    VariableFormatValue: VariableFormatValueSchema,
    Workspace: WorkspaceSchema,
    Zone: ZoneSchema,
    ZoneBoundary: ZoneBoundarySchema,
    ZoneChildContainer: ZoneChildContainerSchema,
    ZoneTypeRestriction: ZoneTypeRestrictionSchema,
  })
  .get('/tagmanager/v2/accounts', ({ query }) => { throw new Error('Not implemented') }, {
    query: TagmanagerModel.tagmanagerAccountsListQuery,
    response: { 200: 'ListAccountsResponse' },
    detail: {
      tags: ['accounts'],
      description: 'Lists all GTM Accounts that a user has access to.',
      operationId: 'tagmanager.accounts.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.manage.accounts'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.manage.accounts'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.readonly'],
        },
      ],
    },
  })
  .get('/tagmanager/v2/accounts/containers:lookup', ({ query }) => { throw new Error('Not implemented') }, {
    query: TagmanagerModel.tagmanagerAccountsContainersLookupQuery,
    response: { 200: 'Container' },
    detail: {
      tags: ['accounts'],
      description: 'Looks up a Container by destination ID.',
      operationId: 'tagmanager.accounts.containers.lookup',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.readonly'],
        },
      ],
    },
  })
  .get('/tagmanager/v2/:parent/built_in_variables', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TagmanagerModel.tagmanagerAccountsContainersWorkspacesBuiltInVariablesListParams,
    query: TagmanagerModel.tagmanagerAccountsContainersWorkspacesBuiltInVariablesListQuery,
    response: { 200: 'ListEnabledBuiltInVariablesResponse' },
    detail: {
      tags: ['accounts'],
      description: 'Lists all the enabled Built-In Variables of a GTM Container.',
      operationId: 'tagmanager.accounts.containers.workspaces.built_in_variables.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.readonly'],
        },
      ],
    },
  })
  .post('/tagmanager/v2/:parent/built_in_variables', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TagmanagerModel.tagmanagerAccountsContainersWorkspacesBuiltInVariablesCreateParams,
    query: TagmanagerModel.tagmanagerAccountsContainersWorkspacesBuiltInVariablesCreateQuery,
    response: { 200: 'CreateBuiltInVariableResponse' },
    detail: {
      tags: ['accounts'],
      description: 'Creates one or more GTM Built-In Variables.',
      operationId: 'tagmanager.accounts.containers.workspaces.built_in_variables.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
      ],
    },
  })
  .get('/tagmanager/v2/:parent/clients', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TagmanagerModel.tagmanagerAccountsContainersWorkspacesClientsListParams,
    query: TagmanagerModel.tagmanagerAccountsContainersWorkspacesClientsListQuery,
    response: { 200: 'ListClientsResponse' },
    detail: {
      tags: ['accounts'],
      description: 'Lists all GTM Clients of a GTM container workspace.',
      operationId: 'tagmanager.accounts.containers.workspaces.clients.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.readonly'],
        },
      ],
    },
  })
  .post('/tagmanager/v2/:parent/clients', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TagmanagerModel.tagmanagerAccountsContainersWorkspacesClientsCreateParams,
    query: TagmanagerModel.tagmanagerAccountsContainersWorkspacesClientsCreateQuery,
    body: 'Client',
    response: { 200: 'Client' },
    detail: {
      tags: ['accounts'],
      description: 'Creates a GTM Client.',
      operationId: 'tagmanager.accounts.containers.workspaces.clients.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
      ],
    },
  })
  .get('/tagmanager/v2/:parent/containers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TagmanagerModel.tagmanagerAccountsContainersListParams,
    query: TagmanagerModel.tagmanagerAccountsContainersListQuery,
    response: { 200: 'ListContainersResponse' },
    detail: {
      tags: ['accounts'],
      description: 'Lists all Containers that belongs to a GTM Account.',
      operationId: 'tagmanager.accounts.containers.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.readonly'],
        },
      ],
    },
  })
  .post('/tagmanager/v2/:parent/containers', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TagmanagerModel.tagmanagerAccountsContainersCreateParams,
    query: TagmanagerModel.tagmanagerAccountsContainersCreateQuery,
    body: 'Container',
    response: { 200: 'Container' },
    detail: {
      tags: ['accounts'],
      description: 'Creates a Container.',
      operationId: 'tagmanager.accounts.containers.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
      ],
    },
  })
  .get('/tagmanager/v2/:parent/destinations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TagmanagerModel.tagmanagerAccountsContainersDestinationsListParams,
    query: TagmanagerModel.tagmanagerAccountsContainersDestinationsListQuery,
    response: { 200: 'ListDestinationsResponse' },
    detail: {
      tags: ['accounts'],
      description: 'Lists all Destinations linked to a GTM Container.',
      operationId: 'tagmanager.accounts.containers.destinations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.readonly'],
        },
      ],
    },
  })
  .post('/tagmanager/v2/:parent/destinations:link', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TagmanagerModel.tagmanagerAccountsContainersDestinationsLinkParams,
    query: TagmanagerModel.tagmanagerAccountsContainersDestinationsLinkQuery,
    response: { 200: 'Destination' },
    detail: {
      tags: ['accounts'],
      description:
        'Adds a Destination to this Container and removes it from the Container to which it is currently linked.',
      operationId: 'tagmanager.accounts.containers.destinations.link',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
      ],
    },
  })
  .get('/tagmanager/v2/:parent/environments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TagmanagerModel.tagmanagerAccountsContainersEnvironmentsListParams,
    query: TagmanagerModel.tagmanagerAccountsContainersEnvironmentsListQuery,
    response: { 200: 'ListEnvironmentsResponse' },
    detail: {
      tags: ['accounts'],
      description: 'Lists all GTM Environments of a GTM Container.',
      operationId: 'tagmanager.accounts.containers.environments.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.readonly'],
        },
      ],
    },
  })
  .post('/tagmanager/v2/:parent/environments', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TagmanagerModel.tagmanagerAccountsContainersEnvironmentsCreateParams,
    query: TagmanagerModel.tagmanagerAccountsContainersEnvironmentsCreateQuery,
    body: 'Environment',
    response: { 200: 'Environment' },
    detail: {
      tags: ['accounts'],
      description: 'Creates a GTM Environment.',
      operationId: 'tagmanager.accounts.containers.environments.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
      ],
    },
  })
  .get('/tagmanager/v2/:parent/folders', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TagmanagerModel.tagmanagerAccountsContainersWorkspacesFoldersListParams,
    query: TagmanagerModel.tagmanagerAccountsContainersWorkspacesFoldersListQuery,
    response: { 200: 'ListFoldersResponse' },
    detail: {
      tags: ['accounts'],
      description: 'Lists all GTM Folders of a Container.',
      operationId: 'tagmanager.accounts.containers.workspaces.folders.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.readonly'],
        },
      ],
    },
  })
  .post('/tagmanager/v2/:parent/folders', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TagmanagerModel.tagmanagerAccountsContainersWorkspacesFoldersCreateParams,
    query: TagmanagerModel.tagmanagerAccountsContainersWorkspacesFoldersCreateQuery,
    body: 'Folder',
    response: { 200: 'Folder' },
    detail: {
      tags: ['accounts'],
      description: 'Creates a GTM Folder.',
      operationId: 'tagmanager.accounts.containers.workspaces.folders.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
      ],
    },
  })
  .get('/tagmanager/v2/:parent/gtag_config', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TagmanagerModel.tagmanagerAccountsContainersWorkspacesGtagConfigListParams,
    query: TagmanagerModel.tagmanagerAccountsContainersWorkspacesGtagConfigListQuery,
    response: { 200: 'ListGtagConfigResponse' },
    detail: {
      tags: ['accounts'],
      description: 'Lists all Google tag configs in a Container.',
      operationId: 'tagmanager.accounts.containers.workspaces.gtag_config.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.readonly'],
        },
      ],
    },
  })
  .post('/tagmanager/v2/:parent/gtag_config', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TagmanagerModel.tagmanagerAccountsContainersWorkspacesGtagConfigCreateParams,
    query: TagmanagerModel.tagmanagerAccountsContainersWorkspacesGtagConfigCreateQuery,
    body: 'GtagConfig',
    response: { 200: 'GtagConfig' },
    detail: {
      tags: ['accounts'],
      description: 'Creates a Google tag config.',
      operationId: 'tagmanager.accounts.containers.workspaces.gtag_config.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
      ],
    },
  })
  .get('/tagmanager/v2/:parent/tags', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TagmanagerModel.tagmanagerAccountsContainersWorkspacesTagsListParams,
    query: TagmanagerModel.tagmanagerAccountsContainersWorkspacesTagsListQuery,
    response: { 200: 'ListTagsResponse' },
    detail: {
      tags: ['accounts'],
      description: 'Lists all GTM Tags of a Container.',
      operationId: 'tagmanager.accounts.containers.workspaces.tags.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.readonly'],
        },
      ],
    },
  })
  .post('/tagmanager/v2/:parent/tags', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TagmanagerModel.tagmanagerAccountsContainersWorkspacesTagsCreateParams,
    query: TagmanagerModel.tagmanagerAccountsContainersWorkspacesTagsCreateQuery,
    body: 'Tag',
    response: { 200: 'Tag' },
    detail: {
      tags: ['accounts'],
      description: 'Creates a GTM Tag.',
      operationId: 'tagmanager.accounts.containers.workspaces.tags.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
      ],
    },
  })
  .get('/tagmanager/v2/:parent/templates', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TagmanagerModel.tagmanagerAccountsContainersWorkspacesTemplatesListParams,
    query: TagmanagerModel.tagmanagerAccountsContainersWorkspacesTemplatesListQuery,
    response: { 200: 'ListTemplatesResponse' },
    detail: {
      tags: ['accounts'],
      description: 'Lists all GTM Templates of a GTM container workspace.',
      operationId: 'tagmanager.accounts.containers.workspaces.templates.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.readonly'],
        },
      ],
    },
  })
  .post('/tagmanager/v2/:parent/templates', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TagmanagerModel.tagmanagerAccountsContainersWorkspacesTemplatesCreateParams,
    query: TagmanagerModel.tagmanagerAccountsContainersWorkspacesTemplatesCreateQuery,
    body: 'CustomTemplate',
    response: { 200: 'CustomTemplate' },
    detail: {
      tags: ['accounts'],
      description: 'Creates a GTM Custom Template.',
      operationId: 'tagmanager.accounts.containers.workspaces.templates.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
      ],
    },
  })
  .get('/tagmanager/v2/:parent/triggers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TagmanagerModel.tagmanagerAccountsContainersWorkspacesTriggersListParams,
    query: TagmanagerModel.tagmanagerAccountsContainersWorkspacesTriggersListQuery,
    response: { 200: 'ListTriggersResponse' },
    detail: {
      tags: ['accounts'],
      description: 'Lists all GTM Triggers of a Container.',
      operationId: 'tagmanager.accounts.containers.workspaces.triggers.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.readonly'],
        },
      ],
    },
  })
  .post('/tagmanager/v2/:parent/triggers', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TagmanagerModel.tagmanagerAccountsContainersWorkspacesTriggersCreateParams,
    query: TagmanagerModel.tagmanagerAccountsContainersWorkspacesTriggersCreateQuery,
    body: 'Trigger',
    response: { 200: 'Trigger' },
    detail: {
      tags: ['accounts'],
      description: 'Creates a GTM Trigger.',
      operationId: 'tagmanager.accounts.containers.workspaces.triggers.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
      ],
    },
  })
  .get('/tagmanager/v2/:parent/user_permissions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TagmanagerModel.tagmanagerAccountsUserPermissionsListParams,
    query: TagmanagerModel.tagmanagerAccountsUserPermissionsListQuery,
    response: { 200: 'ListUserPermissionsResponse' },
    detail: {
      tags: ['accounts'],
      description:
        'List all users that have access to the account along with Account and Container user access granted to each of them.',
      operationId: 'tagmanager.accounts.user_permissions.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.manage.users'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.manage.users'],
        },
      ],
    },
  })
  .post('/tagmanager/v2/:parent/user_permissions', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TagmanagerModel.tagmanagerAccountsUserPermissionsCreateParams,
    query: TagmanagerModel.tagmanagerAccountsUserPermissionsCreateQuery,
    body: 'UserPermission',
    response: { 200: 'UserPermission' },
    detail: {
      tags: ['accounts'],
      description: "Creates a user's Account & Container access.",
      operationId: 'tagmanager.accounts.user_permissions.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.manage.users'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.manage.users'],
        },
      ],
    },
  })
  .get('/tagmanager/v2/:parent/variables', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TagmanagerModel.tagmanagerAccountsContainersWorkspacesVariablesListParams,
    query: TagmanagerModel.tagmanagerAccountsContainersWorkspacesVariablesListQuery,
    response: { 200: 'ListVariablesResponse' },
    detail: {
      tags: ['accounts'],
      description: 'Lists all GTM Variables of a Container.',
      operationId: 'tagmanager.accounts.containers.workspaces.variables.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.readonly'],
        },
      ],
    },
  })
  .post('/tagmanager/v2/:parent/variables', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TagmanagerModel.tagmanagerAccountsContainersWorkspacesVariablesCreateParams,
    query: TagmanagerModel.tagmanagerAccountsContainersWorkspacesVariablesCreateQuery,
    body: 'Variable',
    response: { 200: 'Variable' },
    detail: {
      tags: ['accounts'],
      description: 'Creates a GTM Variable.',
      operationId: 'tagmanager.accounts.containers.workspaces.variables.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
      ],
    },
  })
  .get('/tagmanager/v2/:parent/version_headers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TagmanagerModel.tagmanagerAccountsContainersVersionHeadersListParams,
    query: TagmanagerModel.tagmanagerAccountsContainersVersionHeadersListQuery,
    response: { 200: 'ListContainerVersionsResponse' },
    detail: {
      tags: ['accounts'],
      description: 'Lists all Container Versions of a GTM Container.',
      operationId: 'tagmanager.accounts.containers.version_headers.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containerversions'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containerversions'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.readonly'],
        },
      ],
    },
  })
  .get('/tagmanager/v2/:parent/version_headers:latest', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TagmanagerModel.tagmanagerAccountsContainersVersionHeadersLatestParams,
    query: TagmanagerModel.tagmanagerAccountsContainersVersionHeadersLatestQuery,
    response: { 200: 'ContainerVersionHeader' },
    detail: {
      tags: ['accounts'],
      description: 'Gets the latest container version header',
      operationId: 'tagmanager.accounts.containers.version_headers.latest',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.readonly'],
        },
      ],
    },
  })
  .get('/tagmanager/v2/:parent/versions:live', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TagmanagerModel.tagmanagerAccountsContainersVersionsLiveParams,
    query: TagmanagerModel.tagmanagerAccountsContainersVersionsLiveQuery,
    response: { 200: 'ContainerVersion' },
    detail: {
      tags: ['accounts'],
      description: 'Gets the live (i.e. published) container version',
      operationId: 'tagmanager.accounts.containers.versions.live',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.readonly'],
        },
      ],
    },
  })
  .get('/tagmanager/v2/:parent/workspaces', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TagmanagerModel.tagmanagerAccountsContainersWorkspacesListParams,
    query: TagmanagerModel.tagmanagerAccountsContainersWorkspacesListQuery,
    response: { 200: 'ListWorkspacesResponse' },
    detail: {
      tags: ['accounts'],
      description: 'Lists all Workspaces that belong to a GTM Container.',
      operationId: 'tagmanager.accounts.containers.workspaces.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.readonly'],
        },
      ],
    },
  })
  .post('/tagmanager/v2/:parent/workspaces', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TagmanagerModel.tagmanagerAccountsContainersWorkspacesCreateParams,
    query: TagmanagerModel.tagmanagerAccountsContainersWorkspacesCreateQuery,
    body: 'Workspace',
    response: { 200: 'Workspace' },
    detail: {
      tags: ['accounts'],
      description: 'Creates a Workspace.',
      operationId: 'tagmanager.accounts.containers.workspaces.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
      ],
    },
  })
  .get('/tagmanager/v2/:parent/zones', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TagmanagerModel.tagmanagerAccountsContainersWorkspacesZonesListParams,
    query: TagmanagerModel.tagmanagerAccountsContainersWorkspacesZonesListQuery,
    response: { 200: 'ListZonesResponse' },
    detail: {
      tags: ['accounts'],
      description: 'Lists all GTM Zones of a GTM container workspace.',
      operationId: 'tagmanager.accounts.containers.workspaces.zones.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.readonly'],
        },
      ],
    },
  })
  .post('/tagmanager/v2/:parent/zones', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TagmanagerModel.tagmanagerAccountsContainersWorkspacesZonesCreateParams,
    query: TagmanagerModel.tagmanagerAccountsContainersWorkspacesZonesCreateQuery,
    body: 'Zone',
    response: { 200: 'Zone' },
    detail: {
      tags: ['accounts'],
      description: 'Creates a GTM Zone.',
      operationId: 'tagmanager.accounts.containers.workspaces.zones.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
      ],
    },
  })
  .get('/tagmanager/v2/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TagmanagerModel.tagmanagerAccountsUserPermissionsGetParams,
    query: TagmanagerModel.tagmanagerAccountsUserPermissionsGetQuery,
    response: { 200: 'UserPermission' },
    detail: {
      tags: ['accounts'],
      description: "Gets a user's Account & Container access.",
      operationId: 'tagmanager.accounts.user_permissions.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.manage.users'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.manage.users'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.readonly'],
        },
      ],
    },
  })
  .put('/tagmanager/v2/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TagmanagerModel.tagmanagerAccountsUserPermissionsUpdateParams,
    query: TagmanagerModel.tagmanagerAccountsUserPermissionsUpdateQuery,
    body: 'UserPermission',
    response: { 200: 'UserPermission' },
    detail: {
      tags: ['accounts'],
      description: "Updates a user's Account & Container access.",
      operationId: 'tagmanager.accounts.user_permissions.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.manage.users'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.manage.users'],
        },
      ],
    },
  })
  .delete('/tagmanager/v2/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TagmanagerModel.tagmanagerAccountsUserPermissionsDeleteParams,
    query: TagmanagerModel.tagmanagerAccountsUserPermissionsDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['accounts'],
      description:
        'Removes a user from the account, revoking access to it and all of its containers.',
      operationId: 'tagmanager.accounts.user_permissions.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.manage.users'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.manage.users'],
        },
      ],
    },
  })
  .post('/tagmanager/v2/:parent/built_in_variables:revert', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TagmanagerModel.tagmanagerAccountsContainersWorkspacesBuiltInVariablesRevertParams,
    query: TagmanagerModel.tagmanagerAccountsContainersWorkspacesBuiltInVariablesRevertQuery,
    response: { 200: 'RevertBuiltInVariableResponse' },
    detail: {
      tags: ['accounts'],
      description: 'Reverts changes to a GTM Built-In Variables in a GTM Workspace.',
      operationId: 'tagmanager.accounts.containers.workspaces.built_in_variables.revert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
      ],
    },
  })
  .get('/tagmanager/v2/:parent/status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TagmanagerModel.tagmanagerAccountsContainersWorkspacesGetStatusParams,
    query: TagmanagerModel.tagmanagerAccountsContainersWorkspacesGetStatusQuery,
    response: { 200: 'GetWorkspaceStatusResponse' },
    detail: {
      tags: ['accounts'],
      description: 'Finds conflicting and modified entities in the workspace.',
      operationId: 'tagmanager.accounts.containers.workspaces.getStatus',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.edit.containers'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/tagmanager.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/tagmanager.readonly'],
        },
      ],
    },
  })
