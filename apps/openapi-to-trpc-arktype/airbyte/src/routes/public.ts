import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ActorTypeEnumSchema,
  AirbyteApiConnectionScheduleSchema,
  ApplicationCreateSchema,
  ApplicationReadListSchema,
  ApplicationReadSchema,
  ApplicationTokenRequestWithGrantSchema,
  ConnectionCreateRequestSchema,
  ConnectionResponseSchema,
  ConnectionStatusEnumSchema,
  ConnectionsResponseSchema,
  ConnectorDefinitionsResponseSchema,
  ConnectorTypeSchema,
  DataplaneCreateRequestSchema,
  DataplaneCreateResponseBodySchema,
  DataplaneResponseSchema,
  DataplanesResponseSchema,
  DeclarativeManifestSchema,
  DeclarativeSourceDefinitionResponseSchema,
  DeclarativeSourceDefinitionsResponseSchema,
  DefinitionResponseSchema,
  DefinitionsResponseSchema,
  DestinationConfigurationSchema,
  DestinationCreateRequestSchema,
  DestinationResponseSchema,
  DestinationsResponseSchema,
  EmbeddedOrganizationsListSchema,
  EmbeddedScopedTokenRequestSchema,
  EmbeddedScopedTokenResponseSchema,
  EmbeddedWidgetRequestSchema,
  EmbeddedWidgetResponseSchema,
  GroupCreateRequestSchema,
  GroupMemberResponseSchema,
  GroupMembersResponseSchema,
  GroupPermissionResponseSchema,
  GroupPermissionsResponseSchema,
  GroupResponseSchema,
  GroupsResponseSchema,
  InitiateOauthRequestSchema,
  JobCreateRequestSchema,
  JobResponseSchema,
  JobStatusEnumSchema,
  JobTypeEnumSchema,
  JobsResponseSchema,
  NamespaceDefinitionEnumNoDefaultSchema,
  NonBreakingSchemaUpdatesBehaviorEnumNoDefaultSchema,
  NotificationsConfigSchema,
  OAuthCredentialsConfigurationSchema,
  OrganizationsResponseSchema,
  PermissionCreateRequestSchema,
  PermissionResponseSchema,
  PermissionTypeSchema,
  PermissionsResponseSchema,
  PublicAccessTokenResponseSchema,
  RegionCreateRequestSchema,
  RegionResponseSchema,
  RegionsResponseSchema,
  ScopedResourceRequirementsSchema,
  SourceConfigurationSchema,
  SourceCreateRequestSchema,
  SourceResponseSchema,
  SourcesResponseSchema,
  StreamConfigurationsSchema,
  StreamPropertiesResponseSchema,
  TagCreateRequestSchema,
  TagIdSchema,
  TagResponseSchema,
  TagSchema,
  TagsResponseSchema,
  UsersResponseSchema,
  WorkspaceCreateRequestSchema,
  WorkspaceResponseSchema,
  WorkspacesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const publicRouter = t.router({
  getPublic: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPublicV1Health: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPublicV1Applications: t.procedure.output(ApplicationReadListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postPublicV1Applications: t.procedure
    .input(ApplicationCreateSchema)
    .output(ApplicationReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1ApplicationsApplicationId: t.procedure
    .input(type({ applicationId: 'string' }))
    .output(ApplicationReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePublicV1ApplicationsApplicationId: t.procedure
    .input(type({ applicationId: 'string' }))
    .output(ApplicationReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicV1ApplicationsToken: t.procedure
    .input(ApplicationTokenRequestWithGrantSchema)
    .output(PublicAccessTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1Jobs: t.procedure
    .input(
      type({
        'connectionId?': 'string.uuid',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'offset?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        'jobType?': JobTypeEnumSchema,
        'workspaceIds?': 'string.uuid[]',
        'status?': JobStatusEnumSchema,
        'createdAtStart?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtEnd?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtStart?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtEnd?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'orderBy?': type('string').and(/\w+|(ASC|DESC)/),
      }),
    )
    .output(JobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicV1Jobs: t.procedure
    .input(JobCreateRequestSchema)
    .output(JobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1JobsJobId: t.procedure
    .input(
      type({
        jobId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(JobResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePublicV1JobsJobId: t.procedure
    .input(
      type({
        jobId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(JobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1Regions: t.procedure
    .input(type({ organizationId: 'string.uuid' }))
    .output(RegionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicV1Regions: t.procedure
    .input(RegionCreateRequestSchema)
    .output(RegionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1RegionsRegionId: t.procedure
    .input(type({ regionId: 'string.uuid' }))
    .output(RegionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePublicV1RegionsRegionId: t.procedure
    .input(type({ regionId: 'string.uuid' }))
    .output(RegionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPublicV1RegionsRegionId: t.procedure
    .input(type({ regionId: 'string.uuid', 'name?': 'string', 'enabled?': 'boolean' }))
    .output(RegionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1Dataplanes: t.procedure
    .input(type({ 'regionIds?': 'string.uuid[]' }))
    .output(DataplanesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicV1Dataplanes: t.procedure
    .input(DataplaneCreateRequestSchema)
    .output(DataplaneCreateResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1DataplanesDataplaneId: t.procedure
    .input(type({ dataplaneId: 'string.uuid' }))
    .output(DataplaneResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePublicV1DataplanesDataplaneId: t.procedure
    .input(type({ dataplaneId: 'string.uuid' }))
    .output(DataplaneResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPublicV1DataplanesDataplaneId: t.procedure
    .input(type({ dataplaneId: 'string.uuid', 'name?': 'string', 'enabled?': 'boolean' }))
    .output(DataplaneResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1ConnectorDefinitions: t.procedure
    .input(type({ type: ConnectorTypeSchema, 'workspaceId?': 'string.uuid' }))
    .output(ConnectorDefinitionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1WorkspacesWorkspaceIdDefinitionsDeclarativeSources: t.procedure
    .input(type({ workspaceId: 'string.uuid' }))
    .output(DeclarativeSourceDefinitionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicV1WorkspacesWorkspaceIdDefinitionsDeclarativeSources: t.procedure
    .input(
      type({ workspaceId: 'string.uuid', name: 'string', manifest: DeclarativeManifestSchema }),
    )
    .output(DeclarativeSourceDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1WorkspacesWorkspaceIdDefinitionsDeclarativeSourcesDefinitionId: t.procedure
    .input(type({ workspaceId: 'string.uuid', definitionId: 'string.uuid' }))
    .output(DeclarativeSourceDefinitionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPublicV1WorkspacesWorkspaceIdDefinitionsDeclarativeSourcesDefinitionId: t.procedure
    .input(
      type({
        workspaceId: 'string.uuid',
        definitionId: 'string.uuid',
        manifest: DeclarativeManifestSchema,
      }),
    )
    .output(DeclarativeSourceDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePublicV1WorkspacesWorkspaceIdDefinitionsDeclarativeSourcesDefinitionId: t.procedure
    .input(type({ workspaceId: 'string.uuid', definitionId: 'string.uuid' }))
    .output(DeclarativeSourceDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1WorkspacesWorkspaceIdDefinitionsSources: t.procedure
    .input(type({ workspaceId: 'string.uuid' }))
    .output(DefinitionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicV1WorkspacesWorkspaceIdDefinitionsSources: t.procedure
    .input(
      type({
        workspaceId: 'string.uuid',
        name: 'string',
        dockerRepository: 'string',
        dockerImageTag: 'string',
        'documentationUrl?': 'string.url',
      }),
    )
    .output(DefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1WorkspacesWorkspaceIdDefinitionsSourcesDefinitionId: t.procedure
    .input(type({ workspaceId: 'string.uuid', definitionId: 'string.uuid' }))
    .output(DefinitionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPublicV1WorkspacesWorkspaceIdDefinitionsSourcesDefinitionId: t.procedure
    .input(
      type({
        workspaceId: 'string.uuid',
        definitionId: 'string.uuid',
        name: 'string',
        dockerImageTag: 'string',
      }),
    )
    .output(DefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePublicV1WorkspacesWorkspaceIdDefinitionsSourcesDefinitionId: t.procedure
    .input(type({ workspaceId: 'string.uuid', definitionId: 'string.uuid' }))
    .output(DefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1WorkspacesWorkspaceIdDefinitionsDestinations: t.procedure
    .input(type({ workspaceId: 'string.uuid' }))
    .output(DefinitionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicV1WorkspacesWorkspaceIdDefinitionsDestinations: t.procedure
    .input(
      type({
        workspaceId: 'string.uuid',
        name: 'string',
        dockerRepository: 'string',
        dockerImageTag: 'string',
        'documentationUrl?': 'string.url',
      }),
    )
    .output(DefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1WorkspacesWorkspaceIdDefinitionsDestinationsDefinitionId: t.procedure
    .input(type({ workspaceId: 'string.uuid', definitionId: 'string.uuid' }))
    .output(DefinitionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPublicV1WorkspacesWorkspaceIdDefinitionsDestinationsDefinitionId: t.procedure
    .input(
      type({
        workspaceId: 'string.uuid',
        definitionId: 'string.uuid',
        name: 'string',
        dockerImageTag: 'string',
      }),
    )
    .output(DefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePublicV1WorkspacesWorkspaceIdDefinitionsDestinationsDefinitionId: t.procedure
    .input(type({ workspaceId: 'string.uuid', definitionId: 'string.uuid' }))
    .output(DefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1Sources: t.procedure
    .input(
      type({
        'workspaceIds?': 'string.uuid[]',
        'includeDeleted?': 'boolean',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'offset?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
      }),
    )
    .output(SourcesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicV1Sources: t.procedure
    .input(SourceCreateRequestSchema)
    .output(SourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1SourcesSourceId: t.procedure
    .input(type({ sourceId: 'string.uuid', 'includeSecretCoordinates?': 'boolean' }))
    .output(SourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPublicV1SourcesSourceId: t.procedure
    .input(
      type({
        sourceId: 'string.uuid',
        name: 'string',
        configuration: SourceConfigurationSchema,
        'resourceAllocation?': ScopedResourceRequirementsSchema,
      }),
    )
    .output(SourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePublicV1SourcesSourceId: t.procedure
    .input(type({ sourceId: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPublicV1SourcesSourceId: t.procedure
    .input(
      type({
        sourceId: 'string.uuid',
        'name?': 'string',
        'workspaceId?': 'string.uuid',
        'configuration?': SourceConfigurationSchema,
        'secretId?': type('string').describe(
          'Optional secretID obtained through the  OAuth redirect flow.',
        ),
        'resourceAllocation?': ScopedResourceRequirementsSchema,
      }),
    )
    .output(SourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1Destinations: t.procedure
    .input(
      type({
        'workspaceIds?': 'string.uuid[]',
        'includeDeleted?': 'boolean',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'offset?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
      }),
    )
    .output(DestinationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicV1Destinations: t.procedure
    .input(DestinationCreateRequestSchema)
    .output(DestinationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1DestinationsDestinationId: t.procedure
    .input(type({ destinationId: 'string.uuid', 'includeSecretCoordinates?': 'boolean' }))
    .output(DestinationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPublicV1DestinationsDestinationId: t.procedure
    .input(
      type({
        destinationId: 'string.uuid',
        name: 'string',
        configuration: DestinationConfigurationSchema,
        'resourceAllocation?': ScopedResourceRequirementsSchema,
      }),
    )
    .output(DestinationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePublicV1DestinationsDestinationId: t.procedure
    .input(type({ destinationId: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPublicV1DestinationsDestinationId: t.procedure
    .input(
      type({
        destinationId: 'string.uuid',
        'name?': 'string',
        'configuration?': DestinationConfigurationSchema,
        'resourceAllocation?': ScopedResourceRequirementsSchema,
      }),
    )
    .output(DestinationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1OauthCallback: t.procedure
    .input(type({ 'queryParams?': type({ '[string]': 'string' }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicV1SourcesInitiateOAuth: t.procedure.input(InitiateOauthRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPublicV1Connections: t.procedure
    .input(
      type({
        'workspaceIds?': 'string.uuid[]',
        'tagIds?': 'string.uuid[]',
        'includeDeleted?': 'boolean',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'offset?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
      }),
    )
    .output(ConnectionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicV1Connections: t.procedure
    .input(ConnectionCreateRequestSchema)
    .output(ConnectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1ConnectionsConnectionId: t.procedure
    .input(type({ connectionId: 'string.uuid' }))
    .output(ConnectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePublicV1ConnectionsConnectionId: t.procedure
    .input(type({ connectionId: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPublicV1ConnectionsConnectionId: t.procedure
    .input(
      type({
        connectionId: 'string.uuid',
        'name?': type('string').describe('Optional name of the connection'),
        'configurations?': StreamConfigurationsSchema,
        'schedule?': AirbyteApiConnectionScheduleSchema,
        'dataResidency?': 'string',
        'namespaceDefinition?': NamespaceDefinitionEnumNoDefaultSchema,
        'namespaceFormat?': type('string').describe(
          "Used when namespaceDefinition is 'custom_format'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
        ),
        'prefix?': type('string').describe(
          'Prefix that will be prepended to the name of each stream when it is written to the destination (ex. “airbyte_” causes “projects” => “airbyte_projects”).',
        ),
        'nonBreakingSchemaUpdatesBehavior?': NonBreakingSchemaUpdatesBehaviorEnumNoDefaultSchema,
        'notifySchemaChanges?': type('boolean').describe(
          "Turns schema change notifications on or off for this connection. The workspace's notification settings decide where they are sent. Breaking changes use `connectionUpdateActionRequired`. Other schema changes use `connectionUpdate`.",
        ),
        'status?': ConnectionStatusEnumSchema,
        'tags?': type(TagSchema).array(),
      }),
    )
    .output(ConnectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1Streams: t.procedure
    .input(
      type({ sourceId: 'string.uuid', 'destinationId?': 'string.uuid', 'ignoreCache?': 'boolean' }),
    )
    .output(StreamPropertiesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1Workspaces: t.procedure
    .input(
      type({
        'workspaceIds?': 'string.uuid[]',
        'includeDeleted?': 'boolean',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'offset?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
      }),
    )
    .output(WorkspacesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicV1Workspaces: t.procedure
    .input(WorkspaceCreateRequestSchema)
    .output(WorkspaceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1WorkspacesWorkspaceId: t.procedure
    .input(type({ workspaceId: 'string.uuid' }))
    .output(WorkspaceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePublicV1WorkspacesWorkspaceId: t.procedure
    .input(type({ workspaceId: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPublicV1WorkspacesWorkspaceId: t.procedure
    .input(
      type({
        workspaceId: 'string.uuid',
        'name?': type('string').describe('Name of the workspace'),
        'notifications?': NotificationsConfigSchema,
        'regionId?': 'string.uuid',
      }),
    )
    .output(WorkspaceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPublicV1WorkspacesWorkspaceIdOauthCredentials: t.procedure
    .input(
      type({
        workspaceId: 'string.uuid',
        actorType: ActorTypeEnumSchema,
        name: type('string').describe('The name of the source i.e. google-ads'),
        configuration: OAuthCredentialsConfigurationSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePublicV1WorkspacesWorkspaceIdOauthCredentialsActorTypeName: t.procedure
    .input(type({ workspaceId: 'string.uuid', actorType: ActorTypeEnumSchema, name: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1PermissionsPermissionId: t.procedure
    .input(type({ permissionId: 'string.uuid' }))
    .output(PermissionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePublicV1PermissionsPermissionId: t.procedure
    .input(type({ permissionId: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPublicV1PermissionsPermissionId: t.procedure
    .input(type({ permissionId: 'string.uuid', permissionType: PermissionTypeSchema }))
    .output(PermissionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1Permissions: t.procedure
    .input(type({ 'userId?': 'string.uuid', 'organizationId?': 'string.uuid' }))
    .output(PermissionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicV1Permissions: t.procedure
    .input(PermissionCreateRequestSchema)
    .output(PermissionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1Organizations: t.procedure.output(OrganizationsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putPublicV1OrganizationsOrganizationIdOauthCredentials: t.procedure
    .input(
      type({
        organizationId: 'string.uuid',
        actorType: ActorTypeEnumSchema,
        name: type('string').describe('The name of the source i.e. google-ads'),
        configuration: OAuthCredentialsConfigurationSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePublicV1OrganizationsOrganizationIdOauthCredentialsActorTypeName: t.procedure
    .input(type({ organizationId: 'string.uuid', actorType: ActorTypeEnumSchema, name: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1Users: t.procedure
    .input(
      type({ organizationId: 'string.uuid', 'ids?': 'string.uuid[]', 'emails?': 'string.email[]' }),
    )
    .output(UsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1Groups: t.procedure
    .input(
      type({
        'organizationId?': 'string.uuid',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'offset?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
      }),
    )
    .output(GroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicV1Groups: t.procedure
    .input(GroupCreateRequestSchema)
    .output(GroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1GroupsGroupId: t.procedure
    .input(type({ groupId: 'string.uuid' }))
    .output(GroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePublicV1GroupsGroupId: t.procedure.input(type({ groupId: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchPublicV1GroupsGroupId: t.procedure
    .input(
      type({
        groupId: 'string.uuid',
        'name?': type('string').describe('The updated name of the group'),
        'description?': type('string | null').describe('The updated description of the group'),
      }),
    )
    .output(GroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1GroupsGroupIdMembers: t.procedure
    .input(
      type({
        groupId: 'string.uuid',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'offset?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
      }),
    )
    .output(GroupMembersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicV1GroupsGroupIdMembers: t.procedure
    .input(
      type({
        groupId: 'string.uuid',
        userId: type('string.uuid').describe('The ID of the user to add to the group'),
      }),
    )
    .output(GroupMemberResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePublicV1GroupsGroupIdMembersUserId: t.procedure
    .input(type({ groupId: 'string.uuid', userId: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1GroupsGroupIdPermissions: t.procedure
    .input(type({ groupId: 'string.uuid' }))
    .output(GroupPermissionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicV1GroupsGroupIdPermissions: t.procedure
    .input(
      type({
        groupId: 'string.uuid',
        permissionType: PermissionTypeSchema,
        'workspaceId?': type('string.uuid | null').describe(
          'Required for workspace-scoped permissions',
        ),
        'organizationId?': type('string.uuid | null').describe(
          'Required for organization-scoped permissions',
        ),
      }),
    )
    .output(GroupPermissionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePublicV1GroupsGroupIdPermissionsPermissionId: t.procedure
    .input(type({ groupId: 'string.uuid', permissionId: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1Tags: t.procedure
    .input(type({ 'workspaceIds?': 'string.uuid[]' }))
    .output(TagsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicV1Tags: t.procedure
    .input(TagCreateRequestSchema)
    .output(TagResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1TagsTagId: t.procedure
    .input(type({ tagId: TagIdSchema }))
    .output(TagResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePublicV1TagsTagId: t.procedure.input(type({ tagId: TagIdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchPublicV1TagsTagId: t.procedure
    .input(type({ tagId: TagIdSchema, name: 'string', color: 'string' }))
    .output(TagResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicV1EmbeddedWidgetToken: t.procedure
    .input(EmbeddedWidgetRequestSchema)
    .output(EmbeddedWidgetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicV1EmbeddedScopedToken: t.procedure
    .input(EmbeddedScopedTokenRequestSchema)
    .output(EmbeddedScopedTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1EmbeddedOrganizations: t.procedure
    .output(EmbeddedOrganizationsListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
