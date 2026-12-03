import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GoogleCloudContactcenterinsightsV1AnalysisResultSchema,
  GoogleCloudContactcenterinsightsV1AnalysisSchema,
  GoogleCloudContactcenterinsightsV1AnnotatorSelectorSchema,
  GoogleCloudContactcenterinsightsV1CalculateIssueModelStatsResponseSchema,
  GoogleCloudContactcenterinsightsV1CalculateStatsResponseSchema,
  GoogleCloudContactcenterinsightsV1ConversationCallMetadataSchema,
  GoogleCloudContactcenterinsightsV1ConversationDataSourceSchema,
  GoogleCloudContactcenterinsightsV1ConversationSchema,
  GoogleCloudContactcenterinsightsV1ConversationTranscriptSchema,
  GoogleCloudContactcenterinsightsV1DialogflowIntentSchema,
  GoogleCloudContactcenterinsightsV1ExportInsightsDataRequestBigQueryDestinationSchema,
  GoogleCloudContactcenterinsightsV1IngestConversationsRequestConversationConfigSchema,
  GoogleCloudContactcenterinsightsV1IngestConversationsRequestGcsSourceSchema,
  GoogleCloudContactcenterinsightsV1IngestConversationsRequestTranscriptObjectConfigSchema,
  GoogleCloudContactcenterinsightsV1IssueModelInputDataConfigSchema,
  GoogleCloudContactcenterinsightsV1IssueModelLabelStatsSchema,
  GoogleCloudContactcenterinsightsV1ListAnalysesResponseSchema,
  GoogleCloudContactcenterinsightsV1ListConversationsResponseSchema,
  GoogleCloudContactcenterinsightsV1ListIssueModelsResponseSchema,
  GoogleCloudContactcenterinsightsV1ListIssuesResponseSchema,
  GoogleCloudContactcenterinsightsV1ListPhraseMatchersResponseSchema,
  GoogleCloudContactcenterinsightsV1ListViewsResponseSchema,
  GoogleCloudContactcenterinsightsV1PhraseMatchRuleGroupSchema,
  GoogleCloudContactcenterinsightsV1PhraseMatcherSchema,
  GoogleCloudContactcenterinsightsV1RedactionConfigSchema,
  GoogleCloudContactcenterinsightsV1RuntimeAnnotationSchema,
  GoogleCloudContactcenterinsightsV1ViewSchema,
  GoogleLongrunningListOperationsResponseSchema,
  GoogleLongrunningOperationSchema,
  GoogleProtobufEmptySchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1IssueModelCalculateIssueModelStats: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        issueModel: 'string',
      }),
    )
    .output(GoogleCloudContactcenterinsightsV1CalculateIssueModelStatsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LocationConversationsCalculateStats: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        location: 'string',
        'filter?': 'string',
      }),
    )
    .output(GoogleCloudContactcenterinsightsV1CalculateStatsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'view?': "'CONVERSATION_VIEW_UNSPECIFIED' | 'FULL' | 'BASIC'",
      }),
    )
    .output(GoogleCloudContactcenterinsightsV1ViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'force?': 'boolean',
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'updateMask?': 'string',
        'createTime?': type('string').describe(
          'Output only. The time at which this view was created.',
        ),
        'displayName?': type('string').describe('The human-readable display name of the view.'),
        'updateTime?': type('string').describe(
          'Output only. The most recent time at which the view was updated.',
        ),
        'value?': type('string').describe(
          'String with specific view properties, must be non-empty.',
        ),
      }),
    )
    .output(GoogleCloudContactcenterinsightsV1ViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameOperations: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'filter?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleLongrunningListOperationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameCancel: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameDeploy: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameUndeploy: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentAnalyses: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleCloudContactcenterinsightsV1ListAnalysesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentAnalyses: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'analysisResult?': GoogleCloudContactcenterinsightsV1AnalysisResultSchema.describe(
          'Output only. The result of the analysis, which is populated when the analysis finishes.',
        ),
        'annotatorSelector?': GoogleCloudContactcenterinsightsV1AnnotatorSelectorSchema.describe(
          'To select the annotators to run and the phrase matchers to use (if any). If not specified, all annotators will be run.',
        ),
        'createTime?': type('string').describe(
          'Output only. The time at which the analysis was created, which occurs when the long-running operation completes.',
        ),
        'name?': type('string').describe(
          'Immutable. The resource name of the analysis. Format: projects/{project}/locations/{location}/conversations/{conversation}/analyses/{analysis}',
        ),
        'requestTime?': type('string').describe(
          'Output only. The time at which the analysis was requested.',
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentConversations: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'view?': "'CONVERSATION_VIEW_UNSPECIFIED' | 'FULL' | 'BASIC'",
      }),
    )
    .output(GoogleCloudContactcenterinsightsV1ListConversationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentConversations: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'conversationId?': 'string',
        'agentId?': type('string').describe(
          'An opaque, user-specified string representing the human agent who handled the conversation.',
        ),
        'callMetadata?':
          GoogleCloudContactcenterinsightsV1ConversationCallMetadataSchema.describe(
            'Call-specific metadata.',
          ),
        'createTime?': type('string').describe(
          'Output only. The time at which the conversation was created.',
        ),
        'dataSource?': GoogleCloudContactcenterinsightsV1ConversationDataSourceSchema.describe(
          'The source of the audio and transcription for the conversation.',
        ),
        'dialogflowIntents?': type({
          '[string]': GoogleCloudContactcenterinsightsV1DialogflowIntentSchema,
        }).describe(
          'Output only. All the matched Dialogflow intents in the call. The key corresponds to a Dialogflow intent, format: projects/{project}/agent/{agent}/intents/{intent}',
        ),
        'duration?': type('string').describe('Output only. The duration of the conversation.'),
        'expireTime?': type('string').describe(
          'The time at which this conversation should expire. After this time, the conversation data and any associated analyses will be deleted.',
        ),
        'labels?': type({ '[string]': 'string' }).describe(
          'A map for the user to specify any custom fields. A maximum of 20 labels per conversation is allowed, with a maximum of 256 characters per entry.',
        ),
        'languageCode?': type('string').describe(
          'A user-specified language code for the conversation.',
        ),
        'latestAnalysis?': GoogleCloudContactcenterinsightsV1AnalysisSchema.describe(
          "Output only. The conversation's latest analysis, if one exists.",
        ),
        'medium?': type("'MEDIUM_UNSPECIFIED' | 'PHONE_CALL' | 'CHAT'").describe(
          'Immutable. The conversation medium, if unspecified will default to PHONE_CALL.',
        ),
        'name?': type('string').describe(
          'Immutable. The resource name of the conversation. Format: projects/{project}/locations/{location}/conversations/{conversation}',
        ),
        'obfuscatedUserId?': type('string').describe(
          'Obfuscated user ID which the customer sent to us.',
        ),
        'runtimeAnnotations?': type(GoogleCloudContactcenterinsightsV1RuntimeAnnotationSchema)
          .array()
          .describe(
            'Output only. The annotations that were generated during the customer and agent interaction.',
          ),
        'startTime?': type('string').describe('The time at which the conversation started.'),
        'transcript?': GoogleCloudContactcenterinsightsV1ConversationTranscriptSchema.describe(
          'Output only. The conversation transcript.',
        ),
        'ttl?': type('string').describe(
          'Input only. The TTL for this resource. If specified, then this TTL will be used to calculate the expire time.',
        ),
        'turnCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Output only. The number of turns in the conversation.',
        ),
        'updateTime?': type('string').describe(
          'Output only. The most recent time at which the conversation was updated.',
        ),
      }),
    )
    .output(GoogleCloudContactcenterinsightsV1ConversationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentConversationsBulkAnalyze: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'analysisPercentage?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Required. Percentage of selected conversation to analyze, between [0, 100].'),
        'annotatorSelector?': GoogleCloudContactcenterinsightsV1AnnotatorSelectorSchema.describe(
          'To select the annotators to run and the phrase matchers to use (if any). If not specified, all annotators will be run.',
        ),
        'filter?': type('string').describe(
          'Required. Filter used to select the subset of conversations to analyze.',
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentConversationsIngest: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'conversationConfig?':
          GoogleCloudContactcenterinsightsV1IngestConversationsRequestConversationConfigSchema.describe(
            'Configuration that applies to all conversations.',
          ),
        'gcsSource?':
          GoogleCloudContactcenterinsightsV1IngestConversationsRequestGcsSourceSchema.describe(
            'A cloud storage bucket source.',
          ),
        'transcriptObjectConfig?':
          GoogleCloudContactcenterinsightsV1IngestConversationsRequestTranscriptObjectConfigSchema.describe(
            'Configuration for when `source` contains conversation transcripts.',
          ),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentConversationsUpload: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'conversation?': GoogleCloudContactcenterinsightsV1ConversationSchema.describe(
          'Required. The conversation resource to create.',
        ),
        'conversationId?': type('string').describe(
          "Optional. A unique ID for the new conversation. This ID will become the final component of the conversation's resource name. If no ID is specified, a server-generated ID will be used. This value should be 4-64 characters and must match the regular expression `^[a-z0-9-]{4,64}$`. Valid characters are `a-z-`",
        ),
        'redactionConfig?': GoogleCloudContactcenterinsightsV1RedactionConfigSchema.describe(
          'Optional. DLP settings for transcript redaction. Optional, will default to the config specified in Settings.',
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentInsightsdataExport: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'bigQueryDestination?':
          GoogleCloudContactcenterinsightsV1ExportInsightsDataRequestBigQueryDestinationSchema.describe(
            'Specified if sink is a BigQuery table.',
          ),
        'filter?': type('string').describe(
          'A filter to reduce results to a specific subset. Useful for exporting conversations with specific properties.',
        ),
        'kmsKey?': type('string').describe(
          'A fully qualified KMS key name for BigQuery tables protected by CMEK. Format: projects/{project}/locations/{location}/keyRings/{keyring}/cryptoKeys/{key}/cryptoKeyVersions/{version}',
        ),
        'writeDisposition?': type(
          "'WRITE_DISPOSITION_UNSPECIFIED' | 'WRITE_TRUNCATE' | 'WRITE_APPEND'",
        ).describe('Options for what to do if the destination table already exists.'),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentIssueModels: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
      }),
    )
    .output(GoogleCloudContactcenterinsightsV1ListIssueModelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentIssueModels: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'createTime?': type('string').describe(
          'Output only. The time at which this issue model was created.',
        ),
        'displayName?': type('string').describe('The representative name for the issue model.'),
        'inputDataConfig?':
          GoogleCloudContactcenterinsightsV1IssueModelInputDataConfigSchema.describe(
            'Configs for the input data that used to create the issue model.',
          ),
        'issueCount?': type('string').describe(
          'Output only. Number of issues in this issue model.',
        ),
        'name?': type('string').describe(
          'Immutable. The resource name of the issue model. Format: projects/{project}/locations/{location}/issueModels/{issue_model}',
        ),
        'state?': type(
          "'STATE_UNSPECIFIED' | 'UNDEPLOYED' | 'DEPLOYING' | 'DEPLOYED' | 'UNDEPLOYING' | 'DELETING'",
        ).describe('Output only. State of the model.'),
        'trainingStats?': GoogleCloudContactcenterinsightsV1IssueModelLabelStatsSchema.describe(
          "Output only. Immutable. The issue model's label statistics on its training data.",
        ),
        'updateTime?': type('string').describe(
          'Output only. The most recent time at which the issue model was updated.',
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentIssues: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
      }),
    )
    .output(GoogleCloudContactcenterinsightsV1ListIssuesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentPhraseMatchers: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleCloudContactcenterinsightsV1ListPhraseMatchersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentPhraseMatchers: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'activationUpdateTime?': type('string').describe(
          'Output only. The most recent time at which the activation status was updated.',
        ),
        'active?': type('boolean').describe('Applies the phrase matcher only when it is active.'),
        'displayName?': type('string').describe('The human-readable name of the phrase matcher.'),
        'name?': type('string').describe(
          'The resource name of the phrase matcher. Format: projects/{project}/locations/{location}/phraseMatchers/{phrase_matcher}',
        ),
        'phraseMatchRuleGroups?': type(GoogleCloudContactcenterinsightsV1PhraseMatchRuleGroupSchema)
          .array()
          .describe('A list of phase match rule groups that are included in this matcher.'),
        'revisionCreateTime?': type('string').describe(
          'Output only. The timestamp of when the revision was created. It is also the create time when a new matcher is added.',
        ),
        'revisionId?': type('string').describe(
          'Output only. Immutable. The revision ID of the phrase matcher. A new revision is committed whenever the matcher is changed, except when it is activated or deactivated. A server generated random ID will be used. Example: locations/global/phraseMatchers/my-first-matcher@1234567',
        ),
        'roleMatch?': type(
          "'ROLE_UNSPECIFIED' | 'HUMAN_AGENT' | 'AUTOMATED_AGENT' | 'END_USER' | 'ANY_AGENT'",
        ).describe(
          'The role whose utterances the phrase matcher should be matched against. If the role is ROLE_UNSPECIFIED it will be matched against any utterances in the transcript.',
        ),
        'type?': type("'PHRASE_MATCHER_TYPE_UNSPECIFIED' | 'ALL_OF' | 'ANY_OF'").describe(
          'Required. The type of this phrase matcher.',
        ),
        'updateTime?': type('string').describe(
          'Output only. The most recent time at which the phrase matcher was updated.',
        ),
        'versionTag?': type('string').describe(
          'The customized version tag to use for the phrase matcher. If not specified, it will default to `revision_id`.',
        ),
      }),
    )
    .output(GoogleCloudContactcenterinsightsV1PhraseMatcherSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentViews: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleCloudContactcenterinsightsV1ListViewsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentViews: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'createTime?': type('string').describe(
          'Output only. The time at which this view was created.',
        ),
        'displayName?': type('string').describe('The human-readable display name of the view.'),
        'name?': type('string').describe(
          'Immutable. The resource name of the view. Format: projects/{project}/locations/{location}/views/{view}',
        ),
        'updateTime?': type('string').describe(
          'Output only. The most recent time at which the view was updated.',
        ),
        'value?': type('string').describe(
          'String with specific view properties, must be non-empty.',
        ),
      }),
    )
    .output(GoogleCloudContactcenterinsightsV1ViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
