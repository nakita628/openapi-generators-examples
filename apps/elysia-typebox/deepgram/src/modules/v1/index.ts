import { Elysia } from 'elysia'
import {
  AgentConfigurationV1Schema,
  AgentConfigurationV1ConfigSchema,
  AgentThinkModelsV1ResponseSchema,
  AgentThinkModelsV1ResponseModelsItemsSchema,
  AgentThinkModelsV1ResponseModelsItems0Schema,
  AgentThinkModelsV1ResponseModelsItems1Schema,
  AgentThinkModelsV1ResponseModelsItems2Schema,
  AgentThinkModelsV1ResponseModelsItems3Schema,
  AgentThinkModelsV1ResponseModelsItems4Schema,
  AgentThinkModelsV1ResponseModelsItemsOneOf0IdSchema,
  AgentThinkModelsV1ResponseModelsItemsOneOf1IdSchema,
  AgentThinkModelsV1ResponseModelsItemsOneOf2IdSchema,
  AgentThinkModelsV1ResponseModelsItemsOneOf3IdSchema,
  AgentVariableV1Schema,
  BillingBreakdownV1ResponseSchema,
  BillingBreakdownV1ResponseResolutionSchema,
  BillingBreakdownV1ResponseResultsItemsSchema,
  BillingBreakdownV1ResponseResultsItemsGroupingSchema,
  CreateAgentConfigurationV1RequestSchema,
  CreateAgentConfigurationV1ResponseSchema,
  CreateAgentConfigurationV1ResponseConfigSchema,
  CreateAgentVariableV1RequestSchema,
  CreateKeyV1RequestSchema,
  CreateKeyV1ResponseSchema,
  CreateProjectDistributionCredentialsV1RequestSchema,
  CreateProjectDistributionCredentialsV1ResponseSchema,
  CreateProjectDistributionCredentialsV1ResponseDistributionCredentialsSchema,
  CreateProjectDistributionCredentialsV1ResponseMemberSchema,
  CreateProjectInviteV1RequestSchema,
  CreateProjectInviteV1ResponseSchema,
  DeleteAgentConfigurationV1ResponseSchema,
  DeleteAgentVariableV1ResponseSchema,
  DeleteProjectInviteV1ResponseSchema,
  DeleteProjectKeyV1ResponseSchema,
  DeleteProjectMemberV1ResponseSchema,
  DeleteProjectV1ResponseSchema,
  ErrorResponseSchema,
  ErrorResponseLegacyErrorSchema,
  ErrorResponseModernErrorSchema,
  ErrorResponseTextErrorSchema,
  GetModelV1ResponseSchema,
  GetModelV1Response0Schema,
  GetModelV1Response1Schema,
  GetModelV1ResponseOneOf1MetadataSchema,
  GetProjectBalanceV1ResponseSchema,
  GetProjectDistributionCredentialsV1ResponseSchema,
  GetProjectDistributionCredentialsV1ResponseDistributionCredentialsSchema,
  GetProjectDistributionCredentialsV1ResponseMemberSchema,
  GetProjectKeyV1ResponseSchema,
  GetProjectKeyV1ResponseItemSchema,
  GetProjectKeyV1ResponseItemMemberSchema,
  GetProjectKeyV1ResponseItemMemberApiKeySchema,
  GetProjectRequestV1ResponseSchema,
  GetProjectV1ResponseSchema,
  GrantV1RequestSchema,
  GrantV1ResponseSchema,
  LeaveProjectV1ResponseSchema,
  ListAgentConfigurationsV1ResponseSchema,
  ListAgentVariablesV1ResponseSchema,
  ListBillingFieldsV1ResponseSchema,
  ListBillingFieldsV1ResponseDeploymentsItemsSchema,
  ListModelsV1ResponseSchema,
  ListModelsV1ResponseSttModelsSchema,
  ListModelsV1ResponseTtsModelsSchema,
  ListModelsV1ResponseTtsModelsMetadataSchema,
  ListProjectBalancesV1ResponseSchema,
  ListProjectBalancesV1ResponseBalancesItemsSchema,
  ListProjectDistributionCredentialsV1ResponseSchema,
  ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsSchema,
  ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsDistributionCredentialsSchema,
  ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsMemberSchema,
  ListProjectInvitesV1ResponseSchema,
  ListProjectInvitesV1ResponseInvitesItemsSchema,
  ListProjectKeysV1ResponseSchema,
  ListProjectKeysV1ResponseApiKeysItemsSchema,
  ListProjectKeysV1ResponseApiKeysItemsApiKeySchema,
  ListProjectKeysV1ResponseApiKeysItemsMemberSchema,
  ListProjectMemberScopesV1ResponseSchema,
  ListProjectMembersV1ResponseSchema,
  ListProjectMembersV1ResponseMembersItemsSchema,
  ListProjectPurchasesV1ResponseSchema,
  ListProjectPurchasesV1ResponseOrdersItemsSchema,
  ListProjectRequestsV1ResponseSchema,
  ListProjectsV1ResponseSchema,
  ListProjectsV1ResponseProjectsItemsSchema,
  ListenV1AcceptedResponseSchema,
  ListenV1RequestUrlSchema,
  ListenV1ResponseSchema,
  ListenV1ResponseMetadataSchema,
  ListenV1ResponseMetadataDiarizeInfoSchema,
  ListenV1ResponseMetadataIntentsInfoSchema,
  ListenV1ResponseMetadataModelInfoSchema,
  ListenV1ResponseMetadataSentimentInfoSchema,
  ListenV1ResponseMetadataSummaryInfoSchema,
  ListenV1ResponseMetadataTopicsInfoSchema,
  ListenV1ResponseResultsSchema,
  ListenV1ResponseResultsChannelsSchema,
  ListenV1ResponseResultsChannelsItemsSchema,
  ListenV1ResponseResultsChannelsItemsAlternativesItemsSchema,
  ListenV1ResponseResultsChannelsItemsAlternativesItemsEntitiesItemsSchema,
  ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsSchema,
  ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsParagraphsItemsSchema,
  ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsParagraphsItemsSentencesItemsSchema,
  ListenV1ResponseResultsChannelsItemsAlternativesItemsSummariesItemsSchema,
  ListenV1ResponseResultsChannelsItemsAlternativesItemsTopicsItemsSchema,
  ListenV1ResponseResultsChannelsItemsAlternativesItemsWordsItemsSchema,
  ListenV1ResponseResultsChannelsItemsSearchItemsSchema,
  ListenV1ResponseResultsChannelsItemsSearchItemsHitsItemsSchema,
  ListenV1ResponseResultsSummarySchema,
  ListenV1ResponseResultsUtterancesSchema,
  ListenV1ResponseResultsUtterancesItemsSchema,
  ListenV1ResponseResultsUtterancesItemsWordsItemsSchema,
  ProjectRequestResponseSchema,
  ProjectRequestResponseResponseSchema,
  ReadV1RequestSchema,
  ReadV1RequestTextSchema,
  ReadV1RequestUrlSchema,
  ReadV1ResponseSchema,
  ReadV1ResponseMetadataSchema,
  ReadV1ResponseMetadataMetadataSchema,
  ReadV1ResponseMetadataMetadataIntentsInfoSchema,
  ReadV1ResponseMetadataMetadataSentimentInfoSchema,
  ReadV1ResponseMetadataMetadataSummaryInfoSchema,
  ReadV1ResponseMetadataMetadataTopicsInfoSchema,
  ReadV1ResponseResultsSchema,
  ReadV1ResponseResultsSummarySchema,
  ReadV1ResponseResultsSummaryResultsSchema,
  ReadV1ResponseResultsSummaryResultsSummarySchema,
  SharedIntentsSchema,
  SharedIntentsSegmentsItemsSchema,
  SharedIntentsSegmentsItemsIntentsItemsSchema,
  SharedSentimentsSchema,
  SharedSentimentsAverageSchema,
  SharedSentimentsSegmentsItemsSchema,
  SharedTopicsSchema,
  SharedTopicsSegmentsItemsSchema,
  SharedTopicsSegmentsItemsTopicsItemsSchema,
  SpeakV1RequestSchema,
  UpdateAgentMetadataV1RequestSchema,
  UpdateAgentVariableV1RequestSchema,
  UpdateProjectMemberScopesV1RequestSchema,
  UpdateProjectMemberScopesV1ResponseSchema,
  UpdateProjectV1RequestSchema,
  UpdateProjectV1ResponseSchema,
  UsageBreakdownV1ResponseSchema,
  UsageBreakdownV1ResponseResolutionSchema,
  UsageBreakdownV1ResponseResultsItemsSchema,
  UsageBreakdownV1ResponseResultsItemsGroupingSchema,
  UsageFieldsV1ResponseSchema,
  UsageFieldsV1ResponseModelsItemsSchema,
  UsageV1ResponseSchema,
  UsageV1ResponseResolutionSchema,
  ListenV1MediaTranscribeResponse200Schema,
  SpeakV1AudioGenerateResponse200Schema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    AgentConfigurationV1: AgentConfigurationV1Schema,
    AgentConfigurationV1Config: AgentConfigurationV1ConfigSchema,
    AgentThinkModelsV1Response: AgentThinkModelsV1ResponseSchema,
    AgentThinkModelsV1ResponseModelsItems: AgentThinkModelsV1ResponseModelsItemsSchema,
    AgentThinkModelsV1ResponseModelsItems0: AgentThinkModelsV1ResponseModelsItems0Schema,
    AgentThinkModelsV1ResponseModelsItems1: AgentThinkModelsV1ResponseModelsItems1Schema,
    AgentThinkModelsV1ResponseModelsItems2: AgentThinkModelsV1ResponseModelsItems2Schema,
    AgentThinkModelsV1ResponseModelsItems3: AgentThinkModelsV1ResponseModelsItems3Schema,
    AgentThinkModelsV1ResponseModelsItems4: AgentThinkModelsV1ResponseModelsItems4Schema,
    AgentThinkModelsV1ResponseModelsItemsOneOf0Id:
      AgentThinkModelsV1ResponseModelsItemsOneOf0IdSchema,
    AgentThinkModelsV1ResponseModelsItemsOneOf1Id:
      AgentThinkModelsV1ResponseModelsItemsOneOf1IdSchema,
    AgentThinkModelsV1ResponseModelsItemsOneOf2Id:
      AgentThinkModelsV1ResponseModelsItemsOneOf2IdSchema,
    AgentThinkModelsV1ResponseModelsItemsOneOf3Id:
      AgentThinkModelsV1ResponseModelsItemsOneOf3IdSchema,
    AgentVariableV1: AgentVariableV1Schema,
    BillingBreakdownV1Response: BillingBreakdownV1ResponseSchema,
    BillingBreakdownV1ResponseResolution: BillingBreakdownV1ResponseResolutionSchema,
    BillingBreakdownV1ResponseResultsItems: BillingBreakdownV1ResponseResultsItemsSchema,
    BillingBreakdownV1ResponseResultsItemsGrouping:
      BillingBreakdownV1ResponseResultsItemsGroupingSchema,
    CreateAgentConfigurationV1Request: CreateAgentConfigurationV1RequestSchema,
    CreateAgentConfigurationV1Response: CreateAgentConfigurationV1ResponseSchema,
    CreateAgentConfigurationV1ResponseConfig: CreateAgentConfigurationV1ResponseConfigSchema,
    CreateAgentVariableV1Request: CreateAgentVariableV1RequestSchema,
    CreateKeyV1Request: CreateKeyV1RequestSchema,
    CreateKeyV1Response: CreateKeyV1ResponseSchema,
    CreateProjectDistributionCredentialsV1Request:
      CreateProjectDistributionCredentialsV1RequestSchema,
    CreateProjectDistributionCredentialsV1Response:
      CreateProjectDistributionCredentialsV1ResponseSchema,
    CreateProjectDistributionCredentialsV1ResponseDistributionCredentials:
      CreateProjectDistributionCredentialsV1ResponseDistributionCredentialsSchema,
    CreateProjectDistributionCredentialsV1ResponseMember:
      CreateProjectDistributionCredentialsV1ResponseMemberSchema,
    CreateProjectInviteV1Request: CreateProjectInviteV1RequestSchema,
    CreateProjectInviteV1Response: CreateProjectInviteV1ResponseSchema,
    DeleteAgentConfigurationV1Response: DeleteAgentConfigurationV1ResponseSchema,
    DeleteAgentVariableV1Response: DeleteAgentVariableV1ResponseSchema,
    DeleteProjectInviteV1Response: DeleteProjectInviteV1ResponseSchema,
    DeleteProjectKeyV1Response: DeleteProjectKeyV1ResponseSchema,
    DeleteProjectMemberV1Response: DeleteProjectMemberV1ResponseSchema,
    DeleteProjectV1Response: DeleteProjectV1ResponseSchema,
    ErrorResponse: ErrorResponseSchema,
    ErrorResponseLegacyError: ErrorResponseLegacyErrorSchema,
    ErrorResponseModernError: ErrorResponseModernErrorSchema,
    ErrorResponseTextError: ErrorResponseTextErrorSchema,
    GetModelV1Response: GetModelV1ResponseSchema,
    GetModelV1Response0: GetModelV1Response0Schema,
    GetModelV1Response1: GetModelV1Response1Schema,
    GetModelV1ResponseOneOf1Metadata: GetModelV1ResponseOneOf1MetadataSchema,
    GetProjectBalanceV1Response: GetProjectBalanceV1ResponseSchema,
    GetProjectDistributionCredentialsV1Response: GetProjectDistributionCredentialsV1ResponseSchema,
    GetProjectDistributionCredentialsV1ResponseDistributionCredentials:
      GetProjectDistributionCredentialsV1ResponseDistributionCredentialsSchema,
    GetProjectDistributionCredentialsV1ResponseMember:
      GetProjectDistributionCredentialsV1ResponseMemberSchema,
    GetProjectKeyV1Response: GetProjectKeyV1ResponseSchema,
    GetProjectKeyV1ResponseItem: GetProjectKeyV1ResponseItemSchema,
    GetProjectKeyV1ResponseItemMember: GetProjectKeyV1ResponseItemMemberSchema,
    GetProjectKeyV1ResponseItemMemberApiKey: GetProjectKeyV1ResponseItemMemberApiKeySchema,
    GetProjectRequestV1Response: GetProjectRequestV1ResponseSchema,
    GetProjectV1Response: GetProjectV1ResponseSchema,
    GrantV1Request: GrantV1RequestSchema,
    GrantV1Response: GrantV1ResponseSchema,
    LeaveProjectV1Response: LeaveProjectV1ResponseSchema,
    ListAgentConfigurationsV1Response: ListAgentConfigurationsV1ResponseSchema,
    ListAgentVariablesV1Response: ListAgentVariablesV1ResponseSchema,
    ListBillingFieldsV1Response: ListBillingFieldsV1ResponseSchema,
    ListBillingFieldsV1ResponseDeploymentsItems: ListBillingFieldsV1ResponseDeploymentsItemsSchema,
    ListModelsV1Response: ListModelsV1ResponseSchema,
    ListModelsV1ResponseSttModels: ListModelsV1ResponseSttModelsSchema,
    ListModelsV1ResponseTtsModels: ListModelsV1ResponseTtsModelsSchema,
    ListModelsV1ResponseTtsModelsMetadata: ListModelsV1ResponseTtsModelsMetadataSchema,
    ListProjectBalancesV1Response: ListProjectBalancesV1ResponseSchema,
    ListProjectBalancesV1ResponseBalancesItems: ListProjectBalancesV1ResponseBalancesItemsSchema,
    ListProjectDistributionCredentialsV1Response:
      ListProjectDistributionCredentialsV1ResponseSchema,
    ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItems:
      ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsSchema,
    ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsDistributionCredentials:
      ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsDistributionCredentialsSchema,
    ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsMember:
      ListProjectDistributionCredentialsV1ResponseDistributionCredentialsItemsMemberSchema,
    ListProjectInvitesV1Response: ListProjectInvitesV1ResponseSchema,
    ListProjectInvitesV1ResponseInvitesItems: ListProjectInvitesV1ResponseInvitesItemsSchema,
    ListProjectKeysV1Response: ListProjectKeysV1ResponseSchema,
    ListProjectKeysV1ResponseApiKeysItems: ListProjectKeysV1ResponseApiKeysItemsSchema,
    ListProjectKeysV1ResponseApiKeysItemsApiKey: ListProjectKeysV1ResponseApiKeysItemsApiKeySchema,
    ListProjectKeysV1ResponseApiKeysItemsMember: ListProjectKeysV1ResponseApiKeysItemsMemberSchema,
    ListProjectMemberScopesV1Response: ListProjectMemberScopesV1ResponseSchema,
    ListProjectMembersV1Response: ListProjectMembersV1ResponseSchema,
    ListProjectMembersV1ResponseMembersItems: ListProjectMembersV1ResponseMembersItemsSchema,
    ListProjectPurchasesV1Response: ListProjectPurchasesV1ResponseSchema,
    ListProjectPurchasesV1ResponseOrdersItems: ListProjectPurchasesV1ResponseOrdersItemsSchema,
    ListProjectRequestsV1Response: ListProjectRequestsV1ResponseSchema,
    ListProjectsV1Response: ListProjectsV1ResponseSchema,
    ListProjectsV1ResponseProjectsItems: ListProjectsV1ResponseProjectsItemsSchema,
    ListenV1AcceptedResponse: ListenV1AcceptedResponseSchema,
    ListenV1RequestUrl: ListenV1RequestUrlSchema,
    ListenV1Response: ListenV1ResponseSchema,
    ListenV1ResponseMetadata: ListenV1ResponseMetadataSchema,
    ListenV1ResponseMetadataDiarizeInfo: ListenV1ResponseMetadataDiarizeInfoSchema,
    ListenV1ResponseMetadataIntentsInfo: ListenV1ResponseMetadataIntentsInfoSchema,
    ListenV1ResponseMetadataModelInfo: ListenV1ResponseMetadataModelInfoSchema,
    ListenV1ResponseMetadataSentimentInfo: ListenV1ResponseMetadataSentimentInfoSchema,
    ListenV1ResponseMetadataSummaryInfo: ListenV1ResponseMetadataSummaryInfoSchema,
    ListenV1ResponseMetadataTopicsInfo: ListenV1ResponseMetadataTopicsInfoSchema,
    ListenV1ResponseResults: ListenV1ResponseResultsSchema,
    ListenV1ResponseResultsChannels: ListenV1ResponseResultsChannelsSchema,
    ListenV1ResponseResultsChannelsItems: ListenV1ResponseResultsChannelsItemsSchema,
    ListenV1ResponseResultsChannelsItemsAlternativesItems:
      ListenV1ResponseResultsChannelsItemsAlternativesItemsSchema,
    ListenV1ResponseResultsChannelsItemsAlternativesItemsEntitiesItems:
      ListenV1ResponseResultsChannelsItemsAlternativesItemsEntitiesItemsSchema,
    ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphs:
      ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsSchema,
    ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsParagraphsItems:
      ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsParagraphsItemsSchema,
    ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsParagraphsItemsSentencesItems:
      ListenV1ResponseResultsChannelsItemsAlternativesItemsParagraphsParagraphsItemsSentencesItemsSchema,
    ListenV1ResponseResultsChannelsItemsAlternativesItemsSummariesItems:
      ListenV1ResponseResultsChannelsItemsAlternativesItemsSummariesItemsSchema,
    ListenV1ResponseResultsChannelsItemsAlternativesItemsTopicsItems:
      ListenV1ResponseResultsChannelsItemsAlternativesItemsTopicsItemsSchema,
    ListenV1ResponseResultsChannelsItemsAlternativesItemsWordsItems:
      ListenV1ResponseResultsChannelsItemsAlternativesItemsWordsItemsSchema,
    ListenV1ResponseResultsChannelsItemsSearchItems:
      ListenV1ResponseResultsChannelsItemsSearchItemsSchema,
    ListenV1ResponseResultsChannelsItemsSearchItemsHitsItems:
      ListenV1ResponseResultsChannelsItemsSearchItemsHitsItemsSchema,
    ListenV1ResponseResultsSummary: ListenV1ResponseResultsSummarySchema,
    ListenV1ResponseResultsUtterances: ListenV1ResponseResultsUtterancesSchema,
    ListenV1ResponseResultsUtterancesItems: ListenV1ResponseResultsUtterancesItemsSchema,
    ListenV1ResponseResultsUtterancesItemsWordsItems:
      ListenV1ResponseResultsUtterancesItemsWordsItemsSchema,
    ProjectRequestResponse: ProjectRequestResponseSchema,
    ProjectRequestResponseResponse: ProjectRequestResponseResponseSchema,
    ReadV1Request: ReadV1RequestSchema,
    ReadV1RequestText: ReadV1RequestTextSchema,
    ReadV1RequestUrl: ReadV1RequestUrlSchema,
    ReadV1Response: ReadV1ResponseSchema,
    ReadV1ResponseMetadata: ReadV1ResponseMetadataSchema,
    ReadV1ResponseMetadataMetadata: ReadV1ResponseMetadataMetadataSchema,
    ReadV1ResponseMetadataMetadataIntentsInfo: ReadV1ResponseMetadataMetadataIntentsInfoSchema,
    ReadV1ResponseMetadataMetadataSentimentInfo: ReadV1ResponseMetadataMetadataSentimentInfoSchema,
    ReadV1ResponseMetadataMetadataSummaryInfo: ReadV1ResponseMetadataMetadataSummaryInfoSchema,
    ReadV1ResponseMetadataMetadataTopicsInfo: ReadV1ResponseMetadataMetadataTopicsInfoSchema,
    ReadV1ResponseResults: ReadV1ResponseResultsSchema,
    ReadV1ResponseResultsSummary: ReadV1ResponseResultsSummarySchema,
    ReadV1ResponseResultsSummaryResults: ReadV1ResponseResultsSummaryResultsSchema,
    ReadV1ResponseResultsSummaryResultsSummary: ReadV1ResponseResultsSummaryResultsSummarySchema,
    SharedIntents: SharedIntentsSchema,
    SharedIntentsSegmentsItems: SharedIntentsSegmentsItemsSchema,
    SharedIntentsSegmentsItemsIntentsItems: SharedIntentsSegmentsItemsIntentsItemsSchema,
    SharedSentiments: SharedSentimentsSchema,
    SharedSentimentsAverage: SharedSentimentsAverageSchema,
    SharedSentimentsSegmentsItems: SharedSentimentsSegmentsItemsSchema,
    SharedTopics: SharedTopicsSchema,
    SharedTopicsSegmentsItems: SharedTopicsSegmentsItemsSchema,
    SharedTopicsSegmentsItemsTopicsItems: SharedTopicsSegmentsItemsTopicsItemsSchema,
    SpeakV1Request: SpeakV1RequestSchema,
    UpdateAgentMetadataV1Request: UpdateAgentMetadataV1RequestSchema,
    UpdateAgentVariableV1Request: UpdateAgentVariableV1RequestSchema,
    UpdateProjectMemberScopesV1Request: UpdateProjectMemberScopesV1RequestSchema,
    UpdateProjectMemberScopesV1Response: UpdateProjectMemberScopesV1ResponseSchema,
    UpdateProjectV1Request: UpdateProjectV1RequestSchema,
    UpdateProjectV1Response: UpdateProjectV1ResponseSchema,
    UsageBreakdownV1Response: UsageBreakdownV1ResponseSchema,
    UsageBreakdownV1ResponseResolution: UsageBreakdownV1ResponseResolutionSchema,
    UsageBreakdownV1ResponseResultsItems: UsageBreakdownV1ResponseResultsItemsSchema,
    UsageBreakdownV1ResponseResultsItemsGrouping:
      UsageBreakdownV1ResponseResultsItemsGroupingSchema,
    UsageFieldsV1Response: UsageFieldsV1ResponseSchema,
    UsageFieldsV1ResponseModelsItems: UsageFieldsV1ResponseModelsItemsSchema,
    UsageV1Response: UsageV1ResponseSchema,
    UsageV1ResponseResolution: UsageV1ResponseResolutionSchema,
    ListenV1MediaTranscribeResponse200: ListenV1MediaTranscribeResponse200Schema,
    SpeakV1AudioGenerateResponse200: SpeakV1AudioGenerateResponse200Schema,
  })
  .get('/v1/agent/settings/think/models', () => { throw new Error('Not implemented') }, {
    response: { 200: 'AgentThinkModelsV1Response', 400: 'ErrorResponse' },
    detail: {
      tags: ['models'],
      summary: 'List Agent Think Models',
      description: 'Retrieves the available think models that can be used for AI agent processing',
      operationId: 'models_list',
    },
  })
  .get('/v1/projects/:project_id/agents', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.configurations_listParams,
    response: { 200: 'ListAgentConfigurationsV1Response', 400: 'ErrorResponse' },
    detail: {
      tags: ['configurations'],
      summary: 'List Agent Configurations',
      description:
        'Returns all agent configurations for the specified project. Configurations are returned in their uninterpolated form—template variable placeholders appear as-is rather than with their substituted values.',
      operationId: 'configurations_list',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/v1/projects/:project_id/agents', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.configurations_createParams,
    body: 'CreateAgentConfigurationV1Request',
    response: { 200: 'CreateAgentConfigurationV1Response', 400: 'ErrorResponse' },
    detail: {
      tags: ['configurations'],
      summary: 'Create an Agent Configuration',
      description:
        'Creates a new reusable agent configuration. The `config` field must be a valid JSON string representing the `agent` block of a Settings message. The returned `agent_id` can be passed in place of the full `agent` object in future Settings messages.',
      operationId: 'configurations_create',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/v1/projects/:project_id/agents/:agent_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.configurations_getParams,
    response: { 200: 'AgentConfigurationV1', 400: 'ErrorResponse' },
    detail: {
      tags: ['configurations'],
      summary: 'Get an Agent Configuration',
      description: 'Returns the specified agent configuration in its uninterpolated form',
      operationId: 'configurations_get',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .put('/v1/projects/:project_id/agents/:agent_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.configurations_updateParams,
    body: 'UpdateAgentMetadataV1Request',
    response: { 200: 'AgentConfigurationV1', 400: 'ErrorResponse' },
    detail: {
      tags: ['configurations'],
      summary: 'Update Agent Metadata',
      description:
        'Updates the metadata associated with an agent configuration. The config itself is immutable—to change the configuration, delete the existing agent and create a new one.',
      operationId: 'configurations_update',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .delete('/v1/projects/:project_id/agents/:agent_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.configurations_deleteParams,
    response: { 200: 'DeleteAgentConfigurationV1Response', 400: 'ErrorResponse' },
    detail: {
      tags: ['configurations'],
      summary: 'Delete an Agent Configuration',
      description:
        'Deletes the specified agent configuration. Deleting an agent configuration can cause a production outage if your service references this agent UUID. Migrate all active sessions to a new configuration before deleting.',
      operationId: 'configurations_delete',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/v1/projects/:project_id/agent-variables', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.variables_listParams,
    response: { 200: 'ListAgentVariablesV1Response', 400: 'ErrorResponse' },
    detail: {
      tags: ['variables'],
      summary: 'List Agent Variables',
      description: 'Returns all template variables for the specified project',
      operationId: 'variables_list',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/v1/projects/:project_id/agent-variables', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.variables_createParams,
    body: 'CreateAgentVariableV1Request',
    response: { 200: 'AgentVariableV1', 400: 'ErrorResponse' },
    detail: {
      tags: ['variables'],
      summary: 'Create an Agent Variable',
      description:
        'Creates a new template variable. Variables follow the `DG_<VARIABLE_NAME>` naming format and can substitute any JSON value in an agent configuration.',
      operationId: 'variables_create',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/v1/projects/:project_id/agent-variables/:variable_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.variables_getParams,
    response: { 200: 'AgentVariableV1', 400: 'ErrorResponse' },
    detail: {
      tags: ['variables'],
      summary: 'Get an Agent Variable',
      description: 'Returns the specified template variable',
      operationId: 'variables_get',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .delete('/v1/projects/:project_id/agent-variables/:variable_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.variables_deleteParams,
    response: { 200: 'DeleteAgentVariableV1Response', 400: 'ErrorResponse' },
    detail: {
      tags: ['variables'],
      summary: 'Delete an Agent Variable',
      description: 'Deletes the specified template variable',
      operationId: 'variables_delete',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .patch('/v1/projects/:project_id/agent-variables/:variable_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.variables_updateParams,
    body: 'UpdateAgentVariableV1Request',
    response: { 200: 'AgentVariableV1', 400: 'ErrorResponse' },
    detail: {
      tags: ['variables'],
      summary: 'Update an Agent Variable',
      description: 'Updates the value of an existing template variable',
      operationId: 'variables_update',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/v1/listen', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.media_transcribeQuery,
    body: 'ListenV1RequestUrl',
    response: { 200: 'ListenV1MediaTranscribeResponse200', 400: 'ListenV1Response' },
    detail: {
      tags: ['media'],
      summary: 'Transcribe and analyze pre-recorded audio and video',
      description: "Transcribe audio and video using Deepgram's speech-to-text REST API",
      operationId: 'media_transcribe',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/v1/speak', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.audio_generateQuery,
    body: 'SpeakV1Request',
    response: { 200: 'SpeakV1AudioGenerateResponse200', 400: 'ErrorResponse' },
    detail: {
      tags: ['audio'],
      summary: 'Text to Speech transformation',
      description: "Convert text into natural-sounding speech using Deepgram's TTS REST API",
      operationId: 'audio_generate',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/v1/read', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.text_analyzeQuery,
    body: 'ReadV1Request',
    response: { 200: 'ReadV1Response', 400: 'ErrorResponse' },
    detail: {
      tags: ['text'],
      summary: 'Analyze text content',
      description: 'Analyze text content using Deepgrams text analysis API',
      operationId: 'text_analyze',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/v1/projects', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ListProjectsV1Response', 400: 'ErrorResponse' },
    detail: {
      tags: ['projects'],
      summary: 'List Projects',
      description: 'Retrieves basic information about the projects associated with the API key',
      operationId: 'projects_list',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/v1/projects/:project_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.projects_getParams,
    query: V1Model.projects_getQuery,
    response: { 200: 'GetProjectV1Response', 400: 'ErrorResponse' },
    detail: {
      tags: ['projects'],
      summary: 'Get a Project',
      description: 'Retrieves information about the specified project',
      operationId: 'projects_get',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .delete('/v1/projects/:project_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.projects_deleteParams,
    response: { 200: 'DeleteProjectV1Response', 400: 'ErrorResponse' },
    detail: {
      tags: ['projects'],
      summary: 'Delete a Project',
      description: 'Deletes the specified project',
      operationId: 'projects_delete',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .patch('/v1/projects/:project_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.projects_updateParams,
    body: 'UpdateProjectV1Request',
    response: { 200: 'UpdateProjectV1Response', 400: 'ErrorResponse' },
    detail: {
      tags: ['projects'],
      summary: 'Update a Project',
      description: 'Updates the name or other properties of an existing project',
      operationId: 'projects_update',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .delete('/v1/projects/:project_id/leave', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.projects_leaveParams,
    response: { 200: 'LeaveProjectV1Response', 400: 'ErrorResponse' },
    detail: {
      tags: ['projects'],
      summary: 'Leave a Project',
      description: 'Removes the authenticated account from the specific project',
      operationId: 'projects_leave',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/v1/projects/:project_id/models', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.models_list_2Params,
    query: V1Model.models_list_2Query,
    response: { 200: 'ListModelsV1Response', 400: 'ErrorResponse' },
    detail: {
      tags: ['models'],
      summary: 'List Project Models',
      description:
        'Returns metadata on all the latest models that a specific project has access to, including non-public models',
      operationId: 'models_list_2',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/v1/projects/:project_id/models/:model_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.models_getParams,
    response: { 200: 'GetModelV1Response', 400: 'ErrorResponse' },
    detail: {
      tags: ['models'],
      summary: 'Get a Project Model',
      description: 'Returns metadata for a specific model',
      operationId: 'models_get',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/v1/models', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.models_list_3Query,
    response: { 200: 'ListModelsV1Response', 400: 'ErrorResponse' },
    detail: {
      tags: ['models'],
      summary: 'List Models',
      description:
        'Returns metadata on all the latest public models. To retrieve custom models, use Get Project Models.',
      operationId: 'models_list_3',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/v1/models/:model_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.models_get_2Params,
    response: { 200: 'GetModelV1Response', 400: 'ErrorResponse' },
    detail: {
      tags: ['models'],
      summary: 'Get a specific Model',
      description: 'Returns metadata for a specific public model',
      operationId: 'models_get_2',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/v1/projects/:project_id/keys', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.keys_listParams,
    query: V1Model.keys_listQuery,
    response: { 200: 'ListProjectKeysV1Response', 400: 'ErrorResponse' },
    detail: {
      tags: ['keys'],
      summary: 'List Project Keys',
      description: 'Retrieves all API keys associated with the specified project',
      operationId: 'keys_list',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/v1/projects/:project_id/keys', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.keys_createParams,
    body: 'CreateKeyV1Request',
    response: { 200: 'CreateKeyV1Response', 400: 'ErrorResponse' },
    detail: {
      tags: ['keys'],
      summary: 'Create a Project Key',
      description: 'Creates a new API key with specified settings for the project',
      operationId: 'keys_create',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/v1/projects/:project_id/keys/:key_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.keys_getParams,
    response: { 200: 'GetProjectKeyV1Response', 400: 'ErrorResponse' },
    detail: {
      tags: ['keys'],
      summary: 'Get a Project Key',
      description: 'Retrieves information about a specified API key',
      operationId: 'keys_get',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .delete('/v1/projects/:project_id/keys/:key_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.keys_deleteParams,
    response: { 200: 'DeleteProjectKeyV1Response', 400: 'ErrorResponse' },
    detail: {
      tags: ['keys'],
      summary: 'Delete a Project Key',
      description: 'Deletes an API key for a specific project',
      operationId: 'keys_delete',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/v1/projects/:project_id/members', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.members_listParams,
    response: { 200: 'ListProjectMembersV1Response', 400: 'ErrorResponse' },
    detail: {
      tags: ['members'],
      summary: 'List Project Members',
      description: 'Retrieves a list of members for a given project',
      operationId: 'members_list',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .delete('/v1/projects/:project_id/members/:member_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.members_deleteParams,
    response: { 200: 'DeleteProjectMemberV1Response', 400: 'ErrorResponse' },
    detail: {
      tags: ['members'],
      summary: 'Delete a Project Member',
      description: 'Removes a member from the project using their unique member ID',
      operationId: 'members_delete',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/v1/projects/:project_id/members/:member_id/scopes', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.scopes_listParams,
    response: { 200: 'ListProjectMemberScopesV1Response', 400: 'ErrorResponse' },
    detail: {
      tags: ['scopes'],
      summary: 'List Project Member Scopes',
      description: 'Retrieves a list of scopes for a specific member',
      operationId: 'scopes_list',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .put('/v1/projects/:project_id/members/:member_id/scopes', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.scopes_updateParams,
    body: 'UpdateProjectMemberScopesV1Request',
    response: { 200: 'UpdateProjectMemberScopesV1Response', 400: 'ErrorResponse' },
    detail: {
      tags: ['scopes'],
      summary: 'Update Project Member Scopes',
      description: 'Updates the scopes for a specific member',
      operationId: 'scopes_update',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/v1/projects/:project_id/invites', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.invites_listParams,
    response: { 200: 'ListProjectInvitesV1Response', 400: 'ErrorResponse' },
    detail: {
      tags: ['invites'],
      summary: 'List Project Invites',
      description: 'Generates a list of invites for a specific project',
      operationId: 'invites_list',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/v1/projects/:project_id/invites', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.invites_createParams,
    body: 'CreateProjectInviteV1Request',
    response: { 200: 'CreateProjectInviteV1Response', 400: 'ErrorResponse' },
    detail: {
      tags: ['invites'],
      summary: 'Create a Project Invite',
      description: 'Generates an invite for a specific project',
      operationId: 'invites_create',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .delete('/v1/projects/:project_id/invites/:email', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.invites_deleteParams,
    response: { 200: 'DeleteProjectInviteV1Response', 400: 'ErrorResponse' },
    detail: {
      tags: ['invites'],
      summary: 'Delete a Project Invite',
      description: 'Deletes an invite for a specific project',
      operationId: 'invites_delete',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/v1/projects/:project_id/requests', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.requests_listParams,
    query: V1Model.requests_listQuery,
    response: { 200: 'ListProjectRequestsV1Response', 400: 'ErrorResponse' },
    detail: {
      tags: ['requests'],
      summary: 'List Project Requests',
      description: 'Generates a list of requests for a specific project',
      operationId: 'requests_list',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/v1/projects/:project_id/requests/:request_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.requests_getParams,
    response: { 200: 'GetProjectRequestV1Response', 400: 'ErrorResponse' },
    detail: {
      tags: ['requests'],
      summary: 'Get a Project Request',
      description: 'Retrieves a specific request for a specific project',
      operationId: 'requests_get',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/v1/projects/:project_id/usage', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.usage_getParams,
    query: V1Model.usage_getQuery,
    response: { 200: 'UsageV1Response', 400: 'ErrorResponse' },
    detail: {
      tags: ['usage'],
      summary: 'Get Project Usage',
      description:
        'Retrieves the usage for a specific project. Use Get Project Usage Breakdown for a more comprehensive usage summary.',
      operationId: 'usage_get',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/v1/projects/:project_id/usage/fields', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.fields_listParams,
    query: V1Model.fields_listQuery,
    response: { 200: 'UsageFieldsV1Response', 400: 'ErrorResponse' },
    detail: {
      tags: ['fields'],
      summary: 'List Project Usage Fields',
      description:
        'Lists the features, models, tags, languages, and processing method used for requests in the specified project',
      operationId: 'fields_list',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/v1/projects/:project_id/usage/breakdown', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.breakdown_getParams,
    query: V1Model.breakdown_getQuery,
    response: { 200: 'UsageBreakdownV1Response', 400: 'ErrorResponse' },
    detail: {
      tags: ['breakdown'],
      summary: 'Get Project Usage Breakdown',
      description:
        'Retrieves the usage breakdown for a specific project, with various filter options by API feature or by groupings. Setting a feature (e.g. diarize) to true includes requests that used that feature, while false excludes requests that used it. Multiple true filters are combined with OR logic, while false filters use AND logic.',
      operationId: 'breakdown_get',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/v1/projects/:project_id/balances', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.balances_listParams,
    response: { 200: 'ListProjectBalancesV1Response', 400: 'ErrorResponse' },
    detail: {
      tags: ['balances'],
      summary: 'Get Project Balances',
      description: 'Generates a list of outstanding balances for the specified project',
      operationId: 'balances_list',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/v1/projects/:project_id/balances/:balance_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.balances_getParams,
    response: { 200: 'GetProjectBalanceV1Response', 400: 'ErrorResponse' },
    detail: {
      tags: ['balances'],
      summary: 'Get a Project Balance',
      description: 'Retrieves details about the specified balance',
      operationId: 'balances_get',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/v1/projects/:project_id/billing/breakdown', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.breakdown_listParams,
    query: V1Model.breakdown_listQuery,
    response: { 200: 'BillingBreakdownV1Response', 400: 'ErrorResponse' },
    detail: {
      tags: ['breakdown'],
      summary: 'Get Project Billing Breakdown',
      description:
        'Retrieves the billing summary for a specific project, with various filter options or by grouping options.',
      operationId: 'breakdown_list',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/v1/projects/:project_id/billing/fields', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.fields_list_2Params,
    query: V1Model.fields_list_2Query,
    response: { 200: 'ListBillingFieldsV1Response', 400: 'ErrorResponse' },
    detail: {
      tags: ['fields'],
      summary: 'List Project Billing Fields',
      description:
        'Lists the accessors, deployment types, tags, and line items used for billing data in the specified time period. Use this endpoint if you want to filter your results from the Billing Breakdown endpoint and want to know what filters are available.',
      operationId: 'fields_list_2',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/v1/projects/:project_id/purchases', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.purchases_listParams,
    query: V1Model.purchases_listQuery,
    response: { 200: 'ListProjectPurchasesV1Response', 400: 'ErrorResponse' },
    detail: {
      tags: ['purchases'],
      summary: 'List Project Purchases',
      description: 'Returns the original purchased amount on an order transaction',
      operationId: 'purchases_list',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/v1/projects/:project_id/self-hosted/distribution/credentials', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.distributionCredentials_listParams,
    response: { 200: 'ListProjectDistributionCredentialsV1Response', 400: 'ErrorResponse' },
    detail: {
      tags: ['distributionCredentials'],
      summary: 'List Project Self-Hosted Distribution Credentials',
      description: 'Lists sets of distribution credentials for the specified project',
      operationId: 'distributionCredentials_list',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post(
    '/v1/projects/:project_id/self-hosted/distribution/credentials',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.distributionCredentials_createParams,
      query: V1Model.distributionCredentials_createQuery,
      body: 'CreateProjectDistributionCredentialsV1Request',
      response: { 200: 'CreateProjectDistributionCredentialsV1Response', 400: 'ErrorResponse' },
      detail: {
        tags: ['distributionCredentials'],
        summary: 'Create a Project Self-Hosted Distribution Credential',
        description: 'Creates a set of distribution credentials for the specified project',
        operationId: 'distributionCredentials_create',
        security: [{ ApiKeyAuth: [] }],
      },
    },
  )
  .get(
    '/v1/projects/:project_id/self-hosted/distribution/credentials/:distribution_credentials_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.distributionCredentials_getParams,
      response: { 200: 'GetProjectDistributionCredentialsV1Response', 400: 'ErrorResponse' },
      detail: {
        tags: ['distributionCredentials'],
        summary: 'Get a Project Self-Hosted Distribution Credential',
        description: 'Returns a set of distribution credentials for the specified project',
        operationId: 'distributionCredentials_get',
        security: [{ ApiKeyAuth: [] }],
      },
    },
  )
  .delete(
    '/v1/projects/:project_id/self-hosted/distribution/credentials/:distribution_credentials_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.distributionCredentials_deleteParams,
      response: { 200: 'GetProjectDistributionCredentialsV1Response', 400: 'ErrorResponse' },
      detail: {
        tags: ['distributionCredentials'],
        summary: 'Delete a Project Self-Hosted Distribution Credential',
        description: 'Deletes a set of distribution credentials for the specified project',
        operationId: 'distributionCredentials_delete',
        security: [{ ApiKeyAuth: [] }],
      },
    },
  )
  .post('/v1/auth/grant', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GrantV1Request',
    response: { 200: 'GrantV1Response', 400: 'ErrorResponse' },
    detail: {
      tags: ['tokens'],
      summary: 'Token-based Authentication',
      description:
        'Generates a temporary JSON Web Token (JWT) with a 30-second (by default) TTL and usage::write permission for core voice APIs, requiring an API key with Member or higher authorization. Tokens created with this endpoint will not work with the Manage APIs.',
      operationId: 'tokens_grant',
      security: [{ ApiKeyAuth: [] }],
    },
  })
