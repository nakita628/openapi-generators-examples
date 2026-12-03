import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ActorCatalogWithUpdatedAtSchema,
  AttemptNormalizationStatusReadListSchema,
  CheckConnectionReadSchema,
  CheckOperationReadSchema,
  CompleteDestinationOAuthRequestSchema,
  CompleteOAuthResponseSchema,
  CompleteSourceOauthRequestSchema,
  ConnectionCreateSchema,
  ConnectionIdRequestBodySchema,
  ConnectionReadListSchema,
  ConnectionReadSchema,
  ConnectionSearchSchema,
  ConnectionStateCreateOrUpdateSchema,
  ConnectionStateSchema,
  ConnectionStateTypeSchema,
  ConnectionUpdateSchema,
  CustomDestinationDefinitionCreateSchema,
  CustomSourceDefinitionCreateSchema,
  DestinationCloneRequestBodySchema,
  DestinationCoreConfigSchema,
  DestinationCreateSchema,
  DestinationDefinitionIdRequestBodySchema,
  DestinationDefinitionIdWithWorkspaceIdSchema,
  DestinationDefinitionReadListSchema,
  DestinationDefinitionReadSchema,
  DestinationDefinitionSpecificationReadSchema,
  DestinationDefinitionUpdateSchema,
  DestinationIdRequestBodySchema,
  DestinationOauthConsentRequestSchema,
  DestinationReadListSchema,
  DestinationReadSchema,
  DestinationSearchSchema,
  DestinationUpdateSchema,
  DiscoverCatalogResultSchema,
  HealthCheckReadSchema,
  InternalOperationResultSchema,
  JobDebugInfoReadSchema,
  JobIdRequestBodySchema,
  JobInfoLightReadSchema,
  JobInfoReadSchema,
  JobListRequestBodySchema,
  JobOptionalReadSchema,
  JobReadListSchema,
  LogsRequestBodySchema,
  NotificationReadSchema,
  NotificationSchema,
  OAuthConsentReadSchema,
  OperationCreateSchema,
  OperationIdRequestBodySchema,
  OperationReadListSchema,
  OperationReadSchema,
  OperationUpdateSchema,
  OperatorConfigurationSchema,
  PrivateDestinationDefinitionReadListSchema,
  PrivateDestinationDefinitionReadSchema,
  PrivateSourceDefinitionReadListSchema,
  PrivateSourceDefinitionReadSchema,
  SaveAttemptSyncConfigRequestBodySchema,
  SaveStatsRequestBodySchema,
  SetInstancewideDestinationOauthParamsRequestBodySchema,
  SetInstancewideSourceOauthParamsRequestBodySchema,
  SetWorkflowInAttemptRequestBodySchema,
  SlugRequestBodySchema,
  SourceCloneRequestBodySchema,
  SourceCoreConfigSchema,
  SourceCreateSchema,
  SourceDefinitionIdRequestBodySchema,
  SourceDefinitionIdWithWorkspaceIdSchema,
  SourceDefinitionReadListSchema,
  SourceDefinitionReadSchema,
  SourceDefinitionSpecificationReadSchema,
  SourceDefinitionUpdateSchema,
  SourceDiscoverSchemaReadSchema,
  SourceDiscoverSchemaRequestBodySchema,
  SourceDiscoverSchemaWriteRequestBodySchema,
  SourceIdRequestBodySchema,
  SourceOauthConsentRequestSchema,
  SourceReadListSchema,
  SourceReadSchema,
  SourceSearchSchema,
  SourceUpdateSchema,
  WebBackendCheckUpdatesReadSchema,
  WebBackendConnectionCreateSchema,
  WebBackendConnectionListRequestBodySchema,
  WebBackendConnectionReadListSchema,
  WebBackendConnectionReadSchema,
  WebBackendConnectionRequestBodySchema,
  WebBackendConnectionUpdateSchema,
  WebBackendGeographiesListResultSchema,
  WebBackendWorkspaceStateResultSchema,
  WebBackendWorkspaceStateSchema,
  WorkspaceCreateSchema,
  WorkspaceGiveFeedbackSchema,
  WorkspaceIdRequestBodySchema,
  WorkspaceReadListSchema,
  WorkspaceReadSchema,
  WorkspaceUpdateNameSchema,
  WorkspaceUpdateSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1AttemptSaveStats: t.procedure
    .input(Schema.toStandardSchemaV1(SaveStatsRequestBodySchema))
    .output(Schema.toStandardSchemaV1(InternalOperationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AttemptSaveSyncConfig: t.procedure
    .input(Schema.toStandardSchemaV1(SaveAttemptSyncConfigRequestBodySchema))
    .output(Schema.toStandardSchemaV1(InternalOperationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AttemptSetWorkflowInAttempt: t.procedure
    .input(Schema.toStandardSchemaV1(SetWorkflowInAttemptRequestBodySchema))
    .output(Schema.toStandardSchemaV1(InternalOperationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsCreate: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectionCreateSchema))
    .output(Schema.toStandardSchemaV1(ConnectionReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsDelete: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsGet: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(ConnectionReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsList: t.procedure
    .input(Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(ConnectionReadListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsListAll: t.procedure
    .input(Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(ConnectionReadListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsReset: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(JobInfoReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsSearch: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectionSearchSchema))
    .output(Schema.toStandardSchemaV1(ConnectionReadListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsSync: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(JobInfoReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectionUpdateSchema))
    .output(Schema.toStandardSchemaV1(ConnectionReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationDefinitionSpecificationsGet: t.procedure
    .input(Schema.toStandardSchemaV1(DestinationDefinitionIdWithWorkspaceIdSchema))
    .output(Schema.toStandardSchemaV1(DestinationDefinitionSpecificationReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationDefinitionsCreateCustom: t.procedure
    .input(Schema.toStandardSchemaV1(CustomDestinationDefinitionCreateSchema))
    .output(Schema.toStandardSchemaV1(DestinationDefinitionReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationDefinitionsDelete: t.procedure
    .input(Schema.toStandardSchemaV1(DestinationDefinitionIdRequestBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationDefinitionsGet: t.procedure
    .input(Schema.toStandardSchemaV1(DestinationDefinitionIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(DestinationDefinitionReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationDefinitionsGetForWorkspace: t.procedure
    .input(Schema.toStandardSchemaV1(DestinationDefinitionIdWithWorkspaceIdSchema))
    .output(Schema.toStandardSchemaV1(DestinationDefinitionReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationDefinitionsGrantDefinition: t.procedure
    .input(Schema.toStandardSchemaV1(DestinationDefinitionIdWithWorkspaceIdSchema))
    .output(Schema.toStandardSchemaV1(PrivateDestinationDefinitionReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationDefinitionsList: t.procedure
    .output(Schema.toStandardSchemaV1(DestinationDefinitionReadListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationDefinitionsListForWorkspace: t.procedure
    .input(Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(DestinationDefinitionReadListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationDefinitionsListLatest: t.procedure
    .output(Schema.toStandardSchemaV1(DestinationDefinitionReadListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationDefinitionsListPrivate: t.procedure
    .input(Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(PrivateDestinationDefinitionReadListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationDefinitionsRevokeDefinition: t.procedure
    .input(Schema.toStandardSchemaV1(DestinationDefinitionIdWithWorkspaceIdSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationDefinitionsUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(DestinationDefinitionUpdateSchema))
    .output(Schema.toStandardSchemaV1(DestinationDefinitionReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationOauthsCompleteOauth: t.procedure
    .input(Schema.toStandardSchemaV1(CompleteDestinationOAuthRequestSchema))
    .output(Schema.toStandardSchemaV1(CompleteOAuthResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationOauthsGetConsentUrl: t.procedure
    .input(Schema.toStandardSchemaV1(DestinationOauthConsentRequestSchema))
    .output(Schema.toStandardSchemaV1(OAuthConsentReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationOauthsOauthParamsCreate: t.procedure
    .input(Schema.toStandardSchemaV1(SetInstancewideDestinationOauthParamsRequestBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationsCheckConnection: t.procedure
    .input(Schema.toStandardSchemaV1(DestinationIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(CheckConnectionReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationsCheckConnectionForUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(DestinationUpdateSchema))
    .output(Schema.toStandardSchemaV1(CheckConnectionReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationsClone: t.procedure
    .input(Schema.toStandardSchemaV1(DestinationCloneRequestBodySchema))
    .output(Schema.toStandardSchemaV1(DestinationReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationsCreate: t.procedure
    .input(Schema.toStandardSchemaV1(DestinationCreateSchema))
    .output(Schema.toStandardSchemaV1(DestinationReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationsDelete: t.procedure
    .input(Schema.toStandardSchemaV1(DestinationIdRequestBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationsGet: t.procedure
    .input(Schema.toStandardSchemaV1(DestinationIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(DestinationReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationsList: t.procedure
    .input(Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(DestinationReadListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationsSearch: t.procedure
    .input(Schema.toStandardSchemaV1(DestinationSearchSchema))
    .output(Schema.toStandardSchemaV1(DestinationReadListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationsUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(DestinationUpdateSchema))
    .output(Schema.toStandardSchemaV1(DestinationReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Health: t.procedure.output(Schema.toStandardSchemaV1(HealthCheckReadSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1JobsCancel: t.procedure
    .input(Schema.toStandardSchemaV1(JobIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(JobInfoReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JobsGet: t.procedure
    .input(Schema.toStandardSchemaV1(JobIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(JobInfoReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JobsGetDebugInfo: t.procedure
    .input(Schema.toStandardSchemaV1(JobIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(JobDebugInfoReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JobsGetLastReplicationJob: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(JobOptionalReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JobsGetLight: t.procedure
    .input(Schema.toStandardSchemaV1(JobIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(JobInfoLightReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JobsGetNormalizationStatus: t.procedure
    .input(Schema.toStandardSchemaV1(JobIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(AttemptNormalizationStatusReadListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JobsList: t.procedure
    .input(Schema.toStandardSchemaV1(JobListRequestBodySchema))
    .output(Schema.toStandardSchemaV1(JobReadListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1LogsGet: t.procedure
    .input(Schema.toStandardSchemaV1(LogsRequestBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NotificationsTry: t.procedure
    .input(Schema.toStandardSchemaV1(NotificationSchema))
    .output(Schema.toStandardSchemaV1(NotificationReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Openapi: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1OperationsCheck: t.procedure
    .input(Schema.toStandardSchemaV1(OperatorConfigurationSchema))
    .output(Schema.toStandardSchemaV1(CheckOperationReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OperationsCreate: t.procedure
    .input(Schema.toStandardSchemaV1(OperationCreateSchema))
    .output(Schema.toStandardSchemaV1(OperationReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OperationsDelete: t.procedure
    .input(Schema.toStandardSchemaV1(OperationIdRequestBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OperationsGet: t.procedure
    .input(Schema.toStandardSchemaV1(OperationIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(OperationReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OperationsList: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(OperationReadListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OperationsUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(OperationUpdateSchema))
    .output(Schema.toStandardSchemaV1(OperationReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SchedulerDestinationsCheckConnection: t.procedure
    .input(Schema.toStandardSchemaV1(DestinationCoreConfigSchema))
    .output(Schema.toStandardSchemaV1(CheckConnectionReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SchedulerSourcesCheckConnection: t.procedure
    .input(Schema.toStandardSchemaV1(SourceCoreConfigSchema))
    .output(Schema.toStandardSchemaV1(CheckConnectionReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SchedulerSourcesDiscoverSchema: t.procedure
    .input(Schema.toStandardSchemaV1(SourceCoreConfigSchema))
    .output(Schema.toStandardSchemaV1(SourceDiscoverSchemaReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceDefinitionSpecificationsGet: t.procedure
    .input(Schema.toStandardSchemaV1(SourceDefinitionIdWithWorkspaceIdSchema))
    .output(Schema.toStandardSchemaV1(SourceDefinitionSpecificationReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceDefinitionsCreateCustom: t.procedure
    .input(Schema.toStandardSchemaV1(CustomSourceDefinitionCreateSchema))
    .output(Schema.toStandardSchemaV1(SourceDefinitionReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceDefinitionsDelete: t.procedure
    .input(Schema.toStandardSchemaV1(SourceDefinitionIdRequestBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceDefinitionsGet: t.procedure
    .input(Schema.toStandardSchemaV1(SourceDefinitionIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(SourceDefinitionReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceDefinitionsGetForWorkspace: t.procedure
    .input(Schema.toStandardSchemaV1(SourceDefinitionIdWithWorkspaceIdSchema))
    .output(Schema.toStandardSchemaV1(SourceDefinitionReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceDefinitionsGrantDefinition: t.procedure
    .input(Schema.toStandardSchemaV1(SourceDefinitionIdWithWorkspaceIdSchema))
    .output(Schema.toStandardSchemaV1(PrivateSourceDefinitionReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceDefinitionsList: t.procedure
    .output(Schema.toStandardSchemaV1(SourceDefinitionReadListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceDefinitionsListForWorkspace: t.procedure
    .input(Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(SourceDefinitionReadListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceDefinitionsListLatest: t.procedure
    .output(Schema.toStandardSchemaV1(SourceDefinitionReadListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceDefinitionsListPrivate: t.procedure
    .input(Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(PrivateSourceDefinitionReadListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceDefinitionsRevokeDefinition: t.procedure
    .input(Schema.toStandardSchemaV1(SourceDefinitionIdWithWorkspaceIdSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceDefinitionsUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(SourceDefinitionUpdateSchema))
    .output(Schema.toStandardSchemaV1(SourceDefinitionReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceOauthsCompleteOauth: t.procedure
    .input(Schema.toStandardSchemaV1(CompleteSourceOauthRequestSchema))
    .output(Schema.toStandardSchemaV1(CompleteOAuthResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceOauthsGetConsentUrl: t.procedure
    .input(Schema.toStandardSchemaV1(SourceOauthConsentRequestSchema))
    .output(Schema.toStandardSchemaV1(OAuthConsentReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceOauthsOauthParamsCreate: t.procedure
    .input(Schema.toStandardSchemaV1(SetInstancewideSourceOauthParamsRequestBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourcesCheckConnection: t.procedure
    .input(Schema.toStandardSchemaV1(SourceIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(CheckConnectionReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourcesCheckConnectionForUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(SourceUpdateSchema))
    .output(Schema.toStandardSchemaV1(CheckConnectionReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourcesClone: t.procedure
    .input(Schema.toStandardSchemaV1(SourceCloneRequestBodySchema))
    .output(Schema.toStandardSchemaV1(SourceReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourcesCreate: t.procedure
    .input(Schema.toStandardSchemaV1(SourceCreateSchema))
    .output(Schema.toStandardSchemaV1(SourceReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourcesDelete: t.procedure
    .input(Schema.toStandardSchemaV1(SourceIdRequestBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourcesDiscoverSchema: t.procedure
    .input(Schema.toStandardSchemaV1(SourceDiscoverSchemaRequestBodySchema))
    .output(Schema.toStandardSchemaV1(SourceDiscoverSchemaReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourcesGet: t.procedure
    .input(Schema.toStandardSchemaV1(SourceIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(SourceReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourcesList: t.procedure
    .input(Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(SourceReadListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourcesMostRecentSourceActorCatalog: t.procedure
    .input(Schema.toStandardSchemaV1(SourceIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(ActorCatalogWithUpdatedAtSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourcesSearch: t.procedure
    .input(Schema.toStandardSchemaV1(SourceSearchSchema))
    .output(Schema.toStandardSchemaV1(SourceReadListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourcesUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(SourceUpdateSchema))
    .output(Schema.toStandardSchemaV1(SourceReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourcesWriteDiscoverCatalogResult: t.procedure
    .input(Schema.toStandardSchemaV1(SourceDiscoverSchemaWriteRequestBodySchema))
    .output(Schema.toStandardSchemaV1(DiscoverCatalogResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StateCreateOrUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectionStateCreateOrUpdateSchema))
    .output(Schema.toStandardSchemaV1(ConnectionStateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StateGet: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(ConnectionStateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WebBackendCheckUpdates: t.procedure
    .output(Schema.toStandardSchemaV1(WebBackendCheckUpdatesReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WebBackendConnectionsCreate: t.procedure
    .input(Schema.toStandardSchemaV1(WebBackendConnectionCreateSchema))
    .output(Schema.toStandardSchemaV1(WebBackendConnectionReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WebBackendConnectionsGet: t.procedure
    .input(Schema.toStandardSchemaV1(WebBackendConnectionRequestBodySchema))
    .output(Schema.toStandardSchemaV1(WebBackendConnectionReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WebBackendConnectionsList: t.procedure
    .input(Schema.toStandardSchemaV1(WebBackendConnectionListRequestBodySchema))
    .output(Schema.toStandardSchemaV1(WebBackendConnectionReadListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WebBackendConnectionsUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(WebBackendConnectionUpdateSchema))
    .output(Schema.toStandardSchemaV1(WebBackendConnectionReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WebBackendGeographiesList: t.procedure
    .output(Schema.toStandardSchemaV1(WebBackendGeographiesListResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WebBackendStateGetType: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(ConnectionStateTypeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WebBackendWorkspaceState: t.procedure
    .input(Schema.toStandardSchemaV1(WebBackendWorkspaceStateSchema))
    .output(Schema.toStandardSchemaV1(WebBackendWorkspaceStateResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspacesCreate: t.procedure
    .input(Schema.toStandardSchemaV1(WorkspaceCreateSchema))
    .output(Schema.toStandardSchemaV1(WorkspaceReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspacesDelete: t.procedure
    .input(Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspacesGet: t.procedure
    .input(Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(WorkspaceReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspacesGetByConnectionId: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema))
    .output(Schema.toStandardSchemaV1(WorkspaceReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspacesGetBySlug: t.procedure
    .input(Schema.toStandardSchemaV1(SlugRequestBodySchema))
    .output(Schema.toStandardSchemaV1(WorkspaceReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspacesList: t.procedure
    .output(Schema.toStandardSchemaV1(WorkspaceReadListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspacesTagFeedbackStatusAsDone: t.procedure
    .input(Schema.toStandardSchemaV1(WorkspaceGiveFeedbackSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspacesUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(WorkspaceUpdateSchema))
    .output(Schema.toStandardSchemaV1(WorkspaceReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspacesUpdateName: t.procedure
    .input(Schema.toStandardSchemaV1(WorkspaceUpdateNameSchema))
    .output(Schema.toStandardSchemaV1(WorkspaceReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
