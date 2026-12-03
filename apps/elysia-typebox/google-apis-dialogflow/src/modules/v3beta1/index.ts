import { Elysia } from 'elysia'
import {
  GoogleCloudDialogflowCxV3beta1AdvancedSettingsSchema,
  GoogleCloudDialogflowCxV3beta1AdvancedSettingsLoggingSettingsSchema,
  GoogleCloudDialogflowCxV3beta1AgentSchema,
  GoogleCloudDialogflowCxV3beta1AudioInputSchema,
  GoogleCloudDialogflowCxV3beta1BatchDeleteTestCasesRequestSchema,
  GoogleCloudDialogflowCxV3beta1BatchRunTestCasesRequestSchema,
  GoogleCloudDialogflowCxV3beta1CalculateCoverageResponseSchema,
  GoogleCloudDialogflowCxV3beta1ChangelogSchema,
  GoogleCloudDialogflowCxV3beta1ContinuousTestResultSchema,
  GoogleCloudDialogflowCxV3beta1ConversationTurnSchema,
  GoogleCloudDialogflowCxV3beta1ConversationTurnUserInputSchema,
  GoogleCloudDialogflowCxV3beta1ConversationTurnVirtualAgentOutputSchema,
  GoogleCloudDialogflowCxV3beta1DeploymentSchema,
  GoogleCloudDialogflowCxV3beta1DeploymentResultSchema,
  GoogleCloudDialogflowCxV3beta1DtmfInputSchema,
  GoogleCloudDialogflowCxV3beta1EntityTypeEntitySchema,
  GoogleCloudDialogflowCxV3beta1EnvironmentSchema,
  GoogleCloudDialogflowCxV3beta1EnvironmentTestCasesConfigSchema,
  GoogleCloudDialogflowCxV3beta1EnvironmentVersionConfigSchema,
  GoogleCloudDialogflowCxV3beta1EnvironmentWebhookConfigSchema,
  GoogleCloudDialogflowCxV3beta1EventHandlerSchema,
  GoogleCloudDialogflowCxV3beta1EventInputSchema,
  GoogleCloudDialogflowCxV3beta1ExperimentSchema,
  GoogleCloudDialogflowCxV3beta1ExperimentDefinitionSchema,
  GoogleCloudDialogflowCxV3beta1ExperimentResultSchema,
  GoogleCloudDialogflowCxV3beta1ExperimentResultConfidenceIntervalSchema,
  GoogleCloudDialogflowCxV3beta1ExperimentResultMetricSchema,
  GoogleCloudDialogflowCxV3beta1ExperimentResultVersionMetricsSchema,
  GoogleCloudDialogflowCxV3beta1ExportTestCasesRequestSchema,
  GoogleCloudDialogflowCxV3beta1FlowSchema,
  GoogleCloudDialogflowCxV3beta1FormSchema,
  GoogleCloudDialogflowCxV3beta1FormParameterSchema,
  GoogleCloudDialogflowCxV3beta1FormParameterFillBehaviorSchema,
  GoogleCloudDialogflowCxV3beta1FulfillmentSchema,
  GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesSchema,
  GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseSchema,
  GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseCaseContentSchema,
  GoogleCloudDialogflowCxV3beta1FulfillmentSetParameterActionSchema,
  GoogleCloudDialogflowCxV3beta1GcsDestinationSchema,
  GoogleCloudDialogflowCxV3beta1ImportFlowRequestSchema,
  GoogleCloudDialogflowCxV3beta1ImportTestCasesRequestSchema,
  GoogleCloudDialogflowCxV3beta1InputAudioConfigSchema,
  GoogleCloudDialogflowCxV3beta1IntentSchema,
  GoogleCloudDialogflowCxV3beta1IntentCoverageSchema,
  GoogleCloudDialogflowCxV3beta1IntentCoverageIntentSchema,
  GoogleCloudDialogflowCxV3beta1IntentInputSchema,
  GoogleCloudDialogflowCxV3beta1IntentParameterSchema,
  GoogleCloudDialogflowCxV3beta1IntentTrainingPhraseSchema,
  GoogleCloudDialogflowCxV3beta1IntentTrainingPhrasePartSchema,
  GoogleCloudDialogflowCxV3beta1ListAgentsResponseSchema,
  GoogleCloudDialogflowCxV3beta1ListChangelogsResponseSchema,
  GoogleCloudDialogflowCxV3beta1ListContinuousTestResultsResponseSchema,
  GoogleCloudDialogflowCxV3beta1ListDeploymentsResponseSchema,
  GoogleCloudDialogflowCxV3beta1ListEnvironmentsResponseSchema,
  GoogleCloudDialogflowCxV3beta1ListExperimentsResponseSchema,
  GoogleCloudDialogflowCxV3beta1ListFlowsResponseSchema,
  GoogleCloudDialogflowCxV3beta1ListIntentsResponseSchema,
  GoogleCloudDialogflowCxV3beta1ListPagesResponseSchema,
  GoogleCloudDialogflowCxV3beta1ListSecuritySettingsResponseSchema,
  GoogleCloudDialogflowCxV3beta1ListSessionEntityTypesResponseSchema,
  GoogleCloudDialogflowCxV3beta1ListTestCaseResultsResponseSchema,
  GoogleCloudDialogflowCxV3beta1ListTestCasesResponseSchema,
  GoogleCloudDialogflowCxV3beta1ListTransitionRouteGroupsResponseSchema,
  GoogleCloudDialogflowCxV3beta1ListVersionsResponseSchema,
  GoogleCloudDialogflowCxV3beta1ListWebhooksResponseSchema,
  GoogleCloudDialogflowCxV3beta1NluSettingsSchema,
  GoogleCloudDialogflowCxV3beta1PageSchema,
  GoogleCloudDialogflowCxV3beta1QueryInputSchema,
  GoogleCloudDialogflowCxV3beta1ResponseMessageSchema,
  GoogleCloudDialogflowCxV3beta1ResponseMessageConversationSuccessSchema,
  GoogleCloudDialogflowCxV3beta1ResponseMessageEndInteractionSchema,
  GoogleCloudDialogflowCxV3beta1ResponseMessageLiveAgentHandoffSchema,
  GoogleCloudDialogflowCxV3beta1ResponseMessageMixedAudioSchema,
  GoogleCloudDialogflowCxV3beta1ResponseMessageMixedAudioSegmentSchema,
  GoogleCloudDialogflowCxV3beta1ResponseMessageOutputAudioTextSchema,
  GoogleCloudDialogflowCxV3beta1ResponseMessagePlayAudioSchema,
  GoogleCloudDialogflowCxV3beta1ResponseMessageTelephonyTransferCallSchema,
  GoogleCloudDialogflowCxV3beta1ResponseMessageTextSchema,
  GoogleCloudDialogflowCxV3beta1RolloutConfigSchema,
  GoogleCloudDialogflowCxV3beta1RolloutConfigRolloutStepSchema,
  GoogleCloudDialogflowCxV3beta1RolloutStateSchema,
  GoogleCloudDialogflowCxV3beta1SecuritySettingsSchema,
  GoogleCloudDialogflowCxV3beta1SecuritySettingsAudioExportSettingsSchema,
  GoogleCloudDialogflowCxV3beta1SecuritySettingsInsightsExportSettingsSchema,
  GoogleCloudDialogflowCxV3beta1SessionEntityTypeSchema,
  GoogleCloudDialogflowCxV3beta1SpeechToTextSettingsSchema,
  GoogleCloudDialogflowCxV3beta1SynthesizeSpeechConfigSchema,
  GoogleCloudDialogflowCxV3beta1TestCaseSchema,
  GoogleCloudDialogflowCxV3beta1TestCaseResultSchema,
  GoogleCloudDialogflowCxV3beta1TestConfigSchema,
  GoogleCloudDialogflowCxV3beta1TestRunDifferenceSchema,
  GoogleCloudDialogflowCxV3beta1TextInputSchema,
  GoogleCloudDialogflowCxV3beta1TextToSpeechSettingsSchema,
  GoogleCloudDialogflowCxV3beta1TransitionCoverageSchema,
  GoogleCloudDialogflowCxV3beta1TransitionCoverageTransitionSchema,
  GoogleCloudDialogflowCxV3beta1TransitionCoverageTransitionNodeSchema,
  GoogleCloudDialogflowCxV3beta1TransitionRouteSchema,
  GoogleCloudDialogflowCxV3beta1TransitionRouteGroupSchema,
  GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageSchema,
  GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageCoverageSchema,
  GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageCoverageTransitionSchema,
  GoogleCloudDialogflowCxV3beta1VariantsHistorySchema,
  GoogleCloudDialogflowCxV3beta1VersionSchema,
  GoogleCloudDialogflowCxV3beta1VersionVariantsSchema,
  GoogleCloudDialogflowCxV3beta1VersionVariantsVariantSchema,
  GoogleCloudDialogflowCxV3beta1VoiceSelectionParamsSchema,
  GoogleCloudDialogflowCxV3beta1WebhookSchema,
  GoogleCloudDialogflowCxV3beta1WebhookGenericWebServiceSchema,
  GoogleCloudDialogflowCxV3beta1WebhookServiceDirectoryConfigSchema,
  GoogleCloudLocationListLocationsResponseSchema,
  GoogleCloudLocationLocationSchema,
  GoogleLongrunningListOperationsResponseSchema,
  GoogleLongrunningOperationSchema,
  GoogleProtobufEmptySchema,
  GoogleRpcStatusSchema,
} from '../../components/schemas'
import { V3beta1Model } from './model'

export const v3beta1 = new Elysia()
  .model({
    GoogleCloudDialogflowCxV3beta1AdvancedSettings:
      GoogleCloudDialogflowCxV3beta1AdvancedSettingsSchema,
    GoogleCloudDialogflowCxV3beta1AdvancedSettingsLoggingSettings:
      GoogleCloudDialogflowCxV3beta1AdvancedSettingsLoggingSettingsSchema,
    GoogleCloudDialogflowCxV3beta1Agent: GoogleCloudDialogflowCxV3beta1AgentSchema,
    GoogleCloudDialogflowCxV3beta1AudioInput: GoogleCloudDialogflowCxV3beta1AudioInputSchema,
    GoogleCloudDialogflowCxV3beta1BatchDeleteTestCasesRequest:
      GoogleCloudDialogflowCxV3beta1BatchDeleteTestCasesRequestSchema,
    GoogleCloudDialogflowCxV3beta1BatchRunTestCasesRequest:
      GoogleCloudDialogflowCxV3beta1BatchRunTestCasesRequestSchema,
    GoogleCloudDialogflowCxV3beta1CalculateCoverageResponse:
      GoogleCloudDialogflowCxV3beta1CalculateCoverageResponseSchema,
    GoogleCloudDialogflowCxV3beta1Changelog: GoogleCloudDialogflowCxV3beta1ChangelogSchema,
    GoogleCloudDialogflowCxV3beta1ContinuousTestResult:
      GoogleCloudDialogflowCxV3beta1ContinuousTestResultSchema,
    GoogleCloudDialogflowCxV3beta1ConversationTurn:
      GoogleCloudDialogflowCxV3beta1ConversationTurnSchema,
    GoogleCloudDialogflowCxV3beta1ConversationTurnUserInput:
      GoogleCloudDialogflowCxV3beta1ConversationTurnUserInputSchema,
    GoogleCloudDialogflowCxV3beta1ConversationTurnVirtualAgentOutput:
      GoogleCloudDialogflowCxV3beta1ConversationTurnVirtualAgentOutputSchema,
    GoogleCloudDialogflowCxV3beta1Deployment: GoogleCloudDialogflowCxV3beta1DeploymentSchema,
    GoogleCloudDialogflowCxV3beta1DeploymentResult:
      GoogleCloudDialogflowCxV3beta1DeploymentResultSchema,
    GoogleCloudDialogflowCxV3beta1DtmfInput: GoogleCloudDialogflowCxV3beta1DtmfInputSchema,
    GoogleCloudDialogflowCxV3beta1EntityTypeEntity:
      GoogleCloudDialogflowCxV3beta1EntityTypeEntitySchema,
    GoogleCloudDialogflowCxV3beta1Environment: GoogleCloudDialogflowCxV3beta1EnvironmentSchema,
    GoogleCloudDialogflowCxV3beta1EnvironmentTestCasesConfig:
      GoogleCloudDialogflowCxV3beta1EnvironmentTestCasesConfigSchema,
    GoogleCloudDialogflowCxV3beta1EnvironmentVersionConfig:
      GoogleCloudDialogflowCxV3beta1EnvironmentVersionConfigSchema,
    GoogleCloudDialogflowCxV3beta1EnvironmentWebhookConfig:
      GoogleCloudDialogflowCxV3beta1EnvironmentWebhookConfigSchema,
    GoogleCloudDialogflowCxV3beta1EventHandler: GoogleCloudDialogflowCxV3beta1EventHandlerSchema,
    GoogleCloudDialogflowCxV3beta1EventInput: GoogleCloudDialogflowCxV3beta1EventInputSchema,
    GoogleCloudDialogflowCxV3beta1Experiment: GoogleCloudDialogflowCxV3beta1ExperimentSchema,
    GoogleCloudDialogflowCxV3beta1ExperimentDefinition:
      GoogleCloudDialogflowCxV3beta1ExperimentDefinitionSchema,
    GoogleCloudDialogflowCxV3beta1ExperimentResult:
      GoogleCloudDialogflowCxV3beta1ExperimentResultSchema,
    GoogleCloudDialogflowCxV3beta1ExperimentResultConfidenceInterval:
      GoogleCloudDialogflowCxV3beta1ExperimentResultConfidenceIntervalSchema,
    GoogleCloudDialogflowCxV3beta1ExperimentResultMetric:
      GoogleCloudDialogflowCxV3beta1ExperimentResultMetricSchema,
    GoogleCloudDialogflowCxV3beta1ExperimentResultVersionMetrics:
      GoogleCloudDialogflowCxV3beta1ExperimentResultVersionMetricsSchema,
    GoogleCloudDialogflowCxV3beta1ExportTestCasesRequest:
      GoogleCloudDialogflowCxV3beta1ExportTestCasesRequestSchema,
    GoogleCloudDialogflowCxV3beta1Flow: GoogleCloudDialogflowCxV3beta1FlowSchema,
    GoogleCloudDialogflowCxV3beta1Form: GoogleCloudDialogflowCxV3beta1FormSchema,
    GoogleCloudDialogflowCxV3beta1FormParameter: GoogleCloudDialogflowCxV3beta1FormParameterSchema,
    GoogleCloudDialogflowCxV3beta1FormParameterFillBehavior:
      GoogleCloudDialogflowCxV3beta1FormParameterFillBehaviorSchema,
    GoogleCloudDialogflowCxV3beta1Fulfillment: GoogleCloudDialogflowCxV3beta1FulfillmentSchema,
    GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCases:
      GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesSchema,
    GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCase:
      GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseSchema,
    GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseCaseContent:
      GoogleCloudDialogflowCxV3beta1FulfillmentConditionalCasesCaseCaseContentSchema,
    GoogleCloudDialogflowCxV3beta1FulfillmentSetParameterAction:
      GoogleCloudDialogflowCxV3beta1FulfillmentSetParameterActionSchema,
    GoogleCloudDialogflowCxV3beta1GcsDestination:
      GoogleCloudDialogflowCxV3beta1GcsDestinationSchema,
    GoogleCloudDialogflowCxV3beta1ImportFlowRequest:
      GoogleCloudDialogflowCxV3beta1ImportFlowRequestSchema,
    GoogleCloudDialogflowCxV3beta1ImportTestCasesRequest:
      GoogleCloudDialogflowCxV3beta1ImportTestCasesRequestSchema,
    GoogleCloudDialogflowCxV3beta1InputAudioConfig:
      GoogleCloudDialogflowCxV3beta1InputAudioConfigSchema,
    GoogleCloudDialogflowCxV3beta1Intent: GoogleCloudDialogflowCxV3beta1IntentSchema,
    GoogleCloudDialogflowCxV3beta1IntentCoverage:
      GoogleCloudDialogflowCxV3beta1IntentCoverageSchema,
    GoogleCloudDialogflowCxV3beta1IntentCoverageIntent:
      GoogleCloudDialogflowCxV3beta1IntentCoverageIntentSchema,
    GoogleCloudDialogflowCxV3beta1IntentInput: GoogleCloudDialogflowCxV3beta1IntentInputSchema,
    GoogleCloudDialogflowCxV3beta1IntentParameter:
      GoogleCloudDialogflowCxV3beta1IntentParameterSchema,
    GoogleCloudDialogflowCxV3beta1IntentTrainingPhrase:
      GoogleCloudDialogflowCxV3beta1IntentTrainingPhraseSchema,
    GoogleCloudDialogflowCxV3beta1IntentTrainingPhrasePart:
      GoogleCloudDialogflowCxV3beta1IntentTrainingPhrasePartSchema,
    GoogleCloudDialogflowCxV3beta1ListAgentsResponse:
      GoogleCloudDialogflowCxV3beta1ListAgentsResponseSchema,
    GoogleCloudDialogflowCxV3beta1ListChangelogsResponse:
      GoogleCloudDialogflowCxV3beta1ListChangelogsResponseSchema,
    GoogleCloudDialogflowCxV3beta1ListContinuousTestResultsResponse:
      GoogleCloudDialogflowCxV3beta1ListContinuousTestResultsResponseSchema,
    GoogleCloudDialogflowCxV3beta1ListDeploymentsResponse:
      GoogleCloudDialogflowCxV3beta1ListDeploymentsResponseSchema,
    GoogleCloudDialogflowCxV3beta1ListEnvironmentsResponse:
      GoogleCloudDialogflowCxV3beta1ListEnvironmentsResponseSchema,
    GoogleCloudDialogflowCxV3beta1ListExperimentsResponse:
      GoogleCloudDialogflowCxV3beta1ListExperimentsResponseSchema,
    GoogleCloudDialogflowCxV3beta1ListFlowsResponse:
      GoogleCloudDialogflowCxV3beta1ListFlowsResponseSchema,
    GoogleCloudDialogflowCxV3beta1ListIntentsResponse:
      GoogleCloudDialogflowCxV3beta1ListIntentsResponseSchema,
    GoogleCloudDialogflowCxV3beta1ListPagesResponse:
      GoogleCloudDialogflowCxV3beta1ListPagesResponseSchema,
    GoogleCloudDialogflowCxV3beta1ListSecuritySettingsResponse:
      GoogleCloudDialogflowCxV3beta1ListSecuritySettingsResponseSchema,
    GoogleCloudDialogflowCxV3beta1ListSessionEntityTypesResponse:
      GoogleCloudDialogflowCxV3beta1ListSessionEntityTypesResponseSchema,
    GoogleCloudDialogflowCxV3beta1ListTestCaseResultsResponse:
      GoogleCloudDialogflowCxV3beta1ListTestCaseResultsResponseSchema,
    GoogleCloudDialogflowCxV3beta1ListTestCasesResponse:
      GoogleCloudDialogflowCxV3beta1ListTestCasesResponseSchema,
    GoogleCloudDialogflowCxV3beta1ListTransitionRouteGroupsResponse:
      GoogleCloudDialogflowCxV3beta1ListTransitionRouteGroupsResponseSchema,
    GoogleCloudDialogflowCxV3beta1ListVersionsResponse:
      GoogleCloudDialogflowCxV3beta1ListVersionsResponseSchema,
    GoogleCloudDialogflowCxV3beta1ListWebhooksResponse:
      GoogleCloudDialogflowCxV3beta1ListWebhooksResponseSchema,
    GoogleCloudDialogflowCxV3beta1NluSettings: GoogleCloudDialogflowCxV3beta1NluSettingsSchema,
    GoogleCloudDialogflowCxV3beta1Page: GoogleCloudDialogflowCxV3beta1PageSchema,
    GoogleCloudDialogflowCxV3beta1QueryInput: GoogleCloudDialogflowCxV3beta1QueryInputSchema,
    GoogleCloudDialogflowCxV3beta1ResponseMessage:
      GoogleCloudDialogflowCxV3beta1ResponseMessageSchema,
    GoogleCloudDialogflowCxV3beta1ResponseMessageConversationSuccess:
      GoogleCloudDialogflowCxV3beta1ResponseMessageConversationSuccessSchema,
    GoogleCloudDialogflowCxV3beta1ResponseMessageEndInteraction:
      GoogleCloudDialogflowCxV3beta1ResponseMessageEndInteractionSchema,
    GoogleCloudDialogflowCxV3beta1ResponseMessageLiveAgentHandoff:
      GoogleCloudDialogflowCxV3beta1ResponseMessageLiveAgentHandoffSchema,
    GoogleCloudDialogflowCxV3beta1ResponseMessageMixedAudio:
      GoogleCloudDialogflowCxV3beta1ResponseMessageMixedAudioSchema,
    GoogleCloudDialogflowCxV3beta1ResponseMessageMixedAudioSegment:
      GoogleCloudDialogflowCxV3beta1ResponseMessageMixedAudioSegmentSchema,
    GoogleCloudDialogflowCxV3beta1ResponseMessageOutputAudioText:
      GoogleCloudDialogflowCxV3beta1ResponseMessageOutputAudioTextSchema,
    GoogleCloudDialogflowCxV3beta1ResponseMessagePlayAudio:
      GoogleCloudDialogflowCxV3beta1ResponseMessagePlayAudioSchema,
    GoogleCloudDialogflowCxV3beta1ResponseMessageTelephonyTransferCall:
      GoogleCloudDialogflowCxV3beta1ResponseMessageTelephonyTransferCallSchema,
    GoogleCloudDialogflowCxV3beta1ResponseMessageText:
      GoogleCloudDialogflowCxV3beta1ResponseMessageTextSchema,
    GoogleCloudDialogflowCxV3beta1RolloutConfig: GoogleCloudDialogflowCxV3beta1RolloutConfigSchema,
    GoogleCloudDialogflowCxV3beta1RolloutConfigRolloutStep:
      GoogleCloudDialogflowCxV3beta1RolloutConfigRolloutStepSchema,
    GoogleCloudDialogflowCxV3beta1RolloutState: GoogleCloudDialogflowCxV3beta1RolloutStateSchema,
    GoogleCloudDialogflowCxV3beta1SecuritySettings:
      GoogleCloudDialogflowCxV3beta1SecuritySettingsSchema,
    GoogleCloudDialogflowCxV3beta1SecuritySettingsAudioExportSettings:
      GoogleCloudDialogflowCxV3beta1SecuritySettingsAudioExportSettingsSchema,
    GoogleCloudDialogflowCxV3beta1SecuritySettingsInsightsExportSettings:
      GoogleCloudDialogflowCxV3beta1SecuritySettingsInsightsExportSettingsSchema,
    GoogleCloudDialogflowCxV3beta1SessionEntityType:
      GoogleCloudDialogflowCxV3beta1SessionEntityTypeSchema,
    GoogleCloudDialogflowCxV3beta1SpeechToTextSettings:
      GoogleCloudDialogflowCxV3beta1SpeechToTextSettingsSchema,
    GoogleCloudDialogflowCxV3beta1SynthesizeSpeechConfig:
      GoogleCloudDialogflowCxV3beta1SynthesizeSpeechConfigSchema,
    GoogleCloudDialogflowCxV3beta1TestCase: GoogleCloudDialogflowCxV3beta1TestCaseSchema,
    GoogleCloudDialogflowCxV3beta1TestCaseResult:
      GoogleCloudDialogflowCxV3beta1TestCaseResultSchema,
    GoogleCloudDialogflowCxV3beta1TestConfig: GoogleCloudDialogflowCxV3beta1TestConfigSchema,
    GoogleCloudDialogflowCxV3beta1TestRunDifference:
      GoogleCloudDialogflowCxV3beta1TestRunDifferenceSchema,
    GoogleCloudDialogflowCxV3beta1TextInput: GoogleCloudDialogflowCxV3beta1TextInputSchema,
    GoogleCloudDialogflowCxV3beta1TextToSpeechSettings:
      GoogleCloudDialogflowCxV3beta1TextToSpeechSettingsSchema,
    GoogleCloudDialogflowCxV3beta1TransitionCoverage:
      GoogleCloudDialogflowCxV3beta1TransitionCoverageSchema,
    GoogleCloudDialogflowCxV3beta1TransitionCoverageTransition:
      GoogleCloudDialogflowCxV3beta1TransitionCoverageTransitionSchema,
    GoogleCloudDialogflowCxV3beta1TransitionCoverageTransitionNode:
      GoogleCloudDialogflowCxV3beta1TransitionCoverageTransitionNodeSchema,
    GoogleCloudDialogflowCxV3beta1TransitionRoute:
      GoogleCloudDialogflowCxV3beta1TransitionRouteSchema,
    GoogleCloudDialogflowCxV3beta1TransitionRouteGroup:
      GoogleCloudDialogflowCxV3beta1TransitionRouteGroupSchema,
    GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverage:
      GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageSchema,
    GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageCoverage:
      GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageCoverageSchema,
    GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageCoverageTransition:
      GoogleCloudDialogflowCxV3beta1TransitionRouteGroupCoverageCoverageTransitionSchema,
    GoogleCloudDialogflowCxV3beta1VariantsHistory:
      GoogleCloudDialogflowCxV3beta1VariantsHistorySchema,
    GoogleCloudDialogflowCxV3beta1Version: GoogleCloudDialogflowCxV3beta1VersionSchema,
    GoogleCloudDialogflowCxV3beta1VersionVariants:
      GoogleCloudDialogflowCxV3beta1VersionVariantsSchema,
    GoogleCloudDialogflowCxV3beta1VersionVariantsVariant:
      GoogleCloudDialogflowCxV3beta1VersionVariantsVariantSchema,
    GoogleCloudDialogflowCxV3beta1VoiceSelectionParams:
      GoogleCloudDialogflowCxV3beta1VoiceSelectionParamsSchema,
    GoogleCloudDialogflowCxV3beta1Webhook: GoogleCloudDialogflowCxV3beta1WebhookSchema,
    GoogleCloudDialogflowCxV3beta1WebhookGenericWebService:
      GoogleCloudDialogflowCxV3beta1WebhookGenericWebServiceSchema,
    GoogleCloudDialogflowCxV3beta1WebhookServiceDirectoryConfig:
      GoogleCloudDialogflowCxV3beta1WebhookServiceDirectoryConfigSchema,
    GoogleCloudLocationListLocationsResponse: GoogleCloudLocationListLocationsResponseSchema,
    GoogleCloudLocationLocation: GoogleCloudLocationLocationSchema,
    GoogleLongrunningListOperationsResponse: GoogleLongrunningListOperationsResponseSchema,
    GoogleLongrunningOperation: GoogleLongrunningOperationSchema,
    GoogleProtobufEmpty: GoogleProtobufEmptySchema,
    GoogleRpcStatus: GoogleRpcStatusSchema,
  })
  .get('/v3beta1/:parent/testCases:calculateCoverage', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3beta1Model.dialogflowProjectsLocationsAgentsTestCasesCalculateCoverageParams,
    query: V3beta1Model.dialogflowProjectsLocationsAgentsTestCasesCalculateCoverageQuery,
    response: { 200: 'GoogleCloudDialogflowCxV3beta1CalculateCoverageResponse' },
    detail: {
      tags: ['projects'],
      description: 'Calculates the test coverage for an agent.',
      operationId: 'dialogflow.projects.locations.agents.testCases.calculateCoverage',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/dialogflow'],
          Oauth2c: ['https://www.googleapis.com/auth/dialogflow'],
        },
      ],
    },
  })
  .get('/v3beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3beta1Model.dialogflowProjectsOperationsGetParams,
    query: V3beta1Model.dialogflowProjectsOperationsGetQuery,
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description:
        'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.',
      operationId: 'dialogflow.projects.operations.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/dialogflow'],
          Oauth2c: ['https://www.googleapis.com/auth/dialogflow'],
        },
      ],
    },
  })
  .delete('/v3beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3beta1Model.dialogflowProjectsLocationsSecuritySettingsDeleteParams,
    query: V3beta1Model.dialogflowProjectsLocationsSecuritySettingsDeleteQuery,
    response: { 200: 'GoogleProtobufEmpty' },
    detail: {
      tags: ['projects'],
      description: 'Deletes the specified SecuritySettings.',
      operationId: 'dialogflow.projects.locations.securitySettings.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/dialogflow'],
          Oauth2c: ['https://www.googleapis.com/auth/dialogflow'],
        },
      ],
    },
  })
  .patch('/v3beta1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V3beta1Model.dialogflowProjectsLocationsSecuritySettingsPatchParams,
    query: V3beta1Model.dialogflowProjectsLocationsSecuritySettingsPatchQuery,
    body: 'GoogleCloudDialogflowCxV3beta1SecuritySettings',
    response: { 200: 'GoogleCloudDialogflowCxV3beta1SecuritySettings' },
    detail: {
      tags: ['projects'],
      description: 'Updates the specified SecuritySettings.',
      operationId: 'dialogflow.projects.locations.securitySettings.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/dialogflow'],
          Oauth2c: ['https://www.googleapis.com/auth/dialogflow'],
        },
      ],
    },
  })
  .get('/v3beta1/:parent/locations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3beta1Model.dialogflowProjectsLocationsListParams,
    query: V3beta1Model.dialogflowProjectsLocationsListQuery,
    response: { 200: 'GoogleCloudLocationListLocationsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists information about the supported locations for this service.',
      operationId: 'dialogflow.projects.locations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/dialogflow'],
          Oauth2c: ['https://www.googleapis.com/auth/dialogflow'],
        },
      ],
    },
  })
  .get('/v3beta1/:parent/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3beta1Model.dialogflowProjectsOperationsListParams,
    query: V3beta1Model.dialogflowProjectsOperationsListQuery,
    response: { 200: 'GoogleLongrunningListOperationsResponse' },
    detail: {
      tags: ['projects'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      operationId: 'dialogflow.projects.operations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/dialogflow'],
          Oauth2c: ['https://www.googleapis.com/auth/dialogflow'],
        },
      ],
    },
  })
  .get('/v3beta1/:parent/agents', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3beta1Model.dialogflowProjectsLocationsAgentsListParams,
    query: V3beta1Model.dialogflowProjectsLocationsAgentsListQuery,
    response: { 200: 'GoogleCloudDialogflowCxV3beta1ListAgentsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Returns the list of all agents in the specified location.',
      operationId: 'dialogflow.projects.locations.agents.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/dialogflow'],
          Oauth2c: ['https://www.googleapis.com/auth/dialogflow'],
        },
      ],
    },
  })
  .post('/v3beta1/:parent/agents', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V3beta1Model.dialogflowProjectsLocationsAgentsCreateParams,
    query: V3beta1Model.dialogflowProjectsLocationsAgentsCreateQuery,
    body: 'GoogleCloudDialogflowCxV3beta1Agent',
    response: { 200: 'GoogleCloudDialogflowCxV3beta1Agent' },
    detail: {
      tags: ['projects'],
      description:
        'Creates an agent in the specified location. Note: You should always train a flow prior to sending it queries. See the [training documentation](https://cloud.google.com/dialogflow/cx/docs/concept/training).',
      operationId: 'dialogflow.projects.locations.agents.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/dialogflow'],
          Oauth2c: ['https://www.googleapis.com/auth/dialogflow'],
        },
      ],
    },
  })
  .get('/v3beta1/:parent/changelogs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3beta1Model.dialogflowProjectsLocationsAgentsChangelogsListParams,
    query: V3beta1Model.dialogflowProjectsLocationsAgentsChangelogsListQuery,
    response: { 200: 'GoogleCloudDialogflowCxV3beta1ListChangelogsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Returns the list of Changelogs.',
      operationId: 'dialogflow.projects.locations.agents.changelogs.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/dialogflow'],
          Oauth2c: ['https://www.googleapis.com/auth/dialogflow'],
        },
      ],
    },
  })
  .get('/v3beta1/:parent/continuousTestResults', ({ params, query }) => { throw new Error('Not implemented') }, {
    params:
      V3beta1Model.dialogflowProjectsLocationsAgentsEnvironmentsContinuousTestResultsListParams,
    query: V3beta1Model.dialogflowProjectsLocationsAgentsEnvironmentsContinuousTestResultsListQuery,
    response: { 200: 'GoogleCloudDialogflowCxV3beta1ListContinuousTestResultsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Fetches a list of continuous test results for a given environment.',
      operationId: 'dialogflow.projects.locations.agents.environments.continuousTestResults.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/dialogflow'],
          Oauth2c: ['https://www.googleapis.com/auth/dialogflow'],
        },
      ],
    },
  })
  .get('/v3beta1/:parent/deployments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3beta1Model.dialogflowProjectsLocationsAgentsEnvironmentsDeploymentsListParams,
    query: V3beta1Model.dialogflowProjectsLocationsAgentsEnvironmentsDeploymentsListQuery,
    response: { 200: 'GoogleCloudDialogflowCxV3beta1ListDeploymentsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Returns the list of all deployments in the specified Environment.',
      operationId: 'dialogflow.projects.locations.agents.environments.deployments.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/dialogflow'],
          Oauth2c: ['https://www.googleapis.com/auth/dialogflow'],
        },
      ],
    },
  })
  .get('/v3beta1/:parent/entityTypes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3beta1Model.dialogflowProjectsLocationsAgentsSessionsEntityTypesListParams,
    query: V3beta1Model.dialogflowProjectsLocationsAgentsSessionsEntityTypesListQuery,
    response: { 200: 'GoogleCloudDialogflowCxV3beta1ListSessionEntityTypesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Returns the list of all session entity types in the specified session.',
      operationId: 'dialogflow.projects.locations.agents.sessions.entityTypes.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/dialogflow'],
          Oauth2c: ['https://www.googleapis.com/auth/dialogflow'],
        },
      ],
    },
  })
  .post('/v3beta1/:parent/entityTypes', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V3beta1Model.dialogflowProjectsLocationsAgentsSessionsEntityTypesCreateParams,
    query: V3beta1Model.dialogflowProjectsLocationsAgentsSessionsEntityTypesCreateQuery,
    body: 'GoogleCloudDialogflowCxV3beta1SessionEntityType',
    response: { 200: 'GoogleCloudDialogflowCxV3beta1SessionEntityType' },
    detail: {
      tags: ['projects'],
      description: 'Creates a session entity type.',
      operationId: 'dialogflow.projects.locations.agents.sessions.entityTypes.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/dialogflow'],
          Oauth2c: ['https://www.googleapis.com/auth/dialogflow'],
        },
      ],
    },
  })
  .get('/v3beta1/:parent/environments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3beta1Model.dialogflowProjectsLocationsAgentsEnvironmentsListParams,
    query: V3beta1Model.dialogflowProjectsLocationsAgentsEnvironmentsListQuery,
    response: { 200: 'GoogleCloudDialogflowCxV3beta1ListEnvironmentsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Returns the list of all environments in the specified Agent.',
      operationId: 'dialogflow.projects.locations.agents.environments.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/dialogflow'],
          Oauth2c: ['https://www.googleapis.com/auth/dialogflow'],
        },
      ],
    },
  })
  .post('/v3beta1/:parent/environments', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V3beta1Model.dialogflowProjectsLocationsAgentsEnvironmentsCreateParams,
    query: V3beta1Model.dialogflowProjectsLocationsAgentsEnvironmentsCreateQuery,
    body: 'GoogleCloudDialogflowCxV3beta1Environment',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description:
        'Creates an Environment in the specified Agent. This method is a [long-running operation](https://cloud.google.com/dialogflow/cx/docs/how/long-running-operation). The returned `Operation` type has the following method-specific fields: - `metadata`: An empty [Struct message](https://developers.google.com/protocol-buffers/docs/reference/google.protobuf#struct) - `response`: Environment',
      operationId: 'dialogflow.projects.locations.agents.environments.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/dialogflow'],
          Oauth2c: ['https://www.googleapis.com/auth/dialogflow'],
        },
      ],
    },
  })
  .get('/v3beta1/:parent/experiments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3beta1Model.dialogflowProjectsLocationsAgentsEnvironmentsExperimentsListParams,
    query: V3beta1Model.dialogflowProjectsLocationsAgentsEnvironmentsExperimentsListQuery,
    response: { 200: 'GoogleCloudDialogflowCxV3beta1ListExperimentsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Returns the list of all experiments in the specified Environment.',
      operationId: 'dialogflow.projects.locations.agents.environments.experiments.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/dialogflow'],
          Oauth2c: ['https://www.googleapis.com/auth/dialogflow'],
        },
      ],
    },
  })
  .post('/v3beta1/:parent/experiments', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V3beta1Model.dialogflowProjectsLocationsAgentsEnvironmentsExperimentsCreateParams,
    query: V3beta1Model.dialogflowProjectsLocationsAgentsEnvironmentsExperimentsCreateQuery,
    body: 'GoogleCloudDialogflowCxV3beta1Experiment',
    response: { 200: 'GoogleCloudDialogflowCxV3beta1Experiment' },
    detail: {
      tags: ['projects'],
      description: 'Creates an Experiment in the specified Environment.',
      operationId: 'dialogflow.projects.locations.agents.environments.experiments.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/dialogflow'],
          Oauth2c: ['https://www.googleapis.com/auth/dialogflow'],
        },
      ],
    },
  })
  .get('/v3beta1/:parent/flows', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3beta1Model.dialogflowProjectsLocationsAgentsFlowsListParams,
    query: V3beta1Model.dialogflowProjectsLocationsAgentsFlowsListQuery,
    response: { 200: 'GoogleCloudDialogflowCxV3beta1ListFlowsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Returns the list of all flows in the specified agent.',
      operationId: 'dialogflow.projects.locations.agents.flows.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/dialogflow'],
          Oauth2c: ['https://www.googleapis.com/auth/dialogflow'],
        },
      ],
    },
  })
  .post('/v3beta1/:parent/flows', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V3beta1Model.dialogflowProjectsLocationsAgentsFlowsCreateParams,
    query: V3beta1Model.dialogflowProjectsLocationsAgentsFlowsCreateQuery,
    body: 'GoogleCloudDialogflowCxV3beta1Flow',
    response: { 200: 'GoogleCloudDialogflowCxV3beta1Flow' },
    detail: {
      tags: ['projects'],
      description:
        'Creates a flow in the specified agent. Note: You should always train a flow prior to sending it queries. See the [training documentation](https://cloud.google.com/dialogflow/cx/docs/concept/training).',
      operationId: 'dialogflow.projects.locations.agents.flows.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/dialogflow'],
          Oauth2c: ['https://www.googleapis.com/auth/dialogflow'],
        },
      ],
    },
  })
  .post('/v3beta1/:parent/flows:import', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V3beta1Model.dialogflowProjectsLocationsAgentsFlowsImportParams,
    query: V3beta1Model.dialogflowProjectsLocationsAgentsFlowsImportQuery,
    body: 'GoogleCloudDialogflowCxV3beta1ImportFlowRequest',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description:
        'Imports the specified flow to the specified agent from a binary file. This method is a [long-running operation](https://cloud.google.com/dialogflow/cx/docs/how/long-running-operation). The returned `Operation` type has the following method-specific fields: - `metadata`: An empty [Struct message](https://developers.google.com/protocol-buffers/docs/reference/google.protobuf#struct) - `response`: ImportFlowResponse Note: You should always train a flow prior to sending it queries. See the [training documentation](https://cloud.google.com/dialogflow/cx/docs/concept/training).',
      operationId: 'dialogflow.projects.locations.agents.flows.import',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/dialogflow'],
          Oauth2c: ['https://www.googleapis.com/auth/dialogflow'],
        },
      ],
    },
  })
  .get('/v3beta1/:parent/intents', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3beta1Model.dialogflowProjectsLocationsAgentsIntentsListParams,
    query: V3beta1Model.dialogflowProjectsLocationsAgentsIntentsListQuery,
    response: { 200: 'GoogleCloudDialogflowCxV3beta1ListIntentsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Returns the list of all intents in the specified agent.',
      operationId: 'dialogflow.projects.locations.agents.intents.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/dialogflow'],
          Oauth2c: ['https://www.googleapis.com/auth/dialogflow'],
        },
      ],
    },
  })
  .post('/v3beta1/:parent/intents', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V3beta1Model.dialogflowProjectsLocationsAgentsIntentsCreateParams,
    query: V3beta1Model.dialogflowProjectsLocationsAgentsIntentsCreateQuery,
    body: 'GoogleCloudDialogflowCxV3beta1Intent',
    response: { 200: 'GoogleCloudDialogflowCxV3beta1Intent' },
    detail: {
      tags: ['projects'],
      description:
        'Creates an intent in the specified agent. Note: You should always train a flow prior to sending it queries. See the [training documentation](https://cloud.google.com/dialogflow/cx/docs/concept/training).',
      operationId: 'dialogflow.projects.locations.agents.intents.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/dialogflow'],
          Oauth2c: ['https://www.googleapis.com/auth/dialogflow'],
        },
      ],
    },
  })
  .get('/v3beta1/:parent/pages', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3beta1Model.dialogflowProjectsLocationsAgentsFlowsPagesListParams,
    query: V3beta1Model.dialogflowProjectsLocationsAgentsFlowsPagesListQuery,
    response: { 200: 'GoogleCloudDialogflowCxV3beta1ListPagesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Returns the list of all pages in the specified flow.',
      operationId: 'dialogflow.projects.locations.agents.flows.pages.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/dialogflow'],
          Oauth2c: ['https://www.googleapis.com/auth/dialogflow'],
        },
      ],
    },
  })
  .post('/v3beta1/:parent/pages', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V3beta1Model.dialogflowProjectsLocationsAgentsFlowsPagesCreateParams,
    query: V3beta1Model.dialogflowProjectsLocationsAgentsFlowsPagesCreateQuery,
    body: 'GoogleCloudDialogflowCxV3beta1Page',
    response: { 200: 'GoogleCloudDialogflowCxV3beta1Page' },
    detail: {
      tags: ['projects'],
      description: 'Creates a page in the specified flow.',
      operationId: 'dialogflow.projects.locations.agents.flows.pages.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/dialogflow'],
          Oauth2c: ['https://www.googleapis.com/auth/dialogflow'],
        },
      ],
    },
  })
  .get('/v3beta1/:parent/results', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3beta1Model.dialogflowProjectsLocationsAgentsTestCasesResultsListParams,
    query: V3beta1Model.dialogflowProjectsLocationsAgentsTestCasesResultsListQuery,
    response: { 200: 'GoogleCloudDialogflowCxV3beta1ListTestCaseResultsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Fetches a list of results for a given test case.',
      operationId: 'dialogflow.projects.locations.agents.testCases.results.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/dialogflow'],
          Oauth2c: ['https://www.googleapis.com/auth/dialogflow'],
        },
      ],
    },
  })
  .get('/v3beta1/:parent/securitySettings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3beta1Model.dialogflowProjectsLocationsSecuritySettingsListParams,
    query: V3beta1Model.dialogflowProjectsLocationsSecuritySettingsListQuery,
    response: { 200: 'GoogleCloudDialogflowCxV3beta1ListSecuritySettingsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Returns the list of all security settings in the specified location.',
      operationId: 'dialogflow.projects.locations.securitySettings.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/dialogflow'],
          Oauth2c: ['https://www.googleapis.com/auth/dialogflow'],
        },
      ],
    },
  })
  .post('/v3beta1/:parent/securitySettings', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V3beta1Model.dialogflowProjectsLocationsSecuritySettingsCreateParams,
    query: V3beta1Model.dialogflowProjectsLocationsSecuritySettingsCreateQuery,
    body: 'GoogleCloudDialogflowCxV3beta1SecuritySettings',
    response: { 200: 'GoogleCloudDialogflowCxV3beta1SecuritySettings' },
    detail: {
      tags: ['projects'],
      description: 'Create security settings in the specified location.',
      operationId: 'dialogflow.projects.locations.securitySettings.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/dialogflow'],
          Oauth2c: ['https://www.googleapis.com/auth/dialogflow'],
        },
      ],
    },
  })
  .get('/v3beta1/:parent/testCases', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3beta1Model.dialogflowProjectsLocationsAgentsTestCasesListParams,
    query: V3beta1Model.dialogflowProjectsLocationsAgentsTestCasesListQuery,
    response: { 200: 'GoogleCloudDialogflowCxV3beta1ListTestCasesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Fetches a list of test cases for a given agent.',
      operationId: 'dialogflow.projects.locations.agents.testCases.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/dialogflow'],
          Oauth2c: ['https://www.googleapis.com/auth/dialogflow'],
        },
      ],
    },
  })
  .post('/v3beta1/:parent/testCases', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V3beta1Model.dialogflowProjectsLocationsAgentsTestCasesCreateParams,
    query: V3beta1Model.dialogflowProjectsLocationsAgentsTestCasesCreateQuery,
    body: 'GoogleCloudDialogflowCxV3beta1TestCase',
    response: { 200: 'GoogleCloudDialogflowCxV3beta1TestCase' },
    detail: {
      tags: ['projects'],
      description: 'Creates a test case for the given agent.',
      operationId: 'dialogflow.projects.locations.agents.testCases.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/dialogflow'],
          Oauth2c: ['https://www.googleapis.com/auth/dialogflow'],
        },
      ],
    },
  })
  .post('/v3beta1/:parent/testCases:batchDelete', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V3beta1Model.dialogflowProjectsLocationsAgentsTestCasesBatchDeleteParams,
    query: V3beta1Model.dialogflowProjectsLocationsAgentsTestCasesBatchDeleteQuery,
    body: 'GoogleCloudDialogflowCxV3beta1BatchDeleteTestCasesRequest',
    response: { 200: 'GoogleProtobufEmpty' },
    detail: {
      tags: ['projects'],
      description: 'Batch deletes test cases.',
      operationId: 'dialogflow.projects.locations.agents.testCases.batchDelete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/dialogflow'],
          Oauth2c: ['https://www.googleapis.com/auth/dialogflow'],
        },
      ],
    },
  })
  .post('/v3beta1/:parent/testCases:batchRun', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V3beta1Model.dialogflowProjectsLocationsAgentsTestCasesBatchRunParams,
    query: V3beta1Model.dialogflowProjectsLocationsAgentsTestCasesBatchRunQuery,
    body: 'GoogleCloudDialogflowCxV3beta1BatchRunTestCasesRequest',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description:
        'Kicks off a batch run of test cases. This method is a [long-running operation](https://cloud.google.com/dialogflow/cx/docs/how/long-running-operation). The returned `Operation` type has the following method-specific fields: - `metadata`: BatchRunTestCasesMetadata - `response`: BatchRunTestCasesResponse',
      operationId: 'dialogflow.projects.locations.agents.testCases.batchRun',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/dialogflow'],
          Oauth2c: ['https://www.googleapis.com/auth/dialogflow'],
        },
      ],
    },
  })
  .post('/v3beta1/:parent/testCases:export', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V3beta1Model.dialogflowProjectsLocationsAgentsTestCasesExportParams,
    query: V3beta1Model.dialogflowProjectsLocationsAgentsTestCasesExportQuery,
    body: 'GoogleCloudDialogflowCxV3beta1ExportTestCasesRequest',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description:
        'Exports the test cases under the agent to a Cloud Storage bucket or a local file. Filter can be applied to export a subset of test cases. This method is a [long-running operation](https://cloud.google.com/dialogflow/cx/docs/how/long-running-operation). The returned `Operation` type has the following method-specific fields: - `metadata`: ExportTestCasesMetadata - `response`: ExportTestCasesResponse',
      operationId: 'dialogflow.projects.locations.agents.testCases.export',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/dialogflow'],
          Oauth2c: ['https://www.googleapis.com/auth/dialogflow'],
        },
      ],
    },
  })
  .post('/v3beta1/:parent/testCases:import', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V3beta1Model.dialogflowProjectsLocationsAgentsTestCasesImportParams,
    query: V3beta1Model.dialogflowProjectsLocationsAgentsTestCasesImportQuery,
    body: 'GoogleCloudDialogflowCxV3beta1ImportTestCasesRequest',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description:
        "Imports the test cases from a Cloud Storage bucket or a local file. It always creates new test cases and won't overwrite any existing ones. The provided ID in the imported test case is neglected. This method is a [long-running operation](https://cloud.google.com/dialogflow/cx/docs/how/long-running-operation). The returned `Operation` type has the following method-specific fields: - `metadata`: ImportTestCasesMetadata - `response`: ImportTestCasesResponse",
      operationId: 'dialogflow.projects.locations.agents.testCases.import',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/dialogflow'],
          Oauth2c: ['https://www.googleapis.com/auth/dialogflow'],
        },
      ],
    },
  })
  .get('/v3beta1/:parent/transitionRouteGroups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3beta1Model.dialogflowProjectsLocationsAgentsFlowsTransitionRouteGroupsListParams,
    query: V3beta1Model.dialogflowProjectsLocationsAgentsFlowsTransitionRouteGroupsListQuery,
    response: { 200: 'GoogleCloudDialogflowCxV3beta1ListTransitionRouteGroupsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Returns the list of all transition route groups in the specified flow.',
      operationId: 'dialogflow.projects.locations.agents.flows.transitionRouteGroups.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/dialogflow'],
          Oauth2c: ['https://www.googleapis.com/auth/dialogflow'],
        },
      ],
    },
  })
  .post('/v3beta1/:parent/transitionRouteGroups', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V3beta1Model.dialogflowProjectsLocationsAgentsFlowsTransitionRouteGroupsCreateParams,
    query: V3beta1Model.dialogflowProjectsLocationsAgentsFlowsTransitionRouteGroupsCreateQuery,
    body: 'GoogleCloudDialogflowCxV3beta1TransitionRouteGroup',
    response: { 200: 'GoogleCloudDialogflowCxV3beta1TransitionRouteGroup' },
    detail: {
      tags: ['projects'],
      description:
        'Creates an TransitionRouteGroup in the specified flow. Note: You should always train a flow prior to sending it queries. See the [training documentation](https://cloud.google.com/dialogflow/cx/docs/concept/training).',
      operationId: 'dialogflow.projects.locations.agents.flows.transitionRouteGroups.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/dialogflow'],
          Oauth2c: ['https://www.googleapis.com/auth/dialogflow'],
        },
      ],
    },
  })
  .get('/v3beta1/:parent/versions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3beta1Model.dialogflowProjectsLocationsAgentsFlowsVersionsListParams,
    query: V3beta1Model.dialogflowProjectsLocationsAgentsFlowsVersionsListQuery,
    response: { 200: 'GoogleCloudDialogflowCxV3beta1ListVersionsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Returns the list of all versions in the specified Flow.',
      operationId: 'dialogflow.projects.locations.agents.flows.versions.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/dialogflow'],
          Oauth2c: ['https://www.googleapis.com/auth/dialogflow'],
        },
      ],
    },
  })
  .post('/v3beta1/:parent/versions', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V3beta1Model.dialogflowProjectsLocationsAgentsFlowsVersionsCreateParams,
    query: V3beta1Model.dialogflowProjectsLocationsAgentsFlowsVersionsCreateQuery,
    body: 'GoogleCloudDialogflowCxV3beta1Version',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description:
        'Creates a Version in the specified Flow. This method is a [long-running operation](https://cloud.google.com/dialogflow/cx/docs/how/long-running-operation). The returned `Operation` type has the following method-specific fields: - `metadata`: CreateVersionOperationMetadata - `response`: Version',
      operationId: 'dialogflow.projects.locations.agents.flows.versions.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/dialogflow'],
          Oauth2c: ['https://www.googleapis.com/auth/dialogflow'],
        },
      ],
    },
  })
  .get('/v3beta1/:parent/webhooks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3beta1Model.dialogflowProjectsLocationsAgentsWebhooksListParams,
    query: V3beta1Model.dialogflowProjectsLocationsAgentsWebhooksListQuery,
    response: { 200: 'GoogleCloudDialogflowCxV3beta1ListWebhooksResponse' },
    detail: {
      tags: ['projects'],
      description: 'Returns the list of all webhooks in the specified agent.',
      operationId: 'dialogflow.projects.locations.agents.webhooks.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/dialogflow'],
          Oauth2c: ['https://www.googleapis.com/auth/dialogflow'],
        },
      ],
    },
  })
  .post('/v3beta1/:parent/webhooks', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V3beta1Model.dialogflowProjectsLocationsAgentsWebhooksCreateParams,
    query: V3beta1Model.dialogflowProjectsLocationsAgentsWebhooksCreateQuery,
    body: 'GoogleCloudDialogflowCxV3beta1Webhook',
    response: { 200: 'GoogleCloudDialogflowCxV3beta1Webhook' },
    detail: {
      tags: ['projects'],
      description: 'Creates a webhook in the specified agent.',
      operationId: 'dialogflow.projects.locations.agents.webhooks.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/dialogflow'],
          Oauth2c: ['https://www.googleapis.com/auth/dialogflow'],
        },
      ],
    },
  })
