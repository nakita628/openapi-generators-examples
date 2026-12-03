import { t, type UnwrapSchema } from 'elysia'

export const PublicModel = {
  publicGetApplicationParams: t.Object({ applicationId: t.String() }),
  publicDeleteApplicationParams: t.Object({ applicationId: t.String() }),
  listJobsQuery: t.Object({
    connectionId: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 20 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 0 })),
    jobType: t.Optional(
      t.UnionEnum(['sync', 'reset', 'refresh', 'clear'], {
        description:
          'Enum that describes the different types of jobs that the platform runs. When not specified, all job types are returned.',
        default: undefined,
      }),
    ),
    workspaceIds: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    status: t.Optional(
      t.UnionEnum(
        ['pending', 'queued', 'running', 'incomplete', 'failed', 'succeeded', 'cancelled'],
        { default: undefined },
      ),
    ),
    createdAtStart: t.Optional(t.Date()),
    createdAtEnd: t.Optional(t.Date()),
    updatedAtStart: t.Optional(t.Date()),
    updatedAtEnd: t.Optional(t.Date()),
    orderBy: t.Optional(t.String({ pattern: '\\w+|(ASC|DESC)' })),
  }),
  getJobParams: t.Object({ jobId: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
  publicCancelJobParams: t.Object({
    jobId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  publicListRegionsQuery: t.Object({ organizationId: t.String({ format: 'uuid' }) }),
  publicGetRegionParams: t.Object({ regionId: t.String({ format: 'uuid' }) }),
  publicDeleteRegionParams: t.Object({ regionId: t.String({ format: 'uuid' }) }),
  publicUpdateRegionParams: t.Object({ regionId: t.String({ format: 'uuid' }) }),
  publicListDataplanesQuery: t.Object({
    regionIds: t.Optional(t.Array(t.String({ format: 'uuid' }))),
  }),
  publicGetDataplaneParams: t.Object({ dataplaneId: t.String({ format: 'uuid' }) }),
  publicDeleteDataplaneParams: t.Object({ dataplaneId: t.String({ format: 'uuid' }) }),
  publicUpdateDataplaneParams: t.Object({ dataplaneId: t.String({ format: 'uuid' }) }),
  listConnectorDefinitionsQuery: t.Object({
    type: t.UnionEnum(['source', 'destination'], { default: undefined }),
    workspaceId: t.Optional(t.String({ format: 'uuid' })),
  }),
  publicListDeclarativeSourceDefinitionsParams: t.Object({
    workspaceId: t.String({ format: 'uuid' }),
  }),
  publicCreateDeclarativeSourceDefinitionParams: t.Object({
    workspaceId: t.String({ format: 'uuid' }),
  }),
  publicGetDeclarativeSourceDefinitionParams: t.Object({
    workspaceId: t.String({ format: 'uuid' }),
    definitionId: t.String({ format: 'uuid' }),
  }),
  publicUpdateDeclarativeSourceDefinitionParams: t.Object({
    workspaceId: t.String({ format: 'uuid' }),
    definitionId: t.String({ format: 'uuid' }),
  }),
  publicDeleteDeclarativeSourceDefinitionParams: t.Object({
    workspaceId: t.String({ format: 'uuid' }),
    definitionId: t.String({ format: 'uuid' }),
  }),
  publicListSourceDefinitionsParams: t.Object({ workspaceId: t.String({ format: 'uuid' }) }),
  publicCreateSourceDefinitionParams: t.Object({ workspaceId: t.String({ format: 'uuid' }) }),
  publicGetSourceDefinitionParams: t.Object({
    workspaceId: t.String({ format: 'uuid' }),
    definitionId: t.String({ format: 'uuid' }),
  }),
  publicUpdateSourceDefinitionParams: t.Object({
    workspaceId: t.String({ format: 'uuid' }),
    definitionId: t.String({ format: 'uuid' }),
  }),
  publicDeleteSourceDefinitionParams: t.Object({
    workspaceId: t.String({ format: 'uuid' }),
    definitionId: t.String({ format: 'uuid' }),
  }),
  publicListDestinationDefinitionsParams: t.Object({ workspaceId: t.String({ format: 'uuid' }) }),
  publicCreateDestinationDefinitionParams: t.Object({ workspaceId: t.String({ format: 'uuid' }) }),
  publicGetDestinationDefinitionParams: t.Object({
    workspaceId: t.String({ format: 'uuid' }),
    definitionId: t.String({ format: 'uuid' }),
  }),
  publicUpdateDestinationDefinitionParams: t.Object({
    workspaceId: t.String({ format: 'uuid' }),
    definitionId: t.String({ format: 'uuid' }),
  }),
  publicDeleteDestinationDefinitionParams: t.Object({
    workspaceId: t.String({ format: 'uuid' }),
    definitionId: t.String({ format: 'uuid' }),
  }),
  listSourcesQuery: t.Object({
    workspaceIds: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    includeDeleted: t.Optional(t.Boolean({ default: false })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 20 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 0 })),
  }),
  publicGetSourceParams: t.Object({ sourceId: t.String() }),
  publicGetSourceQuery: t.Object({ includeSecretCoordinates: t.Optional(t.Boolean()) }),
  putSourceParams: t.Object({ sourceId: t.String() }),
  publicDeleteSourceParams: t.Object({ sourceId: t.String() }),
  patchSourceParams: t.Object({ sourceId: t.String() }),
  listDestinationsQuery: t.Object({
    workspaceIds: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    includeDeleted: t.Optional(t.Boolean({ default: false })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 20 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 0 })),
  }),
  publicGetDestinationParams: t.Object({ destinationId: t.String() }),
  publicGetDestinationQuery: t.Object({ includeSecretCoordinates: t.Optional(t.Boolean()) }),
  putDestinationParams: t.Object({ destinationId: t.String() }),
  publicDeleteDestinationParams: t.Object({ destinationId: t.String() }),
  patchDestinationParams: t.Object({ destinationId: t.String() }),
  oauthCallbackQuery: t.Object({ queryParams: t.Optional(t.Record(t.String(), t.String())) }),
  listConnectionsQuery: t.Object({
    workspaceIds: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    tagIds: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    includeDeleted: t.Optional(t.Boolean({ default: false })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 20 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 0 })),
  }),
  publicGetConnectionParams: t.Object({ connectionId: t.String() }),
  publicDeleteConnectionParams: t.Object({ connectionId: t.String() }),
  patchConnectionParams: t.Object({ connectionId: t.String() }),
  getStreamPropertiesQuery: t.Object({
    sourceId: t.String(),
    destinationId: t.Optional(t.String()),
    ignoreCache: t.Optional(t.Boolean({ default: false })),
  }),
  publicListWorkspacesQuery: t.Object({
    workspaceIds: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    includeDeleted: t.Optional(t.Boolean({ default: false })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 20 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 0 })),
  }),
  publicGetWorkspaceParams: t.Object({ workspaceId: t.String() }),
  publicDeleteWorkspaceParams: t.Object({ workspaceId: t.String() }),
  publicUpdateWorkspaceParams: t.Object({ workspaceId: t.String() }),
  createOrUpdateWorkspaceOAuthCredentialsParams: t.Object({ workspaceId: t.String() }),
  deleteWorkspaceOAuthCredentialsParams: t.Object({
    workspaceId: t.String(),
    actorType: t.UnionEnum(['source', 'destination'], {
      description: "Whether you're setting this override for a source or destination",
      default: undefined,
    }),
    name: t.String(),
  }),
  publicGetPermissionParams: t.Object({ permissionId: t.String() }),
  publicDeletePermissionParams: t.Object({ permissionId: t.String() }),
  publicUpdatePermissionParams: t.Object({ permissionId: t.String() }),
  publicListPermissionsByUserIdQuery: t.Object({
    userId: t.Optional(t.String()),
    organizationId: t.Optional(t.String()),
  }),
  createOrUpdateOrganizationOAuthCredentialsParams: t.Object({ organizationId: t.String() }),
  deleteOrganizationOAuthCredentialsParams: t.Object({
    organizationId: t.String(),
    actorType: t.UnionEnum(['source', 'destination'], {
      description: "Whether you're setting this override for a source or destination",
      default: undefined,
    }),
    name: t.String(),
  }),
  publicListUsersWithinAnOrganizationQuery: t.Object({
    organizationId: t.String(),
    ids: t.Optional(t.Array(t.String())),
    emails: t.Optional(t.Array(t.String({ format: 'email' }))),
  }),
  publicListGroupsQuery: t.Object({
    organizationId: t.Optional(t.String({ format: 'uuid' })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 20 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 0 })),
  }),
  publicGetGroupParams: t.Object({ groupId: t.String({ format: 'uuid' }) }),
  publicDeleteGroupParams: t.Object({ groupId: t.String({ format: 'uuid' }) }),
  publicUpdateGroupParams: t.Object({ groupId: t.String({ format: 'uuid' }) }),
  publicListGroupMembersParams: t.Object({ groupId: t.String({ format: 'uuid' }) }),
  publicListGroupMembersQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 20 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 0 })),
  }),
  publicAddGroupMemberParams: t.Object({ groupId: t.String({ format: 'uuid' }) }),
  publicRemoveGroupMemberParams: t.Object({
    groupId: t.String({ format: 'uuid' }),
    userId: t.String({ format: 'uuid' }),
  }),
  publicListGroupPermissionsParams: t.Object({ groupId: t.String({ format: 'uuid' }) }),
  publicCreateGroupPermissionParams: t.Object({ groupId: t.String({ format: 'uuid' }) }),
  publicDeleteGroupPermissionParams: t.Object({
    groupId: t.String({ format: 'uuid' }),
    permissionId: t.String({ format: 'uuid' }),
  }),
  publicListTagsQuery: t.Object({
    workspaceIds: t.Optional(t.Array(t.String({ format: 'uuid' }))),
  }),
  publicGetTagParams: t.Object({ tagId: t.String({ format: 'uuid' }) }),
  publicDeleteTagParams: t.Object({ tagId: t.String({ format: 'uuid' }) }),
  publicUpdateTagParams: t.Object({ tagId: t.String({ format: 'uuid' }) }),
} as const

export type PublicModel = { [k in keyof typeof PublicModel]: UnwrapSchema<(typeof PublicModel)[k]> }
