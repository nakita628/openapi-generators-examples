import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
  getPublicV1Applications: t.procedure
    .output(Schema.toStandardSchemaV1(ApplicationReadListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicV1Applications: t.procedure
    .input(Schema.toStandardSchemaV1(ApplicationCreateSchema))
    .output(Schema.toStandardSchemaV1(ApplicationReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1ApplicationsApplicationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ applicationId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ApplicationReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePublicV1ApplicationsApplicationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ applicationId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ApplicationReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicV1ApplicationsToken: t.procedure
    .input(Schema.toStandardSchemaV1(ApplicationTokenRequestWithGrantSchema))
    .output(Schema.toStandardSchemaV1(PublicAccessTokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1Jobs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connectionId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          offset: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          jobType: Schema.optionalKey(JobTypeEnumSchema),
          workspaceIds: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          status: Schema.optionalKey(JobStatusEnumSchema),
          createdAtStart: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          createdAtEnd: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          updatedAtStart: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          updatedAtEnd: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          orderBy: Schema.optionalKey(Schema.String.check(Schema.isPattern(/\w+|(ASC|DESC)/))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JobsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicV1Jobs: t.procedure
    .input(Schema.toStandardSchemaV1(JobCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(JobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1JobsJobId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JobResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePublicV1JobsJobId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1Regions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RegionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicV1Regions: t.procedure
    .input(Schema.toStandardSchemaV1(RegionCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(RegionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1RegionsRegionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ regionId: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(RegionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePublicV1RegionsRegionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ regionId: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(RegionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPublicV1RegionsRegionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          regionId: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(Schema.String),
          enabled: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RegionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1Dataplanes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          regionIds: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DataplanesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicV1Dataplanes: t.procedure
    .input(Schema.toStandardSchemaV1(DataplaneCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(DataplaneCreateResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1DataplanesDataplaneId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ dataplaneId: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DataplaneResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePublicV1DataplanesDataplaneId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ dataplaneId: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DataplaneResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPublicV1DataplanesDataplaneId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataplaneId: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(Schema.String),
          enabled: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DataplaneResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1ConnectorDefinitions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: ConnectorTypeSchema,
          workspaceId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConnectorDefinitionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1WorkspacesWorkspaceIdDefinitionsDeclarativeSources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspaceId: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeclarativeSourceDefinitionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicV1WorkspacesWorkspaceIdDefinitionsDeclarativeSources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.check(Schema.isUUID()),
          name: Schema.String,
          manifest: DeclarativeManifestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeclarativeSourceDefinitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1WorkspacesWorkspaceIdDefinitionsDeclarativeSourcesDefinitionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.check(Schema.isUUID()),
          definitionId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeclarativeSourceDefinitionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPublicV1WorkspacesWorkspaceIdDefinitionsDeclarativeSourcesDefinitionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.check(Schema.isUUID()),
          definitionId: Schema.String.check(Schema.isUUID()),
          manifest: DeclarativeManifestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeclarativeSourceDefinitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePublicV1WorkspacesWorkspaceIdDefinitionsDeclarativeSourcesDefinitionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.check(Schema.isUUID()),
          definitionId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeclarativeSourceDefinitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1WorkspacesWorkspaceIdDefinitionsSources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspaceId: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DefinitionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicV1WorkspacesWorkspaceIdDefinitionsSources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.check(Schema.isUUID()),
          name: Schema.String,
          dockerRepository: Schema.String,
          dockerImageTag: Schema.String,
          documentationUrl: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DefinitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1WorkspacesWorkspaceIdDefinitionsSourcesDefinitionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.check(Schema.isUUID()),
          definitionId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DefinitionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPublicV1WorkspacesWorkspaceIdDefinitionsSourcesDefinitionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.check(Schema.isUUID()),
          definitionId: Schema.String.check(Schema.isUUID()),
          name: Schema.String,
          dockerImageTag: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DefinitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePublicV1WorkspacesWorkspaceIdDefinitionsSourcesDefinitionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.check(Schema.isUUID()),
          definitionId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DefinitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1WorkspacesWorkspaceIdDefinitionsDestinations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspaceId: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DefinitionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicV1WorkspacesWorkspaceIdDefinitionsDestinations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.check(Schema.isUUID()),
          name: Schema.String,
          dockerRepository: Schema.String,
          dockerImageTag: Schema.String,
          documentationUrl: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DefinitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1WorkspacesWorkspaceIdDefinitionsDestinationsDefinitionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.check(Schema.isUUID()),
          definitionId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DefinitionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPublicV1WorkspacesWorkspaceIdDefinitionsDestinationsDefinitionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.check(Schema.isUUID()),
          definitionId: Schema.String.check(Schema.isUUID()),
          name: Schema.String,
          dockerImageTag: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DefinitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePublicV1WorkspacesWorkspaceIdDefinitionsDestinationsDefinitionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.check(Schema.isUUID()),
          definitionId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DefinitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1Sources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceIds: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          includeDeleted: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          offset: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SourcesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicV1Sources: t.procedure
    .input(Schema.toStandardSchemaV1(SourceCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(SourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1SourcesSourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sourceId: Schema.String.check(Schema.isUUID()),
          includeSecretCoordinates: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SourceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPublicV1SourcesSourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sourceId: Schema.String.check(Schema.isUUID()),
          name: Schema.String,
          configuration: SourceConfigurationSchema,
          resourceAllocation: Schema.optionalKey(ScopedResourceRequirementsSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePublicV1SourcesSourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ sourceId: Schema.String.check(Schema.isUUID()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPublicV1SourcesSourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sourceId: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['My source'] })),
          workspaceId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          configuration: Schema.optionalKey(SourceConfigurationSchema),
          secretId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional secretID obtained through the  OAuth redirect flow.',
            }),
          ),
          resourceAllocation: Schema.optionalKey(ScopedResourceRequirementsSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1Destinations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceIds: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          includeDeleted: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          offset: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DestinationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicV1Destinations: t.procedure
    .input(Schema.toStandardSchemaV1(DestinationCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(DestinationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1DestinationsDestinationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          destinationId: Schema.String.check(Schema.isUUID()),
          includeSecretCoordinates: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DestinationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPublicV1DestinationsDestinationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          destinationId: Schema.String.check(Schema.isUUID()),
          name: Schema.String,
          configuration: DestinationConfigurationSchema,
          resourceAllocation: Schema.optionalKey(ScopedResourceRequirementsSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DestinationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePublicV1DestinationsDestinationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ destinationId: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPublicV1DestinationsDestinationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          destinationId: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(Schema.String),
          configuration: Schema.optionalKey(DestinationConfigurationSchema),
          resourceAllocation: Schema.optionalKey(ScopedResourceRequirementsSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DestinationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1OauthCallback: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          queryParams: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicV1SourcesInitiateOAuth: t.procedure
    .input(Schema.toStandardSchemaV1(InitiateOauthRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1Connections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceIds: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          tagIds: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          includeDeleted: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          offset: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConnectionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicV1Connections: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectionCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(ConnectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1ConnectionsConnectionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ connectionId: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConnectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePublicV1ConnectionsConnectionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ connectionId: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPublicV1ConnectionsConnectionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connectionId: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Optional name of the connection' }),
          ),
          configurations: Schema.optionalKey(StreamConfigurationsSchema),
          schedule: Schema.optionalKey(AirbyteApiConnectionScheduleSchema),
          dataResidency: Schema.optionalKey(Schema.String.annotate({ jsonSchemaDeprecated: true })),
          namespaceDefinition: Schema.optionalKey(NamespaceDefinitionEnumNoDefaultSchema),
          namespaceFormat: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Used when namespaceDefinition is 'custom_format'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
              jsonSchemaExamples: ['${SOURCE_NAMESPACE}'],
            }),
          ),
          prefix: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Prefix that will be prepended to the name of each stream when it is written to the destination (ex. “airbyte_” causes “projects” => “airbyte_projects”).',
            }),
          ),
          nonBreakingSchemaUpdatesBehavior: Schema.optionalKey(
            NonBreakingSchemaUpdatesBehaviorEnumNoDefaultSchema,
          ),
          notifySchemaChanges: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Turns schema change notifications on or off for this connection. The workspace's notification settings decide where they are sent. Breaking changes use `connectionUpdateActionRequired`. Other schema changes use `connectionUpdate`.",
            }),
          ),
          status: Schema.optionalKey(ConnectionStatusEnumSchema),
          tags: Schema.optionalKey(Schema.Array(TagSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConnectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1Streams: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sourceId: Schema.String.check(Schema.isUUID()),
          destinationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          ignoreCache: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StreamPropertiesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1Workspaces: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceIds: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          includeDeleted: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          offset: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkspacesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicV1Workspaces: t.procedure
    .input(Schema.toStandardSchemaV1(WorkspaceCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(WorkspaceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1WorkspacesWorkspaceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspaceId: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkspaceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePublicV1WorkspacesWorkspaceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspaceId: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPublicV1WorkspacesWorkspaceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of the workspace' }),
          ),
          notifications: Schema.optionalKey(NotificationsConfigSchema),
          regionId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkspaceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPublicV1WorkspacesWorkspaceIdOauthCredentials: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.check(Schema.isUUID()),
          actorType: ActorTypeEnumSchema,
          name: Schema.String.annotate({ description: 'The name of the source i.e. google-ads' }),
          configuration: OAuthCredentialsConfigurationSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePublicV1WorkspacesWorkspaceIdOauthCredentialsActorTypeName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.check(Schema.isUUID()),
          actorType: ActorTypeEnumSchema,
          name: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1PermissionsPermissionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ permissionId: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PermissionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePublicV1PermissionsPermissionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ permissionId: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPublicV1PermissionsPermissionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          permissionId: Schema.String.check(Schema.isUUID()),
          permissionType: PermissionTypeSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PermissionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1Permissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          organizationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PermissionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicV1Permissions: t.procedure
    .input(Schema.toStandardSchemaV1(PermissionCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(PermissionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1Organizations: t.procedure
    .output(Schema.toStandardSchemaV1(OrganizationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPublicV1OrganizationsOrganizationIdOauthCredentials: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          actorType: ActorTypeEnumSchema,
          name: Schema.String.annotate({ description: 'The name of the source i.e. google-ads' }),
          configuration: OAuthCredentialsConfigurationSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePublicV1OrganizationsOrganizationIdOauthCredentialsActorTypeName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          actorType: ActorTypeEnumSchema,
          name: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1Users: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          ids: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          emails: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UsersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1Groups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          offset: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicV1Groups: t.procedure
    .input(Schema.toStandardSchemaV1(GroupCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(GroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1GroupsGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(GroupResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePublicV1GroupsGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String.check(Schema.isUUID()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPublicV1GroupsGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The updated name of the group' }),
          ),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The updated description of the group',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1GroupsGroupIdMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: Schema.String.check(Schema.isUUID()),
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          offset: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupMembersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicV1GroupsGroupIdMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: Schema.String.check(Schema.isUUID()),
          userId: Schema.String.check(Schema.isUUID()).annotate({
            description: 'The ID of the user to add to the group',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupMemberResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePublicV1GroupsGroupIdMembersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: Schema.String.check(Schema.isUUID()),
          userId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1GroupsGroupIdPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(GroupPermissionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicV1GroupsGroupIdPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: Schema.String.check(Schema.isUUID()),
          permissionType: PermissionTypeSchema,
          workspaceId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Required for workspace-scoped permissions',
            }),
          ),
          organizationId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Required for organization-scoped permissions',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupPermissionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePublicV1GroupsGroupIdPermissionsPermissionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: Schema.String.check(Schema.isUUID()),
          permissionId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1Tags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceIds: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicV1Tags: t.procedure
    .input(Schema.toStandardSchemaV1(TagCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(TagResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1TagsTagId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ tagId: TagIdSchema })))
    .output(Schema.toStandardSchemaV1(TagResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePublicV1TagsTagId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ tagId: TagIdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPublicV1TagsTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ tagId: TagIdSchema, name: Schema.String, color: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicV1EmbeddedWidgetToken: t.procedure
    .input(Schema.toStandardSchemaV1(EmbeddedWidgetRequestSchema))
    .output(Schema.toStandardSchemaV1(EmbeddedWidgetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicV1EmbeddedScopedToken: t.procedure
    .input(Schema.toStandardSchemaV1(EmbeddedScopedTokenRequestSchema))
    .output(Schema.toStandardSchemaV1(EmbeddedScopedTokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1EmbeddedOrganizations: t.procedure
    .output(Schema.toStandardSchemaV1(EmbeddedOrganizationsListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
