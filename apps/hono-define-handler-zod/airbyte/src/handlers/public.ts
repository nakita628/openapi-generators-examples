import { Hono } from 'hono'
import {
  getPublicHandler,
  getPublicV1HealthHandler,
  getPublicV1ApplicationsHandler,
  postPublicV1ApplicationsHandler,
  getPublicV1ApplicationsApplicationIdHandler,
  deletePublicV1ApplicationsApplicationIdHandler,
  postPublicV1ApplicationsTokenHandler,
  getPublicV1JobsHandler,
  postPublicV1JobsHandler,
  getPublicV1JobsJobIdHandler,
  deletePublicV1JobsJobIdHandler,
  getPublicV1RegionsHandler,
  postPublicV1RegionsHandler,
  getPublicV1RegionsRegionIdHandler,
  deletePublicV1RegionsRegionIdHandler,
  patchPublicV1RegionsRegionIdHandler,
  getPublicV1DataplanesHandler,
  postPublicV1DataplanesHandler,
  getPublicV1DataplanesDataplaneIdHandler,
  deletePublicV1DataplanesDataplaneIdHandler,
  patchPublicV1DataplanesDataplaneIdHandler,
  getPublicV1ConnectorDefinitionsHandler,
  getPublicV1WorkspacesWorkspaceIdDefinitionsDeclarativeSourcesHandler,
  postPublicV1WorkspacesWorkspaceIdDefinitionsDeclarativeSourcesHandler,
  getPublicV1WorkspacesWorkspaceIdDefinitionsDeclarativeSourcesDefinitionIdHandler,
  putPublicV1WorkspacesWorkspaceIdDefinitionsDeclarativeSourcesDefinitionIdHandler,
  deletePublicV1WorkspacesWorkspaceIdDefinitionsDeclarativeSourcesDefinitionIdHandler,
  getPublicV1WorkspacesWorkspaceIdDefinitionsSourcesHandler,
  postPublicV1WorkspacesWorkspaceIdDefinitionsSourcesHandler,
  getPublicV1WorkspacesWorkspaceIdDefinitionsSourcesDefinitionIdHandler,
  putPublicV1WorkspacesWorkspaceIdDefinitionsSourcesDefinitionIdHandler,
  deletePublicV1WorkspacesWorkspaceIdDefinitionsSourcesDefinitionIdHandler,
  getPublicV1WorkspacesWorkspaceIdDefinitionsDestinationsHandler,
  postPublicV1WorkspacesWorkspaceIdDefinitionsDestinationsHandler,
  getPublicV1WorkspacesWorkspaceIdDefinitionsDestinationsDefinitionIdHandler,
  putPublicV1WorkspacesWorkspaceIdDefinitionsDestinationsDefinitionIdHandler,
  deletePublicV1WorkspacesWorkspaceIdDefinitionsDestinationsDefinitionIdHandler,
  getPublicV1SourcesHandler,
  postPublicV1SourcesHandler,
  getPublicV1SourcesSourceIdHandler,
  putPublicV1SourcesSourceIdHandler,
  deletePublicV1SourcesSourceIdHandler,
  patchPublicV1SourcesSourceIdHandler,
  getPublicV1DestinationsHandler,
  postPublicV1DestinationsHandler,
  getPublicV1DestinationsDestinationIdHandler,
  putPublicV1DestinationsDestinationIdHandler,
  deletePublicV1DestinationsDestinationIdHandler,
  patchPublicV1DestinationsDestinationIdHandler,
  getPublicV1OauthCallbackHandler,
  postPublicV1SourcesInitiateOAuthHandler,
  getPublicV1ConnectionsHandler,
  postPublicV1ConnectionsHandler,
  getPublicV1ConnectionsConnectionIdHandler,
  deletePublicV1ConnectionsConnectionIdHandler,
  patchPublicV1ConnectionsConnectionIdHandler,
  getPublicV1StreamsHandler,
  getPublicV1WorkspacesHandler,
  postPublicV1WorkspacesHandler,
  getPublicV1WorkspacesWorkspaceIdHandler,
  deletePublicV1WorkspacesWorkspaceIdHandler,
  patchPublicV1WorkspacesWorkspaceIdHandler,
  putPublicV1WorkspacesWorkspaceIdOauthCredentialsHandler,
  deletePublicV1WorkspacesWorkspaceIdOauthCredentialsActorTypeNameHandler,
  getPublicV1PermissionsPermissionIdHandler,
  deletePublicV1PermissionsPermissionIdHandler,
  patchPublicV1PermissionsPermissionIdHandler,
  getPublicV1PermissionsHandler,
  postPublicV1PermissionsHandler,
  getPublicV1OrganizationsHandler,
  putPublicV1OrganizationsOrganizationIdOauthCredentialsHandler,
  deletePublicV1OrganizationsOrganizationIdOauthCredentialsActorTypeNameHandler,
  getPublicV1UsersHandler,
  getPublicV1GroupsHandler,
  postPublicV1GroupsHandler,
  getPublicV1GroupsGroupIdHandler,
  deletePublicV1GroupsGroupIdHandler,
  patchPublicV1GroupsGroupIdHandler,
  getPublicV1GroupsGroupIdMembersHandler,
  postPublicV1GroupsGroupIdMembersHandler,
  deletePublicV1GroupsGroupIdMembersUserIdHandler,
  getPublicV1GroupsGroupIdPermissionsHandler,
  postPublicV1GroupsGroupIdPermissionsHandler,
  deletePublicV1GroupsGroupIdPermissionsPermissionIdHandler,
  getPublicV1TagsHandler,
  postPublicV1TagsHandler,
  getPublicV1TagsTagIdHandler,
  deletePublicV1TagsTagIdHandler,
  patchPublicV1TagsTagIdHandler,
  postPublicV1EmbeddedWidgetTokenHandler,
  postPublicV1EmbeddedScopedTokenHandler,
  getPublicV1EmbeddedOrganizationsHandler,
} from '../routes'

export const publicHandler = new Hono()
  .get(
    '/public',
    getPublicHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/public/v1/health',
    getPublicV1HealthHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/public/v1/applications',
    getPublicV1ApplicationsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/public/v1/applications',
    postPublicV1ApplicationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/public/v1/applications/:applicationId',
    getPublicV1ApplicationsApplicationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/public/v1/applications/:applicationId',
    deletePublicV1ApplicationsApplicationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/public/v1/applications/token',
    postPublicV1ApplicationsTokenHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/public/v1/jobs',
    getPublicV1JobsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/public/v1/jobs',
    postPublicV1JobsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/public/v1/jobs/:jobId',
    getPublicV1JobsJobIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/public/v1/jobs/:jobId',
    deletePublicV1JobsJobIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/public/v1/regions',
    getPublicV1RegionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/public/v1/regions',
    postPublicV1RegionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/public/v1/regions/:regionId',
    getPublicV1RegionsRegionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/public/v1/regions/:regionId',
    deletePublicV1RegionsRegionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/public/v1/regions/:regionId',
    patchPublicV1RegionsRegionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/public/v1/dataplanes',
    getPublicV1DataplanesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/public/v1/dataplanes',
    postPublicV1DataplanesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/public/v1/dataplanes/:dataplaneId',
    getPublicV1DataplanesDataplaneIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/public/v1/dataplanes/:dataplaneId',
    deletePublicV1DataplanesDataplaneIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/public/v1/dataplanes/:dataplaneId',
    patchPublicV1DataplanesDataplaneIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/public/v1/connector_definitions',
    getPublicV1ConnectorDefinitionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/public/v1/workspaces/:workspaceId/definitions/declarative_sources',
    getPublicV1WorkspacesWorkspaceIdDefinitionsDeclarativeSourcesHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/public/v1/workspaces/:workspaceId/definitions/declarative_sources',
    postPublicV1WorkspacesWorkspaceIdDefinitionsDeclarativeSourcesHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/public/v1/workspaces/:workspaceId/definitions/declarative_sources/:definitionId',
    getPublicV1WorkspacesWorkspaceIdDefinitionsDeclarativeSourcesDefinitionIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/public/v1/workspaces/:workspaceId/definitions/declarative_sources/:definitionId',
    putPublicV1WorkspacesWorkspaceIdDefinitionsDeclarativeSourcesDefinitionIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/public/v1/workspaces/:workspaceId/definitions/declarative_sources/:definitionId',
    deletePublicV1WorkspacesWorkspaceIdDefinitionsDeclarativeSourcesDefinitionIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/public/v1/workspaces/:workspaceId/definitions/sources',
    getPublicV1WorkspacesWorkspaceIdDefinitionsSourcesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/public/v1/workspaces/:workspaceId/definitions/sources',
    postPublicV1WorkspacesWorkspaceIdDefinitionsSourcesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/public/v1/workspaces/:workspaceId/definitions/sources/:definitionId',
    getPublicV1WorkspacesWorkspaceIdDefinitionsSourcesDefinitionIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/public/v1/workspaces/:workspaceId/definitions/sources/:definitionId',
    putPublicV1WorkspacesWorkspaceIdDefinitionsSourcesDefinitionIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/public/v1/workspaces/:workspaceId/definitions/sources/:definitionId',
    deletePublicV1WorkspacesWorkspaceIdDefinitionsSourcesDefinitionIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/public/v1/workspaces/:workspaceId/definitions/destinations',
    getPublicV1WorkspacesWorkspaceIdDefinitionsDestinationsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/public/v1/workspaces/:workspaceId/definitions/destinations',
    postPublicV1WorkspacesWorkspaceIdDefinitionsDestinationsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/public/v1/workspaces/:workspaceId/definitions/destinations/:definitionId',
    getPublicV1WorkspacesWorkspaceIdDefinitionsDestinationsDefinitionIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/public/v1/workspaces/:workspaceId/definitions/destinations/:definitionId',
    putPublicV1WorkspacesWorkspaceIdDefinitionsDestinationsDefinitionIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/public/v1/workspaces/:workspaceId/definitions/destinations/:definitionId',
    deletePublicV1WorkspacesWorkspaceIdDefinitionsDestinationsDefinitionIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/public/v1/sources',
    getPublicV1SourcesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/public/v1/sources',
    postPublicV1SourcesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/public/v1/sources/:sourceId',
    getPublicV1SourcesSourceIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/public/v1/sources/:sourceId',
    putPublicV1SourcesSourceIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/public/v1/sources/:sourceId',
    deletePublicV1SourcesSourceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/public/v1/sources/:sourceId',
    patchPublicV1SourcesSourceIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/public/v1/destinations',
    getPublicV1DestinationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/public/v1/destinations',
    postPublicV1DestinationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/public/v1/destinations/:destinationId',
    getPublicV1DestinationsDestinationIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/public/v1/destinations/:destinationId',
    putPublicV1DestinationsDestinationIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/public/v1/destinations/:destinationId',
    deletePublicV1DestinationsDestinationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/public/v1/destinations/:destinationId',
    patchPublicV1DestinationsDestinationIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/public/v1/oauth/callback',
    getPublicV1OauthCallbackHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/public/v1/sources/initiateOAuth',
    postPublicV1SourcesInitiateOAuthHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/public/v1/connections',
    getPublicV1ConnectionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/public/v1/connections',
    postPublicV1ConnectionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/public/v1/connections/:connectionId',
    getPublicV1ConnectionsConnectionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/public/v1/connections/:connectionId',
    deletePublicV1ConnectionsConnectionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/public/v1/connections/:connectionId',
    patchPublicV1ConnectionsConnectionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/public/v1/streams',
    getPublicV1StreamsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/public/v1/workspaces',
    getPublicV1WorkspacesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/public/v1/workspaces',
    postPublicV1WorkspacesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/public/v1/workspaces/:workspaceId',
    getPublicV1WorkspacesWorkspaceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/public/v1/workspaces/:workspaceId',
    deletePublicV1WorkspacesWorkspaceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/public/v1/workspaces/:workspaceId',
    patchPublicV1WorkspacesWorkspaceIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/public/v1/workspaces/:workspaceId/oauthCredentials',
    putPublicV1WorkspacesWorkspaceIdOauthCredentialsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/public/v1/workspaces/:workspaceId/oauthCredentials/:actorType/:name',
    deletePublicV1WorkspacesWorkspaceIdOauthCredentialsActorTypeNameHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/public/v1/permissions/:permissionId',
    getPublicV1PermissionsPermissionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/public/v1/permissions/:permissionId',
    deletePublicV1PermissionsPermissionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/public/v1/permissions/:permissionId',
    patchPublicV1PermissionsPermissionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/public/v1/permissions',
    getPublicV1PermissionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/public/v1/permissions',
    postPublicV1PermissionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/public/v1/organizations',
    getPublicV1OrganizationsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/public/v1/organizations/:organizationId/oauthCredentials',
    putPublicV1OrganizationsOrganizationIdOauthCredentialsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/public/v1/organizations/:organizationId/oauthCredentials/:actorType/:name',
    deletePublicV1OrganizationsOrganizationIdOauthCredentialsActorTypeNameHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/public/v1/users',
    getPublicV1UsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/public/v1/groups',
    getPublicV1GroupsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/public/v1/groups',
    postPublicV1GroupsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/public/v1/groups/:groupId',
    getPublicV1GroupsGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/public/v1/groups/:groupId',
    deletePublicV1GroupsGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/public/v1/groups/:groupId',
    patchPublicV1GroupsGroupIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/public/v1/groups/:groupId/members',
    getPublicV1GroupsGroupIdMembersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/public/v1/groups/:groupId/members',
    postPublicV1GroupsGroupIdMembersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/public/v1/groups/:groupId/members/:userId',
    deletePublicV1GroupsGroupIdMembersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/public/v1/groups/:groupId/permissions',
    getPublicV1GroupsGroupIdPermissionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/public/v1/groups/:groupId/permissions',
    postPublicV1GroupsGroupIdPermissionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/public/v1/groups/:groupId/permissions/:permissionId',
    deletePublicV1GroupsGroupIdPermissionsPermissionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/public/v1/tags',
    getPublicV1TagsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/public/v1/tags',
    postPublicV1TagsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/public/v1/tags/:tagId',
    getPublicV1TagsTagIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/public/v1/tags/:tagId',
    deletePublicV1TagsTagIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/public/v1/tags/:tagId',
    patchPublicV1TagsTagIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/public/v1/embedded/widget_token',
    postPublicV1EmbeddedWidgetTokenHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/public/v1/embedded/scoped_token',
    postPublicV1EmbeddedScopedTokenHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/public/v1/embedded/organizations',
    getPublicV1EmbeddedOrganizationsHandler(async (c) => { throw new Error('Not implemented') }),
  )
