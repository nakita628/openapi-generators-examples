import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const GoogleCloudContactcenterinsightsV1AnnotationBoundarySchema = type({
  'transcriptIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The index in the sequence of transcribed pieces of the conversation where the boundary is located. This index starts at zero.',
  ),
  'wordIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The word index of this boundary with respect to the first word in the transcript piece. This index starts at zero.',
  ),
}).describe('A point in a conversation that marks the start or the end of an annotation.')

export type GoogleCloudContactcenterinsightsV1AnnotationBoundary =
  typeof GoogleCloudContactcenterinsightsV1AnnotationBoundarySchema.infer

export const GoogleCloudContactcenterinsightsV1SentimentDataSchema = type({
  'magnitude?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'A non-negative number from 0 to infinity which represents the abolute magnitude of sentiment regardless of score.',
    ),
  'score?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The sentiment score between -1.0 (negative) and 1.0 (positive).'),
}).describe('The data for a sentiment annotation.')

export type GoogleCloudContactcenterinsightsV1SentimentData =
  typeof GoogleCloudContactcenterinsightsV1SentimentDataSchema.infer

export const GoogleCloudContactcenterinsightsV1EntityMentionDataSchema = type({
  'entityUniqueId?': type('string').describe(
    'The key of this entity in conversation entities. Can be used to retrieve the exact `Entity` this mention is attached to.',
  ),
  'sentiment?': GoogleCloudContactcenterinsightsV1SentimentDataSchema.describe(
    'Sentiment expressed for this mention of the entity.',
  ),
  'type?': type("'MENTION_TYPE_UNSPECIFIED' | 'PROPER' | 'COMMON'").describe(
    'The type of the entity mention.',
  ),
}).describe(
  'The data for an entity mention annotation. This represents a mention of an `Entity` in the conversation.',
)

export type GoogleCloudContactcenterinsightsV1EntityMentionData =
  typeof GoogleCloudContactcenterinsightsV1EntityMentionDataSchema.infer

export const GoogleCloudContactcenterinsightsV1HoldDataSchema = type({}).describe(
  'The data for a hold annotation.',
)

export type GoogleCloudContactcenterinsightsV1HoldData =
  typeof GoogleCloudContactcenterinsightsV1HoldDataSchema.infer

export const GoogleCloudContactcenterinsightsV1IntentMatchDataSchema = type({
  'intentUniqueId?': type('string').describe(
    'The id of the matched intent. Can be used to retrieve the corresponding intent information.',
  ),
}).describe(
  'The data for an intent match. Represents an intent match for a text segment in the conversation. A text segment can be part of a sentence, a complete sentence, or an utterance with multiple sentences.',
)

export type GoogleCloudContactcenterinsightsV1IntentMatchData =
  typeof GoogleCloudContactcenterinsightsV1IntentMatchDataSchema.infer

export const GoogleCloudContactcenterinsightsV1InterruptionDataSchema = type({}).describe(
  'The data for an interruption annotation.',
)

export type GoogleCloudContactcenterinsightsV1InterruptionData =
  typeof GoogleCloudContactcenterinsightsV1InterruptionDataSchema.infer

export const GoogleCloudContactcenterinsightsV1IssueAssignmentSchema = type({
  'displayName?': type('string').describe(
    'Immutable. Display name of the assigned issue. This field is set at time of analyis and immutable since then.',
  ),
  'issue?': type('string').describe('Resource name of the assigned issue.'),
  'score?': type('number').describe(
    'Score indicating the likelihood of the issue assignment. currently bounded on [0,1].',
  ),
}).describe('Information about the issue.')

export type GoogleCloudContactcenterinsightsV1IssueAssignment =
  typeof GoogleCloudContactcenterinsightsV1IssueAssignmentSchema.infer

export const GoogleCloudContactcenterinsightsV1IssueMatchDataSchema = type({
  'issueAssignment?': GoogleCloudContactcenterinsightsV1IssueAssignmentSchema.describe(
    "Information about the issue's assignment.",
  ),
}).describe('The data for an issue match annotation.')

export type GoogleCloudContactcenterinsightsV1IssueMatchData =
  typeof GoogleCloudContactcenterinsightsV1IssueMatchDataSchema.infer

export const GoogleCloudContactcenterinsightsV1PhraseMatchDataSchema = type({
  'displayName?': type('string').describe('The human-readable name of the phrase matcher.'),
  'phraseMatcher?': type('string').describe(
    'The unique identifier (the resource name) of the phrase matcher.',
  ),
}).describe(
  'The data for a matched phrase matcher. Represents information identifying a phrase matcher for a given match.',
)

export type GoogleCloudContactcenterinsightsV1PhraseMatchData =
  typeof GoogleCloudContactcenterinsightsV1PhraseMatchDataSchema.infer

export const GoogleCloudContactcenterinsightsV1SilenceDataSchema = type({}).describe(
  'The data for a silence annotation.',
)

export type GoogleCloudContactcenterinsightsV1SilenceData =
  typeof GoogleCloudContactcenterinsightsV1SilenceDataSchema.infer

export const GoogleCloudContactcenterinsightsV1CallAnnotationSchema = type({
  'annotationEndBoundary?': GoogleCloudContactcenterinsightsV1AnnotationBoundarySchema.describe(
    'The boundary in the conversation where the annotation ends, inclusive.',
  ),
  'annotationStartBoundary?': GoogleCloudContactcenterinsightsV1AnnotationBoundarySchema.describe(
    'The boundary in the conversation where the annotation starts, inclusive.',
  ),
  'channelTag?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The channel of the audio where the annotation occurs. For single-channel audio, this field is not populated.',
  ),
  'entityMentionData?': GoogleCloudContactcenterinsightsV1EntityMentionDataSchema.describe(
    'Data specifying an entity mention.',
  ),
  'holdData?': GoogleCloudContactcenterinsightsV1HoldDataSchema.describe('Data specifying a hold.'),
  'intentMatchData?': GoogleCloudContactcenterinsightsV1IntentMatchDataSchema.describe(
    'Data specifying an intent match.',
  ),
  'interruptionData?': GoogleCloudContactcenterinsightsV1InterruptionDataSchema.describe(
    'Data specifying an interruption.',
  ),
  'issueMatchData?': GoogleCloudContactcenterinsightsV1IssueMatchDataSchema.describe(
    'Data specifying an issue match.',
  ),
  'phraseMatchData?': GoogleCloudContactcenterinsightsV1PhraseMatchDataSchema.describe(
    'Data specifying a phrase match.',
  ),
  'sentimentData?': GoogleCloudContactcenterinsightsV1SentimentDataSchema.describe(
    'Data specifying sentiment.',
  ),
  'silenceData?': GoogleCloudContactcenterinsightsV1SilenceDataSchema.describe(
    'Data specifying silence.',
  ),
}).describe('A piece of metadata that applies to a window of a call.')

export type GoogleCloudContactcenterinsightsV1CallAnnotation =
  typeof GoogleCloudContactcenterinsightsV1CallAnnotationSchema.infer

export const GoogleCloudContactcenterinsightsV1EntitySchema = type({
  'displayName?': type('string').describe('The representative name for the entity.'),
  'metadata?': type({ '[string]': 'string' }).describe(
    'Metadata associated with the entity. For most entity types, the metadata is a Wikipedia URL (`wikipedia_url`) and Knowledge Graph MID (`mid`), if they are available. For the metadata associated with other entity types, see the Type table below.',
  ),
  'salience?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The salience score associated with the entity in the [0, 1.0] range. The salience score for an entity provides information about the importance or centrality of that entity to the entire document text. Scores closer to 0 are less salient, while scores closer to 1.0 are highly salient.',
    ),
  'sentiment?': GoogleCloudContactcenterinsightsV1SentimentDataSchema.describe(
    'The aggregate sentiment expressed for this entity in the conversation.',
  ),
  'type?': type(
    "'TYPE_UNSPECIFIED' | 'PERSON' | 'LOCATION' | 'ORGANIZATION' | 'EVENT' | 'WORK_OF_ART' | 'CONSUMER_GOOD' | 'OTHER' | 'PHONE_NUMBER' | 'ADDRESS' | 'DATE' | 'NUMBER' | 'PRICE'",
  ).describe('The entity type.'),
}).describe(
  'The data for an entity annotation. Represents a phrase in the conversation that is a known entity, such as a person, an organization, or location.',
)

export type GoogleCloudContactcenterinsightsV1Entity =
  typeof GoogleCloudContactcenterinsightsV1EntitySchema.infer

export const GoogleCloudContactcenterinsightsV1IntentSchema = type({
  'displayName?': type('string').describe('The human-readable name of the intent.'),
  'id?': type('string').describe('The unique identifier of the intent.'),
}).describe(
  'The data for an intent. Represents a detected intent in the conversation, for example MAKES_PROMISE.',
)

export type GoogleCloudContactcenterinsightsV1Intent =
  typeof GoogleCloudContactcenterinsightsV1IntentSchema.infer

export const GoogleCloudContactcenterinsightsV1IssueModelResultSchema = type({
  'issueModel?': type('string').describe(
    'Issue model that generates the result. Format: projects/{project}/locations/{location}/issueModels/{issue_model}',
  ),
  'issues?': type(GoogleCloudContactcenterinsightsV1IssueAssignmentSchema)
    .array()
    .describe('All the matched issues.'),
}).describe('Issue Modeling result on a conversation.')

export type GoogleCloudContactcenterinsightsV1IssueModelResult =
  typeof GoogleCloudContactcenterinsightsV1IssueModelResultSchema.infer

export const GoogleCloudContactcenterinsightsV1ConversationLevelSentimentSchema = type({
  'channelTag?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The channel of the audio that the data applies to.',
  ),
  'sentimentData?': GoogleCloudContactcenterinsightsV1SentimentDataSchema.describe(
    'Data specifying sentiment.',
  ),
}).describe('One channel of conversation-level sentiment data.')

export type GoogleCloudContactcenterinsightsV1ConversationLevelSentiment =
  typeof GoogleCloudContactcenterinsightsV1ConversationLevelSentimentSchema.infer

export const GoogleCloudContactcenterinsightsV1AnalysisResultCallAnalysisMetadataSchema = type({
  'annotations?': type(GoogleCloudContactcenterinsightsV1CallAnnotationSchema)
    .array()
    .describe('A list of call annotations that apply to this call.'),
  'entities?': type({ '[string]': GoogleCloudContactcenterinsightsV1EntitySchema }).describe(
    'All the entities in the call.',
  ),
  'intents?': type({ '[string]': GoogleCloudContactcenterinsightsV1IntentSchema }).describe(
    'All the matched intents in the call.',
  ),
  'issueModelResult?': GoogleCloudContactcenterinsightsV1IssueModelResultSchema.describe(
    'Overall conversation-level issue modeling result.',
  ),
  'phraseMatchers?': type({
    '[string]': GoogleCloudContactcenterinsightsV1PhraseMatchDataSchema,
  }).describe('All the matched phrase matchers in the call.'),
  'sentiments?': type(GoogleCloudContactcenterinsightsV1ConversationLevelSentimentSchema)
    .array()
    .describe('Overall conversation-level sentiment for each channel of the call.'),
}).describe('Call-specific metadata created during analysis.')

export type GoogleCloudContactcenterinsightsV1AnalysisResultCallAnalysisMetadata =
  typeof GoogleCloudContactcenterinsightsV1AnalysisResultCallAnalysisMetadataSchema.infer

export const GoogleCloudContactcenterinsightsV1AnalysisResultSchema = type({
  'callAnalysisMetadata?':
    GoogleCloudContactcenterinsightsV1AnalysisResultCallAnalysisMetadataSchema.describe(
      'Call-specific metadata created by the analysis.',
    ),
  'endTime?': type('string').describe('The time at which the analysis ended.'),
}).describe('The result of an analysis.')

export type GoogleCloudContactcenterinsightsV1AnalysisResult =
  typeof GoogleCloudContactcenterinsightsV1AnalysisResultSchema.infer

export const GoogleCloudContactcenterinsightsV1AnnotatorSelectorSchema = type({
  'issueModels?': type('string[]').describe(
    'The issue model to run. If not provided, the most recently deployed topic model will be used. The provided issue model will only be used for inference if the issue model is deployed and if run_issue_model_annotator is set to true. If more than one issue model is provided, only the first provided issue model will be used for inference.',
  ),
  'phraseMatchers?': type('string[]').describe(
    'The list of phrase matchers to run. If not provided, all active phrase matchers will be used. If inactive phrase matchers are provided, they will not be used. Phrase matchers will be run only if run_phrase_matcher_annotator is set to true. Format: projects/{project}/locations/{location}/phraseMatchers/{phrase_matcher}',
  ),
  'runEntityAnnotator?': type('boolean').describe('Whether to run the entity annotator.'),
  'runIntentAnnotator?': type('boolean').describe('Whether to run the intent annotator.'),
  'runInterruptionAnnotator?': type('boolean').describe(
    'Whether to run the interruption annotator.',
  ),
  'runIssueModelAnnotator?': type('boolean').describe(
    'Whether to run the issue model annotator. A model should have already been deployed for this to take effect.',
  ),
  'runPhraseMatcherAnnotator?': type('boolean').describe(
    'Whether to run the active phrase matcher annotator(s).',
  ),
  'runSentimentAnnotator?': type('boolean').describe('Whether to run the sentiment annotator.'),
  'runSilenceAnnotator?': type('boolean').describe('Whether to run the silence annotator.'),
}).describe('Selector of all available annotators and phrase matchers to run.')

export type GoogleCloudContactcenterinsightsV1AnnotatorSelector =
  typeof GoogleCloudContactcenterinsightsV1AnnotatorSelectorSchema.infer

export const GoogleCloudContactcenterinsightsV1AnalysisSchema = type({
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
}).describe('The analysis resource.')

export type GoogleCloudContactcenterinsightsV1Analysis =
  typeof GoogleCloudContactcenterinsightsV1AnalysisSchema.infer

export const GoogleCloudContactcenterinsightsV1AnswerFeedbackSchema = type({
  'clicked?': type('boolean').describe(
    'Indicates whether an answer or item was clicked by the human agent.',
  ),
  'correctnessLevel?': type(
    "'CORRECTNESS_LEVEL_UNSPECIFIED' | 'NOT_CORRECT' | 'PARTIALLY_CORRECT' | 'FULLY_CORRECT'",
  ).describe('The correctness level of an answer.'),
  'displayed?': type('boolean').describe(
    'Indicates whether an answer or item was displayed to the human agent in the agent desktop UI.',
  ),
}).describe('The feedback that the customer has about a certain answer in the conversation.')

export type GoogleCloudContactcenterinsightsV1AnswerFeedback =
  typeof GoogleCloudContactcenterinsightsV1AnswerFeedbackSchema.infer

export const GoogleCloudContactcenterinsightsV1ArticleSuggestionDataSchema = type({
  'confidenceScore?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      "The system's confidence score that this article is a good match for this conversation, ranging from 0.0 (completely uncertain) to 1.0 (completely certain).",
    ),
  'metadata?': type({ '[string]': 'string' }).describe(
    'Map that contains metadata about the Article Suggestion and the document that it originates from.',
  ),
  'queryRecord?': type('string').describe(
    'The name of the answer record. Format: projects/{project}/locations/{location}/answerRecords/{answer_record}',
  ),
  'source?': type('string').describe(
    'The knowledge document that this answer was extracted from. Format: projects/{project}/knowledgeBases/{knowledge_base}/documents/{document}',
  ),
  'title?': type('string').describe('Article title.'),
  'uri?': type('string').describe('Article URI.'),
}).describe('Agent Assist Article Suggestion data.')

export type GoogleCloudContactcenterinsightsV1ArticleSuggestionData =
  typeof GoogleCloudContactcenterinsightsV1ArticleSuggestionDataSchema.infer

export const GoogleCloudContactcenterinsightsV1BulkAnalyzeConversationsRequestSchema = type({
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
  'parent?': type('string').describe('Required. The parent resource to create analyses in.'),
}).describe('The request to analyze conversations in bulk.')

export type GoogleCloudContactcenterinsightsV1BulkAnalyzeConversationsRequest =
  typeof GoogleCloudContactcenterinsightsV1BulkAnalyzeConversationsRequestSchema.infer

export const GoogleCloudContactcenterinsightsV1BulkAnalyzeConversationsMetadataSchema = type({
  'completedAnalysesCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The number of requested analyses that have completed successfully so far.'),
  'createTime?': type('string').describe('The time the operation was created.'),
  'endTime?': type('string').describe('The time the operation finished running.'),
  'failedAnalysesCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The number of requested analyses that have failed so far.'),
  'request?': GoogleCloudContactcenterinsightsV1BulkAnalyzeConversationsRequestSchema.describe(
    'The original request for bulk analyze.',
  ),
  'totalRequestedAnalysesCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Total number of analyses requested. Computed by the number of conversations returned by `filter` multiplied by `analysis_percentage` in the request.',
  ),
}).describe('The metadata for a bulk analyze conversations operation.')

export type GoogleCloudContactcenterinsightsV1BulkAnalyzeConversationsMetadata =
  typeof GoogleCloudContactcenterinsightsV1BulkAnalyzeConversationsMetadataSchema.infer

export const GoogleCloudContactcenterinsightsV1BulkAnalyzeConversationsResponseSchema = type({
  'failedAnalysisCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Count of failed analyses.'),
  'successfulAnalysisCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Count of successful analyses.'),
}).describe('The response for a bulk analyze conversations operation.')

export type GoogleCloudContactcenterinsightsV1BulkAnalyzeConversationsResponse =
  typeof GoogleCloudContactcenterinsightsV1BulkAnalyzeConversationsResponseSchema.infer

export const GoogleCloudContactcenterinsightsV1IssueModelLabelStatsIssueStatsSchema = type({
  'displayName?': type('string').describe('Display name of the issue.'),
  'issue?': type('string').describe(
    'Issue resource. Format: projects/{project}/locations/{location}/issueModels/{issue_model}/issues/{issue}',
  ),
  'labeledConversationsCount?': type('string').describe(
    'Number of conversations attached to the issue at this point in time.',
  ),
}).describe('Aggregated statistics about an issue.')

export type GoogleCloudContactcenterinsightsV1IssueModelLabelStatsIssueStats =
  typeof GoogleCloudContactcenterinsightsV1IssueModelLabelStatsIssueStatsSchema.infer

export const GoogleCloudContactcenterinsightsV1IssueModelLabelStatsSchema = type({
  'analyzedConversationsCount?': type('string').describe(
    'Number of conversations the issue model has analyzed at this point in time.',
  ),
  'issueStats?': type({
    '[string]': GoogleCloudContactcenterinsightsV1IssueModelLabelStatsIssueStatsSchema,
  }).describe("Statistics on each issue. Key is the issue's resource name."),
  'unclassifiedConversationsCount?': type('string').describe(
    'Number of analyzed conversations for which no issue was applicable at this point in time.',
  ),
}).describe('Aggregated statistics about an issue model.')

export type GoogleCloudContactcenterinsightsV1IssueModelLabelStats =
  typeof GoogleCloudContactcenterinsightsV1IssueModelLabelStatsSchema.infer

export const GoogleCloudContactcenterinsightsV1CalculateIssueModelStatsResponseSchema = type({
  'currentStats?': GoogleCloudContactcenterinsightsV1IssueModelLabelStatsSchema.describe(
    'The latest label statistics for the queried issue model. Includes results on both training data and data labeled after deployment.',
  ),
}).describe("Response of querying an issue model's statistics.")

export type GoogleCloudContactcenterinsightsV1CalculateIssueModelStatsResponse =
  typeof GoogleCloudContactcenterinsightsV1CalculateIssueModelStatsResponseSchema.infer

export const GoogleCloudContactcenterinsightsV1CalculateStatsResponseTimeSeriesIntervalSchema =
  type({
    'conversationCount?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe('The number of conversations created in this interval.'),
    'startTime?': type('string').describe('The start time of this interval.'),
  }).describe('A single interval in a time series.')

export type GoogleCloudContactcenterinsightsV1CalculateStatsResponseTimeSeriesInterval =
  typeof GoogleCloudContactcenterinsightsV1CalculateStatsResponseTimeSeriesIntervalSchema.infer

export const GoogleCloudContactcenterinsightsV1CalculateStatsResponseTimeSeriesSchema = type({
  'intervalDuration?': type('string').describe('The duration of each interval.'),
  'points?': type(GoogleCloudContactcenterinsightsV1CalculateStatsResponseTimeSeriesIntervalSchema)
    .array()
    .describe(
      'An ordered list of intervals from earliest to latest, where each interval represents the number of conversations that transpired during the time window.',
    ),
}).describe('A time series representing conversations over time.')

export type GoogleCloudContactcenterinsightsV1CalculateStatsResponseTimeSeries =
  typeof GoogleCloudContactcenterinsightsV1CalculateStatsResponseTimeSeriesSchema.infer

export const GoogleCloudContactcenterinsightsV1CalculateStatsResponseSchema = type({
  'averageDuration?': type('string').describe(
    'The average duration of all conversations. The average is calculated using only conversations that have a time duration.',
  ),
  'averageTurnCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The average number of turns per conversation.'),
  'conversationCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The total number of conversations.'),
  'conversationCountTimeSeries?':
    GoogleCloudContactcenterinsightsV1CalculateStatsResponseTimeSeriesSchema.describe(
      'A time series representing the count of conversations created over time that match that requested filter criteria.',
    ),
  'customHighlighterMatches?': type({
    '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  }).describe(
    'A map associating each custom highlighter resource name with its respective number of matches in the set of conversations.',
  ),
  'issueMatches?': type({
    '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  }).describe(
    'A map associating each issue resource name with its respective number of matches in the set of conversations. Key has the format: `projects//locations//issueModels//issues/` Deprecated, use `issue_matches_stats` field instead.',
  ),
  'issueMatchesStats?': type({
    '[string]': GoogleCloudContactcenterinsightsV1IssueModelLabelStatsIssueStatsSchema,
  }).describe(
    'A map associating each issue resource name with its respective number of matches in the set of conversations. Key has the format: `projects//locations//issueModels//issues/`',
  ),
  'smartHighlighterMatches?': type({
    '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  }).describe(
    'A map associating each smart highlighter display name with its respective number of matches in the set of conversations.',
  ),
}).describe('The response for calculating conversation statistics.')

export type GoogleCloudContactcenterinsightsV1CalculateStatsResponse =
  typeof GoogleCloudContactcenterinsightsV1CalculateStatsResponseSchema.infer

export const GoogleCloudContactcenterinsightsV1ConversationCallMetadataSchema = type({
  'agentChannel?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The audio channel that contains the agent.',
  ),
  'customerChannel?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The audio channel that contains the customer.',
  ),
}).describe('Call-specific metadata.')

export type GoogleCloudContactcenterinsightsV1ConversationCallMetadata =
  typeof GoogleCloudContactcenterinsightsV1ConversationCallMetadataSchema.infer

export const GoogleCloudContactcenterinsightsV1DialogflowSourceSchema = type({
  'audioUri?': type('string').describe(
    'Cloud Storage URI that points to a file that contains the conversation audio.',
  ),
  'dialogflowConversation?': type('string').describe(
    'Output only. The name of the Dialogflow conversation that this conversation resource is derived from. Format: projects/{project}/locations/{location}/conversations/{conversation}',
  ),
}).describe('A Dialogflow source of conversation data.')

export type GoogleCloudContactcenterinsightsV1DialogflowSource =
  typeof GoogleCloudContactcenterinsightsV1DialogflowSourceSchema.infer

export const GoogleCloudContactcenterinsightsV1GcsSourceSchema = type({
  'audioUri?': type('string').describe(
    'Cloud Storage URI that points to a file that contains the conversation audio.',
  ),
  'transcriptUri?': type('string').describe(
    'Immutable. Cloud Storage URI that points to a file that contains the conversation transcript.',
  ),
}).describe('A Cloud Storage source of conversation data.')

export type GoogleCloudContactcenterinsightsV1GcsSource =
  typeof GoogleCloudContactcenterinsightsV1GcsSourceSchema.infer

export const GoogleCloudContactcenterinsightsV1ConversationDataSourceSchema = type({
  'dialogflowSource?': GoogleCloudContactcenterinsightsV1DialogflowSourceSchema.describe(
    'The source when the conversation comes from Dialogflow.',
  ),
  'gcsSource?': GoogleCloudContactcenterinsightsV1GcsSourceSchema.describe(
    'A Cloud Storage location specification for the audio and transcript.',
  ),
}).describe('The conversation source, which is a combination of transcript and audio.')

export type GoogleCloudContactcenterinsightsV1ConversationDataSource =
  typeof GoogleCloudContactcenterinsightsV1ConversationDataSourceSchema.infer

export const GoogleCloudContactcenterinsightsV1DialogflowIntentSchema = type({
  'displayName?': type('string').describe('The human-readable name of the intent.'),
}).describe(
  'The data for a Dialogflow intent. Represents a detected intent in the conversation, e.g. MAKES_PROMISE.',
)

export type GoogleCloudContactcenterinsightsV1DialogflowIntent =
  typeof GoogleCloudContactcenterinsightsV1DialogflowIntentSchema.infer

export const GoogleCloudContactcenterinsightsV1DialogflowInteractionDataSchema = type({
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The confidence of the match ranging from 0.0 (completely uncertain) to 1.0 (completely certain).',
    ),
  'dialogflowIntentId?': type('string').describe(
    'The Dialogflow intent resource path. Format: projects/{project}/agent/{agent}/intents/{intent}',
  ),
}).describe('Dialogflow interaction data.')

export type GoogleCloudContactcenterinsightsV1DialogflowInteractionData =
  typeof GoogleCloudContactcenterinsightsV1DialogflowInteractionDataSchema.infer

export const GoogleCloudContactcenterinsightsV1FaqAnswerDataSchema = type({
  'answer?': type('string').describe(
    'The piece of text from the `source` knowledge base document.',
  ),
  'confidenceScore?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      "The system's confidence score that this answer is a good match for this conversation, ranging from 0.0 (completely uncertain) to 1.0 (completely certain).",
    ),
  'metadata?': type({ '[string]': 'string' }).describe(
    'Map that contains metadata about the FAQ answer and the document that it originates from.',
  ),
  'queryRecord?': type('string').describe(
    'The name of the answer record. Format: projects/{project}/locations/{location}/answerRecords/{answer_record}',
  ),
  'question?': type('string').describe('The corresponding FAQ question.'),
  'source?': type('string').describe(
    'The knowledge document that this answer was extracted from. Format: projects/{project}/knowledgeBases/{knowledge_base}/documents/{document}.',
  ),
}).describe('Agent Assist frequently-asked-question answer data.')

export type GoogleCloudContactcenterinsightsV1FaqAnswerData =
  typeof GoogleCloudContactcenterinsightsV1FaqAnswerDataSchema.infer

export const GoogleCloudContactcenterinsightsV1SmartComposeSuggestionDataSchema = type({
  'confidenceScore?': type('number').describe(
    "The system's confidence score that this suggestion is a good match for this conversation, ranging from 0.0 (completely uncertain) to 1.0 (completely certain).",
  ),
  'metadata?': type({ '[string]': 'string' }).describe(
    'Map that contains metadata about the Smart Compose suggestion and the document from which it originates.',
  ),
  'queryRecord?': type('string').describe(
    'The name of the answer record. Format: projects/{project}/locations/{location}/answerRecords/{answer_record}',
  ),
  'suggestion?': type('string').describe('The content of the suggestion.'),
}).describe('Agent Assist Smart Compose suggestion data.')

export type GoogleCloudContactcenterinsightsV1SmartComposeSuggestionData =
  typeof GoogleCloudContactcenterinsightsV1SmartComposeSuggestionDataSchema.infer

export const GoogleCloudContactcenterinsightsV1SmartReplyDataSchema = type({
  'confidenceScore?': type('number').describe(
    "The system's confidence score that this reply is a good match for this conversation, ranging from 0.0 (completely uncertain) to 1.0 (completely certain).",
  ),
  'metadata?': type({ '[string]': 'string' }).describe(
    'Map that contains metadata about the Smart Reply and the document from which it originates.',
  ),
  'queryRecord?': type('string').describe(
    'The name of the answer record. Format: projects/{project}/locations/{location}/answerRecords/{answer_record}',
  ),
  'reply?': type('string').describe('The content of the reply.'),
}).describe('Agent Assist Smart Reply data.')

export type GoogleCloudContactcenterinsightsV1SmartReplyData =
  typeof GoogleCloudContactcenterinsightsV1SmartReplyDataSchema.infer

export const GoogleCloudContactcenterinsightsV1RuntimeAnnotationSchema = type({
  'annotationId?': type('string').describe(
    'The unique identifier of the annotation. Format: projects/{project}/locations/{location}/conversationDatasets/{dataset}/conversationDataItems/{data_item}/conversationAnnotations/{annotation}',
  ),
  'answerFeedback?': GoogleCloudContactcenterinsightsV1AnswerFeedbackSchema.describe(
    'The feedback that the customer has about the answer in `data`.',
  ),
  'articleSuggestion?': GoogleCloudContactcenterinsightsV1ArticleSuggestionDataSchema.describe(
    'Agent Assist Article Suggestion data.',
  ),
  'createTime?': type('string').describe('The time at which this annotation was created.'),
  'dialogflowInteraction?':
    GoogleCloudContactcenterinsightsV1DialogflowInteractionDataSchema.describe(
      'Dialogflow interaction data.',
    ),
  'endBoundary?': GoogleCloudContactcenterinsightsV1AnnotationBoundarySchema.describe(
    'The boundary in the conversation where the annotation ends, inclusive.',
  ),
  'faqAnswer?': GoogleCloudContactcenterinsightsV1FaqAnswerDataSchema.describe(
    'Agent Assist FAQ answer data.',
  ),
  'smartComposeSuggestion?':
    GoogleCloudContactcenterinsightsV1SmartComposeSuggestionDataSchema.describe(
      'Agent Assist Smart Compose suggestion data.',
    ),
  'smartReply?': GoogleCloudContactcenterinsightsV1SmartReplyDataSchema.describe(
    'Agent Assist Smart Reply data.',
  ),
  'startBoundary?': GoogleCloudContactcenterinsightsV1AnnotationBoundarySchema.describe(
    'The boundary in the conversation where the annotation starts, inclusive.',
  ),
}).describe('An annotation that was generated during the customer and agent interaction.')

export type GoogleCloudContactcenterinsightsV1RuntimeAnnotation =
  typeof GoogleCloudContactcenterinsightsV1RuntimeAnnotationSchema.infer

export const GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentDialogflowSegmentMetadataSchema =
  type({
    'smartReplyAllowlistCovered?': type('boolean').describe(
      'Whether the transcript segment was covered under the configured smart reply allowlist in Agent Assist.',
    ),
  }).describe('Metadata from Dialogflow relating to the current transcript segment.')

export type GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentDialogflowSegmentMetadata =
  typeof GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentDialogflowSegmentMetadataSchema.infer

export const GoogleCloudContactcenterinsightsV1ConversationParticipantSchema = type({
  'dialogflowParticipant?': type('string').describe(
    'Deprecated. Use `dialogflow_participant_name` instead. The name of the Dialogflow participant. Format: projects/{project}/locations/{location}/conversations/{conversation}/participants/{participant}',
  ),
  'dialogflowParticipantName?': type('string').describe(
    'The name of the participant provided by Dialogflow. Format: projects/{project}/locations/{location}/conversations/{conversation}/participants/{participant}',
  ),
  'obfuscatedExternalUserId?': type('string').describe('Obfuscated user ID from Dialogflow.'),
  'role?': type(
    "'ROLE_UNSPECIFIED' | 'HUMAN_AGENT' | 'AUTOMATED_AGENT' | 'END_USER' | 'ANY_AGENT'",
  ).describe('The role of the participant.'),
  'userId?': type('string').describe('A user-specified ID representing the participant.'),
}).describe('The call participant speaking for a given utterance.')

export type GoogleCloudContactcenterinsightsV1ConversationParticipant =
  typeof GoogleCloudContactcenterinsightsV1ConversationParticipantSchema.infer

export const GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentWordInfoSchema =
  type({
    'confidence?': type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .describe(
        'A confidence estimate between 0.0 and 1.0 of the fidelity of this word. A default value of 0.0 indicates that the value is unset.',
      ),
    'endOffset?': type('string').describe(
      'Time offset of the end of this word relative to the beginning of the total conversation.',
    ),
    'startOffset?': type('string').describe(
      'Time offset of the start of this word relative to the beginning of the total conversation.',
    ),
    'word?': type('string').describe(
      'The word itself. Includes punctuation marks that surround the word.',
    ),
  }).describe('Word-level info for words in a transcript.')

export type GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentWordInfo =
  typeof GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentWordInfoSchema.infer

export const GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentSchema = type(
  {
    'channelTag?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      "For conversations derived from multi-channel audio, this is the channel number corresponding to the audio from that channel. For audioChannelCount = N, its output values can range from '1' to 'N'. A channel tag of 0 indicates that the audio is mono.",
    ),
    'confidence?': type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .describe(
        'A confidence estimate between 0.0 and 1.0 of the fidelity of this segment. A default value of 0.0 indicates that the value is unset.',
      ),
    'dialogflowSegmentMetadata?':
      GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentDialogflowSegmentMetadataSchema.describe(
        'CCAI metadata relating to the current transcript segment.',
      ),
    'languageCode?': type('string').describe(
      'The language code of this segment as a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag. Example: "en-US".',
    ),
    'messageTime?': type('string').describe('The time that the message occurred, if provided.'),
    'segmentParticipant?': GoogleCloudContactcenterinsightsV1ConversationParticipantSchema.describe(
      'The participant of this segment.',
    ),
    'sentiment?': GoogleCloudContactcenterinsightsV1SentimentDataSchema.describe(
      'The sentiment for this transcript segment.',
    ),
    'text?': type('string').describe('The text of this segment.'),
    'words?': type(
      GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentWordInfoSchema,
    )
      .array()
      .describe('A list of the word-specific information for each word in the segment.'),
  },
).describe('A segment of a full transcript.')

export type GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegment =
  typeof GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentSchema.infer

export const GoogleCloudContactcenterinsightsV1ConversationTranscriptSchema = type({
  'transcriptSegments?': type(
    GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentSchema,
  )
    .array()
    .describe('A list of sequential transcript segments that comprise the conversation.'),
}).describe('A message representing the transcript of a conversation.')

export type GoogleCloudContactcenterinsightsV1ConversationTranscript =
  typeof GoogleCloudContactcenterinsightsV1ConversationTranscriptSchema.infer

export const GoogleCloudContactcenterinsightsV1ConversationSchema = type({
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
  'languageCode?': type('string').describe('A user-specified language code for the conversation.'),
  'latestAnalysis?': GoogleCloudContactcenterinsightsV1AnalysisSchema.describe(
    "Output only. The conversation's latest analysis, if one exists.",
  ),
  'medium?': type("'MEDIUM_UNSPECIFIED' | 'PHONE_CALL' | 'CHAT'").describe(
    'Immutable. The conversation medium, if unspecified will default to PHONE_CALL.',
  ),
  'name?': type('string').describe(
    'Immutable. The resource name of the conversation. Format: projects/{project}/locations/{location}/conversations/{conversation}',
  ),
  'obfuscatedUserId?': type('string').describe('Obfuscated user ID which the customer sent to us.'),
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
}).describe('The conversation resource.')

export type GoogleCloudContactcenterinsightsV1Conversation =
  typeof GoogleCloudContactcenterinsightsV1ConversationSchema.infer

export const GoogleCloudContactcenterinsightsV1CreateAnalysisOperationMetadataSchema = type({
  'annotatorSelector?': GoogleCloudContactcenterinsightsV1AnnotatorSelectorSchema.describe(
    'Output only. The annotator selector used for the analysis (if any).',
  ),
  'conversation?': type('string').describe(
    'Output only. The Conversation that this Analysis Operation belongs to.',
  ),
  'createTime?': type('string').describe('Output only. The time the operation was created.'),
  'endTime?': type('string').describe('Output only. The time the operation finished running.'),
}).describe('Metadata for a create analysis operation.')

export type GoogleCloudContactcenterinsightsV1CreateAnalysisOperationMetadata =
  typeof GoogleCloudContactcenterinsightsV1CreateAnalysisOperationMetadataSchema.infer

export const GoogleCloudContactcenterinsightsV1IssueModelInputDataConfigSchema = type({
  'filter?': type('string').describe(
    'A filter to reduce the conversations used for training the model to a specific subset.',
  ),
  'medium?': type("'MEDIUM_UNSPECIFIED' | 'PHONE_CALL' | 'CHAT'").describe(
    'Medium of conversations used in training data. This field is being deprecated. To specify the medium to be used in training a new issue model, set the `medium` field on `filter`.',
  ),
  'trainingConversationsCount?': type('string').describe(
    'Output only. Number of conversations used in training. Output only.',
  ),
}).describe('Configs for the input data used to create the issue model.')

export type GoogleCloudContactcenterinsightsV1IssueModelInputDataConfig =
  typeof GoogleCloudContactcenterinsightsV1IssueModelInputDataConfigSchema.infer

export const GoogleCloudContactcenterinsightsV1IssueModelSchema = type({
  'createTime?': type('string').describe(
    'Output only. The time at which this issue model was created.',
  ),
  'displayName?': type('string').describe('The representative name for the issue model.'),
  'inputDataConfig?': GoogleCloudContactcenterinsightsV1IssueModelInputDataConfigSchema.describe(
    'Configs for the input data that used to create the issue model.',
  ),
  'issueCount?': type('string').describe('Output only. Number of issues in this issue model.'),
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
}).describe('The issue model resource.')

export type GoogleCloudContactcenterinsightsV1IssueModel =
  typeof GoogleCloudContactcenterinsightsV1IssueModelSchema.infer

export const GoogleCloudContactcenterinsightsV1CreateIssueModelRequestSchema = type({
  'issueModel?': GoogleCloudContactcenterinsightsV1IssueModelSchema.describe(
    'Required. The issue model to create.',
  ),
  'parent?': type('string').describe('Required. The parent resource of the issue model.'),
}).describe('The request to create an issue model.')

export type GoogleCloudContactcenterinsightsV1CreateIssueModelRequest =
  typeof GoogleCloudContactcenterinsightsV1CreateIssueModelRequestSchema.infer

export const GoogleCloudContactcenterinsightsV1CreateIssueModelMetadataSchema = type({
  'createTime?': type('string').describe('Output only. The time the operation was created.'),
  'endTime?': type('string').describe('Output only. The time the operation finished running.'),
  'request?': GoogleCloudContactcenterinsightsV1CreateIssueModelRequestSchema.describe(
    'The original request for creation.',
  ),
}).describe('Metadata for creating an issue model.')

export type GoogleCloudContactcenterinsightsV1CreateIssueModelMetadata =
  typeof GoogleCloudContactcenterinsightsV1CreateIssueModelMetadataSchema.infer

export const GoogleCloudContactcenterinsightsV1DeleteIssueModelRequestSchema = type({
  'name?': type('string').describe('Required. The name of the issue model to delete.'),
}).describe('The request to delete an issue model.')

export type GoogleCloudContactcenterinsightsV1DeleteIssueModelRequest =
  typeof GoogleCloudContactcenterinsightsV1DeleteIssueModelRequestSchema.infer

export const GoogleCloudContactcenterinsightsV1DeleteIssueModelMetadataSchema = type({
  'createTime?': type('string').describe('Output only. The time the operation was created.'),
  'endTime?': type('string').describe('Output only. The time the operation finished running.'),
  'request?': GoogleCloudContactcenterinsightsV1DeleteIssueModelRequestSchema.describe(
    'The original request for deletion.',
  ),
}).describe('Metadata for deleting an issue model.')

export type GoogleCloudContactcenterinsightsV1DeleteIssueModelMetadata =
  typeof GoogleCloudContactcenterinsightsV1DeleteIssueModelMetadataSchema.infer

export const GoogleCloudContactcenterinsightsV1DeployIssueModelRequestSchema = type({
  'name?': type('string').describe('Required. The issue model to deploy.'),
}).describe('The request to deploy an issue model.')

export type GoogleCloudContactcenterinsightsV1DeployIssueModelRequest =
  typeof GoogleCloudContactcenterinsightsV1DeployIssueModelRequestSchema.infer

export const GoogleCloudContactcenterinsightsV1DeployIssueModelMetadataSchema = type({
  'createTime?': type('string').describe('Output only. The time the operation was created.'),
  'endTime?': type('string').describe('Output only. The time the operation finished running.'),
  'request?': GoogleCloudContactcenterinsightsV1DeployIssueModelRequestSchema.describe(
    'The original request for deployment.',
  ),
}).describe('Metadata for deploying an issue model.')

export type GoogleCloudContactcenterinsightsV1DeployIssueModelMetadata =
  typeof GoogleCloudContactcenterinsightsV1DeployIssueModelMetadataSchema.infer

export const GoogleCloudContactcenterinsightsV1DeployIssueModelResponseSchema = type({}).describe(
  'The response to deploy an issue model.',
)

export type GoogleCloudContactcenterinsightsV1DeployIssueModelResponse =
  typeof GoogleCloudContactcenterinsightsV1DeployIssueModelResponseSchema.infer

export const GoogleCloudContactcenterinsightsV1ExactMatchConfigSchema = type({
  'caseSensitive?': type('boolean').describe(
    'Whether to consider case sensitivity when performing an exact match.',
  ),
}).describe('Exact match configuration.')

export type GoogleCloudContactcenterinsightsV1ExactMatchConfig =
  typeof GoogleCloudContactcenterinsightsV1ExactMatchConfigSchema.infer

export const GoogleRpcStatusSchema = type({
  'code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The status code, which should be an enum value of google.rpc.Code.',
  ),
  'details?': type(
    type({
      '[string]': type('unknown').describe(
        'Properties of the object. Contains field @type with type URL.',
      ),
    }),
  )
    .array()
    .describe(
      'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    ),
  'message?': type('string').describe(
    'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
  ),
}).describe(
  'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
)

export type GoogleRpcStatus = typeof GoogleRpcStatusSchema.infer

export const GoogleCloudContactcenterinsightsV1ExportInsightsDataRequestBigQueryDestinationSchema =
  type({
    'dataset?': type('string').describe(
      'Required. The name of the BigQuery dataset that the snapshot result should be exported to. If this dataset does not exist, the export call returns an INVALID_ARGUMENT error.',
    ),
    'projectId?': type('string').describe(
      'A project ID or number. If specified, then export will attempt to write data to this project instead of the resource project. Otherwise, the resource project will be used.',
    ),
    'table?': type('string').describe(
      'The BigQuery table name to which the insights data should be written. If this table does not exist, the export call returns an INVALID_ARGUMENT error.',
    ),
  }).describe('A BigQuery Table Reference.')

export type GoogleCloudContactcenterinsightsV1ExportInsightsDataRequestBigQueryDestination =
  typeof GoogleCloudContactcenterinsightsV1ExportInsightsDataRequestBigQueryDestinationSchema.infer

export const GoogleCloudContactcenterinsightsV1ExportInsightsDataRequestSchema = type({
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
  'parent?': type('string').describe('Required. The parent resource to export data from.'),
  'writeDisposition?': type(
    "'WRITE_DISPOSITION_UNSPECIFIED' | 'WRITE_TRUNCATE' | 'WRITE_APPEND'",
  ).describe('Options for what to do if the destination table already exists.'),
}).describe('The request to export insights.')

export type GoogleCloudContactcenterinsightsV1ExportInsightsDataRequest =
  typeof GoogleCloudContactcenterinsightsV1ExportInsightsDataRequestSchema.infer

export const GoogleCloudContactcenterinsightsV1ExportInsightsDataMetadataSchema = type({
  'createTime?': type('string').describe('Output only. The time the operation was created.'),
  'endTime?': type('string').describe('Output only. The time the operation finished running.'),
  'partialErrors?': type(GoogleRpcStatusSchema)
    .array()
    .describe(
      'Partial errors during export operation that might cause the operation output to be incomplete.',
    ),
  'request?': GoogleCloudContactcenterinsightsV1ExportInsightsDataRequestSchema.describe(
    'The original request for export.',
  ),
}).describe('Metadata for an export insights operation.')

export type GoogleCloudContactcenterinsightsV1ExportInsightsDataMetadata =
  typeof GoogleCloudContactcenterinsightsV1ExportInsightsDataMetadataSchema.infer

export const GoogleCloudContactcenterinsightsV1ExportInsightsDataResponseSchema = type({}).describe(
  'Response for an export insights operation.',
)

export type GoogleCloudContactcenterinsightsV1ExportInsightsDataResponse =
  typeof GoogleCloudContactcenterinsightsV1ExportInsightsDataResponseSchema.infer

export const GoogleCloudContactcenterinsightsV1IngestConversationsMetadataIngestConversationsStatsSchema =
  type({
    'duplicatesSkippedCount?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe(
      'Output only. The number of objects skipped because another conversation with the same transcript uri had already been ingested.',
    ),
    'failedIngestCount?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe(
      'Output only. The number of objects which were unable to be ingested due to errors. The errors are populated in the partial_errors field.',
    ),
    'processedObjectCount?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe('Output only. The number of objects processed during the ingest operation.'),
    'successfulIngestCount?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe('Output only. The number of new conversations added during this ingest operation.'),
  }).describe('Statistics for IngestConversations operation.')

export type GoogleCloudContactcenterinsightsV1IngestConversationsMetadataIngestConversationsStats =
  typeof GoogleCloudContactcenterinsightsV1IngestConversationsMetadataIngestConversationsStatsSchema.infer

export const GoogleCloudContactcenterinsightsV1IngestConversationsRequestConversationConfigSchema =
  type({
    'agentId?': type('string').describe(
      'An opaque, user-specified string representing the human agent who handled the conversations.',
    ),
  }).describe('Configuration that applies to all conversations.')

export type GoogleCloudContactcenterinsightsV1IngestConversationsRequestConversationConfig =
  typeof GoogleCloudContactcenterinsightsV1IngestConversationsRequestConversationConfigSchema.infer

export const GoogleCloudContactcenterinsightsV1IngestConversationsRequestGcsSourceSchema = type({
  'bucketUri?': type('string').describe(
    'Required. The Cloud Storage bucket containing source objects.',
  ),
}).describe('Configuration for Cloud Storage bucket sources.')

export type GoogleCloudContactcenterinsightsV1IngestConversationsRequestGcsSource =
  typeof GoogleCloudContactcenterinsightsV1IngestConversationsRequestGcsSourceSchema.infer

export const GoogleCloudContactcenterinsightsV1IngestConversationsRequestTranscriptObjectConfigSchema =
  type({
    'medium?': type("'MEDIUM_UNSPECIFIED' | 'PHONE_CALL' | 'CHAT'").describe(
      'Required. The medium transcript objects represent.',
    ),
  }).describe('Configuration for processing transcript objects.')

export type GoogleCloudContactcenterinsightsV1IngestConversationsRequestTranscriptObjectConfig =
  typeof GoogleCloudContactcenterinsightsV1IngestConversationsRequestTranscriptObjectConfigSchema.infer

export const GoogleCloudContactcenterinsightsV1IngestConversationsRequestSchema = type({
  'conversationConfig?':
    GoogleCloudContactcenterinsightsV1IngestConversationsRequestConversationConfigSchema.describe(
      'Configuration that applies to all conversations.',
    ),
  'gcsSource?':
    GoogleCloudContactcenterinsightsV1IngestConversationsRequestGcsSourceSchema.describe(
      'A cloud storage bucket source.',
    ),
  'parent?': type('string').describe('Required. The parent resource for new conversations.'),
  'transcriptObjectConfig?':
    GoogleCloudContactcenterinsightsV1IngestConversationsRequestTranscriptObjectConfigSchema.describe(
      'Configuration for when `source` contains conversation transcripts.',
    ),
}).describe('The request to ingest conversations.')

export type GoogleCloudContactcenterinsightsV1IngestConversationsRequest =
  typeof GoogleCloudContactcenterinsightsV1IngestConversationsRequestSchema.infer

export const GoogleCloudContactcenterinsightsV1IngestConversationsMetadataSchema = type({
  'createTime?': type('string').describe('Output only. The time the operation was created.'),
  'endTime?': type('string').describe('Output only. The time the operation finished running.'),
  'ingestConversationsStats?':
    GoogleCloudContactcenterinsightsV1IngestConversationsMetadataIngestConversationsStatsSchema.describe(
      'Output only. Statistics for IngestConversations operation.',
    ),
  'partialErrors?': type(GoogleRpcStatusSchema)
    .array()
    .describe(
      'Output only. Partial errors during ingest operation that might cause the operation output to be incomplete.',
    ),
  'request?': GoogleCloudContactcenterinsightsV1IngestConversationsRequestSchema.describe(
    'Output only. The original request for ingest.',
  ),
}).describe('The metadata for an IngestConversations operation.')

export type GoogleCloudContactcenterinsightsV1IngestConversationsMetadata =
  typeof GoogleCloudContactcenterinsightsV1IngestConversationsMetadataSchema.infer

export const GoogleCloudContactcenterinsightsV1IngestConversationsResponseSchema = type(
  {},
).describe('The response to an IngestConversations operation.')

export type GoogleCloudContactcenterinsightsV1IngestConversationsResponse =
  typeof GoogleCloudContactcenterinsightsV1IngestConversationsResponseSchema.infer

export const GoogleCloudContactcenterinsightsV1IssueSchema = type({
  'createTime?': type('string').describe('Output only. The time at which this issue was created.'),
  'displayName?': type('string').describe('The representative name for the issue.'),
  'name?': type('string').describe(
    'Immutable. The resource name of the issue. Format: projects/{project}/locations/{location}/issueModels/{issue_model}/issues/{issue}',
  ),
  'sampleUtterances?': type('string[]').describe(
    'Output only. Resource names of the sample representative utterances that match to this issue.',
  ),
  'updateTime?': type('string').describe(
    'Output only. The most recent time that this issue was updated.',
  ),
}).describe('The issue resource.')

export type GoogleCloudContactcenterinsightsV1Issue =
  typeof GoogleCloudContactcenterinsightsV1IssueSchema.infer

export const GoogleCloudContactcenterinsightsV1ListAnalysesResponseSchema = type({
  'analyses?': type(GoogleCloudContactcenterinsightsV1AnalysisSchema)
    .array()
    .describe('The analyses that match the request.'),
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
}).describe('The response to list analyses.')

export type GoogleCloudContactcenterinsightsV1ListAnalysesResponse =
  typeof GoogleCloudContactcenterinsightsV1ListAnalysesResponseSchema.infer

export const GoogleCloudContactcenterinsightsV1ListConversationsResponseSchema = type({
  'conversations?': type(GoogleCloudContactcenterinsightsV1ConversationSchema)
    .array()
    .describe('The conversations that match the request.'),
  'nextPageToken?': type('string').describe(
    'A token which can be sent as `page_token` to retrieve the next page. If this field is set, it means there is another page available. If it is not set, it means no other pages are available.',
  ),
}).describe('The response of listing conversations.')

export type GoogleCloudContactcenterinsightsV1ListConversationsResponse =
  typeof GoogleCloudContactcenterinsightsV1ListConversationsResponseSchema.infer

export const GoogleCloudContactcenterinsightsV1ListIssueModelsResponseSchema = type({
  'issueModels?': type(GoogleCloudContactcenterinsightsV1IssueModelSchema)
    .array()
    .describe('The issue models that match the request.'),
}).describe('The response of listing issue models.')

export type GoogleCloudContactcenterinsightsV1ListIssueModelsResponse =
  typeof GoogleCloudContactcenterinsightsV1ListIssueModelsResponseSchema.infer

export const GoogleCloudContactcenterinsightsV1ListIssuesResponseSchema = type({
  'issues?': type(GoogleCloudContactcenterinsightsV1IssueSchema)
    .array()
    .describe('The issues that match the request.'),
}).describe('The response of listing issues.')

export type GoogleCloudContactcenterinsightsV1ListIssuesResponse =
  typeof GoogleCloudContactcenterinsightsV1ListIssuesResponseSchema.infer

export const GoogleCloudContactcenterinsightsV1PhraseMatchRuleConfigSchema = type({
  'exactMatchConfig?': GoogleCloudContactcenterinsightsV1ExactMatchConfigSchema.describe(
    'The configuration for the exact match rule.',
  ),
}).describe('Configuration information of a phrase match rule.')

export type GoogleCloudContactcenterinsightsV1PhraseMatchRuleConfig =
  typeof GoogleCloudContactcenterinsightsV1PhraseMatchRuleConfigSchema.infer

export const GoogleCloudContactcenterinsightsV1PhraseMatchRuleSchema = type({
  'config?': GoogleCloudContactcenterinsightsV1PhraseMatchRuleConfigSchema.describe(
    'Provides additional information about the rule that specifies how to apply the rule.',
  ),
  'negated?': type('boolean').describe(
    'Specifies whether the phrase must be missing from the transcript segment or present in the transcript segment.',
  ),
  'query?': type('string').describe('Required. The phrase to be matched.'),
}).describe('The data for a phrase match rule.')

export type GoogleCloudContactcenterinsightsV1PhraseMatchRule =
  typeof GoogleCloudContactcenterinsightsV1PhraseMatchRuleSchema.infer

export const GoogleCloudContactcenterinsightsV1PhraseMatchRuleGroupSchema = type({
  'phraseMatchRules?': type(GoogleCloudContactcenterinsightsV1PhraseMatchRuleSchema)
    .array()
    .describe('A list of phrase match rules that are included in this group.'),
  'type?': type("'PHRASE_MATCH_RULE_GROUP_TYPE_UNSPECIFIED' | 'ALL_OF' | 'ANY_OF'").describe(
    'Required. The type of this phrase match rule group.',
  ),
}).describe('A message representing a rule in the phrase matcher.')

export type GoogleCloudContactcenterinsightsV1PhraseMatchRuleGroup =
  typeof GoogleCloudContactcenterinsightsV1PhraseMatchRuleGroupSchema.infer

export const GoogleCloudContactcenterinsightsV1PhraseMatcherSchema = type({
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
}).describe('The phrase matcher resource.')

export type GoogleCloudContactcenterinsightsV1PhraseMatcher =
  typeof GoogleCloudContactcenterinsightsV1PhraseMatcherSchema.infer

export const GoogleCloudContactcenterinsightsV1ListPhraseMatchersResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
  'phraseMatchers?': type(GoogleCloudContactcenterinsightsV1PhraseMatcherSchema)
    .array()
    .describe('The phrase matchers that match the request.'),
}).describe('The response of listing phrase matchers.')

export type GoogleCloudContactcenterinsightsV1ListPhraseMatchersResponse =
  typeof GoogleCloudContactcenterinsightsV1ListPhraseMatchersResponseSchema.infer

export const GoogleCloudContactcenterinsightsV1ViewSchema = type({
  'createTime?': type('string').describe('Output only. The time at which this view was created.'),
  'displayName?': type('string').describe('The human-readable display name of the view.'),
  'name?': type('string').describe(
    'Immutable. The resource name of the view. Format: projects/{project}/locations/{location}/views/{view}',
  ),
  'updateTime?': type('string').describe(
    'Output only. The most recent time at which the view was updated.',
  ),
  'value?': type('string').describe('String with specific view properties, must be non-empty.'),
}).describe('The View resource.')

export type GoogleCloudContactcenterinsightsV1View =
  typeof GoogleCloudContactcenterinsightsV1ViewSchema.infer

export const GoogleCloudContactcenterinsightsV1ListViewsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
  'views?': type(GoogleCloudContactcenterinsightsV1ViewSchema)
    .array()
    .describe('The views that match the request.'),
}).describe('The response of listing views.')

export type GoogleCloudContactcenterinsightsV1ListViewsResponse =
  typeof GoogleCloudContactcenterinsightsV1ListViewsResponseSchema.infer

export const GoogleCloudContactcenterinsightsV1RedactionConfigSchema = type({
  'deidentifyTemplate?': type('string').describe(
    'The fully-qualified DLP deidentify template resource name. Format: `projects/{project}/deidentifyTemplates/{template}`',
  ),
  'inspectTemplate?': type('string').describe(
    'The fully-qualified DLP inspect template resource name. Format: `projects/{project}/inspectTemplates/{template}`',
  ),
}).describe('DLP resources used for redaction while ingesting conversations.')

export type GoogleCloudContactcenterinsightsV1RedactionConfig =
  typeof GoogleCloudContactcenterinsightsV1RedactionConfigSchema.infer

export const GoogleCloudContactcenterinsightsV1SettingsAnalysisConfigSchema = type({
  'annotatorSelector?': GoogleCloudContactcenterinsightsV1AnnotatorSelectorSchema.describe(
    'To select the annotators to run and the phrase matchers to use (if any). If not specified, all annotators will be run.',
  ),
  'runtimeIntegrationAnalysisPercentage?': type('number').describe(
    'Percentage of conversations created using Dialogflow runtime integration to analyze automatically, between [0, 100].',
  ),
  'uploadConversationAnalysisPercentage?': type('number').describe(
    'Percentage of conversations created using the UploadConversation endpoint to analyze automatically, between [0, 100].',
  ),
}).describe('Default configuration when creating Analyses in Insights.')

export type GoogleCloudContactcenterinsightsV1SettingsAnalysisConfig =
  typeof GoogleCloudContactcenterinsightsV1SettingsAnalysisConfigSchema.infer

export const GoogleCloudContactcenterinsightsV1SettingsSchema = type({
  'analysisConfig?': GoogleCloudContactcenterinsightsV1SettingsAnalysisConfigSchema.describe(
    'Default analysis settings.',
  ),
  'conversationTtl?': type('string').describe(
    'The default TTL for newly-created conversations. If a conversation has a specified expiration, that value will be used instead. Changing this value will not change the expiration of existing conversations. Conversations with no expire time persist until they are deleted.',
  ),
  'createTime?': type('string').describe(
    'Output only. The time at which the settings was created.',
  ),
  'languageCode?': type('string').describe(
    'A language code to be applied to each transcript segment unless the segment already specifies a language code. Language code defaults to "en-US" if it is neither specified on the segment nor here.',
  ),
  'name?': type('string').describe(
    'Immutable. The resource name of the settings resource. Format: projects/{project}/locations/{location}/settings',
  ),
  'pubsubNotificationSettings?': type({ '[string]': 'string' }).describe(
    'A map that maps a notification trigger to a Pub/Sub topic. Each time a specified trigger occurs, Insights will notify the corresponding Pub/Sub topic. Keys are notification triggers. Supported keys are: * "all-triggers": Notify each time any of the supported triggers occurs. * "create-analysis": Notify each time an analysis is created. * "create-conversation": Notify each time a conversation is created. * "export-insights-data": Notify each time an export is complete. * "update-conversation": Notify each time a conversation is updated via UpdateConversation. Values are Pub/Sub topics. The format of each Pub/Sub topic is: projects/{project}/topics/{topic}',
  ),
  'redactionConfig?': GoogleCloudContactcenterinsightsV1RedactionConfigSchema.describe(
    'Default DLP redaction resources to be applied while ingesting conversations.',
  ),
  'updateTime?': type('string').describe(
    'Output only. The time at which the settings were last updated.',
  ),
}).describe('The settings resource.')

export type GoogleCloudContactcenterinsightsV1Settings =
  typeof GoogleCloudContactcenterinsightsV1SettingsSchema.infer

export const GoogleCloudContactcenterinsightsV1UndeployIssueModelRequestSchema = type({
  'name?': type('string').describe('Required. The issue model to undeploy.'),
}).describe('The request to undeploy an issue model.')

export type GoogleCloudContactcenterinsightsV1UndeployIssueModelRequest =
  typeof GoogleCloudContactcenterinsightsV1UndeployIssueModelRequestSchema.infer

export const GoogleCloudContactcenterinsightsV1UndeployIssueModelMetadataSchema = type({
  'createTime?': type('string').describe('Output only. The time the operation was created.'),
  'endTime?': type('string').describe('Output only. The time the operation finished running.'),
  'request?': GoogleCloudContactcenterinsightsV1UndeployIssueModelRequestSchema.describe(
    'The original request for undeployment.',
  ),
}).describe('Metadata for undeploying an issue model.')

export type GoogleCloudContactcenterinsightsV1UndeployIssueModelMetadata =
  typeof GoogleCloudContactcenterinsightsV1UndeployIssueModelMetadataSchema.infer

export const GoogleCloudContactcenterinsightsV1UndeployIssueModelResponseSchema = type({}).describe(
  'The response to undeploy an issue model.',
)

export type GoogleCloudContactcenterinsightsV1UndeployIssueModelResponse =
  typeof GoogleCloudContactcenterinsightsV1UndeployIssueModelResponseSchema.infer

export const GoogleCloudContactcenterinsightsV1UploadConversationRequestSchema = type({
  'conversation?': GoogleCloudContactcenterinsightsV1ConversationSchema.describe(
    'Required. The conversation resource to create.',
  ),
  'conversationId?': type('string').describe(
    "Optional. A unique ID for the new conversation. This ID will become the final component of the conversation's resource name. If no ID is specified, a server-generated ID will be used. This value should be 4-64 characters and must match the regular expression `^[a-z0-9-]{4,64}$`. Valid characters are `a-z-`",
  ),
  'parent?': type('string').describe('Required. The parent resource of the conversation.'),
  'redactionConfig?': GoogleCloudContactcenterinsightsV1RedactionConfigSchema.describe(
    'Optional. DLP settings for transcript redaction. Optional, will default to the config specified in Settings.',
  ),
}).describe('Request to upload a conversation.')

export type GoogleCloudContactcenterinsightsV1UploadConversationRequest =
  typeof GoogleCloudContactcenterinsightsV1UploadConversationRequestSchema.infer

export const GoogleCloudContactcenterinsightsV1UploadConversationMetadataSchema = type({
  'analysisOperation?': type('string').describe(
    'Output only. The operation name for a successfully created analysis operation, if any.',
  ),
  'appliedRedactionConfig?': GoogleCloudContactcenterinsightsV1RedactionConfigSchema.describe(
    'Output only. The redaction config applied to the uploaded conversation.',
  ),
  'createTime?': type('string').describe('Output only. The time the operation was created.'),
  'endTime?': type('string').describe('Output only. The time the operation finished running.'),
  'request?': GoogleCloudContactcenterinsightsV1UploadConversationRequestSchema.describe(
    'Output only. The original request.',
  ),
}).describe('The metadata for an UploadConversation operation.')

export type GoogleCloudContactcenterinsightsV1UploadConversationMetadata =
  typeof GoogleCloudContactcenterinsightsV1UploadConversationMetadataSchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1AnnotationBoundarySchema = type({
  'transcriptIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The index in the sequence of transcribed pieces of the conversation where the boundary is located. This index starts at zero.',
  ),
  'wordIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The word index of this boundary with respect to the first word in the transcript piece. This index starts at zero.',
  ),
}).describe('A point in a conversation that marks the start or the end of an annotation.')

export type GoogleCloudContactcenterinsightsV1alpha1AnnotationBoundary =
  typeof GoogleCloudContactcenterinsightsV1alpha1AnnotationBoundarySchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1SentimentDataSchema = type({
  'magnitude?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'A non-negative number from 0 to infinity which represents the abolute magnitude of sentiment regardless of score.',
    ),
  'score?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The sentiment score between -1.0 (negative) and 1.0 (positive).'),
}).describe('The data for a sentiment annotation.')

export type GoogleCloudContactcenterinsightsV1alpha1SentimentData =
  typeof GoogleCloudContactcenterinsightsV1alpha1SentimentDataSchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1EntityMentionDataSchema = type({
  'entityUniqueId?': type('string').describe(
    'The key of this entity in conversation entities. Can be used to retrieve the exact `Entity` this mention is attached to.',
  ),
  'sentiment?': GoogleCloudContactcenterinsightsV1alpha1SentimentDataSchema.describe(
    'Sentiment expressed for this mention of the entity.',
  ),
  'type?': type("'MENTION_TYPE_UNSPECIFIED' | 'PROPER' | 'COMMON'").describe(
    'The type of the entity mention.',
  ),
}).describe(
  'The data for an entity mention annotation. This represents a mention of an `Entity` in the conversation.',
)

export type GoogleCloudContactcenterinsightsV1alpha1EntityMentionData =
  typeof GoogleCloudContactcenterinsightsV1alpha1EntityMentionDataSchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1HoldDataSchema = type({}).describe(
  'The data for a hold annotation.',
)

export type GoogleCloudContactcenterinsightsV1alpha1HoldData =
  typeof GoogleCloudContactcenterinsightsV1alpha1HoldDataSchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1IntentMatchDataSchema = type({
  'intentUniqueId?': type('string').describe(
    'The id of the matched intent. Can be used to retrieve the corresponding intent information.',
  ),
}).describe(
  'The data for an intent match. Represents an intent match for a text segment in the conversation. A text segment can be part of a sentence, a complete sentence, or an utterance with multiple sentences.',
)

export type GoogleCloudContactcenterinsightsV1alpha1IntentMatchData =
  typeof GoogleCloudContactcenterinsightsV1alpha1IntentMatchDataSchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1InterruptionDataSchema = type({}).describe(
  'The data for an interruption annotation.',
)

export type GoogleCloudContactcenterinsightsV1alpha1InterruptionData =
  typeof GoogleCloudContactcenterinsightsV1alpha1InterruptionDataSchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1IssueAssignmentSchema = type({
  'displayName?': type('string').describe(
    'Immutable. Display name of the assigned issue. This field is set at time of analyis and immutable since then.',
  ),
  'issue?': type('string').describe('Resource name of the assigned issue.'),
  'score?': type('number').describe(
    'Score indicating the likelihood of the issue assignment. currently bounded on [0,1].',
  ),
}).describe('Information about the issue.')

export type GoogleCloudContactcenterinsightsV1alpha1IssueAssignment =
  typeof GoogleCloudContactcenterinsightsV1alpha1IssueAssignmentSchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1IssueMatchDataSchema = type({
  'issueAssignment?': GoogleCloudContactcenterinsightsV1alpha1IssueAssignmentSchema.describe(
    "Information about the issue's assignment.",
  ),
}).describe('The data for an issue match annotation.')

export type GoogleCloudContactcenterinsightsV1alpha1IssueMatchData =
  typeof GoogleCloudContactcenterinsightsV1alpha1IssueMatchDataSchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1PhraseMatchDataSchema = type({
  'displayName?': type('string').describe('The human-readable name of the phrase matcher.'),
  'phraseMatcher?': type('string').describe(
    'The unique identifier (the resource name) of the phrase matcher.',
  ),
}).describe(
  'The data for a matched phrase matcher. Represents information identifying a phrase matcher for a given match.',
)

export type GoogleCloudContactcenterinsightsV1alpha1PhraseMatchData =
  typeof GoogleCloudContactcenterinsightsV1alpha1PhraseMatchDataSchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1SilenceDataSchema = type({}).describe(
  'The data for a silence annotation.',
)

export type GoogleCloudContactcenterinsightsV1alpha1SilenceData =
  typeof GoogleCloudContactcenterinsightsV1alpha1SilenceDataSchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1CallAnnotationSchema = type({
  'annotationEndBoundary?':
    GoogleCloudContactcenterinsightsV1alpha1AnnotationBoundarySchema.describe(
      'The boundary in the conversation where the annotation ends, inclusive.',
    ),
  'annotationStartBoundary?':
    GoogleCloudContactcenterinsightsV1alpha1AnnotationBoundarySchema.describe(
      'The boundary in the conversation where the annotation starts, inclusive.',
    ),
  'channelTag?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The channel of the audio where the annotation occurs. For single-channel audio, this field is not populated.',
  ),
  'entityMentionData?': GoogleCloudContactcenterinsightsV1alpha1EntityMentionDataSchema.describe(
    'Data specifying an entity mention.',
  ),
  'holdData?':
    GoogleCloudContactcenterinsightsV1alpha1HoldDataSchema.describe('Data specifying a hold.'),
  'intentMatchData?': GoogleCloudContactcenterinsightsV1alpha1IntentMatchDataSchema.describe(
    'Data specifying an intent match.',
  ),
  'interruptionData?': GoogleCloudContactcenterinsightsV1alpha1InterruptionDataSchema.describe(
    'Data specifying an interruption.',
  ),
  'issueMatchData?': GoogleCloudContactcenterinsightsV1alpha1IssueMatchDataSchema.describe(
    'Data specifying an issue match.',
  ),
  'phraseMatchData?': GoogleCloudContactcenterinsightsV1alpha1PhraseMatchDataSchema.describe(
    'Data specifying a phrase match.',
  ),
  'sentimentData?': GoogleCloudContactcenterinsightsV1alpha1SentimentDataSchema.describe(
    'Data specifying sentiment.',
  ),
  'silenceData?': GoogleCloudContactcenterinsightsV1alpha1SilenceDataSchema.describe(
    'Data specifying silence.',
  ),
}).describe('A piece of metadata that applies to a window of a call.')

export type GoogleCloudContactcenterinsightsV1alpha1CallAnnotation =
  typeof GoogleCloudContactcenterinsightsV1alpha1CallAnnotationSchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1EntitySchema = type({
  'displayName?': type('string').describe('The representative name for the entity.'),
  'metadata?': type({ '[string]': 'string' }).describe(
    'Metadata associated with the entity. For most entity types, the metadata is a Wikipedia URL (`wikipedia_url`) and Knowledge Graph MID (`mid`), if they are available. For the metadata associated with other entity types, see the Type table below.',
  ),
  'salience?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The salience score associated with the entity in the [0, 1.0] range. The salience score for an entity provides information about the importance or centrality of that entity to the entire document text. Scores closer to 0 are less salient, while scores closer to 1.0 are highly salient.',
    ),
  'sentiment?': GoogleCloudContactcenterinsightsV1alpha1SentimentDataSchema.describe(
    'The aggregate sentiment expressed for this entity in the conversation.',
  ),
  'type?': type(
    "'TYPE_UNSPECIFIED' | 'PERSON' | 'LOCATION' | 'ORGANIZATION' | 'EVENT' | 'WORK_OF_ART' | 'CONSUMER_GOOD' | 'OTHER' | 'PHONE_NUMBER' | 'ADDRESS' | 'DATE' | 'NUMBER' | 'PRICE'",
  ).describe('The entity type.'),
}).describe(
  'The data for an entity annotation. Represents a phrase in the conversation that is a known entity, such as a person, an organization, or location.',
)

export type GoogleCloudContactcenterinsightsV1alpha1Entity =
  typeof GoogleCloudContactcenterinsightsV1alpha1EntitySchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1IntentSchema = type({
  'displayName?': type('string').describe('The human-readable name of the intent.'),
  'id?': type('string').describe('The unique identifier of the intent.'),
}).describe(
  'The data for an intent. Represents a detected intent in the conversation, for example MAKES_PROMISE.',
)

export type GoogleCloudContactcenterinsightsV1alpha1Intent =
  typeof GoogleCloudContactcenterinsightsV1alpha1IntentSchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1IssueModelResultSchema = type({
  'issueModel?': type('string').describe(
    'Issue model that generates the result. Format: projects/{project}/locations/{location}/issueModels/{issue_model}',
  ),
  'issues?': type(GoogleCloudContactcenterinsightsV1alpha1IssueAssignmentSchema)
    .array()
    .describe('All the matched issues.'),
}).describe('Issue Modeling result on a conversation.')

export type GoogleCloudContactcenterinsightsV1alpha1IssueModelResult =
  typeof GoogleCloudContactcenterinsightsV1alpha1IssueModelResultSchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1ConversationLevelSentimentSchema = type({
  'channelTag?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The channel of the audio that the data applies to.',
  ),
  'sentimentData?': GoogleCloudContactcenterinsightsV1alpha1SentimentDataSchema.describe(
    'Data specifying sentiment.',
  ),
}).describe('One channel of conversation-level sentiment data.')

export type GoogleCloudContactcenterinsightsV1alpha1ConversationLevelSentiment =
  typeof GoogleCloudContactcenterinsightsV1alpha1ConversationLevelSentimentSchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1AnalysisResultCallAnalysisMetadataSchema =
  type({
    'annotations?': type(GoogleCloudContactcenterinsightsV1alpha1CallAnnotationSchema)
      .array()
      .describe('A list of call annotations that apply to this call.'),
    'entities?': type({
      '[string]': GoogleCloudContactcenterinsightsV1alpha1EntitySchema,
    }).describe('All the entities in the call.'),
    'intents?': type({ '[string]': GoogleCloudContactcenterinsightsV1alpha1IntentSchema }).describe(
      'All the matched intents in the call.',
    ),
    'issueModelResult?': GoogleCloudContactcenterinsightsV1alpha1IssueModelResultSchema.describe(
      'Overall conversation-level issue modeling result.',
    ),
    'phraseMatchers?': type({
      '[string]': GoogleCloudContactcenterinsightsV1alpha1PhraseMatchDataSchema,
    }).describe('All the matched phrase matchers in the call.'),
    'sentiments?': type(GoogleCloudContactcenterinsightsV1alpha1ConversationLevelSentimentSchema)
      .array()
      .describe('Overall conversation-level sentiment for each channel of the call.'),
  }).describe('Call-specific metadata created during analysis.')

export type GoogleCloudContactcenterinsightsV1alpha1AnalysisResultCallAnalysisMetadata =
  typeof GoogleCloudContactcenterinsightsV1alpha1AnalysisResultCallAnalysisMetadataSchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1AnalysisResultSchema = type({
  'callAnalysisMetadata?':
    GoogleCloudContactcenterinsightsV1alpha1AnalysisResultCallAnalysisMetadataSchema.describe(
      'Call-specific metadata created by the analysis.',
    ),
  'endTime?': type('string').describe('The time at which the analysis ended.'),
}).describe('The result of an analysis.')

export type GoogleCloudContactcenterinsightsV1alpha1AnalysisResult =
  typeof GoogleCloudContactcenterinsightsV1alpha1AnalysisResultSchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1AnnotatorSelectorSchema = type({
  'issueModels?': type('string[]').describe(
    'The issue model to run. If not provided, the most recently deployed topic model will be used. The provided issue model will only be used for inference if the issue model is deployed and if run_issue_model_annotator is set to true. If more than one issue model is provided, only the first provided issue model will be used for inference.',
  ),
  'phraseMatchers?': type('string[]').describe(
    'The list of phrase matchers to run. If not provided, all active phrase matchers will be used. If inactive phrase matchers are provided, they will not be used. Phrase matchers will be run only if run_phrase_matcher_annotator is set to true. Format: projects/{project}/locations/{location}/phraseMatchers/{phrase_matcher}',
  ),
  'runEntityAnnotator?': type('boolean').describe('Whether to run the entity annotator.'),
  'runIntentAnnotator?': type('boolean').describe('Whether to run the intent annotator.'),
  'runInterruptionAnnotator?': type('boolean').describe(
    'Whether to run the interruption annotator.',
  ),
  'runIssueModelAnnotator?': type('boolean').describe(
    'Whether to run the issue model annotator. A model should have already been deployed for this to take effect.',
  ),
  'runPhraseMatcherAnnotator?': type('boolean').describe(
    'Whether to run the active phrase matcher annotator(s).',
  ),
  'runSentimentAnnotator?': type('boolean').describe('Whether to run the sentiment annotator.'),
  'runSilenceAnnotator?': type('boolean').describe('Whether to run the silence annotator.'),
}).describe('Selector of all available annotators and phrase matchers to run.')

export type GoogleCloudContactcenterinsightsV1alpha1AnnotatorSelector =
  typeof GoogleCloudContactcenterinsightsV1alpha1AnnotatorSelectorSchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1AnalysisSchema = type({
  'analysisResult?': GoogleCloudContactcenterinsightsV1alpha1AnalysisResultSchema.describe(
    'Output only. The result of the analysis, which is populated when the analysis finishes.',
  ),
  'annotatorSelector?': GoogleCloudContactcenterinsightsV1alpha1AnnotatorSelectorSchema.describe(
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
}).describe('The analysis resource.')

export type GoogleCloudContactcenterinsightsV1alpha1Analysis =
  typeof GoogleCloudContactcenterinsightsV1alpha1AnalysisSchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1AnswerFeedbackSchema = type({
  'clicked?': type('boolean').describe(
    'Indicates whether an answer or item was clicked by the human agent.',
  ),
  'correctnessLevel?': type(
    "'CORRECTNESS_LEVEL_UNSPECIFIED' | 'NOT_CORRECT' | 'PARTIALLY_CORRECT' | 'FULLY_CORRECT'",
  ).describe('The correctness level of an answer.'),
  'displayed?': type('boolean').describe(
    'Indicates whether an answer or item was displayed to the human agent in the agent desktop UI.',
  ),
}).describe('The feedback that the customer has about a certain answer in the conversation.')

export type GoogleCloudContactcenterinsightsV1alpha1AnswerFeedback =
  typeof GoogleCloudContactcenterinsightsV1alpha1AnswerFeedbackSchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1ArticleSuggestionDataSchema = type({
  'confidenceScore?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      "The system's confidence score that this article is a good match for this conversation, ranging from 0.0 (completely uncertain) to 1.0 (completely certain).",
    ),
  'metadata?': type({ '[string]': 'string' }).describe(
    'Map that contains metadata about the Article Suggestion and the document that it originates from.',
  ),
  'queryRecord?': type('string').describe(
    'The name of the answer record. Format: projects/{project}/locations/{location}/answerRecords/{answer_record}',
  ),
  'source?': type('string').describe(
    'The knowledge document that this answer was extracted from. Format: projects/{project}/knowledgeBases/{knowledge_base}/documents/{document}',
  ),
  'title?': type('string').describe('Article title.'),
  'uri?': type('string').describe('Article URI.'),
}).describe('Agent Assist Article Suggestion data.')

export type GoogleCloudContactcenterinsightsV1alpha1ArticleSuggestionData =
  typeof GoogleCloudContactcenterinsightsV1alpha1ArticleSuggestionDataSchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1BulkAnalyzeConversationsRequestSchema = type({
  'analysisPercentage?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Required. Percentage of selected conversation to analyze, between [0, 100].'),
  'annotatorSelector?': GoogleCloudContactcenterinsightsV1alpha1AnnotatorSelectorSchema.describe(
    'To select the annotators to run and the phrase matchers to use (if any). If not specified, all annotators will be run.',
  ),
  'filter?': type('string').describe(
    'Required. Filter used to select the subset of conversations to analyze.',
  ),
  'parent?': type('string').describe('Required. The parent resource to create analyses in.'),
}).describe('The request to analyze conversations in bulk.')

export type GoogleCloudContactcenterinsightsV1alpha1BulkAnalyzeConversationsRequest =
  typeof GoogleCloudContactcenterinsightsV1alpha1BulkAnalyzeConversationsRequestSchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1BulkAnalyzeConversationsMetadataSchema = type({
  'completedAnalysesCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The number of requested analyses that have completed successfully so far.'),
  'createTime?': type('string').describe('The time the operation was created.'),
  'endTime?': type('string').describe('The time the operation finished running.'),
  'failedAnalysesCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The number of requested analyses that have failed so far.'),
  'request?':
    GoogleCloudContactcenterinsightsV1alpha1BulkAnalyzeConversationsRequestSchema.describe(
      'The original request for bulk analyze.',
    ),
  'totalRequestedAnalysesCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Total number of analyses requested. Computed by the number of conversations returned by `filter` multiplied by `analysis_percentage` in the request.',
  ),
}).describe('The metadata for a bulk analyze conversations operation.')

export type GoogleCloudContactcenterinsightsV1alpha1BulkAnalyzeConversationsMetadata =
  typeof GoogleCloudContactcenterinsightsV1alpha1BulkAnalyzeConversationsMetadataSchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1BulkAnalyzeConversationsResponseSchema = type({
  'failedAnalysisCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Count of failed analyses.'),
  'successfulAnalysisCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Count of successful analyses.'),
}).describe('The response for a bulk analyze conversations operation.')

export type GoogleCloudContactcenterinsightsV1alpha1BulkAnalyzeConversationsResponse =
  typeof GoogleCloudContactcenterinsightsV1alpha1BulkAnalyzeConversationsResponseSchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1ConversationCallMetadataSchema = type({
  'agentChannel?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The audio channel that contains the agent.',
  ),
  'customerChannel?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The audio channel that contains the customer.',
  ),
}).describe('Call-specific metadata.')

export type GoogleCloudContactcenterinsightsV1alpha1ConversationCallMetadata =
  typeof GoogleCloudContactcenterinsightsV1alpha1ConversationCallMetadataSchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1DialogflowSourceSchema = type({
  'audioUri?': type('string').describe(
    'Cloud Storage URI that points to a file that contains the conversation audio.',
  ),
  'dialogflowConversation?': type('string').describe(
    'Output only. The name of the Dialogflow conversation that this conversation resource is derived from. Format: projects/{project}/locations/{location}/conversations/{conversation}',
  ),
}).describe('A Dialogflow source of conversation data.')

export type GoogleCloudContactcenterinsightsV1alpha1DialogflowSource =
  typeof GoogleCloudContactcenterinsightsV1alpha1DialogflowSourceSchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1GcsSourceSchema = type({
  'audioUri?': type('string').describe(
    'Cloud Storage URI that points to a file that contains the conversation audio.',
  ),
  'transcriptUri?': type('string').describe(
    'Immutable. Cloud Storage URI that points to a file that contains the conversation transcript.',
  ),
}).describe('A Cloud Storage source of conversation data.')

export type GoogleCloudContactcenterinsightsV1alpha1GcsSource =
  typeof GoogleCloudContactcenterinsightsV1alpha1GcsSourceSchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1ConversationDataSourceSchema = type({
  'dialogflowSource?': GoogleCloudContactcenterinsightsV1alpha1DialogflowSourceSchema.describe(
    'The source when the conversation comes from Dialogflow.',
  ),
  'gcsSource?': GoogleCloudContactcenterinsightsV1alpha1GcsSourceSchema.describe(
    'A Cloud Storage location specification for the audio and transcript.',
  ),
}).describe('The conversation source, which is a combination of transcript and audio.')

export type GoogleCloudContactcenterinsightsV1alpha1ConversationDataSource =
  typeof GoogleCloudContactcenterinsightsV1alpha1ConversationDataSourceSchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1DialogflowIntentSchema = type({
  'displayName?': type('string').describe('The human-readable name of the intent.'),
}).describe(
  'The data for a Dialogflow intent. Represents a detected intent in the conversation, e.g. MAKES_PROMISE.',
)

export type GoogleCloudContactcenterinsightsV1alpha1DialogflowIntent =
  typeof GoogleCloudContactcenterinsightsV1alpha1DialogflowIntentSchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1DialogflowInteractionDataSchema = type({
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The confidence of the match ranging from 0.0 (completely uncertain) to 1.0 (completely certain).',
    ),
  'dialogflowIntentId?': type('string').describe(
    'The Dialogflow intent resource path. Format: projects/{project}/agent/{agent}/intents/{intent}',
  ),
}).describe('Dialogflow interaction data.')

export type GoogleCloudContactcenterinsightsV1alpha1DialogflowInteractionData =
  typeof GoogleCloudContactcenterinsightsV1alpha1DialogflowInteractionDataSchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1FaqAnswerDataSchema = type({
  'answer?': type('string').describe(
    'The piece of text from the `source` knowledge base document.',
  ),
  'confidenceScore?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      "The system's confidence score that this answer is a good match for this conversation, ranging from 0.0 (completely uncertain) to 1.0 (completely certain).",
    ),
  'metadata?': type({ '[string]': 'string' }).describe(
    'Map that contains metadata about the FAQ answer and the document that it originates from.',
  ),
  'queryRecord?': type('string').describe(
    'The name of the answer record. Format: projects/{project}/locations/{location}/answerRecords/{answer_record}',
  ),
  'question?': type('string').describe('The corresponding FAQ question.'),
  'source?': type('string').describe(
    'The knowledge document that this answer was extracted from. Format: projects/{project}/knowledgeBases/{knowledge_base}/documents/{document}.',
  ),
}).describe('Agent Assist frequently-asked-question answer data.')

export type GoogleCloudContactcenterinsightsV1alpha1FaqAnswerData =
  typeof GoogleCloudContactcenterinsightsV1alpha1FaqAnswerDataSchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1SmartComposeSuggestionDataSchema = type({
  'confidenceScore?': type('number').describe(
    "The system's confidence score that this suggestion is a good match for this conversation, ranging from 0.0 (completely uncertain) to 1.0 (completely certain).",
  ),
  'metadata?': type({ '[string]': 'string' }).describe(
    'Map that contains metadata about the Smart Compose suggestion and the document from which it originates.',
  ),
  'queryRecord?': type('string').describe(
    'The name of the answer record. Format: projects/{project}/locations/{location}/answerRecords/{answer_record}',
  ),
  'suggestion?': type('string').describe('The content of the suggestion.'),
}).describe('Agent Assist Smart Compose suggestion data.')

export type GoogleCloudContactcenterinsightsV1alpha1SmartComposeSuggestionData =
  typeof GoogleCloudContactcenterinsightsV1alpha1SmartComposeSuggestionDataSchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1SmartReplyDataSchema = type({
  'confidenceScore?': type('number').describe(
    "The system's confidence score that this reply is a good match for this conversation, ranging from 0.0 (completely uncertain) to 1.0 (completely certain).",
  ),
  'metadata?': type({ '[string]': 'string' }).describe(
    'Map that contains metadata about the Smart Reply and the document from which it originates.',
  ),
  'queryRecord?': type('string').describe(
    'The name of the answer record. Format: projects/{project}/locations/{location}/answerRecords/{answer_record}',
  ),
  'reply?': type('string').describe('The content of the reply.'),
}).describe('Agent Assist Smart Reply data.')

export type GoogleCloudContactcenterinsightsV1alpha1SmartReplyData =
  typeof GoogleCloudContactcenterinsightsV1alpha1SmartReplyDataSchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1RuntimeAnnotationSchema = type({
  'annotationId?': type('string').describe(
    'The unique identifier of the annotation. Format: projects/{project}/locations/{location}/conversationDatasets/{dataset}/conversationDataItems/{data_item}/conversationAnnotations/{annotation}',
  ),
  'answerFeedback?': GoogleCloudContactcenterinsightsV1alpha1AnswerFeedbackSchema.describe(
    'The feedback that the customer has about the answer in `data`.',
  ),
  'articleSuggestion?':
    GoogleCloudContactcenterinsightsV1alpha1ArticleSuggestionDataSchema.describe(
      'Agent Assist Article Suggestion data.',
    ),
  'createTime?': type('string').describe('The time at which this annotation was created.'),
  'dialogflowInteraction?':
    GoogleCloudContactcenterinsightsV1alpha1DialogflowInteractionDataSchema.describe(
      'Dialogflow interaction data.',
    ),
  'endBoundary?': GoogleCloudContactcenterinsightsV1alpha1AnnotationBoundarySchema.describe(
    'The boundary in the conversation where the annotation ends, inclusive.',
  ),
  'faqAnswer?': GoogleCloudContactcenterinsightsV1alpha1FaqAnswerDataSchema.describe(
    'Agent Assist FAQ answer data.',
  ),
  'smartComposeSuggestion?':
    GoogleCloudContactcenterinsightsV1alpha1SmartComposeSuggestionDataSchema.describe(
      'Agent Assist Smart Compose suggestion data.',
    ),
  'smartReply?': GoogleCloudContactcenterinsightsV1alpha1SmartReplyDataSchema.describe(
    'Agent Assist Smart Reply data.',
  ),
  'startBoundary?': GoogleCloudContactcenterinsightsV1alpha1AnnotationBoundarySchema.describe(
    'The boundary in the conversation where the annotation starts, inclusive.',
  ),
}).describe('An annotation that was generated during the customer and agent interaction.')

export type GoogleCloudContactcenterinsightsV1alpha1RuntimeAnnotation =
  typeof GoogleCloudContactcenterinsightsV1alpha1RuntimeAnnotationSchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegmentDialogflowSegmentMetadataSchema =
  type({
    'smartReplyAllowlistCovered?': type('boolean').describe(
      'Whether the transcript segment was covered under the configured smart reply allowlist in Agent Assist.',
    ),
  }).describe('Metadata from Dialogflow relating to the current transcript segment.')

export type GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegmentDialogflowSegmentMetadata =
  typeof GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegmentDialogflowSegmentMetadataSchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1ConversationParticipantSchema = type({
  'dialogflowParticipant?': type('string').describe(
    'Deprecated. Use `dialogflow_participant_name` instead. The name of the Dialogflow participant. Format: projects/{project}/locations/{location}/conversations/{conversation}/participants/{participant}',
  ),
  'dialogflowParticipantName?': type('string').describe(
    'The name of the participant provided by Dialogflow. Format: projects/{project}/locations/{location}/conversations/{conversation}/participants/{participant}',
  ),
  'obfuscatedExternalUserId?': type('string').describe('Obfuscated user ID from Dialogflow.'),
  'role?': type(
    "'ROLE_UNSPECIFIED' | 'HUMAN_AGENT' | 'AUTOMATED_AGENT' | 'END_USER' | 'ANY_AGENT'",
  ).describe('The role of the participant.'),
  'userId?': type('string').describe('A user-specified ID representing the participant.'),
}).describe('The call participant speaking for a given utterance.')

export type GoogleCloudContactcenterinsightsV1alpha1ConversationParticipant =
  typeof GoogleCloudContactcenterinsightsV1alpha1ConversationParticipantSchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegmentWordInfoSchema =
  type({
    'confidence?': type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .describe(
        'A confidence estimate between 0.0 and 1.0 of the fidelity of this word. A default value of 0.0 indicates that the value is unset.',
      ),
    'endOffset?': type('string').describe(
      'Time offset of the end of this word relative to the beginning of the total conversation.',
    ),
    'startOffset?': type('string').describe(
      'Time offset of the start of this word relative to the beginning of the total conversation.',
    ),
    'word?': type('string').describe(
      'The word itself. Includes punctuation marks that surround the word.',
    ),
  }).describe('Word-level info for words in a transcript.')

export type GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegmentWordInfo =
  typeof GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegmentWordInfoSchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegmentSchema =
  type({
    'channelTag?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      "For conversations derived from multi-channel audio, this is the channel number corresponding to the audio from that channel. For audioChannelCount = N, its output values can range from '1' to 'N'. A channel tag of 0 indicates that the audio is mono.",
    ),
    'confidence?': type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .describe(
        'A confidence estimate between 0.0 and 1.0 of the fidelity of this segment. A default value of 0.0 indicates that the value is unset.',
      ),
    'dialogflowSegmentMetadata?':
      GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegmentDialogflowSegmentMetadataSchema.describe(
        'CCAI metadata relating to the current transcript segment.',
      ),
    'languageCode?': type('string').describe(
      'The language code of this segment as a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag. Example: "en-US".',
    ),
    'messageTime?': type('string').describe('The time that the message occurred, if provided.'),
    'segmentParticipant?':
      GoogleCloudContactcenterinsightsV1alpha1ConversationParticipantSchema.describe(
        'The participant of this segment.',
      ),
    'sentiment?': GoogleCloudContactcenterinsightsV1alpha1SentimentDataSchema.describe(
      'The sentiment for this transcript segment.',
    ),
    'text?': type('string').describe('The text of this segment.'),
    'words?': type(
      GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegmentWordInfoSchema,
    )
      .array()
      .describe('A list of the word-specific information for each word in the segment.'),
  }).describe('A segment of a full transcript.')

export type GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegment =
  typeof GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegmentSchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptSchema = type({
  'transcriptSegments?': type(
    GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegmentSchema,
  )
    .array()
    .describe('A list of sequential transcript segments that comprise the conversation.'),
}).describe('A message representing the transcript of a conversation.')

export type GoogleCloudContactcenterinsightsV1alpha1ConversationTranscript =
  typeof GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptSchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1ConversationSchema = type({
  'agentId?': type('string').describe(
    'An opaque, user-specified string representing the human agent who handled the conversation.',
  ),
  'callMetadata?':
    GoogleCloudContactcenterinsightsV1alpha1ConversationCallMetadataSchema.describe(
      'Call-specific metadata.',
    ),
  'createTime?': type('string').describe(
    'Output only. The time at which the conversation was created.',
  ),
  'dataSource?': GoogleCloudContactcenterinsightsV1alpha1ConversationDataSourceSchema.describe(
    'The source of the audio and transcription for the conversation.',
  ),
  'dialogflowIntents?': type({
    '[string]': GoogleCloudContactcenterinsightsV1alpha1DialogflowIntentSchema,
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
  'languageCode?': type('string').describe('A user-specified language code for the conversation.'),
  'latestAnalysis?': GoogleCloudContactcenterinsightsV1alpha1AnalysisSchema.describe(
    "Output only. The conversation's latest analysis, if one exists.",
  ),
  'medium?': type("'MEDIUM_UNSPECIFIED' | 'PHONE_CALL' | 'CHAT'").describe(
    'Immutable. The conversation medium, if unspecified will default to PHONE_CALL.',
  ),
  'name?': type('string').describe(
    'Immutable. The resource name of the conversation. Format: projects/{project}/locations/{location}/conversations/{conversation}',
  ),
  'obfuscatedUserId?': type('string').describe('Obfuscated user ID which the customer sent to us.'),
  'runtimeAnnotations?': type(GoogleCloudContactcenterinsightsV1alpha1RuntimeAnnotationSchema)
    .array()
    .describe(
      'Output only. The annotations that were generated during the customer and agent interaction.',
    ),
  'startTime?': type('string').describe('The time at which the conversation started.'),
  'transcript?': GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptSchema.describe(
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
}).describe('The conversation resource.')

export type GoogleCloudContactcenterinsightsV1alpha1Conversation =
  typeof GoogleCloudContactcenterinsightsV1alpha1ConversationSchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1CreateAnalysisOperationMetadataSchema = type({
  'annotatorSelector?': GoogleCloudContactcenterinsightsV1alpha1AnnotatorSelectorSchema.describe(
    'Output only. The annotator selector used for the analysis (if any).',
  ),
  'conversation?': type('string').describe(
    'Output only. The Conversation that this Analysis Operation belongs to.',
  ),
  'createTime?': type('string').describe('Output only. The time the operation was created.'),
  'endTime?': type('string').describe('Output only. The time the operation finished running.'),
}).describe('Metadata for a create analysis operation.')

export type GoogleCloudContactcenterinsightsV1alpha1CreateAnalysisOperationMetadata =
  typeof GoogleCloudContactcenterinsightsV1alpha1CreateAnalysisOperationMetadataSchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1IssueModelInputDataConfigSchema = type({
  'filter?': type('string').describe(
    'A filter to reduce the conversations used for training the model to a specific subset.',
  ),
  'medium?': type("'MEDIUM_UNSPECIFIED' | 'PHONE_CALL' | 'CHAT'").describe(
    'Medium of conversations used in training data. This field is being deprecated. To specify the medium to be used in training a new issue model, set the `medium` field on `filter`.',
  ),
  'trainingConversationsCount?': type('string').describe(
    'Output only. Number of conversations used in training. Output only.',
  ),
}).describe('Configs for the input data used to create the issue model.')

export type GoogleCloudContactcenterinsightsV1alpha1IssueModelInputDataConfig =
  typeof GoogleCloudContactcenterinsightsV1alpha1IssueModelInputDataConfigSchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1IssueModelLabelStatsIssueStatsSchema = type({
  'displayName?': type('string').describe('Display name of the issue.'),
  'issue?': type('string').describe(
    'Issue resource. Format: projects/{project}/locations/{location}/issueModels/{issue_model}/issues/{issue}',
  ),
  'labeledConversationsCount?': type('string').describe(
    'Number of conversations attached to the issue at this point in time.',
  ),
}).describe('Aggregated statistics about an issue.')

export type GoogleCloudContactcenterinsightsV1alpha1IssueModelLabelStatsIssueStats =
  typeof GoogleCloudContactcenterinsightsV1alpha1IssueModelLabelStatsIssueStatsSchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1IssueModelLabelStatsSchema = type({
  'analyzedConversationsCount?': type('string').describe(
    'Number of conversations the issue model has analyzed at this point in time.',
  ),
  'issueStats?': type({
    '[string]': GoogleCloudContactcenterinsightsV1alpha1IssueModelLabelStatsIssueStatsSchema,
  }).describe("Statistics on each issue. Key is the issue's resource name."),
  'unclassifiedConversationsCount?': type('string').describe(
    'Number of analyzed conversations for which no issue was applicable at this point in time.',
  ),
}).describe('Aggregated statistics about an issue model.')

export type GoogleCloudContactcenterinsightsV1alpha1IssueModelLabelStats =
  typeof GoogleCloudContactcenterinsightsV1alpha1IssueModelLabelStatsSchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1IssueModelSchema = type({
  'createTime?': type('string').describe(
    'Output only. The time at which this issue model was created.',
  ),
  'displayName?': type('string').describe('The representative name for the issue model.'),
  'inputDataConfig?':
    GoogleCloudContactcenterinsightsV1alpha1IssueModelInputDataConfigSchema.describe(
      'Configs for the input data that used to create the issue model.',
    ),
  'issueCount?': type('string').describe('Output only. Number of issues in this issue model.'),
  'name?': type('string').describe(
    'Immutable. The resource name of the issue model. Format: projects/{project}/locations/{location}/issueModels/{issue_model}',
  ),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'UNDEPLOYED' | 'DEPLOYING' | 'DEPLOYED' | 'UNDEPLOYING' | 'DELETING'",
  ).describe('Output only. State of the model.'),
  'trainingStats?': GoogleCloudContactcenterinsightsV1alpha1IssueModelLabelStatsSchema.describe(
    "Output only. Immutable. The issue model's label statistics on its training data.",
  ),
  'updateTime?': type('string').describe(
    'Output only. The most recent time at which the issue model was updated.',
  ),
}).describe('The issue model resource.')

export type GoogleCloudContactcenterinsightsV1alpha1IssueModel =
  typeof GoogleCloudContactcenterinsightsV1alpha1IssueModelSchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1CreateIssueModelRequestSchema = type({
  'issueModel?': GoogleCloudContactcenterinsightsV1alpha1IssueModelSchema.describe(
    'Required. The issue model to create.',
  ),
  'parent?': type('string').describe('Required. The parent resource of the issue model.'),
}).describe('The request to create an issue model.')

export type GoogleCloudContactcenterinsightsV1alpha1CreateIssueModelRequest =
  typeof GoogleCloudContactcenterinsightsV1alpha1CreateIssueModelRequestSchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1CreateIssueModelMetadataSchema = type({
  'createTime?': type('string').describe('Output only. The time the operation was created.'),
  'endTime?': type('string').describe('Output only. The time the operation finished running.'),
  'request?': GoogleCloudContactcenterinsightsV1alpha1CreateIssueModelRequestSchema.describe(
    'The original request for creation.',
  ),
}).describe('Metadata for creating an issue model.')

export type GoogleCloudContactcenterinsightsV1alpha1CreateIssueModelMetadata =
  typeof GoogleCloudContactcenterinsightsV1alpha1CreateIssueModelMetadataSchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1DeleteIssueModelRequestSchema = type({
  'name?': type('string').describe('Required. The name of the issue model to delete.'),
}).describe('The request to delete an issue model.')

export type GoogleCloudContactcenterinsightsV1alpha1DeleteIssueModelRequest =
  typeof GoogleCloudContactcenterinsightsV1alpha1DeleteIssueModelRequestSchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1DeleteIssueModelMetadataSchema = type({
  'createTime?': type('string').describe('Output only. The time the operation was created.'),
  'endTime?': type('string').describe('Output only. The time the operation finished running.'),
  'request?': GoogleCloudContactcenterinsightsV1alpha1DeleteIssueModelRequestSchema.describe(
    'The original request for deletion.',
  ),
}).describe('Metadata for deleting an issue model.')

export type GoogleCloudContactcenterinsightsV1alpha1DeleteIssueModelMetadata =
  typeof GoogleCloudContactcenterinsightsV1alpha1DeleteIssueModelMetadataSchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1DeployIssueModelRequestSchema = type({
  'name?': type('string').describe('Required. The issue model to deploy.'),
}).describe('The request to deploy an issue model.')

export type GoogleCloudContactcenterinsightsV1alpha1DeployIssueModelRequest =
  typeof GoogleCloudContactcenterinsightsV1alpha1DeployIssueModelRequestSchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1DeployIssueModelMetadataSchema = type({
  'createTime?': type('string').describe('Output only. The time the operation was created.'),
  'endTime?': type('string').describe('Output only. The time the operation finished running.'),
  'request?': GoogleCloudContactcenterinsightsV1alpha1DeployIssueModelRequestSchema.describe(
    'The original request for deployment.',
  ),
}).describe('Metadata for deploying an issue model.')

export type GoogleCloudContactcenterinsightsV1alpha1DeployIssueModelMetadata =
  typeof GoogleCloudContactcenterinsightsV1alpha1DeployIssueModelMetadataSchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1DeployIssueModelResponseSchema = type(
  {},
).describe('The response to deploy an issue model.')

export type GoogleCloudContactcenterinsightsV1alpha1DeployIssueModelResponse =
  typeof GoogleCloudContactcenterinsightsV1alpha1DeployIssueModelResponseSchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataRequestBigQueryDestinationSchema =
  type({
    'dataset?': type('string').describe(
      'Required. The name of the BigQuery dataset that the snapshot result should be exported to. If this dataset does not exist, the export call returns an INVALID_ARGUMENT error.',
    ),
    'projectId?': type('string').describe(
      'A project ID or number. If specified, then export will attempt to write data to this project instead of the resource project. Otherwise, the resource project will be used.',
    ),
    'table?': type('string').describe(
      'The BigQuery table name to which the insights data should be written. If this table does not exist, the export call returns an INVALID_ARGUMENT error.',
    ),
  }).describe('A BigQuery Table Reference.')

export type GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataRequestBigQueryDestination =
  typeof GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataRequestBigQueryDestinationSchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataRequestSchema = type({
  'bigQueryDestination?':
    GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataRequestBigQueryDestinationSchema.describe(
      'Specified if sink is a BigQuery table.',
    ),
  'filter?': type('string').describe(
    'A filter to reduce results to a specific subset. Useful for exporting conversations with specific properties.',
  ),
  'kmsKey?': type('string').describe(
    'A fully qualified KMS key name for BigQuery tables protected by CMEK. Format: projects/{project}/locations/{location}/keyRings/{keyring}/cryptoKeys/{key}/cryptoKeyVersions/{version}',
  ),
  'parent?': type('string').describe('Required. The parent resource to export data from.'),
  'writeDisposition?': type(
    "'WRITE_DISPOSITION_UNSPECIFIED' | 'WRITE_TRUNCATE' | 'WRITE_APPEND'",
  ).describe('Options for what to do if the destination table already exists.'),
}).describe('The request to export insights.')

export type GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataRequest =
  typeof GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataRequestSchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataMetadataSchema = type({
  'createTime?': type('string').describe('Output only. The time the operation was created.'),
  'endTime?': type('string').describe('Output only. The time the operation finished running.'),
  'partialErrors?': type(GoogleRpcStatusSchema)
    .array()
    .describe(
      'Partial errors during export operation that might cause the operation output to be incomplete.',
    ),
  'request?': GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataRequestSchema.describe(
    'The original request for export.',
  ),
}).describe('Metadata for an export insights operation.')

export type GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataMetadata =
  typeof GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataMetadataSchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataResponseSchema = type(
  {},
).describe('Response for an export insights operation.')

export type GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataResponse =
  typeof GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataResponseSchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1IngestConversationsMetadataIngestConversationsStatsSchema =
  type({
    'duplicatesSkippedCount?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe(
      'Output only. The number of objects skipped because another conversation with the same transcript uri had already been ingested.',
    ),
    'failedIngestCount?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe(
      'Output only. The number of objects which were unable to be ingested due to errors. The errors are populated in the partial_errors field.',
    ),
    'processedObjectCount?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe('Output only. The number of objects processed during the ingest operation.'),
    'successfulIngestCount?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe('Output only. The number of new conversations added during this ingest operation.'),
  }).describe('Statistics for IngestConversations operation.')

export type GoogleCloudContactcenterinsightsV1alpha1IngestConversationsMetadataIngestConversationsStats =
  typeof GoogleCloudContactcenterinsightsV1alpha1IngestConversationsMetadataIngestConversationsStatsSchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestConversationConfigSchema =
  type({
    'agentId?': type('string').describe(
      'An opaque, user-specified string representing the human agent who handled the conversations.',
    ),
  }).describe('Configuration that applies to all conversations.')

export type GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestConversationConfig =
  typeof GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestConversationConfigSchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestGcsSourceSchema =
  type({
    'bucketUri?': type('string').describe(
      'Required. The Cloud Storage bucket containing source objects.',
    ),
  }).describe('Configuration for Cloud Storage bucket sources.')

export type GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestGcsSource =
  typeof GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestGcsSourceSchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestTranscriptObjectConfigSchema =
  type({
    'medium?': type("'MEDIUM_UNSPECIFIED' | 'PHONE_CALL' | 'CHAT'").describe(
      'Required. The medium transcript objects represent.',
    ),
  }).describe('Configuration for processing transcript objects.')

export type GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestTranscriptObjectConfig =
  typeof GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestTranscriptObjectConfigSchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestSchema = type({
  'conversationConfig?':
    GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestConversationConfigSchema.describe(
      'Configuration that applies to all conversations.',
    ),
  'gcsSource?':
    GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestGcsSourceSchema.describe(
      'A cloud storage bucket source.',
    ),
  'parent?': type('string').describe('Required. The parent resource for new conversations.'),
  'transcriptObjectConfig?':
    GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestTranscriptObjectConfigSchema.describe(
      'Configuration for when `source` contains conversation transcripts.',
    ),
}).describe('The request to ingest conversations.')

export type GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequest =
  typeof GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestSchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1IngestConversationsMetadataSchema = type({
  'createTime?': type('string').describe('Output only. The time the operation was created.'),
  'endTime?': type('string').describe('Output only. The time the operation finished running.'),
  'ingestConversationsStats?':
    GoogleCloudContactcenterinsightsV1alpha1IngestConversationsMetadataIngestConversationsStatsSchema.describe(
      'Output only. Statistics for IngestConversations operation.',
    ),
  'partialErrors?': type(GoogleRpcStatusSchema)
    .array()
    .describe(
      'Output only. Partial errors during ingest operation that might cause the operation output to be incomplete.',
    ),
  'request?': GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestSchema.describe(
    'Output only. The original request for ingest.',
  ),
}).describe('The metadata for an IngestConversations operation.')

export type GoogleCloudContactcenterinsightsV1alpha1IngestConversationsMetadata =
  typeof GoogleCloudContactcenterinsightsV1alpha1IngestConversationsMetadataSchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1IngestConversationsResponseSchema = type(
  {},
).describe('The response to an IngestConversations operation.')

export type GoogleCloudContactcenterinsightsV1alpha1IngestConversationsResponse =
  typeof GoogleCloudContactcenterinsightsV1alpha1IngestConversationsResponseSchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1RedactionConfigSchema = type({
  'deidentifyTemplate?': type('string').describe(
    'The fully-qualified DLP deidentify template resource name. Format: `projects/{project}/deidentifyTemplates/{template}`',
  ),
  'inspectTemplate?': type('string').describe(
    'The fully-qualified DLP inspect template resource name. Format: `projects/{project}/inspectTemplates/{template}`',
  ),
}).describe('DLP resources used for redaction while ingesting conversations.')

export type GoogleCloudContactcenterinsightsV1alpha1RedactionConfig =
  typeof GoogleCloudContactcenterinsightsV1alpha1RedactionConfigSchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1UndeployIssueModelRequestSchema = type({
  'name?': type('string').describe('Required. The issue model to undeploy.'),
}).describe('The request to undeploy an issue model.')

export type GoogleCloudContactcenterinsightsV1alpha1UndeployIssueModelRequest =
  typeof GoogleCloudContactcenterinsightsV1alpha1UndeployIssueModelRequestSchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1UndeployIssueModelMetadataSchema = type({
  'createTime?': type('string').describe('Output only. The time the operation was created.'),
  'endTime?': type('string').describe('Output only. The time the operation finished running.'),
  'request?': GoogleCloudContactcenterinsightsV1alpha1UndeployIssueModelRequestSchema.describe(
    'The original request for undeployment.',
  ),
}).describe('Metadata for undeploying an issue model.')

export type GoogleCloudContactcenterinsightsV1alpha1UndeployIssueModelMetadata =
  typeof GoogleCloudContactcenterinsightsV1alpha1UndeployIssueModelMetadataSchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1UndeployIssueModelResponseSchema = type(
  {},
).describe('The response to undeploy an issue model.')

export type GoogleCloudContactcenterinsightsV1alpha1UndeployIssueModelResponse =
  typeof GoogleCloudContactcenterinsightsV1alpha1UndeployIssueModelResponseSchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1UploadConversationRequestSchema = type({
  'conversation?': GoogleCloudContactcenterinsightsV1alpha1ConversationSchema.describe(
    'Required. The conversation resource to create.',
  ),
  'conversationId?': type('string').describe(
    "Optional. A unique ID for the new conversation. This ID will become the final component of the conversation's resource name. If no ID is specified, a server-generated ID will be used. This value should be 4-64 characters and must match the regular expression `^[a-z0-9-]{4,64}$`. Valid characters are `a-z-`",
  ),
  'parent?': type('string').describe('Required. The parent resource of the conversation.'),
  'redactionConfig?': GoogleCloudContactcenterinsightsV1alpha1RedactionConfigSchema.describe(
    'Optional. DLP settings for transcript redaction. Optional, will default to the config specified in Settings.',
  ),
}).describe('Request to upload a conversation.')

export type GoogleCloudContactcenterinsightsV1alpha1UploadConversationRequest =
  typeof GoogleCloudContactcenterinsightsV1alpha1UploadConversationRequestSchema.infer

export const GoogleCloudContactcenterinsightsV1alpha1UploadConversationMetadataSchema = type({
  'analysisOperation?': type('string').describe(
    'Output only. The operation name for a successfully created analysis operation, if any.',
  ),
  'appliedRedactionConfig?': GoogleCloudContactcenterinsightsV1alpha1RedactionConfigSchema.describe(
    'Output only. The redaction config applied to the uploaded conversation.',
  ),
  'createTime?': type('string').describe('Output only. The time the operation was created.'),
  'endTime?': type('string').describe('Output only. The time the operation finished running.'),
  'request?': GoogleCloudContactcenterinsightsV1alpha1UploadConversationRequestSchema.describe(
    'Output only. The original request.',
  ),
}).describe('The metadata for an UploadConversation operation.')

export type GoogleCloudContactcenterinsightsV1alpha1UploadConversationMetadata =
  typeof GoogleCloudContactcenterinsightsV1alpha1UploadConversationMetadataSchema.infer

export const GoogleLongrunningOperationSchema = type({
  'done?': type('boolean').describe(
    'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
  ),
  'error?': GoogleRpcStatusSchema.describe(
    'The error result of the operation in case of failure or cancellation.',
  ),
  'metadata?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
  ),
  'name?': type('string').describe(
    'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
  ),
  'response?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
  ),
}).describe(
  'This resource represents a long-running operation that is the result of a network API call.',
)

export type GoogleLongrunningOperation = typeof GoogleLongrunningOperationSchema.infer

export const GoogleLongrunningListOperationsResponseSchema = type({
  'nextPageToken?': type('string').describe('The standard List next-page token.'),
  'operations?': type(GoogleLongrunningOperationSchema)
    .array()
    .describe('A list of operations that matches the specified filter in the request.'),
}).describe('The response message for Operations.ListOperations.')

export type GoogleLongrunningListOperationsResponse =
  typeof GoogleLongrunningListOperationsResponseSchema.infer

export const GoogleProtobufEmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type GoogleProtobufEmpty = typeof GoogleProtobufEmptySchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getV1IssueModelCalculateIssueModelStatsHandler = defineHandler({
  param: { '~standard': type({ issueModel: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: {
    '~standard':
      GoogleCloudContactcenterinsightsV1CalculateIssueModelStatsResponseSchema['~standard'],
  },
})

export const getV1LocationConversationsCalculateStatsHandler = defineHandler({
  param: { '~standard': type({ location: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': GoogleCloudContactcenterinsightsV1CalculateStatsResponseSchema['~standard'],
  },
})

export const getV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'view?': "'CONVERSATION_VIEW_UNSPECIFIED' | 'FULL' | 'BASIC'",
    })['~standard'],
  },
  response: { '~standard': GoogleCloudContactcenterinsightsV1ViewSchema['~standard'] },
})

export const deleteV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GoogleProtobufEmptySchema['~standard'] },
})

export const patchV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudContactcenterinsightsV1ViewSchema['~standard'] },
  response: { '~standard': GoogleCloudContactcenterinsightsV1ViewSchema['~standard'] },
})

export const getV1NameOperationsHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleLongrunningListOperationsResponseSchema['~standard'] },
})

export const postV1NameCancelHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleProtobufEmptySchema['~standard'] },
})

export const postV1NameDeployHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': GoogleCloudContactcenterinsightsV1DeployIssueModelRequestSchema['~standard'],
  },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const postV1NameUndeployHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': GoogleCloudContactcenterinsightsV1UndeployIssueModelRequestSchema['~standard'],
  },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const getV1ParentAnalysesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': GoogleCloudContactcenterinsightsV1ListAnalysesResponseSchema['~standard'],
  },
})

export const postV1ParentAnalysesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudContactcenterinsightsV1AnalysisSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const getV1ParentConversationsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'view?': "'CONVERSATION_VIEW_UNSPECIFIED' | 'FULL' | 'BASIC'",
    })['~standard'],
  },
  response: {
    '~standard': GoogleCloudContactcenterinsightsV1ListConversationsResponseSchema['~standard'],
  },
})

export const postV1ParentConversationsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'conversationId?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudContactcenterinsightsV1ConversationSchema['~standard'] },
  response: { '~standard': GoogleCloudContactcenterinsightsV1ConversationSchema['~standard'] },
})

export const postV1ParentConversationsBulkAnalyzeHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: {
    '~standard':
      GoogleCloudContactcenterinsightsV1BulkAnalyzeConversationsRequestSchema['~standard'],
  },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const postV1ParentConversationsIngestHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': GoogleCloudContactcenterinsightsV1IngestConversationsRequestSchema['~standard'],
  },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const postV1ParentConversationsUploadHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': GoogleCloudContactcenterinsightsV1UploadConversationRequestSchema['~standard'],
  },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const postV1ParentInsightsdataExportHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': GoogleCloudContactcenterinsightsV1ExportInsightsDataRequestSchema['~standard'],
  },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const getV1ParentIssueModelsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': GoogleCloudContactcenterinsightsV1ListIssueModelsResponseSchema['~standard'],
  },
})

export const postV1ParentIssueModelsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudContactcenterinsightsV1IssueModelSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const getV1ParentIssuesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': GoogleCloudContactcenterinsightsV1ListIssuesResponseSchema['~standard'],
  },
})

export const getV1ParentPhraseMatchersHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': GoogleCloudContactcenterinsightsV1ListPhraseMatchersResponseSchema['~standard'],
  },
})

export const postV1ParentPhraseMatchersHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudContactcenterinsightsV1PhraseMatcherSchema['~standard'] },
  response: { '~standard': GoogleCloudContactcenterinsightsV1PhraseMatcherSchema['~standard'] },
})

export const getV1ParentViewsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudContactcenterinsightsV1ListViewsResponseSchema['~standard'] },
})

export const postV1ParentViewsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudContactcenterinsightsV1ViewSchema['~standard'] },
  response: { '~standard': GoogleCloudContactcenterinsightsV1ViewSchema['~standard'] },
})
