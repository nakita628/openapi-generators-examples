import { Elysia } from 'elysia'
import {
  GoogleCloudContactcenterinsightsV1AnalysisSchema,
  GoogleCloudContactcenterinsightsV1AnalysisResultSchema,
  GoogleCloudContactcenterinsightsV1AnalysisResultCallAnalysisMetadataSchema,
  GoogleCloudContactcenterinsightsV1AnnotationBoundarySchema,
  GoogleCloudContactcenterinsightsV1AnnotatorSelectorSchema,
  GoogleCloudContactcenterinsightsV1AnswerFeedbackSchema,
  GoogleCloudContactcenterinsightsV1ArticleSuggestionDataSchema,
  GoogleCloudContactcenterinsightsV1BulkAnalyzeConversationsRequestSchema,
  GoogleCloudContactcenterinsightsV1CalculateStatsResponseSchema,
  GoogleCloudContactcenterinsightsV1CalculateStatsResponseTimeSeriesSchema,
  GoogleCloudContactcenterinsightsV1CalculateStatsResponseTimeSeriesIntervalSchema,
  GoogleCloudContactcenterinsightsV1CallAnnotationSchema,
  GoogleCloudContactcenterinsightsV1ConversationSchema,
  GoogleCloudContactcenterinsightsV1ConversationCallMetadataSchema,
  GoogleCloudContactcenterinsightsV1ConversationDataSourceSchema,
  GoogleCloudContactcenterinsightsV1ConversationLevelSentimentSchema,
  GoogleCloudContactcenterinsightsV1ConversationParticipantSchema,
  GoogleCloudContactcenterinsightsV1ConversationTranscriptSchema,
  GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentSchema,
  GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentDialogflowSegmentMetadataSchema,
  GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentWordInfoSchema,
  GoogleCloudContactcenterinsightsV1DialogflowIntentSchema,
  GoogleCloudContactcenterinsightsV1DialogflowInteractionDataSchema,
  GoogleCloudContactcenterinsightsV1DialogflowSourceSchema,
  GoogleCloudContactcenterinsightsV1EntitySchema,
  GoogleCloudContactcenterinsightsV1EntityMentionDataSchema,
  GoogleCloudContactcenterinsightsV1ExactMatchConfigSchema,
  GoogleCloudContactcenterinsightsV1ExportInsightsDataRequestSchema,
  GoogleCloudContactcenterinsightsV1ExportInsightsDataRequestBigQueryDestinationSchema,
  GoogleCloudContactcenterinsightsV1FaqAnswerDataSchema,
  GoogleCloudContactcenterinsightsV1GcsSourceSchema,
  GoogleCloudContactcenterinsightsV1HoldDataSchema,
  GoogleCloudContactcenterinsightsV1IngestConversationsRequestSchema,
  GoogleCloudContactcenterinsightsV1IngestConversationsRequestConversationConfigSchema,
  GoogleCloudContactcenterinsightsV1IngestConversationsRequestGcsSourceSchema,
  GoogleCloudContactcenterinsightsV1IngestConversationsRequestTranscriptObjectConfigSchema,
  GoogleCloudContactcenterinsightsV1IntentSchema,
  GoogleCloudContactcenterinsightsV1IntentMatchDataSchema,
  GoogleCloudContactcenterinsightsV1InterruptionDataSchema,
  GoogleCloudContactcenterinsightsV1IssueSchema,
  GoogleCloudContactcenterinsightsV1IssueAssignmentSchema,
  GoogleCloudContactcenterinsightsV1IssueMatchDataSchema,
  GoogleCloudContactcenterinsightsV1IssueModelSchema,
  GoogleCloudContactcenterinsightsV1IssueModelInputDataConfigSchema,
  GoogleCloudContactcenterinsightsV1IssueModelLabelStatsSchema,
  GoogleCloudContactcenterinsightsV1IssueModelLabelStatsIssueStatsSchema,
  GoogleCloudContactcenterinsightsV1IssueModelResultSchema,
  GoogleCloudContactcenterinsightsV1ListAnalysesResponseSchema,
  GoogleCloudContactcenterinsightsV1ListConversationsResponseSchema,
  GoogleCloudContactcenterinsightsV1ListIssueModelsResponseSchema,
  GoogleCloudContactcenterinsightsV1ListIssuesResponseSchema,
  GoogleCloudContactcenterinsightsV1ListPhraseMatchersResponseSchema,
  GoogleCloudContactcenterinsightsV1ListViewsResponseSchema,
  GoogleCloudContactcenterinsightsV1PhraseMatchDataSchema,
  GoogleCloudContactcenterinsightsV1PhraseMatchRuleSchema,
  GoogleCloudContactcenterinsightsV1PhraseMatchRuleConfigSchema,
  GoogleCloudContactcenterinsightsV1PhraseMatchRuleGroupSchema,
  GoogleCloudContactcenterinsightsV1PhraseMatcherSchema,
  GoogleCloudContactcenterinsightsV1RedactionConfigSchema,
  GoogleCloudContactcenterinsightsV1RuntimeAnnotationSchema,
  GoogleCloudContactcenterinsightsV1SentimentDataSchema,
  GoogleCloudContactcenterinsightsV1SilenceDataSchema,
  GoogleCloudContactcenterinsightsV1SmartComposeSuggestionDataSchema,
  GoogleCloudContactcenterinsightsV1SmartReplyDataSchema,
  GoogleCloudContactcenterinsightsV1UploadConversationRequestSchema,
  GoogleCloudContactcenterinsightsV1ViewSchema,
  GoogleLongrunningListOperationsResponseSchema,
  GoogleLongrunningOperationSchema,
  GoogleProtobufEmptySchema,
  GoogleRpcStatusSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    GoogleCloudContactcenterinsightsV1Analysis: GoogleCloudContactcenterinsightsV1AnalysisSchema,
    GoogleCloudContactcenterinsightsV1AnalysisResult:
      GoogleCloudContactcenterinsightsV1AnalysisResultSchema,
    GoogleCloudContactcenterinsightsV1AnalysisResultCallAnalysisMetadata:
      GoogleCloudContactcenterinsightsV1AnalysisResultCallAnalysisMetadataSchema,
    GoogleCloudContactcenterinsightsV1AnnotationBoundary:
      GoogleCloudContactcenterinsightsV1AnnotationBoundarySchema,
    GoogleCloudContactcenterinsightsV1AnnotatorSelector:
      GoogleCloudContactcenterinsightsV1AnnotatorSelectorSchema,
    GoogleCloudContactcenterinsightsV1AnswerFeedback:
      GoogleCloudContactcenterinsightsV1AnswerFeedbackSchema,
    GoogleCloudContactcenterinsightsV1ArticleSuggestionData:
      GoogleCloudContactcenterinsightsV1ArticleSuggestionDataSchema,
    GoogleCloudContactcenterinsightsV1BulkAnalyzeConversationsRequest:
      GoogleCloudContactcenterinsightsV1BulkAnalyzeConversationsRequestSchema,
    GoogleCloudContactcenterinsightsV1CalculateStatsResponse:
      GoogleCloudContactcenterinsightsV1CalculateStatsResponseSchema,
    GoogleCloudContactcenterinsightsV1CalculateStatsResponseTimeSeries:
      GoogleCloudContactcenterinsightsV1CalculateStatsResponseTimeSeriesSchema,
    GoogleCloudContactcenterinsightsV1CalculateStatsResponseTimeSeriesInterval:
      GoogleCloudContactcenterinsightsV1CalculateStatsResponseTimeSeriesIntervalSchema,
    GoogleCloudContactcenterinsightsV1CallAnnotation:
      GoogleCloudContactcenterinsightsV1CallAnnotationSchema,
    GoogleCloudContactcenterinsightsV1Conversation:
      GoogleCloudContactcenterinsightsV1ConversationSchema,
    GoogleCloudContactcenterinsightsV1ConversationCallMetadata:
      GoogleCloudContactcenterinsightsV1ConversationCallMetadataSchema,
    GoogleCloudContactcenterinsightsV1ConversationDataSource:
      GoogleCloudContactcenterinsightsV1ConversationDataSourceSchema,
    GoogleCloudContactcenterinsightsV1ConversationLevelSentiment:
      GoogleCloudContactcenterinsightsV1ConversationLevelSentimentSchema,
    GoogleCloudContactcenterinsightsV1ConversationParticipant:
      GoogleCloudContactcenterinsightsV1ConversationParticipantSchema,
    GoogleCloudContactcenterinsightsV1ConversationTranscript:
      GoogleCloudContactcenterinsightsV1ConversationTranscriptSchema,
    GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegment:
      GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentSchema,
    GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentDialogflowSegmentMetadata:
      GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentDialogflowSegmentMetadataSchema,
    GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentWordInfo:
      GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentWordInfoSchema,
    GoogleCloudContactcenterinsightsV1DialogflowIntent:
      GoogleCloudContactcenterinsightsV1DialogflowIntentSchema,
    GoogleCloudContactcenterinsightsV1DialogflowInteractionData:
      GoogleCloudContactcenterinsightsV1DialogflowInteractionDataSchema,
    GoogleCloudContactcenterinsightsV1DialogflowSource:
      GoogleCloudContactcenterinsightsV1DialogflowSourceSchema,
    GoogleCloudContactcenterinsightsV1Entity: GoogleCloudContactcenterinsightsV1EntitySchema,
    GoogleCloudContactcenterinsightsV1EntityMentionData:
      GoogleCloudContactcenterinsightsV1EntityMentionDataSchema,
    GoogleCloudContactcenterinsightsV1ExactMatchConfig:
      GoogleCloudContactcenterinsightsV1ExactMatchConfigSchema,
    GoogleCloudContactcenterinsightsV1ExportInsightsDataRequest:
      GoogleCloudContactcenterinsightsV1ExportInsightsDataRequestSchema,
    GoogleCloudContactcenterinsightsV1ExportInsightsDataRequestBigQueryDestination:
      GoogleCloudContactcenterinsightsV1ExportInsightsDataRequestBigQueryDestinationSchema,
    GoogleCloudContactcenterinsightsV1FaqAnswerData:
      GoogleCloudContactcenterinsightsV1FaqAnswerDataSchema,
    GoogleCloudContactcenterinsightsV1GcsSource: GoogleCloudContactcenterinsightsV1GcsSourceSchema,
    GoogleCloudContactcenterinsightsV1HoldData: GoogleCloudContactcenterinsightsV1HoldDataSchema,
    GoogleCloudContactcenterinsightsV1IngestConversationsRequest:
      GoogleCloudContactcenterinsightsV1IngestConversationsRequestSchema,
    GoogleCloudContactcenterinsightsV1IngestConversationsRequestConversationConfig:
      GoogleCloudContactcenterinsightsV1IngestConversationsRequestConversationConfigSchema,
    GoogleCloudContactcenterinsightsV1IngestConversationsRequestGcsSource:
      GoogleCloudContactcenterinsightsV1IngestConversationsRequestGcsSourceSchema,
    GoogleCloudContactcenterinsightsV1IngestConversationsRequestTranscriptObjectConfig:
      GoogleCloudContactcenterinsightsV1IngestConversationsRequestTranscriptObjectConfigSchema,
    GoogleCloudContactcenterinsightsV1Intent: GoogleCloudContactcenterinsightsV1IntentSchema,
    GoogleCloudContactcenterinsightsV1IntentMatchData:
      GoogleCloudContactcenterinsightsV1IntentMatchDataSchema,
    GoogleCloudContactcenterinsightsV1InterruptionData:
      GoogleCloudContactcenterinsightsV1InterruptionDataSchema,
    GoogleCloudContactcenterinsightsV1Issue: GoogleCloudContactcenterinsightsV1IssueSchema,
    GoogleCloudContactcenterinsightsV1IssueAssignment:
      GoogleCloudContactcenterinsightsV1IssueAssignmentSchema,
    GoogleCloudContactcenterinsightsV1IssueMatchData:
      GoogleCloudContactcenterinsightsV1IssueMatchDataSchema,
    GoogleCloudContactcenterinsightsV1IssueModel:
      GoogleCloudContactcenterinsightsV1IssueModelSchema,
    GoogleCloudContactcenterinsightsV1IssueModelInputDataConfig:
      GoogleCloudContactcenterinsightsV1IssueModelInputDataConfigSchema,
    GoogleCloudContactcenterinsightsV1IssueModelLabelStats:
      GoogleCloudContactcenterinsightsV1IssueModelLabelStatsSchema,
    GoogleCloudContactcenterinsightsV1IssueModelLabelStatsIssueStats:
      GoogleCloudContactcenterinsightsV1IssueModelLabelStatsIssueStatsSchema,
    GoogleCloudContactcenterinsightsV1IssueModelResult:
      GoogleCloudContactcenterinsightsV1IssueModelResultSchema,
    GoogleCloudContactcenterinsightsV1ListAnalysesResponse:
      GoogleCloudContactcenterinsightsV1ListAnalysesResponseSchema,
    GoogleCloudContactcenterinsightsV1ListConversationsResponse:
      GoogleCloudContactcenterinsightsV1ListConversationsResponseSchema,
    GoogleCloudContactcenterinsightsV1ListIssueModelsResponse:
      GoogleCloudContactcenterinsightsV1ListIssueModelsResponseSchema,
    GoogleCloudContactcenterinsightsV1ListIssuesResponse:
      GoogleCloudContactcenterinsightsV1ListIssuesResponseSchema,
    GoogleCloudContactcenterinsightsV1ListPhraseMatchersResponse:
      GoogleCloudContactcenterinsightsV1ListPhraseMatchersResponseSchema,
    GoogleCloudContactcenterinsightsV1ListViewsResponse:
      GoogleCloudContactcenterinsightsV1ListViewsResponseSchema,
    GoogleCloudContactcenterinsightsV1PhraseMatchData:
      GoogleCloudContactcenterinsightsV1PhraseMatchDataSchema,
    GoogleCloudContactcenterinsightsV1PhraseMatchRule:
      GoogleCloudContactcenterinsightsV1PhraseMatchRuleSchema,
    GoogleCloudContactcenterinsightsV1PhraseMatchRuleConfig:
      GoogleCloudContactcenterinsightsV1PhraseMatchRuleConfigSchema,
    GoogleCloudContactcenterinsightsV1PhraseMatchRuleGroup:
      GoogleCloudContactcenterinsightsV1PhraseMatchRuleGroupSchema,
    GoogleCloudContactcenterinsightsV1PhraseMatcher:
      GoogleCloudContactcenterinsightsV1PhraseMatcherSchema,
    GoogleCloudContactcenterinsightsV1RedactionConfig:
      GoogleCloudContactcenterinsightsV1RedactionConfigSchema,
    GoogleCloudContactcenterinsightsV1RuntimeAnnotation:
      GoogleCloudContactcenterinsightsV1RuntimeAnnotationSchema,
    GoogleCloudContactcenterinsightsV1SentimentData:
      GoogleCloudContactcenterinsightsV1SentimentDataSchema,
    GoogleCloudContactcenterinsightsV1SilenceData:
      GoogleCloudContactcenterinsightsV1SilenceDataSchema,
    GoogleCloudContactcenterinsightsV1SmartComposeSuggestionData:
      GoogleCloudContactcenterinsightsV1SmartComposeSuggestionDataSchema,
    GoogleCloudContactcenterinsightsV1SmartReplyData:
      GoogleCloudContactcenterinsightsV1SmartReplyDataSchema,
    GoogleCloudContactcenterinsightsV1UploadConversationRequest:
      GoogleCloudContactcenterinsightsV1UploadConversationRequestSchema,
    GoogleCloudContactcenterinsightsV1View: GoogleCloudContactcenterinsightsV1ViewSchema,
    GoogleLongrunningListOperationsResponse: GoogleLongrunningListOperationsResponseSchema,
    GoogleLongrunningOperation: GoogleLongrunningOperationSchema,
    GoogleProtobufEmpty: GoogleProtobufEmptySchema,
    GoogleRpcStatus: GoogleRpcStatusSchema,
  })
  .get('/v1/:location/conversations:calculateStats', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.contactcenterinsightsProjectsLocationsConversationsCalculateStatsParams,
    query: V1Model.contactcenterinsightsProjectsLocationsConversationsCalculateStatsQuery,
    response: { 200: 'GoogleCloudContactcenterinsightsV1CalculateStatsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Gets conversation statistics.',
      operationId: 'contactcenterinsights.projects.locations.conversations.calculateStats',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:location', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.contactcenterinsightsProjectsLocationsViewsGetParams,
    query: V1Model.contactcenterinsightsProjectsLocationsViewsGetQuery,
    response: { 200: 'GoogleCloudContactcenterinsightsV1View' },
    detail: {
      tags: ['projects'],
      description: 'Gets a view.',
      operationId: 'contactcenterinsights.projects.locations.views.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1/:location', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.contactcenterinsightsProjectsLocationsViewsDeleteParams,
    query: V1Model.contactcenterinsightsProjectsLocationsViewsDeleteQuery,
    response: { 200: 'GoogleProtobufEmpty' },
    detail: {
      tags: ['projects'],
      description: 'Deletes a view.',
      operationId: 'contactcenterinsights.projects.locations.views.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1/:location', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.contactcenterinsightsProjectsLocationsViewsPatchParams,
    query: V1Model.contactcenterinsightsProjectsLocationsViewsPatchQuery,
    body: 'GoogleCloudContactcenterinsightsV1View',
    response: { 200: 'GoogleCloudContactcenterinsightsV1View' },
    detail: {
      tags: ['projects'],
      description: 'Updates a view.',
      operationId: 'contactcenterinsights.projects.locations.views.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:location/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.contactcenterinsightsProjectsLocationsOperationsListParams,
    query: V1Model.contactcenterinsightsProjectsLocationsOperationsListQuery,
    response: { 200: 'GoogleLongrunningListOperationsResponse' },
    detail: {
      tags: ['projects'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      operationId: 'contactcenterinsights.projects.locations.operations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:location/analyses', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.contactcenterinsightsProjectsLocationsConversationsAnalysesListParams,
    query: V1Model.contactcenterinsightsProjectsLocationsConversationsAnalysesListQuery,
    response: { 200: 'GoogleCloudContactcenterinsightsV1ListAnalysesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists analyses.',
      operationId: 'contactcenterinsights.projects.locations.conversations.analyses.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:location/analyses', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.contactcenterinsightsProjectsLocationsConversationsAnalysesCreateParams,
    query: V1Model.contactcenterinsightsProjectsLocationsConversationsAnalysesCreateQuery,
    body: 'GoogleCloudContactcenterinsightsV1Analysis',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description:
        'Creates an analysis. The long running operation is done when the analysis has completed.',
      operationId: 'contactcenterinsights.projects.locations.conversations.analyses.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:location/conversations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.contactcenterinsightsProjectsLocationsConversationsListParams,
    query: V1Model.contactcenterinsightsProjectsLocationsConversationsListQuery,
    response: { 200: 'GoogleCloudContactcenterinsightsV1ListConversationsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists conversations.',
      operationId: 'contactcenterinsights.projects.locations.conversations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:location/conversations', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.contactcenterinsightsProjectsLocationsConversationsCreateParams,
    query: V1Model.contactcenterinsightsProjectsLocationsConversationsCreateQuery,
    body: 'GoogleCloudContactcenterinsightsV1Conversation',
    response: { 200: 'GoogleCloudContactcenterinsightsV1Conversation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a conversation.',
      operationId: 'contactcenterinsights.projects.locations.conversations.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:location/conversations:bulkAnalyze', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.contactcenterinsightsProjectsLocationsConversationsBulkAnalyzeParams,
    query: V1Model.contactcenterinsightsProjectsLocationsConversationsBulkAnalyzeQuery,
    body: 'GoogleCloudContactcenterinsightsV1BulkAnalyzeConversationsRequest',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description: 'Analyzes multiple conversations in a single request.',
      operationId: 'contactcenterinsights.projects.locations.conversations.bulkAnalyze',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:location/conversations:ingest', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.contactcenterinsightsProjectsLocationsConversationsIngestParams,
    query: V1Model.contactcenterinsightsProjectsLocationsConversationsIngestQuery,
    body: 'GoogleCloudContactcenterinsightsV1IngestConversationsRequest',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description:
        "Imports conversations and processes them according to the user's configuration.",
      operationId: 'contactcenterinsights.projects.locations.conversations.ingest',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:location/conversations:upload', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.contactcenterinsightsProjectsLocationsConversationsUploadParams,
    query: V1Model.contactcenterinsightsProjectsLocationsConversationsUploadQuery,
    body: 'GoogleCloudContactcenterinsightsV1UploadConversationRequest',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description:
        'Create a longrunning conversation upload operation. This method differs from CreateConversation by allowing audio transcription and optional DLP redaction.',
      operationId: 'contactcenterinsights.projects.locations.conversations.upload',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:location/insightsdata:export', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.contactcenterinsightsProjectsLocationsInsightsdataExportParams,
    query: V1Model.contactcenterinsightsProjectsLocationsInsightsdataExportQuery,
    body: 'GoogleCloudContactcenterinsightsV1ExportInsightsDataRequest',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description: 'Export insights data to a destination defined in the request body.',
      operationId: 'contactcenterinsights.projects.locations.insightsdata.export',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:location/issueModels', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.contactcenterinsightsProjectsLocationsIssueModelsListParams,
    query: V1Model.contactcenterinsightsProjectsLocationsIssueModelsListQuery,
    response: { 200: 'GoogleCloudContactcenterinsightsV1ListIssueModelsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists issue models.',
      operationId: 'contactcenterinsights.projects.locations.issueModels.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:location/issueModels', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.contactcenterinsightsProjectsLocationsIssueModelsCreateParams,
    query: V1Model.contactcenterinsightsProjectsLocationsIssueModelsCreateQuery,
    body: 'GoogleCloudContactcenterinsightsV1IssueModel',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description: 'Creates an issue model.',
      operationId: 'contactcenterinsights.projects.locations.issueModels.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:location/issues', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.contactcenterinsightsProjectsLocationsIssueModelsIssuesListParams,
    query: V1Model.contactcenterinsightsProjectsLocationsIssueModelsIssuesListQuery,
    response: { 200: 'GoogleCloudContactcenterinsightsV1ListIssuesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists issues.',
      operationId: 'contactcenterinsights.projects.locations.issueModels.issues.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:location/phraseMatchers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.contactcenterinsightsProjectsLocationsPhraseMatchersListParams,
    query: V1Model.contactcenterinsightsProjectsLocationsPhraseMatchersListQuery,
    response: { 200: 'GoogleCloudContactcenterinsightsV1ListPhraseMatchersResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists phrase matchers.',
      operationId: 'contactcenterinsights.projects.locations.phraseMatchers.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:location/phraseMatchers', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.contactcenterinsightsProjectsLocationsPhraseMatchersCreateParams,
    query: V1Model.contactcenterinsightsProjectsLocationsPhraseMatchersCreateQuery,
    body: 'GoogleCloudContactcenterinsightsV1PhraseMatcher',
    response: { 200: 'GoogleCloudContactcenterinsightsV1PhraseMatcher' },
    detail: {
      tags: ['projects'],
      description: 'Creates a phrase matcher.',
      operationId: 'contactcenterinsights.projects.locations.phraseMatchers.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:location/views', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.contactcenterinsightsProjectsLocationsViewsListParams,
    query: V1Model.contactcenterinsightsProjectsLocationsViewsListQuery,
    response: { 200: 'GoogleCloudContactcenterinsightsV1ListViewsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists views.',
      operationId: 'contactcenterinsights.projects.locations.views.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:location/views', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.contactcenterinsightsProjectsLocationsViewsCreateParams,
    query: V1Model.contactcenterinsightsProjectsLocationsViewsCreateQuery,
    body: 'GoogleCloudContactcenterinsightsV1View',
    response: { 200: 'GoogleCloudContactcenterinsightsV1View' },
    detail: {
      tags: ['projects'],
      description: 'Creates a view.',
      operationId: 'contactcenterinsights.projects.locations.views.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
