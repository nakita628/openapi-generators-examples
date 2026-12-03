import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const GoogleCloudContactcenterinsightsV1AnnotationBoundarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        transcriptIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The index in the sequence of transcribed pieces of the conversation where the boundary is located. This index starts at zero.',
          ),
        ),
        wordIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The word index of this boundary with respect to the first word in the transcript piece. This index starts at zero.',
          ),
        ),
      }),
    ),
    v.description('A point in a conversation that marks the start or the end of an annotation.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1AnnotationBoundary' }),
)

export type GoogleCloudContactcenterinsightsV1AnnotationBoundary = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1AnnotationBoundarySchema
>

export const GoogleCloudContactcenterinsightsV1SentimentDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        magnitude: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'A non-negative number from 0 to infinity which represents the abolute magnitude of sentiment regardless of score.',
          ),
        ),
        score: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('The sentiment score between -1.0 (negative) and 1.0 (positive).'),
        ),
      }),
    ),
    v.description('The data for a sentiment annotation.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1SentimentData' }),
)

export type GoogleCloudContactcenterinsightsV1SentimentData = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1SentimentDataSchema
>

export const GoogleCloudContactcenterinsightsV1EntityMentionDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        entityUniqueId: v.pipe(
          v.string(),
          v.description(
            'The key of this entity in conversation entities. Can be used to retrieve the exact `Entity` this mention is attached to.',
          ),
        ),
        sentiment: v.pipe(
          GoogleCloudContactcenterinsightsV1SentimentDataSchema,
          v.description('Sentiment expressed for this mention of the entity.'),
        ),
        type: v.pipe(
          v.picklist(['MENTION_TYPE_UNSPECIFIED', 'PROPER', 'COMMON']),
          v.description('The type of the entity mention.'),
        ),
      }),
    ),
    v.description(
      'The data for an entity mention annotation. This represents a mention of an `Entity` in the conversation.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1EntityMentionData' }),
)

export type GoogleCloudContactcenterinsightsV1EntityMentionData = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1EntityMentionDataSchema
>

export const GoogleCloudContactcenterinsightsV1HoldDataSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('The data for a hold annotation.')),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1HoldData' }),
)

export type GoogleCloudContactcenterinsightsV1HoldData = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1HoldDataSchema
>

export const GoogleCloudContactcenterinsightsV1IntentMatchDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        intentUniqueId: v.pipe(
          v.string(),
          v.description(
            'The id of the matched intent. Can be used to retrieve the corresponding intent information.',
          ),
        ),
      }),
    ),
    v.description(
      'The data for an intent match. Represents an intent match for a text segment in the conversation. A text segment can be part of a sentence, a complete sentence, or an utterance with multiple sentences.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1IntentMatchData' }),
)

export type GoogleCloudContactcenterinsightsV1IntentMatchData = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1IntentMatchDataSchema
>

export const GoogleCloudContactcenterinsightsV1InterruptionDataSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('The data for an interruption annotation.')),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1InterruptionData' }),
)

export type GoogleCloudContactcenterinsightsV1InterruptionData = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1InterruptionDataSchema
>

export const GoogleCloudContactcenterinsightsV1IssueAssignmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        displayName: v.pipe(
          v.string(),
          v.description(
            'Immutable. Display name of the assigned issue. This field is set at time of analyis and immutable since then.',
          ),
        ),
        issue: v.pipe(v.string(), v.description('Resource name of the assigned issue.')),
        score: v.pipe(
          v.number(),
          v.description(
            'Score indicating the likelihood of the issue assignment. currently bounded on [0,1].',
          ),
        ),
      }),
    ),
    v.description('Information about the issue.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1IssueAssignment' }),
)

export type GoogleCloudContactcenterinsightsV1IssueAssignment = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1IssueAssignmentSchema
>

export const GoogleCloudContactcenterinsightsV1IssueMatchDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        issueAssignment: v.pipe(
          GoogleCloudContactcenterinsightsV1IssueAssignmentSchema,
          v.description("Information about the issue's assignment."),
        ),
      }),
    ),
    v.description('The data for an issue match annotation.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1IssueMatchData' }),
)

export type GoogleCloudContactcenterinsightsV1IssueMatchData = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1IssueMatchDataSchema
>

export const GoogleCloudContactcenterinsightsV1PhraseMatchDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        displayName: v.pipe(
          v.string(),
          v.description('The human-readable name of the phrase matcher.'),
        ),
        phraseMatcher: v.pipe(
          v.string(),
          v.description('The unique identifier (the resource name) of the phrase matcher.'),
        ),
      }),
    ),
    v.description(
      'The data for a matched phrase matcher. Represents information identifying a phrase matcher for a given match.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1PhraseMatchData' }),
)

export type GoogleCloudContactcenterinsightsV1PhraseMatchData = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1PhraseMatchDataSchema
>

export const GoogleCloudContactcenterinsightsV1SilenceDataSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('The data for a silence annotation.')),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1SilenceData' }),
)

export type GoogleCloudContactcenterinsightsV1SilenceData = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1SilenceDataSchema
>

export const GoogleCloudContactcenterinsightsV1CallAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotationEndBoundary: v.pipe(
          GoogleCloudContactcenterinsightsV1AnnotationBoundarySchema,
          v.description('The boundary in the conversation where the annotation ends, inclusive.'),
        ),
        annotationStartBoundary: v.pipe(
          GoogleCloudContactcenterinsightsV1AnnotationBoundarySchema,
          v.description('The boundary in the conversation where the annotation starts, inclusive.'),
        ),
        channelTag: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The channel of the audio where the annotation occurs. For single-channel audio, this field is not populated.',
          ),
        ),
        entityMentionData: v.pipe(
          GoogleCloudContactcenterinsightsV1EntityMentionDataSchema,
          v.description('Data specifying an entity mention.'),
        ),
        holdData: v.pipe(
          GoogleCloudContactcenterinsightsV1HoldDataSchema,
          v.description('Data specifying a hold.'),
        ),
        intentMatchData: v.pipe(
          GoogleCloudContactcenterinsightsV1IntentMatchDataSchema,
          v.description('Data specifying an intent match.'),
        ),
        interruptionData: v.pipe(
          GoogleCloudContactcenterinsightsV1InterruptionDataSchema,
          v.description('Data specifying an interruption.'),
        ),
        issueMatchData: v.pipe(
          GoogleCloudContactcenterinsightsV1IssueMatchDataSchema,
          v.description('Data specifying an issue match.'),
        ),
        phraseMatchData: v.pipe(
          GoogleCloudContactcenterinsightsV1PhraseMatchDataSchema,
          v.description('Data specifying a phrase match.'),
        ),
        sentimentData: v.pipe(
          GoogleCloudContactcenterinsightsV1SentimentDataSchema,
          v.description('Data specifying sentiment.'),
        ),
        silenceData: v.pipe(
          GoogleCloudContactcenterinsightsV1SilenceDataSchema,
          v.description('Data specifying silence.'),
        ),
      }),
    ),
    v.description('A piece of metadata that applies to a window of a call.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1CallAnnotation' }),
)

export type GoogleCloudContactcenterinsightsV1CallAnnotation = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1CallAnnotationSchema
>

export const GoogleCloudContactcenterinsightsV1EntitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        displayName: v.pipe(v.string(), v.description('The representative name for the entity.')),
        metadata: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'Metadata associated with the entity. For most entity types, the metadata is a Wikipedia URL (`wikipedia_url`) and Knowledge Graph MID (`mid`), if they are available. For the metadata associated with other entity types, see the Type table below.',
          ),
        ),
        salience: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'The salience score associated with the entity in the [0, 1.0] range. The salience score for an entity provides information about the importance or centrality of that entity to the entire document text. Scores closer to 0 are less salient, while scores closer to 1.0 are highly salient.',
          ),
        ),
        sentiment: v.pipe(
          GoogleCloudContactcenterinsightsV1SentimentDataSchema,
          v.description('The aggregate sentiment expressed for this entity in the conversation.'),
        ),
        type: v.pipe(
          v.picklist([
            'TYPE_UNSPECIFIED',
            'PERSON',
            'LOCATION',
            'ORGANIZATION',
            'EVENT',
            'WORK_OF_ART',
            'CONSUMER_GOOD',
            'OTHER',
            'PHONE_NUMBER',
            'ADDRESS',
            'DATE',
            'NUMBER',
            'PRICE',
          ]),
          v.description('The entity type.'),
        ),
      }),
    ),
    v.description(
      'The data for an entity annotation. Represents a phrase in the conversation that is a known entity, such as a person, an organization, or location.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1Entity' }),
)

export type GoogleCloudContactcenterinsightsV1Entity = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1EntitySchema
>

export const GoogleCloudContactcenterinsightsV1IntentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        displayName: v.pipe(v.string(), v.description('The human-readable name of the intent.')),
        id: v.pipe(v.string(), v.description('The unique identifier of the intent.')),
      }),
    ),
    v.description(
      'The data for an intent. Represents a detected intent in the conversation, for example MAKES_PROMISE.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1Intent' }),
)

export type GoogleCloudContactcenterinsightsV1Intent = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1IntentSchema
>

export const GoogleCloudContactcenterinsightsV1IssueModelResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        issueModel: v.pipe(
          v.string(),
          v.description(
            'Issue model that generates the result. Format: projects/{project}/locations/{location}/issueModels/{issue_model}',
          ),
        ),
        issues: v.pipe(
          v.array(GoogleCloudContactcenterinsightsV1IssueAssignmentSchema),
          v.description('All the matched issues.'),
        ),
      }),
    ),
    v.description('Issue Modeling result on a conversation.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1IssueModelResult' }),
)

export type GoogleCloudContactcenterinsightsV1IssueModelResult = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1IssueModelResultSchema
>

export const GoogleCloudContactcenterinsightsV1ConversationLevelSentimentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        channelTag: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The channel of the audio that the data applies to.'),
        ),
        sentimentData: v.pipe(
          GoogleCloudContactcenterinsightsV1SentimentDataSchema,
          v.description('Data specifying sentiment.'),
        ),
      }),
    ),
    v.description('One channel of conversation-level sentiment data.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1ConversationLevelSentiment' }),
)

export type GoogleCloudContactcenterinsightsV1ConversationLevelSentiment = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1ConversationLevelSentimentSchema
>

export const GoogleCloudContactcenterinsightsV1AnalysisResultCallAnalysisMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotations: v.pipe(
          v.array(GoogleCloudContactcenterinsightsV1CallAnnotationSchema),
          v.description('A list of call annotations that apply to this call.'),
        ),
        entities: v.pipe(
          v.record(v.string(), GoogleCloudContactcenterinsightsV1EntitySchema),
          v.description('All the entities in the call.'),
        ),
        intents: v.pipe(
          v.record(v.string(), GoogleCloudContactcenterinsightsV1IntentSchema),
          v.description('All the matched intents in the call.'),
        ),
        issueModelResult: v.pipe(
          GoogleCloudContactcenterinsightsV1IssueModelResultSchema,
          v.description('Overall conversation-level issue modeling result.'),
        ),
        phraseMatchers: v.pipe(
          v.record(v.string(), GoogleCloudContactcenterinsightsV1PhraseMatchDataSchema),
          v.description('All the matched phrase matchers in the call.'),
        ),
        sentiments: v.pipe(
          v.array(GoogleCloudContactcenterinsightsV1ConversationLevelSentimentSchema),
          v.description('Overall conversation-level sentiment for each channel of the call.'),
        ),
      }),
    ),
    v.description('Call-specific metadata created during analysis.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1AnalysisResultCallAnalysisMetadata' }),
)

export type GoogleCloudContactcenterinsightsV1AnalysisResultCallAnalysisMetadata = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1AnalysisResultCallAnalysisMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1AnalysisResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        callAnalysisMetadata: v.pipe(
          GoogleCloudContactcenterinsightsV1AnalysisResultCallAnalysisMetadataSchema,
          v.description('Call-specific metadata created by the analysis.'),
        ),
        endTime: v.pipe(v.string(), v.description('The time at which the analysis ended.')),
      }),
    ),
    v.description('The result of an analysis.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1AnalysisResult' }),
)

export type GoogleCloudContactcenterinsightsV1AnalysisResult = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1AnalysisResultSchema
>

export const GoogleCloudContactcenterinsightsV1AnnotatorSelectorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        issueModels: v.pipe(
          v.array(v.string()),
          v.description(
            'The issue model to run. If not provided, the most recently deployed topic model will be used. The provided issue model will only be used for inference if the issue model is deployed and if run_issue_model_annotator is set to true. If more than one issue model is provided, only the first provided issue model will be used for inference.',
          ),
        ),
        phraseMatchers: v.pipe(
          v.array(v.string()),
          v.description(
            'The list of phrase matchers to run. If not provided, all active phrase matchers will be used. If inactive phrase matchers are provided, they will not be used. Phrase matchers will be run only if run_phrase_matcher_annotator is set to true. Format: projects/{project}/locations/{location}/phraseMatchers/{phrase_matcher}',
          ),
        ),
        runEntityAnnotator: v.pipe(
          v.boolean(),
          v.description('Whether to run the entity annotator.'),
        ),
        runIntentAnnotator: v.pipe(
          v.boolean(),
          v.description('Whether to run the intent annotator.'),
        ),
        runInterruptionAnnotator: v.pipe(
          v.boolean(),
          v.description('Whether to run the interruption annotator.'),
        ),
        runIssueModelAnnotator: v.pipe(
          v.boolean(),
          v.description(
            'Whether to run the issue model annotator. A model should have already been deployed for this to take effect.',
          ),
        ),
        runPhraseMatcherAnnotator: v.pipe(
          v.boolean(),
          v.description('Whether to run the active phrase matcher annotator(s).'),
        ),
        runSentimentAnnotator: v.pipe(
          v.boolean(),
          v.description('Whether to run the sentiment annotator.'),
        ),
        runSilenceAnnotator: v.pipe(
          v.boolean(),
          v.description('Whether to run the silence annotator.'),
        ),
      }),
    ),
    v.description('Selector of all available annotators and phrase matchers to run.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1AnnotatorSelector' }),
)

export type GoogleCloudContactcenterinsightsV1AnnotatorSelector = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1AnnotatorSelectorSchema
>

export const GoogleCloudContactcenterinsightsV1AnalysisSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        analysisResult: v.pipe(
          GoogleCloudContactcenterinsightsV1AnalysisResultSchema,
          v.description(
            'Output only. The result of the analysis, which is populated when the analysis finishes.',
          ),
          v.metadata({ readOnly: true }),
        ),
        annotatorSelector: v.pipe(
          GoogleCloudContactcenterinsightsV1AnnotatorSelectorSchema,
          v.description(
            'To select the annotators to run and the phrase matchers to use (if any). If not specified, all annotators will be run.',
          ),
        ),
        createTime: v.pipe(
          v.string(),
          v.description(
            'Output only. The time at which the analysis was created, which occurs when the long-running operation completes.',
          ),
          v.metadata({ readOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Immutable. The resource name of the analysis. Format: projects/{project}/locations/{location}/conversations/{conversation}/analyses/{analysis}',
          ),
        ),
        requestTime: v.pipe(
          v.string(),
          v.description('Output only. The time at which the analysis was requested.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('The analysis resource.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1Analysis' }),
)

export type GoogleCloudContactcenterinsightsV1Analysis = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1AnalysisSchema
>

export const GoogleCloudContactcenterinsightsV1AnswerFeedbackSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        clicked: v.pipe(
          v.boolean(),
          v.description('Indicates whether an answer or item was clicked by the human agent.'),
        ),
        correctnessLevel: v.pipe(
          v.picklist([
            'CORRECTNESS_LEVEL_UNSPECIFIED',
            'NOT_CORRECT',
            'PARTIALLY_CORRECT',
            'FULLY_CORRECT',
          ]),
          v.description('The correctness level of an answer.'),
        ),
        displayed: v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether an answer or item was displayed to the human agent in the agent desktop UI.',
          ),
        ),
      }),
    ),
    v.description('The feedback that the customer has about a certain answer in the conversation.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1AnswerFeedback' }),
)

export type GoogleCloudContactcenterinsightsV1AnswerFeedback = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1AnswerFeedbackSchema
>

export const GoogleCloudContactcenterinsightsV1ArticleSuggestionDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        confidenceScore: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            "The system's confidence score that this article is a good match for this conversation, ranging from 0.0 (completely uncertain) to 1.0 (completely certain).",
          ),
        ),
        metadata: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'Map that contains metadata about the Article Suggestion and the document that it originates from.',
          ),
        ),
        queryRecord: v.pipe(
          v.string(),
          v.description(
            'The name of the answer record. Format: projects/{project}/locations/{location}/answerRecords/{answer_record}',
          ),
        ),
        source: v.pipe(
          v.string(),
          v.description(
            'The knowledge document that this answer was extracted from. Format: projects/{project}/knowledgeBases/{knowledge_base}/documents/{document}',
          ),
        ),
        title: v.pipe(v.string(), v.description('Article title.')),
        uri: v.pipe(v.string(), v.description('Article URI.')),
      }),
    ),
    v.description('Agent Assist Article Suggestion data.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1ArticleSuggestionData' }),
)

export type GoogleCloudContactcenterinsightsV1ArticleSuggestionData = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1ArticleSuggestionDataSchema
>

export const GoogleCloudContactcenterinsightsV1BulkAnalyzeConversationsRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        analysisPercentage: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Required. Percentage of selected conversation to analyze, between [0, 100].',
          ),
        ),
        annotatorSelector: v.pipe(
          GoogleCloudContactcenterinsightsV1AnnotatorSelectorSchema,
          v.description(
            'To select the annotators to run and the phrase matchers to use (if any). If not specified, all annotators will be run.',
          ),
        ),
        filter: v.pipe(
          v.string(),
          v.description('Required. Filter used to select the subset of conversations to analyze.'),
        ),
        parent: v.pipe(
          v.string(),
          v.description('Required. The parent resource to create analyses in.'),
        ),
      }),
    ),
    v.description('The request to analyze conversations in bulk.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1BulkAnalyzeConversationsRequest' }),
)

export type GoogleCloudContactcenterinsightsV1BulkAnalyzeConversationsRequest = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1BulkAnalyzeConversationsRequestSchema
>

export const GoogleCloudContactcenterinsightsV1BulkAnalyzeConversationsMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        completedAnalysesCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The number of requested analyses that have completed successfully so far.',
          ),
        ),
        createTime: v.pipe(v.string(), v.description('The time the operation was created.')),
        endTime: v.pipe(v.string(), v.description('The time the operation finished running.')),
        failedAnalysesCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The number of requested analyses that have failed so far.'),
        ),
        request: v.pipe(
          GoogleCloudContactcenterinsightsV1BulkAnalyzeConversationsRequestSchema,
          v.description('The original request for bulk analyze.'),
        ),
        totalRequestedAnalysesCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Total number of analyses requested. Computed by the number of conversations returned by `filter` multiplied by `analysis_percentage` in the request.',
          ),
        ),
      }),
    ),
    v.description('The metadata for a bulk analyze conversations operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1BulkAnalyzeConversationsMetadata' }),
)

export type GoogleCloudContactcenterinsightsV1BulkAnalyzeConversationsMetadata = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1BulkAnalyzeConversationsMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1BulkAnalyzeConversationsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        failedAnalysisCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Count of failed analyses.'),
        ),
        successfulAnalysisCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Count of successful analyses.'),
        ),
      }),
    ),
    v.description('The response for a bulk analyze conversations operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1BulkAnalyzeConversationsResponse' }),
)

export type GoogleCloudContactcenterinsightsV1BulkAnalyzeConversationsResponse = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1BulkAnalyzeConversationsResponseSchema
>

export const GoogleCloudContactcenterinsightsV1IssueModelLabelStatsIssueStatsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        displayName: v.pipe(v.string(), v.description('Display name of the issue.')),
        issue: v.pipe(
          v.string(),
          v.description(
            'Issue resource. Format: projects/{project}/locations/{location}/issueModels/{issue_model}/issues/{issue}',
          ),
        ),
        labeledConversationsCount: v.pipe(
          v.string(),
          v.description('Number of conversations attached to the issue at this point in time.'),
        ),
      }),
    ),
    v.description('Aggregated statistics about an issue.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1IssueModelLabelStatsIssueStats' }),
)

export type GoogleCloudContactcenterinsightsV1IssueModelLabelStatsIssueStats = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1IssueModelLabelStatsIssueStatsSchema
>

export const GoogleCloudContactcenterinsightsV1IssueModelLabelStatsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        analyzedConversationsCount: v.pipe(
          v.string(),
          v.description(
            'Number of conversations the issue model has analyzed at this point in time.',
          ),
        ),
        issueStats: v.pipe(
          v.record(
            v.string(),
            GoogleCloudContactcenterinsightsV1IssueModelLabelStatsIssueStatsSchema,
          ),
          v.description("Statistics on each issue. Key is the issue's resource name."),
        ),
        unclassifiedConversationsCount: v.pipe(
          v.string(),
          v.description(
            'Number of analyzed conversations for which no issue was applicable at this point in time.',
          ),
        ),
      }),
    ),
    v.description('Aggregated statistics about an issue model.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1IssueModelLabelStats' }),
)

export type GoogleCloudContactcenterinsightsV1IssueModelLabelStats = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1IssueModelLabelStatsSchema
>

export const GoogleCloudContactcenterinsightsV1CalculateIssueModelStatsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        currentStats: v.pipe(
          GoogleCloudContactcenterinsightsV1IssueModelLabelStatsSchema,
          v.description(
            'The latest label statistics for the queried issue model. Includes results on both training data and data labeled after deployment.',
          ),
        ),
      }),
    ),
    v.description("Response of querying an issue model's statistics."),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1CalculateIssueModelStatsResponse' }),
)

export type GoogleCloudContactcenterinsightsV1CalculateIssueModelStatsResponse = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1CalculateIssueModelStatsResponseSchema
>

export const GoogleCloudContactcenterinsightsV1CalculateStatsResponseTimeSeriesIntervalSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          conversationCount: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('The number of conversations created in this interval.'),
          ),
          startTime: v.pipe(v.string(), v.description('The start time of this interval.')),
        }),
      ),
      v.description('A single interval in a time series.'),
    ),
    v.metadata({
      ref: 'GoogleCloudContactcenterinsightsV1CalculateStatsResponseTimeSeriesInterval',
    }),
  )

export type GoogleCloudContactcenterinsightsV1CalculateStatsResponseTimeSeriesInterval =
  v.InferOutput<
    typeof GoogleCloudContactcenterinsightsV1CalculateStatsResponseTimeSeriesIntervalSchema
  >

export const GoogleCloudContactcenterinsightsV1CalculateStatsResponseTimeSeriesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        intervalDuration: v.pipe(v.string(), v.description('The duration of each interval.')),
        points: v.pipe(
          v.array(GoogleCloudContactcenterinsightsV1CalculateStatsResponseTimeSeriesIntervalSchema),
          v.description(
            'An ordered list of intervals from earliest to latest, where each interval represents the number of conversations that transpired during the time window.',
          ),
        ),
      }),
    ),
    v.description('A time series representing conversations over time.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1CalculateStatsResponseTimeSeries' }),
)

export type GoogleCloudContactcenterinsightsV1CalculateStatsResponseTimeSeries = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1CalculateStatsResponseTimeSeriesSchema
>

export const GoogleCloudContactcenterinsightsV1CalculateStatsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        averageDuration: v.pipe(
          v.string(),
          v.description(
            'The average duration of all conversations. The average is calculated using only conversations that have a time duration.',
          ),
        ),
        averageTurnCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The average number of turns per conversation.'),
        ),
        conversationCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The total number of conversations.'),
        ),
        conversationCountTimeSeries: v.pipe(
          GoogleCloudContactcenterinsightsV1CalculateStatsResponseTimeSeriesSchema,
          v.description(
            'A time series representing the count of conversations created over time that match that requested filter criteria.',
          ),
        ),
        customHighlighterMatches: v.pipe(
          v.record(
            v.string(),
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description(
            'A map associating each custom highlighter resource name with its respective number of matches in the set of conversations.',
          ),
        ),
        issueMatches: v.pipe(
          v.record(
            v.string(),
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description(
            'A map associating each issue resource name with its respective number of matches in the set of conversations. Key has the format: `projects//locations//issueModels//issues/` Deprecated, use `issue_matches_stats` field instead.',
          ),
        ),
        issueMatchesStats: v.pipe(
          v.record(
            v.string(),
            GoogleCloudContactcenterinsightsV1IssueModelLabelStatsIssueStatsSchema,
          ),
          v.description(
            'A map associating each issue resource name with its respective number of matches in the set of conversations. Key has the format: `projects//locations//issueModels//issues/`',
          ),
        ),
        smartHighlighterMatches: v.pipe(
          v.record(
            v.string(),
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description(
            'A map associating each smart highlighter display name with its respective number of matches in the set of conversations.',
          ),
        ),
      }),
    ),
    v.description('The response for calculating conversation statistics.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1CalculateStatsResponse' }),
)

export type GoogleCloudContactcenterinsightsV1CalculateStatsResponse = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1CalculateStatsResponseSchema
>

export const GoogleCloudContactcenterinsightsV1ConversationCallMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        agentChannel: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The audio channel that contains the agent.'),
        ),
        customerChannel: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The audio channel that contains the customer.'),
        ),
      }),
    ),
    v.description('Call-specific metadata.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1ConversationCallMetadata' }),
)

export type GoogleCloudContactcenterinsightsV1ConversationCallMetadata = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1ConversationCallMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1DialogflowSourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        audioUri: v.pipe(
          v.string(),
          v.description(
            'Cloud Storage URI that points to a file that contains the conversation audio.',
          ),
        ),
        dialogflowConversation: v.pipe(
          v.string(),
          v.description(
            'Output only. The name of the Dialogflow conversation that this conversation resource is derived from. Format: projects/{project}/locations/{location}/conversations/{conversation}',
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('A Dialogflow source of conversation data.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1DialogflowSource' }),
)

export type GoogleCloudContactcenterinsightsV1DialogflowSource = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1DialogflowSourceSchema
>

export const GoogleCloudContactcenterinsightsV1GcsSourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        audioUri: v.pipe(
          v.string(),
          v.description(
            'Cloud Storage URI that points to a file that contains the conversation audio.',
          ),
        ),
        transcriptUri: v.pipe(
          v.string(),
          v.description(
            'Immutable. Cloud Storage URI that points to a file that contains the conversation transcript.',
          ),
        ),
      }),
    ),
    v.description('A Cloud Storage source of conversation data.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1GcsSource' }),
)

export type GoogleCloudContactcenterinsightsV1GcsSource = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1GcsSourceSchema
>

export const GoogleCloudContactcenterinsightsV1ConversationDataSourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dialogflowSource: v.pipe(
          GoogleCloudContactcenterinsightsV1DialogflowSourceSchema,
          v.description('The source when the conversation comes from Dialogflow.'),
        ),
        gcsSource: v.pipe(
          GoogleCloudContactcenterinsightsV1GcsSourceSchema,
          v.description('A Cloud Storage location specification for the audio and transcript.'),
        ),
      }),
    ),
    v.description('The conversation source, which is a combination of transcript and audio.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1ConversationDataSource' }),
)

export type GoogleCloudContactcenterinsightsV1ConversationDataSource = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1ConversationDataSourceSchema
>

export const GoogleCloudContactcenterinsightsV1DialogflowIntentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        displayName: v.pipe(v.string(), v.description('The human-readable name of the intent.')),
      }),
    ),
    v.description(
      'The data for a Dialogflow intent. Represents a detected intent in the conversation, e.g. MAKES_PROMISE.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1DialogflowIntent' }),
)

export type GoogleCloudContactcenterinsightsV1DialogflowIntent = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1DialogflowIntentSchema
>

export const GoogleCloudContactcenterinsightsV1DialogflowInteractionDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'The confidence of the match ranging from 0.0 (completely uncertain) to 1.0 (completely certain).',
          ),
        ),
        dialogflowIntentId: v.pipe(
          v.string(),
          v.description(
            'The Dialogflow intent resource path. Format: projects/{project}/agent/{agent}/intents/{intent}',
          ),
        ),
      }),
    ),
    v.description('Dialogflow interaction data.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1DialogflowInteractionData' }),
)

export type GoogleCloudContactcenterinsightsV1DialogflowInteractionData = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1DialogflowInteractionDataSchema
>

export const GoogleCloudContactcenterinsightsV1FaqAnswerDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        answer: v.pipe(
          v.string(),
          v.description('The piece of text from the `source` knowledge base document.'),
        ),
        confidenceScore: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            "The system's confidence score that this answer is a good match for this conversation, ranging from 0.0 (completely uncertain) to 1.0 (completely certain).",
          ),
        ),
        metadata: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'Map that contains metadata about the FAQ answer and the document that it originates from.',
          ),
        ),
        queryRecord: v.pipe(
          v.string(),
          v.description(
            'The name of the answer record. Format: projects/{project}/locations/{location}/answerRecords/{answer_record}',
          ),
        ),
        question: v.pipe(v.string(), v.description('The corresponding FAQ question.')),
        source: v.pipe(
          v.string(),
          v.description(
            'The knowledge document that this answer was extracted from. Format: projects/{project}/knowledgeBases/{knowledge_base}/documents/{document}.',
          ),
        ),
      }),
    ),
    v.description('Agent Assist frequently-asked-question answer data.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1FaqAnswerData' }),
)

export type GoogleCloudContactcenterinsightsV1FaqAnswerData = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1FaqAnswerDataSchema
>

export const GoogleCloudContactcenterinsightsV1SmartComposeSuggestionDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        confidenceScore: v.pipe(
          v.number(),
          v.description(
            "The system's confidence score that this suggestion is a good match for this conversation, ranging from 0.0 (completely uncertain) to 1.0 (completely certain).",
          ),
        ),
        metadata: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'Map that contains metadata about the Smart Compose suggestion and the document from which it originates.',
          ),
        ),
        queryRecord: v.pipe(
          v.string(),
          v.description(
            'The name of the answer record. Format: projects/{project}/locations/{location}/answerRecords/{answer_record}',
          ),
        ),
        suggestion: v.pipe(v.string(), v.description('The content of the suggestion.')),
      }),
    ),
    v.description('Agent Assist Smart Compose suggestion data.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1SmartComposeSuggestionData' }),
)

export type GoogleCloudContactcenterinsightsV1SmartComposeSuggestionData = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1SmartComposeSuggestionDataSchema
>

export const GoogleCloudContactcenterinsightsV1SmartReplyDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        confidenceScore: v.pipe(
          v.number(),
          v.description(
            "The system's confidence score that this reply is a good match for this conversation, ranging from 0.0 (completely uncertain) to 1.0 (completely certain).",
          ),
        ),
        metadata: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'Map that contains metadata about the Smart Reply and the document from which it originates.',
          ),
        ),
        queryRecord: v.pipe(
          v.string(),
          v.description(
            'The name of the answer record. Format: projects/{project}/locations/{location}/answerRecords/{answer_record}',
          ),
        ),
        reply: v.pipe(v.string(), v.description('The content of the reply.')),
      }),
    ),
    v.description('Agent Assist Smart Reply data.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1SmartReplyData' }),
)

export type GoogleCloudContactcenterinsightsV1SmartReplyData = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1SmartReplyDataSchema
>

export const GoogleCloudContactcenterinsightsV1RuntimeAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotationId: v.pipe(
          v.string(),
          v.description(
            'The unique identifier of the annotation. Format: projects/{project}/locations/{location}/conversationDatasets/{dataset}/conversationDataItems/{data_item}/conversationAnnotations/{annotation}',
          ),
        ),
        answerFeedback: v.pipe(
          GoogleCloudContactcenterinsightsV1AnswerFeedbackSchema,
          v.description('The feedback that the customer has about the answer in `data`.'),
        ),
        articleSuggestion: v.pipe(
          GoogleCloudContactcenterinsightsV1ArticleSuggestionDataSchema,
          v.description('Agent Assist Article Suggestion data.'),
        ),
        createTime: v.pipe(
          v.string(),
          v.description('The time at which this annotation was created.'),
        ),
        dialogflowInteraction: v.pipe(
          GoogleCloudContactcenterinsightsV1DialogflowInteractionDataSchema,
          v.description('Dialogflow interaction data.'),
        ),
        endBoundary: v.pipe(
          GoogleCloudContactcenterinsightsV1AnnotationBoundarySchema,
          v.description('The boundary in the conversation where the annotation ends, inclusive.'),
        ),
        faqAnswer: v.pipe(
          GoogleCloudContactcenterinsightsV1FaqAnswerDataSchema,
          v.description('Agent Assist FAQ answer data.'),
        ),
        smartComposeSuggestion: v.pipe(
          GoogleCloudContactcenterinsightsV1SmartComposeSuggestionDataSchema,
          v.description('Agent Assist Smart Compose suggestion data.'),
        ),
        smartReply: v.pipe(
          GoogleCloudContactcenterinsightsV1SmartReplyDataSchema,
          v.description('Agent Assist Smart Reply data.'),
        ),
        startBoundary: v.pipe(
          GoogleCloudContactcenterinsightsV1AnnotationBoundarySchema,
          v.description('The boundary in the conversation where the annotation starts, inclusive.'),
        ),
      }),
    ),
    v.description('An annotation that was generated during the customer and agent interaction.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1RuntimeAnnotation' }),
)

export type GoogleCloudContactcenterinsightsV1RuntimeAnnotation = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1RuntimeAnnotationSchema
>

export const GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentDialogflowSegmentMetadataSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          smartReplyAllowlistCovered: v.pipe(
            v.boolean(),
            v.description(
              'Whether the transcript segment was covered under the configured smart reply allowlist in Agent Assist.',
            ),
          ),
        }),
      ),
      v.description('Metadata from Dialogflow relating to the current transcript segment.'),
    ),
    v.metadata({
      ref: 'GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentDialogflowSegmentMetadata',
    }),
  )

export type GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentDialogflowSegmentMetadata =
  v.InferOutput<
    typeof GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentDialogflowSegmentMetadataSchema
  >

export const GoogleCloudContactcenterinsightsV1ConversationParticipantSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dialogflowParticipant: v.pipe(
          v.string(),
          v.description(
            'Deprecated. Use `dialogflow_participant_name` instead. The name of the Dialogflow participant. Format: projects/{project}/locations/{location}/conversations/{conversation}/participants/{participant}',
          ),
        ),
        dialogflowParticipantName: v.pipe(
          v.string(),
          v.description(
            'The name of the participant provided by Dialogflow. Format: projects/{project}/locations/{location}/conversations/{conversation}/participants/{participant}',
          ),
        ),
        obfuscatedExternalUserId: v.pipe(
          v.string(),
          v.description('Obfuscated user ID from Dialogflow.'),
        ),
        role: v.pipe(
          v.picklist([
            'ROLE_UNSPECIFIED',
            'HUMAN_AGENT',
            'AUTOMATED_AGENT',
            'END_USER',
            'ANY_AGENT',
          ]),
          v.description('The role of the participant.'),
        ),
        userId: v.pipe(
          v.string(),
          v.description('A user-specified ID representing the participant.'),
        ),
      }),
    ),
    v.description('The call participant speaking for a given utterance.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1ConversationParticipant' }),
)

export type GoogleCloudContactcenterinsightsV1ConversationParticipant = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1ConversationParticipantSchema
>

export const GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentWordInfoSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          confidence: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description(
              'A confidence estimate between 0.0 and 1.0 of the fidelity of this word. A default value of 0.0 indicates that the value is unset.',
            ),
          ),
          endOffset: v.pipe(
            v.string(),
            v.description(
              'Time offset of the end of this word relative to the beginning of the total conversation.',
            ),
          ),
          startOffset: v.pipe(
            v.string(),
            v.description(
              'Time offset of the start of this word relative to the beginning of the total conversation.',
            ),
          ),
          word: v.pipe(
            v.string(),
            v.description('The word itself. Includes punctuation marks that surround the word.'),
          ),
        }),
      ),
      v.description('Word-level info for words in a transcript.'),
    ),
    v.metadata({
      ref: 'GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentWordInfo',
    }),
  )

export type GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentWordInfo =
  v.InferOutput<
    typeof GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentWordInfoSchema
  >

export const GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          channelTag: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              "For conversations derived from multi-channel audio, this is the channel number corresponding to the audio from that channel. For audioChannelCount = N, its output values can range from '1' to 'N'. A channel tag of 0 indicates that the audio is mono.",
            ),
          ),
          confidence: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description(
              'A confidence estimate between 0.0 and 1.0 of the fidelity of this segment. A default value of 0.0 indicates that the value is unset.',
            ),
          ),
          dialogflowSegmentMetadata: v.pipe(
            GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentDialogflowSegmentMetadataSchema,
            v.description('CCAI metadata relating to the current transcript segment.'),
          ),
          languageCode: v.pipe(
            v.string(),
            v.description(
              'The language code of this segment as a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag. Example: "en-US".',
            ),
          ),
          messageTime: v.pipe(
            v.string(),
            v.description('The time that the message occurred, if provided.'),
          ),
          segmentParticipant: v.pipe(
            GoogleCloudContactcenterinsightsV1ConversationParticipantSchema,
            v.description('The participant of this segment.'),
          ),
          sentiment: v.pipe(
            GoogleCloudContactcenterinsightsV1SentimentDataSchema,
            v.description('The sentiment for this transcript segment.'),
          ),
          text: v.pipe(v.string(), v.description('The text of this segment.')),
          words: v.pipe(
            v.array(
              GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentWordInfoSchema,
            ),
            v.description('A list of the word-specific information for each word in the segment.'),
          ),
        }),
      ),
      v.description('A segment of a full transcript.'),
    ),
    v.metadata({
      ref: 'GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegment',
    }),
  )

export type GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegment =
  v.InferOutput<
    typeof GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentSchema
  >

export const GoogleCloudContactcenterinsightsV1ConversationTranscriptSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        transcriptSegments: v.pipe(
          v.array(GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentSchema),
          v.description('A list of sequential transcript segments that comprise the conversation.'),
        ),
      }),
    ),
    v.description('A message representing the transcript of a conversation.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1ConversationTranscript' }),
)

export type GoogleCloudContactcenterinsightsV1ConversationTranscript = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1ConversationTranscriptSchema
>

export const GoogleCloudContactcenterinsightsV1ConversationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        agentId: v.pipe(
          v.string(),
          v.description(
            'An opaque, user-specified string representing the human agent who handled the conversation.',
          ),
        ),
        callMetadata: v.pipe(
          GoogleCloudContactcenterinsightsV1ConversationCallMetadataSchema,
          v.description('Call-specific metadata.'),
        ),
        createTime: v.pipe(
          v.string(),
          v.description('Output only. The time at which the conversation was created.'),
          v.metadata({ readOnly: true }),
        ),
        dataSource: v.pipe(
          GoogleCloudContactcenterinsightsV1ConversationDataSourceSchema,
          v.description('The source of the audio and transcription for the conversation.'),
        ),
        dialogflowIntents: v.pipe(
          v.record(v.string(), GoogleCloudContactcenterinsightsV1DialogflowIntentSchema),
          v.description(
            'Output only. All the matched Dialogflow intents in the call. The key corresponds to a Dialogflow intent, format: projects/{project}/agent/{agent}/intents/{intent}',
          ),
          v.metadata({ readOnly: true }),
        ),
        duration: v.pipe(
          v.string(),
          v.description('Output only. The duration of the conversation.'),
          v.metadata({ readOnly: true }),
        ),
        expireTime: v.pipe(
          v.string(),
          v.description(
            'The time at which this conversation should expire. After this time, the conversation data and any associated analyses will be deleted.',
          ),
        ),
        labels: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'A map for the user to specify any custom fields. A maximum of 20 labels per conversation is allowed, with a maximum of 256 characters per entry.',
          ),
        ),
        languageCode: v.pipe(
          v.string(),
          v.description('A user-specified language code for the conversation.'),
        ),
        latestAnalysis: v.pipe(
          GoogleCloudContactcenterinsightsV1AnalysisSchema,
          v.description("Output only. The conversation's latest analysis, if one exists."),
          v.metadata({ readOnly: true }),
        ),
        medium: v.pipe(
          v.picklist(['MEDIUM_UNSPECIFIED', 'PHONE_CALL', 'CHAT']),
          v.description(
            'Immutable. The conversation medium, if unspecified will default to PHONE_CALL.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Immutable. The resource name of the conversation. Format: projects/{project}/locations/{location}/conversations/{conversation}',
          ),
        ),
        obfuscatedUserId: v.pipe(
          v.string(),
          v.description('Obfuscated user ID which the customer sent to us.'),
        ),
        runtimeAnnotations: v.pipe(
          v.array(GoogleCloudContactcenterinsightsV1RuntimeAnnotationSchema),
          v.description(
            'Output only. The annotations that were generated during the customer and agent interaction.',
          ),
          v.metadata({ readOnly: true }),
        ),
        startTime: v.pipe(v.string(), v.description('The time at which the conversation started.')),
        transcript: v.pipe(
          GoogleCloudContactcenterinsightsV1ConversationTranscriptSchema,
          v.description('Output only. The conversation transcript.'),
          v.metadata({ readOnly: true }),
        ),
        ttl: v.pipe(
          v.string(),
          v.description(
            'Input only. The TTL for this resource. If specified, then this TTL will be used to calculate the expire time.',
          ),
        ),
        turnCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Output only. The number of turns in the conversation.'),
          v.metadata({ readOnly: true }),
        ),
        updateTime: v.pipe(
          v.string(),
          v.description('Output only. The most recent time at which the conversation was updated.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('The conversation resource.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1Conversation' }),
)

export type GoogleCloudContactcenterinsightsV1Conversation = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1ConversationSchema
>

export const GoogleCloudContactcenterinsightsV1CreateAnalysisOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotatorSelector: v.pipe(
          GoogleCloudContactcenterinsightsV1AnnotatorSelectorSchema,
          v.description('Output only. The annotator selector used for the analysis (if any).'),
          v.metadata({ readOnly: true }),
        ),
        conversation: v.pipe(
          v.string(),
          v.description('Output only. The Conversation that this Analysis Operation belongs to.'),
          v.metadata({ readOnly: true }),
        ),
        createTime: v.pipe(
          v.string(),
          v.description('Output only. The time the operation was created.'),
          v.metadata({ readOnly: true }),
        ),
        endTime: v.pipe(
          v.string(),
          v.description('Output only. The time the operation finished running.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('Metadata for a create analysis operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1CreateAnalysisOperationMetadata' }),
)

export type GoogleCloudContactcenterinsightsV1CreateAnalysisOperationMetadata = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1CreateAnalysisOperationMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1IssueModelInputDataConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        filter: v.pipe(
          v.string(),
          v.description(
            'A filter to reduce the conversations used for training the model to a specific subset.',
          ),
        ),
        medium: v.pipe(
          v.picklist(['MEDIUM_UNSPECIFIED', 'PHONE_CALL', 'CHAT']),
          v.description(
            'Medium of conversations used in training data. This field is being deprecated. To specify the medium to be used in training a new issue model, set the `medium` field on `filter`.',
          ),
        ),
        trainingConversationsCount: v.pipe(
          v.string(),
          v.description('Output only. Number of conversations used in training. Output only.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('Configs for the input data used to create the issue model.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1IssueModelInputDataConfig' }),
)

export type GoogleCloudContactcenterinsightsV1IssueModelInputDataConfig = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1IssueModelInputDataConfigSchema
>

export const GoogleCloudContactcenterinsightsV1IssueModelSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        createTime: v.pipe(
          v.string(),
          v.description('Output only. The time at which this issue model was created.'),
          v.metadata({ readOnly: true }),
        ),
        displayName: v.pipe(
          v.string(),
          v.description('The representative name for the issue model.'),
        ),
        inputDataConfig: v.pipe(
          GoogleCloudContactcenterinsightsV1IssueModelInputDataConfigSchema,
          v.description('Configs for the input data that used to create the issue model.'),
        ),
        issueCount: v.pipe(
          v.string(),
          v.description('Output only. Number of issues in this issue model.'),
          v.metadata({ readOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Immutable. The resource name of the issue model. Format: projects/{project}/locations/{location}/issueModels/{issue_model}',
          ),
        ),
        state: v.pipe(
          v.picklist([
            'STATE_UNSPECIFIED',
            'UNDEPLOYED',
            'DEPLOYING',
            'DEPLOYED',
            'UNDEPLOYING',
            'DELETING',
          ]),
          v.description('Output only. State of the model.'),
          v.metadata({ readOnly: true }),
        ),
        trainingStats: v.pipe(
          GoogleCloudContactcenterinsightsV1IssueModelLabelStatsSchema,
          v.description(
            "Output only. Immutable. The issue model's label statistics on its training data.",
          ),
          v.metadata({ readOnly: true }),
        ),
        updateTime: v.pipe(
          v.string(),
          v.description('Output only. The most recent time at which the issue model was updated.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('The issue model resource.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1IssueModel' }),
)

export type GoogleCloudContactcenterinsightsV1IssueModel = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1IssueModelSchema
>

export const GoogleCloudContactcenterinsightsV1CreateIssueModelRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        issueModel: v.pipe(
          GoogleCloudContactcenterinsightsV1IssueModelSchema,
          v.description('Required. The issue model to create.'),
        ),
        parent: v.pipe(
          v.string(),
          v.description('Required. The parent resource of the issue model.'),
        ),
      }),
    ),
    v.description('The request to create an issue model.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1CreateIssueModelRequest' }),
)

export type GoogleCloudContactcenterinsightsV1CreateIssueModelRequest = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1CreateIssueModelRequestSchema
>

export const GoogleCloudContactcenterinsightsV1CreateIssueModelMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        createTime: v.pipe(
          v.string(),
          v.description('Output only. The time the operation was created.'),
          v.metadata({ readOnly: true }),
        ),
        endTime: v.pipe(
          v.string(),
          v.description('Output only. The time the operation finished running.'),
          v.metadata({ readOnly: true }),
        ),
        request: v.pipe(
          GoogleCloudContactcenterinsightsV1CreateIssueModelRequestSchema,
          v.description('The original request for creation.'),
        ),
      }),
    ),
    v.description('Metadata for creating an issue model.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1CreateIssueModelMetadata' }),
)

export type GoogleCloudContactcenterinsightsV1CreateIssueModelMetadata = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1CreateIssueModelMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1DeleteIssueModelRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(v.string(), v.description('Required. The name of the issue model to delete.')),
      }),
    ),
    v.description('The request to delete an issue model.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1DeleteIssueModelRequest' }),
)

export type GoogleCloudContactcenterinsightsV1DeleteIssueModelRequest = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1DeleteIssueModelRequestSchema
>

export const GoogleCloudContactcenterinsightsV1DeleteIssueModelMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        createTime: v.pipe(
          v.string(),
          v.description('Output only. The time the operation was created.'),
          v.metadata({ readOnly: true }),
        ),
        endTime: v.pipe(
          v.string(),
          v.description('Output only. The time the operation finished running.'),
          v.metadata({ readOnly: true }),
        ),
        request: v.pipe(
          GoogleCloudContactcenterinsightsV1DeleteIssueModelRequestSchema,
          v.description('The original request for deletion.'),
        ),
      }),
    ),
    v.description('Metadata for deleting an issue model.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1DeleteIssueModelMetadata' }),
)

export type GoogleCloudContactcenterinsightsV1DeleteIssueModelMetadata = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1DeleteIssueModelMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1DeployIssueModelRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ name: v.pipe(v.string(), v.description('Required. The issue model to deploy.')) }),
    ),
    v.description('The request to deploy an issue model.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1DeployIssueModelRequest' }),
)

export type GoogleCloudContactcenterinsightsV1DeployIssueModelRequest = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1DeployIssueModelRequestSchema
>

export const GoogleCloudContactcenterinsightsV1DeployIssueModelMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        createTime: v.pipe(
          v.string(),
          v.description('Output only. The time the operation was created.'),
          v.metadata({ readOnly: true }),
        ),
        endTime: v.pipe(
          v.string(),
          v.description('Output only. The time the operation finished running.'),
          v.metadata({ readOnly: true }),
        ),
        request: v.pipe(
          GoogleCloudContactcenterinsightsV1DeployIssueModelRequestSchema,
          v.description('The original request for deployment.'),
        ),
      }),
    ),
    v.description('Metadata for deploying an issue model.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1DeployIssueModelMetadata' }),
)

export type GoogleCloudContactcenterinsightsV1DeployIssueModelMetadata = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1DeployIssueModelMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1DeployIssueModelResponseSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('The response to deploy an issue model.')),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1DeployIssueModelResponse' }),
)

export type GoogleCloudContactcenterinsightsV1DeployIssueModelResponse = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1DeployIssueModelResponseSchema
>

export const GoogleCloudContactcenterinsightsV1ExactMatchConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        caseSensitive: v.pipe(
          v.boolean(),
          v.description('Whether to consider case sensitivity when performing an exact match.'),
        ),
      }),
    ),
    v.description('Exact match configuration.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1ExactMatchConfig' }),
)

export type GoogleCloudContactcenterinsightsV1ExactMatchConfig = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1ExactMatchConfigSchema
>

export const GoogleRpcStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The status code, which should be an enum value of google.rpc.Code.'),
        ),
        details: v.pipe(
          v.array(
            v.record(
              v.string(),
              v.pipe(
                v.any(),
                v.description('Properties of the object. Contains field @type with type URL.'),
              ),
            ),
          ),
          v.description(
            'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
          ),
        ),
        message: v.pipe(
          v.string(),
          v.description(
            'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
          ),
        ),
      }),
    ),
    v.description(
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
    ),
  ),
  v.metadata({ ref: 'GoogleRpcStatus' }),
)

export type GoogleRpcStatus = v.InferOutput<typeof GoogleRpcStatusSchema>

export const GoogleCloudContactcenterinsightsV1ExportInsightsDataRequestBigQueryDestinationSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          dataset: v.pipe(
            v.string(),
            v.description(
              'Required. The name of the BigQuery dataset that the snapshot result should be exported to. If this dataset does not exist, the export call returns an INVALID_ARGUMENT error.',
            ),
          ),
          projectId: v.pipe(
            v.string(),
            v.description(
              'A project ID or number. If specified, then export will attempt to write data to this project instead of the resource project. Otherwise, the resource project will be used.',
            ),
          ),
          table: v.pipe(
            v.string(),
            v.description(
              'The BigQuery table name to which the insights data should be written. If this table does not exist, the export call returns an INVALID_ARGUMENT error.',
            ),
          ),
        }),
      ),
      v.description('A BigQuery Table Reference.'),
    ),
    v.metadata({
      ref: 'GoogleCloudContactcenterinsightsV1ExportInsightsDataRequestBigQueryDestination',
    }),
  )

export type GoogleCloudContactcenterinsightsV1ExportInsightsDataRequestBigQueryDestination =
  v.InferOutput<
    typeof GoogleCloudContactcenterinsightsV1ExportInsightsDataRequestBigQueryDestinationSchema
  >

export const GoogleCloudContactcenterinsightsV1ExportInsightsDataRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bigQueryDestination: v.pipe(
          GoogleCloudContactcenterinsightsV1ExportInsightsDataRequestBigQueryDestinationSchema,
          v.description('Specified if sink is a BigQuery table.'),
        ),
        filter: v.pipe(
          v.string(),
          v.description(
            'A filter to reduce results to a specific subset. Useful for exporting conversations with specific properties.',
          ),
        ),
        kmsKey: v.pipe(
          v.string(),
          v.description(
            'A fully qualified KMS key name for BigQuery tables protected by CMEK. Format: projects/{project}/locations/{location}/keyRings/{keyring}/cryptoKeys/{key}/cryptoKeyVersions/{version}',
          ),
        ),
        parent: v.pipe(
          v.string(),
          v.description('Required. The parent resource to export data from.'),
        ),
        writeDisposition: v.pipe(
          v.picklist(['WRITE_DISPOSITION_UNSPECIFIED', 'WRITE_TRUNCATE', 'WRITE_APPEND']),
          v.description('Options for what to do if the destination table already exists.'),
        ),
      }),
    ),
    v.description('The request to export insights.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1ExportInsightsDataRequest' }),
)

export type GoogleCloudContactcenterinsightsV1ExportInsightsDataRequest = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1ExportInsightsDataRequestSchema
>

export const GoogleCloudContactcenterinsightsV1ExportInsightsDataMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        createTime: v.pipe(
          v.string(),
          v.description('Output only. The time the operation was created.'),
          v.metadata({ readOnly: true }),
        ),
        endTime: v.pipe(
          v.string(),
          v.description('Output only. The time the operation finished running.'),
          v.metadata({ readOnly: true }),
        ),
        partialErrors: v.pipe(
          v.array(GoogleRpcStatusSchema),
          v.description(
            'Partial errors during export operation that might cause the operation output to be incomplete.',
          ),
        ),
        request: v.pipe(
          GoogleCloudContactcenterinsightsV1ExportInsightsDataRequestSchema,
          v.description('The original request for export.'),
        ),
      }),
    ),
    v.description('Metadata for an export insights operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1ExportInsightsDataMetadata' }),
)

export type GoogleCloudContactcenterinsightsV1ExportInsightsDataMetadata = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1ExportInsightsDataMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1ExportInsightsDataResponseSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('Response for an export insights operation.')),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1ExportInsightsDataResponse' }),
)

export type GoogleCloudContactcenterinsightsV1ExportInsightsDataResponse = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1ExportInsightsDataResponseSchema
>

export const GoogleCloudContactcenterinsightsV1IngestConversationsMetadataIngestConversationsStatsSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          duplicatesSkippedCount: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Output only. The number of objects skipped because another conversation with the same transcript uri had already been ingested.',
            ),
            v.metadata({ readOnly: true }),
          ),
          failedIngestCount: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Output only. The number of objects which were unable to be ingested due to errors. The errors are populated in the partial_errors field.',
            ),
            v.metadata({ readOnly: true }),
          ),
          processedObjectCount: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Output only. The number of objects processed during the ingest operation.',
            ),
            v.metadata({ readOnly: true }),
          ),
          successfulIngestCount: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Output only. The number of new conversations added during this ingest operation.',
            ),
            v.metadata({ readOnly: true }),
          ),
        }),
      ),
      v.description('Statistics for IngestConversations operation.'),
    ),
    v.metadata({
      ref: 'GoogleCloudContactcenterinsightsV1IngestConversationsMetadataIngestConversationsStats',
    }),
  )

export type GoogleCloudContactcenterinsightsV1IngestConversationsMetadataIngestConversationsStats =
  v.InferOutput<
    typeof GoogleCloudContactcenterinsightsV1IngestConversationsMetadataIngestConversationsStatsSchema
  >

export const GoogleCloudContactcenterinsightsV1IngestConversationsRequestConversationConfigSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          agentId: v.pipe(
            v.string(),
            v.description(
              'An opaque, user-specified string representing the human agent who handled the conversations.',
            ),
          ),
        }),
      ),
      v.description('Configuration that applies to all conversations.'),
    ),
    v.metadata({
      ref: 'GoogleCloudContactcenterinsightsV1IngestConversationsRequestConversationConfig',
    }),
  )

export type GoogleCloudContactcenterinsightsV1IngestConversationsRequestConversationConfig =
  v.InferOutput<
    typeof GoogleCloudContactcenterinsightsV1IngestConversationsRequestConversationConfigSchema
  >

export const GoogleCloudContactcenterinsightsV1IngestConversationsRequestGcsSourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bucketUri: v.pipe(
          v.string(),
          v.description('Required. The Cloud Storage bucket containing source objects.'),
        ),
      }),
    ),
    v.description('Configuration for Cloud Storage bucket sources.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1IngestConversationsRequestGcsSource' }),
)

export type GoogleCloudContactcenterinsightsV1IngestConversationsRequestGcsSource = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1IngestConversationsRequestGcsSourceSchema
>

export const GoogleCloudContactcenterinsightsV1IngestConversationsRequestTranscriptObjectConfigSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          medium: v.pipe(
            v.picklist(['MEDIUM_UNSPECIFIED', 'PHONE_CALL', 'CHAT']),
            v.description('Required. The medium transcript objects represent.'),
          ),
        }),
      ),
      v.description('Configuration for processing transcript objects.'),
    ),
    v.metadata({
      ref: 'GoogleCloudContactcenterinsightsV1IngestConversationsRequestTranscriptObjectConfig',
    }),
  )

export type GoogleCloudContactcenterinsightsV1IngestConversationsRequestTranscriptObjectConfig =
  v.InferOutput<
    typeof GoogleCloudContactcenterinsightsV1IngestConversationsRequestTranscriptObjectConfigSchema
  >

export const GoogleCloudContactcenterinsightsV1IngestConversationsRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        conversationConfig: v.pipe(
          GoogleCloudContactcenterinsightsV1IngestConversationsRequestConversationConfigSchema,
          v.description('Configuration that applies to all conversations.'),
        ),
        gcsSource: v.pipe(
          GoogleCloudContactcenterinsightsV1IngestConversationsRequestGcsSourceSchema,
          v.description('A cloud storage bucket source.'),
        ),
        parent: v.pipe(
          v.string(),
          v.description('Required. The parent resource for new conversations.'),
        ),
        transcriptObjectConfig: v.pipe(
          GoogleCloudContactcenterinsightsV1IngestConversationsRequestTranscriptObjectConfigSchema,
          v.description('Configuration for when `source` contains conversation transcripts.'),
        ),
      }),
    ),
    v.description('The request to ingest conversations.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1IngestConversationsRequest' }),
)

export type GoogleCloudContactcenterinsightsV1IngestConversationsRequest = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1IngestConversationsRequestSchema
>

export const GoogleCloudContactcenterinsightsV1IngestConversationsMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        createTime: v.pipe(
          v.string(),
          v.description('Output only. The time the operation was created.'),
          v.metadata({ readOnly: true }),
        ),
        endTime: v.pipe(
          v.string(),
          v.description('Output only. The time the operation finished running.'),
          v.metadata({ readOnly: true }),
        ),
        ingestConversationsStats: v.pipe(
          GoogleCloudContactcenterinsightsV1IngestConversationsMetadataIngestConversationsStatsSchema,
          v.description('Output only. Statistics for IngestConversations operation.'),
          v.metadata({ readOnly: true }),
        ),
        partialErrors: v.pipe(
          v.array(GoogleRpcStatusSchema),
          v.description(
            'Output only. Partial errors during ingest operation that might cause the operation output to be incomplete.',
          ),
          v.metadata({ readOnly: true }),
        ),
        request: v.pipe(
          GoogleCloudContactcenterinsightsV1IngestConversationsRequestSchema,
          v.description('Output only. The original request for ingest.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('The metadata for an IngestConversations operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1IngestConversationsMetadata' }),
)

export type GoogleCloudContactcenterinsightsV1IngestConversationsMetadata = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1IngestConversationsMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1IngestConversationsResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('The response to an IngestConversations operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1IngestConversationsResponse' }),
)

export type GoogleCloudContactcenterinsightsV1IngestConversationsResponse = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1IngestConversationsResponseSchema
>

export const GoogleCloudContactcenterinsightsV1IssueSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        createTime: v.pipe(
          v.string(),
          v.description('Output only. The time at which this issue was created.'),
          v.metadata({ readOnly: true }),
        ),
        displayName: v.pipe(v.string(), v.description('The representative name for the issue.')),
        name: v.pipe(
          v.string(),
          v.description(
            'Immutable. The resource name of the issue. Format: projects/{project}/locations/{location}/issueModels/{issue_model}/issues/{issue}',
          ),
        ),
        sampleUtterances: v.pipe(
          v.array(v.string()),
          v.description(
            'Output only. Resource names of the sample representative utterances that match to this issue.',
          ),
          v.metadata({ readOnly: true }),
        ),
        updateTime: v.pipe(
          v.string(),
          v.description('Output only. The most recent time that this issue was updated.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('The issue resource.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1Issue' }),
)

export type GoogleCloudContactcenterinsightsV1Issue = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1IssueSchema
>

export const GoogleCloudContactcenterinsightsV1ListAnalysesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        analyses: v.pipe(
          v.array(GoogleCloudContactcenterinsightsV1AnalysisSchema),
          v.description('The analyses that match the request.'),
        ),
        nextPageToken: v.pipe(
          v.string(),
          v.description(
            'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
          ),
        ),
      }),
    ),
    v.description('The response to list analyses.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1ListAnalysesResponse' }),
)

export type GoogleCloudContactcenterinsightsV1ListAnalysesResponse = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1ListAnalysesResponseSchema
>

export const GoogleCloudContactcenterinsightsV1ListConversationsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        conversations: v.pipe(
          v.array(GoogleCloudContactcenterinsightsV1ConversationSchema),
          v.description('The conversations that match the request.'),
        ),
        nextPageToken: v.pipe(
          v.string(),
          v.description(
            'A token which can be sent as `page_token` to retrieve the next page. If this field is set, it means there is another page available. If it is not set, it means no other pages are available.',
          ),
        ),
      }),
    ),
    v.description('The response of listing conversations.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1ListConversationsResponse' }),
)

export type GoogleCloudContactcenterinsightsV1ListConversationsResponse = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1ListConversationsResponseSchema
>

export const GoogleCloudContactcenterinsightsV1ListIssueModelsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        issueModels: v.pipe(
          v.array(GoogleCloudContactcenterinsightsV1IssueModelSchema),
          v.description('The issue models that match the request.'),
        ),
      }),
    ),
    v.description('The response of listing issue models.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1ListIssueModelsResponse' }),
)

export type GoogleCloudContactcenterinsightsV1ListIssueModelsResponse = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1ListIssueModelsResponseSchema
>

export const GoogleCloudContactcenterinsightsV1ListIssuesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        issues: v.pipe(
          v.array(GoogleCloudContactcenterinsightsV1IssueSchema),
          v.description('The issues that match the request.'),
        ),
      }),
    ),
    v.description('The response of listing issues.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1ListIssuesResponse' }),
)

export type GoogleCloudContactcenterinsightsV1ListIssuesResponse = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1ListIssuesResponseSchema
>

export const GoogleCloudContactcenterinsightsV1PhraseMatchRuleConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        exactMatchConfig: v.pipe(
          GoogleCloudContactcenterinsightsV1ExactMatchConfigSchema,
          v.description('The configuration for the exact match rule.'),
        ),
      }),
    ),
    v.description('Configuration information of a phrase match rule.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1PhraseMatchRuleConfig' }),
)

export type GoogleCloudContactcenterinsightsV1PhraseMatchRuleConfig = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1PhraseMatchRuleConfigSchema
>

export const GoogleCloudContactcenterinsightsV1PhraseMatchRuleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        config: v.pipe(
          GoogleCloudContactcenterinsightsV1PhraseMatchRuleConfigSchema,
          v.description(
            'Provides additional information about the rule that specifies how to apply the rule.',
          ),
        ),
        negated: v.pipe(
          v.boolean(),
          v.description(
            'Specifies whether the phrase must be missing from the transcript segment or present in the transcript segment.',
          ),
        ),
        query: v.pipe(v.string(), v.description('Required. The phrase to be matched.')),
      }),
    ),
    v.description('The data for a phrase match rule.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1PhraseMatchRule' }),
)

export type GoogleCloudContactcenterinsightsV1PhraseMatchRule = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1PhraseMatchRuleSchema
>

export const GoogleCloudContactcenterinsightsV1PhraseMatchRuleGroupSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        phraseMatchRules: v.pipe(
          v.array(GoogleCloudContactcenterinsightsV1PhraseMatchRuleSchema),
          v.description('A list of phrase match rules that are included in this group.'),
        ),
        type: v.pipe(
          v.picklist(['PHRASE_MATCH_RULE_GROUP_TYPE_UNSPECIFIED', 'ALL_OF', 'ANY_OF']),
          v.description('Required. The type of this phrase match rule group.'),
        ),
      }),
    ),
    v.description('A message representing a rule in the phrase matcher.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1PhraseMatchRuleGroup' }),
)

export type GoogleCloudContactcenterinsightsV1PhraseMatchRuleGroup = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1PhraseMatchRuleGroupSchema
>

export const GoogleCloudContactcenterinsightsV1PhraseMatcherSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        activationUpdateTime: v.pipe(
          v.string(),
          v.description(
            'Output only. The most recent time at which the activation status was updated.',
          ),
          v.metadata({ readOnly: true }),
        ),
        active: v.pipe(
          v.boolean(),
          v.description('Applies the phrase matcher only when it is active.'),
        ),
        displayName: v.pipe(
          v.string(),
          v.description('The human-readable name of the phrase matcher.'),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The resource name of the phrase matcher. Format: projects/{project}/locations/{location}/phraseMatchers/{phrase_matcher}',
          ),
        ),
        phraseMatchRuleGroups: v.pipe(
          v.array(GoogleCloudContactcenterinsightsV1PhraseMatchRuleGroupSchema),
          v.description('A list of phase match rule groups that are included in this matcher.'),
        ),
        revisionCreateTime: v.pipe(
          v.string(),
          v.description(
            'Output only. The timestamp of when the revision was created. It is also the create time when a new matcher is added.',
          ),
          v.metadata({ readOnly: true }),
        ),
        revisionId: v.pipe(
          v.string(),
          v.description(
            'Output only. Immutable. The revision ID of the phrase matcher. A new revision is committed whenever the matcher is changed, except when it is activated or deactivated. A server generated random ID will be used. Example: locations/global/phraseMatchers/my-first-matcher@1234567',
          ),
          v.metadata({ readOnly: true }),
        ),
        roleMatch: v.pipe(
          v.picklist([
            'ROLE_UNSPECIFIED',
            'HUMAN_AGENT',
            'AUTOMATED_AGENT',
            'END_USER',
            'ANY_AGENT',
          ]),
          v.description(
            'The role whose utterances the phrase matcher should be matched against. If the role is ROLE_UNSPECIFIED it will be matched against any utterances in the transcript.',
          ),
        ),
        type: v.pipe(
          v.picklist(['PHRASE_MATCHER_TYPE_UNSPECIFIED', 'ALL_OF', 'ANY_OF']),
          v.description('Required. The type of this phrase matcher.'),
        ),
        updateTime: v.pipe(
          v.string(),
          v.description(
            'Output only. The most recent time at which the phrase matcher was updated.',
          ),
          v.metadata({ readOnly: true }),
        ),
        versionTag: v.pipe(
          v.string(),
          v.description(
            'The customized version tag to use for the phrase matcher. If not specified, it will default to `revision_id`.',
          ),
        ),
      }),
    ),
    v.description('The phrase matcher resource.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1PhraseMatcher' }),
)

export type GoogleCloudContactcenterinsightsV1PhraseMatcher = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1PhraseMatcherSchema
>

export const GoogleCloudContactcenterinsightsV1ListPhraseMatchersResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        nextPageToken: v.pipe(
          v.string(),
          v.description(
            'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
          ),
        ),
        phraseMatchers: v.pipe(
          v.array(GoogleCloudContactcenterinsightsV1PhraseMatcherSchema),
          v.description('The phrase matchers that match the request.'),
        ),
      }),
    ),
    v.description('The response of listing phrase matchers.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1ListPhraseMatchersResponse' }),
)

export type GoogleCloudContactcenterinsightsV1ListPhraseMatchersResponse = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1ListPhraseMatchersResponseSchema
>

export const GoogleCloudContactcenterinsightsV1ViewSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        createTime: v.pipe(
          v.string(),
          v.description('Output only. The time at which this view was created.'),
          v.metadata({ readOnly: true }),
        ),
        displayName: v.pipe(
          v.string(),
          v.description('The human-readable display name of the view.'),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Immutable. The resource name of the view. Format: projects/{project}/locations/{location}/views/{view}',
          ),
        ),
        updateTime: v.pipe(
          v.string(),
          v.description('Output only. The most recent time at which the view was updated.'),
          v.metadata({ readOnly: true }),
        ),
        value: v.pipe(
          v.string(),
          v.description('String with specific view properties, must be non-empty.'),
        ),
      }),
    ),
    v.description('The View resource.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1View' }),
)

export type GoogleCloudContactcenterinsightsV1View = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1ViewSchema
>

export const GoogleCloudContactcenterinsightsV1ListViewsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        nextPageToken: v.pipe(
          v.string(),
          v.description(
            'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
          ),
        ),
        views: v.pipe(
          v.array(GoogleCloudContactcenterinsightsV1ViewSchema),
          v.description('The views that match the request.'),
        ),
      }),
    ),
    v.description('The response of listing views.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1ListViewsResponse' }),
)

export type GoogleCloudContactcenterinsightsV1ListViewsResponse = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1ListViewsResponseSchema
>

export const GoogleCloudContactcenterinsightsV1RedactionConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        deidentifyTemplate: v.pipe(
          v.string(),
          v.description(
            'The fully-qualified DLP deidentify template resource name. Format: `projects/{project}/deidentifyTemplates/{template}`',
          ),
        ),
        inspectTemplate: v.pipe(
          v.string(),
          v.description(
            'The fully-qualified DLP inspect template resource name. Format: `projects/{project}/inspectTemplates/{template}`',
          ),
        ),
      }),
    ),
    v.description('DLP resources used for redaction while ingesting conversations.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1RedactionConfig' }),
)

export type GoogleCloudContactcenterinsightsV1RedactionConfig = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1RedactionConfigSchema
>

export const GoogleCloudContactcenterinsightsV1SettingsAnalysisConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotatorSelector: v.pipe(
          GoogleCloudContactcenterinsightsV1AnnotatorSelectorSchema,
          v.description(
            'To select the annotators to run and the phrase matchers to use (if any). If not specified, all annotators will be run.',
          ),
        ),
        runtimeIntegrationAnalysisPercentage: v.pipe(
          v.number(),
          v.description(
            'Percentage of conversations created using Dialogflow runtime integration to analyze automatically, between [0, 100].',
          ),
        ),
        uploadConversationAnalysisPercentage: v.pipe(
          v.number(),
          v.description(
            'Percentage of conversations created using the UploadConversation endpoint to analyze automatically, between [0, 100].',
          ),
        ),
      }),
    ),
    v.description('Default configuration when creating Analyses in Insights.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1SettingsAnalysisConfig' }),
)

export type GoogleCloudContactcenterinsightsV1SettingsAnalysisConfig = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1SettingsAnalysisConfigSchema
>

export const GoogleCloudContactcenterinsightsV1SettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        analysisConfig: v.pipe(
          GoogleCloudContactcenterinsightsV1SettingsAnalysisConfigSchema,
          v.description('Default analysis settings.'),
        ),
        conversationTtl: v.pipe(
          v.string(),
          v.description(
            'The default TTL for newly-created conversations. If a conversation has a specified expiration, that value will be used instead. Changing this value will not change the expiration of existing conversations. Conversations with no expire time persist until they are deleted.',
          ),
        ),
        createTime: v.pipe(
          v.string(),
          v.description('Output only. The time at which the settings was created.'),
          v.metadata({ readOnly: true }),
        ),
        languageCode: v.pipe(
          v.string(),
          v.description(
            'A language code to be applied to each transcript segment unless the segment already specifies a language code. Language code defaults to "en-US" if it is neither specified on the segment nor here.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Immutable. The resource name of the settings resource. Format: projects/{project}/locations/{location}/settings',
          ),
        ),
        pubsubNotificationSettings: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'A map that maps a notification trigger to a Pub/Sub topic. Each time a specified trigger occurs, Insights will notify the corresponding Pub/Sub topic. Keys are notification triggers. Supported keys are: * "all-triggers": Notify each time any of the supported triggers occurs. * "create-analysis": Notify each time an analysis is created. * "create-conversation": Notify each time a conversation is created. * "export-insights-data": Notify each time an export is complete. * "update-conversation": Notify each time a conversation is updated via UpdateConversation. Values are Pub/Sub topics. The format of each Pub/Sub topic is: projects/{project}/topics/{topic}',
          ),
        ),
        redactionConfig: v.pipe(
          GoogleCloudContactcenterinsightsV1RedactionConfigSchema,
          v.description(
            'Default DLP redaction resources to be applied while ingesting conversations.',
          ),
        ),
        updateTime: v.pipe(
          v.string(),
          v.description('Output only. The time at which the settings were last updated.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('The settings resource.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1Settings' }),
)

export type GoogleCloudContactcenterinsightsV1Settings = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1SettingsSchema
>

export const GoogleCloudContactcenterinsightsV1UndeployIssueModelRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(v.string(), v.description('Required. The issue model to undeploy.')),
      }),
    ),
    v.description('The request to undeploy an issue model.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1UndeployIssueModelRequest' }),
)

export type GoogleCloudContactcenterinsightsV1UndeployIssueModelRequest = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1UndeployIssueModelRequestSchema
>

export const GoogleCloudContactcenterinsightsV1UndeployIssueModelMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        createTime: v.pipe(
          v.string(),
          v.description('Output only. The time the operation was created.'),
          v.metadata({ readOnly: true }),
        ),
        endTime: v.pipe(
          v.string(),
          v.description('Output only. The time the operation finished running.'),
          v.metadata({ readOnly: true }),
        ),
        request: v.pipe(
          GoogleCloudContactcenterinsightsV1UndeployIssueModelRequestSchema,
          v.description('The original request for undeployment.'),
        ),
      }),
    ),
    v.description('Metadata for undeploying an issue model.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1UndeployIssueModelMetadata' }),
)

export type GoogleCloudContactcenterinsightsV1UndeployIssueModelMetadata = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1UndeployIssueModelMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1UndeployIssueModelResponseSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('The response to undeploy an issue model.')),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1UndeployIssueModelResponse' }),
)

export type GoogleCloudContactcenterinsightsV1UndeployIssueModelResponse = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1UndeployIssueModelResponseSchema
>

export const GoogleCloudContactcenterinsightsV1UploadConversationRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        conversation: v.pipe(
          GoogleCloudContactcenterinsightsV1ConversationSchema,
          v.description('Required. The conversation resource to create.'),
        ),
        conversationId: v.pipe(
          v.string(),
          v.description(
            "Optional. A unique ID for the new conversation. This ID will become the final component of the conversation's resource name. If no ID is specified, a server-generated ID will be used. This value should be 4-64 characters and must match the regular expression `^[a-z0-9-]{4,64}$`. Valid characters are `a-z-`",
          ),
        ),
        parent: v.pipe(
          v.string(),
          v.description('Required. The parent resource of the conversation.'),
        ),
        redactionConfig: v.pipe(
          GoogleCloudContactcenterinsightsV1RedactionConfigSchema,
          v.description(
            'Optional. DLP settings for transcript redaction. Optional, will default to the config specified in Settings.',
          ),
        ),
      }),
    ),
    v.description('Request to upload a conversation.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1UploadConversationRequest' }),
)

export type GoogleCloudContactcenterinsightsV1UploadConversationRequest = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1UploadConversationRequestSchema
>

export const GoogleCloudContactcenterinsightsV1UploadConversationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        analysisOperation: v.pipe(
          v.string(),
          v.description(
            'Output only. The operation name for a successfully created analysis operation, if any.',
          ),
          v.metadata({ readOnly: true }),
        ),
        appliedRedactionConfig: v.pipe(
          GoogleCloudContactcenterinsightsV1RedactionConfigSchema,
          v.description('Output only. The redaction config applied to the uploaded conversation.'),
          v.metadata({ readOnly: true }),
        ),
        createTime: v.pipe(
          v.string(),
          v.description('Output only. The time the operation was created.'),
          v.metadata({ readOnly: true }),
        ),
        endTime: v.pipe(
          v.string(),
          v.description('Output only. The time the operation finished running.'),
          v.metadata({ readOnly: true }),
        ),
        request: v.pipe(
          GoogleCloudContactcenterinsightsV1UploadConversationRequestSchema,
          v.description('Output only. The original request.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('The metadata for an UploadConversation operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1UploadConversationMetadata' }),
)

export type GoogleCloudContactcenterinsightsV1UploadConversationMetadata = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1UploadConversationMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1AnnotationBoundarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        transcriptIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The index in the sequence of transcribed pieces of the conversation where the boundary is located. This index starts at zero.',
          ),
        ),
        wordIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The word index of this boundary with respect to the first word in the transcript piece. This index starts at zero.',
          ),
        ),
      }),
    ),
    v.description('A point in a conversation that marks the start or the end of an annotation.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1alpha1AnnotationBoundary' }),
)

export type GoogleCloudContactcenterinsightsV1alpha1AnnotationBoundary = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1alpha1AnnotationBoundarySchema
>

export const GoogleCloudContactcenterinsightsV1alpha1SentimentDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        magnitude: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'A non-negative number from 0 to infinity which represents the abolute magnitude of sentiment regardless of score.',
          ),
        ),
        score: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('The sentiment score between -1.0 (negative) and 1.0 (positive).'),
        ),
      }),
    ),
    v.description('The data for a sentiment annotation.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1alpha1SentimentData' }),
)

export type GoogleCloudContactcenterinsightsV1alpha1SentimentData = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1alpha1SentimentDataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1EntityMentionDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        entityUniqueId: v.pipe(
          v.string(),
          v.description(
            'The key of this entity in conversation entities. Can be used to retrieve the exact `Entity` this mention is attached to.',
          ),
        ),
        sentiment: v.pipe(
          GoogleCloudContactcenterinsightsV1alpha1SentimentDataSchema,
          v.description('Sentiment expressed for this mention of the entity.'),
        ),
        type: v.pipe(
          v.picklist(['MENTION_TYPE_UNSPECIFIED', 'PROPER', 'COMMON']),
          v.description('The type of the entity mention.'),
        ),
      }),
    ),
    v.description(
      'The data for an entity mention annotation. This represents a mention of an `Entity` in the conversation.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1alpha1EntityMentionData' }),
)

export type GoogleCloudContactcenterinsightsV1alpha1EntityMentionData = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1alpha1EntityMentionDataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1HoldDataSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('The data for a hold annotation.')),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1alpha1HoldData' }),
)

export type GoogleCloudContactcenterinsightsV1alpha1HoldData = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1alpha1HoldDataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1IntentMatchDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        intentUniqueId: v.pipe(
          v.string(),
          v.description(
            'The id of the matched intent. Can be used to retrieve the corresponding intent information.',
          ),
        ),
      }),
    ),
    v.description(
      'The data for an intent match. Represents an intent match for a text segment in the conversation. A text segment can be part of a sentence, a complete sentence, or an utterance with multiple sentences.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1alpha1IntentMatchData' }),
)

export type GoogleCloudContactcenterinsightsV1alpha1IntentMatchData = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1alpha1IntentMatchDataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1InterruptionDataSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('The data for an interruption annotation.')),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1alpha1InterruptionData' }),
)

export type GoogleCloudContactcenterinsightsV1alpha1InterruptionData = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1alpha1InterruptionDataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1IssueAssignmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        displayName: v.pipe(
          v.string(),
          v.description(
            'Immutable. Display name of the assigned issue. This field is set at time of analyis and immutable since then.',
          ),
        ),
        issue: v.pipe(v.string(), v.description('Resource name of the assigned issue.')),
        score: v.pipe(
          v.number(),
          v.description(
            'Score indicating the likelihood of the issue assignment. currently bounded on [0,1].',
          ),
        ),
      }),
    ),
    v.description('Information about the issue.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1alpha1IssueAssignment' }),
)

export type GoogleCloudContactcenterinsightsV1alpha1IssueAssignment = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1alpha1IssueAssignmentSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1IssueMatchDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        issueAssignment: v.pipe(
          GoogleCloudContactcenterinsightsV1alpha1IssueAssignmentSchema,
          v.description("Information about the issue's assignment."),
        ),
      }),
    ),
    v.description('The data for an issue match annotation.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1alpha1IssueMatchData' }),
)

export type GoogleCloudContactcenterinsightsV1alpha1IssueMatchData = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1alpha1IssueMatchDataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1PhraseMatchDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        displayName: v.pipe(
          v.string(),
          v.description('The human-readable name of the phrase matcher.'),
        ),
        phraseMatcher: v.pipe(
          v.string(),
          v.description('The unique identifier (the resource name) of the phrase matcher.'),
        ),
      }),
    ),
    v.description(
      'The data for a matched phrase matcher. Represents information identifying a phrase matcher for a given match.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1alpha1PhraseMatchData' }),
)

export type GoogleCloudContactcenterinsightsV1alpha1PhraseMatchData = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1alpha1PhraseMatchDataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1SilenceDataSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('The data for a silence annotation.')),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1alpha1SilenceData' }),
)

export type GoogleCloudContactcenterinsightsV1alpha1SilenceData = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1alpha1SilenceDataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1CallAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotationEndBoundary: v.pipe(
          GoogleCloudContactcenterinsightsV1alpha1AnnotationBoundarySchema,
          v.description('The boundary in the conversation where the annotation ends, inclusive.'),
        ),
        annotationStartBoundary: v.pipe(
          GoogleCloudContactcenterinsightsV1alpha1AnnotationBoundarySchema,
          v.description('The boundary in the conversation where the annotation starts, inclusive.'),
        ),
        channelTag: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The channel of the audio where the annotation occurs. For single-channel audio, this field is not populated.',
          ),
        ),
        entityMentionData: v.pipe(
          GoogleCloudContactcenterinsightsV1alpha1EntityMentionDataSchema,
          v.description('Data specifying an entity mention.'),
        ),
        holdData: v.pipe(
          GoogleCloudContactcenterinsightsV1alpha1HoldDataSchema,
          v.description('Data specifying a hold.'),
        ),
        intentMatchData: v.pipe(
          GoogleCloudContactcenterinsightsV1alpha1IntentMatchDataSchema,
          v.description('Data specifying an intent match.'),
        ),
        interruptionData: v.pipe(
          GoogleCloudContactcenterinsightsV1alpha1InterruptionDataSchema,
          v.description('Data specifying an interruption.'),
        ),
        issueMatchData: v.pipe(
          GoogleCloudContactcenterinsightsV1alpha1IssueMatchDataSchema,
          v.description('Data specifying an issue match.'),
        ),
        phraseMatchData: v.pipe(
          GoogleCloudContactcenterinsightsV1alpha1PhraseMatchDataSchema,
          v.description('Data specifying a phrase match.'),
        ),
        sentimentData: v.pipe(
          GoogleCloudContactcenterinsightsV1alpha1SentimentDataSchema,
          v.description('Data specifying sentiment.'),
        ),
        silenceData: v.pipe(
          GoogleCloudContactcenterinsightsV1alpha1SilenceDataSchema,
          v.description('Data specifying silence.'),
        ),
      }),
    ),
    v.description('A piece of metadata that applies to a window of a call.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1alpha1CallAnnotation' }),
)

export type GoogleCloudContactcenterinsightsV1alpha1CallAnnotation = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1alpha1CallAnnotationSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1EntitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        displayName: v.pipe(v.string(), v.description('The representative name for the entity.')),
        metadata: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'Metadata associated with the entity. For most entity types, the metadata is a Wikipedia URL (`wikipedia_url`) and Knowledge Graph MID (`mid`), if they are available. For the metadata associated with other entity types, see the Type table below.',
          ),
        ),
        salience: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'The salience score associated with the entity in the [0, 1.0] range. The salience score for an entity provides information about the importance or centrality of that entity to the entire document text. Scores closer to 0 are less salient, while scores closer to 1.0 are highly salient.',
          ),
        ),
        sentiment: v.pipe(
          GoogleCloudContactcenterinsightsV1alpha1SentimentDataSchema,
          v.description('The aggregate sentiment expressed for this entity in the conversation.'),
        ),
        type: v.pipe(
          v.picklist([
            'TYPE_UNSPECIFIED',
            'PERSON',
            'LOCATION',
            'ORGANIZATION',
            'EVENT',
            'WORK_OF_ART',
            'CONSUMER_GOOD',
            'OTHER',
            'PHONE_NUMBER',
            'ADDRESS',
            'DATE',
            'NUMBER',
            'PRICE',
          ]),
          v.description('The entity type.'),
        ),
      }),
    ),
    v.description(
      'The data for an entity annotation. Represents a phrase in the conversation that is a known entity, such as a person, an organization, or location.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1alpha1Entity' }),
)

export type GoogleCloudContactcenterinsightsV1alpha1Entity = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1alpha1EntitySchema
>

export const GoogleCloudContactcenterinsightsV1alpha1IntentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        displayName: v.pipe(v.string(), v.description('The human-readable name of the intent.')),
        id: v.pipe(v.string(), v.description('The unique identifier of the intent.')),
      }),
    ),
    v.description(
      'The data for an intent. Represents a detected intent in the conversation, for example MAKES_PROMISE.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1alpha1Intent' }),
)

export type GoogleCloudContactcenterinsightsV1alpha1Intent = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1alpha1IntentSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1IssueModelResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        issueModel: v.pipe(
          v.string(),
          v.description(
            'Issue model that generates the result. Format: projects/{project}/locations/{location}/issueModels/{issue_model}',
          ),
        ),
        issues: v.pipe(
          v.array(GoogleCloudContactcenterinsightsV1alpha1IssueAssignmentSchema),
          v.description('All the matched issues.'),
        ),
      }),
    ),
    v.description('Issue Modeling result on a conversation.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1alpha1IssueModelResult' }),
)

export type GoogleCloudContactcenterinsightsV1alpha1IssueModelResult = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1alpha1IssueModelResultSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1ConversationLevelSentimentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        channelTag: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The channel of the audio that the data applies to.'),
        ),
        sentimentData: v.pipe(
          GoogleCloudContactcenterinsightsV1alpha1SentimentDataSchema,
          v.description('Data specifying sentiment.'),
        ),
      }),
    ),
    v.description('One channel of conversation-level sentiment data.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1alpha1ConversationLevelSentiment' }),
)

export type GoogleCloudContactcenterinsightsV1alpha1ConversationLevelSentiment = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1alpha1ConversationLevelSentimentSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1AnalysisResultCallAnalysisMetadataSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          annotations: v.pipe(
            v.array(GoogleCloudContactcenterinsightsV1alpha1CallAnnotationSchema),
            v.description('A list of call annotations that apply to this call.'),
          ),
          entities: v.pipe(
            v.record(v.string(), GoogleCloudContactcenterinsightsV1alpha1EntitySchema),
            v.description('All the entities in the call.'),
          ),
          intents: v.pipe(
            v.record(v.string(), GoogleCloudContactcenterinsightsV1alpha1IntentSchema),
            v.description('All the matched intents in the call.'),
          ),
          issueModelResult: v.pipe(
            GoogleCloudContactcenterinsightsV1alpha1IssueModelResultSchema,
            v.description('Overall conversation-level issue modeling result.'),
          ),
          phraseMatchers: v.pipe(
            v.record(v.string(), GoogleCloudContactcenterinsightsV1alpha1PhraseMatchDataSchema),
            v.description('All the matched phrase matchers in the call.'),
          ),
          sentiments: v.pipe(
            v.array(GoogleCloudContactcenterinsightsV1alpha1ConversationLevelSentimentSchema),
            v.description('Overall conversation-level sentiment for each channel of the call.'),
          ),
        }),
      ),
      v.description('Call-specific metadata created during analysis.'),
    ),
    v.metadata({
      ref: 'GoogleCloudContactcenterinsightsV1alpha1AnalysisResultCallAnalysisMetadata',
    }),
  )

export type GoogleCloudContactcenterinsightsV1alpha1AnalysisResultCallAnalysisMetadata =
  v.InferOutput<
    typeof GoogleCloudContactcenterinsightsV1alpha1AnalysisResultCallAnalysisMetadataSchema
  >

export const GoogleCloudContactcenterinsightsV1alpha1AnalysisResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        callAnalysisMetadata: v.pipe(
          GoogleCloudContactcenterinsightsV1alpha1AnalysisResultCallAnalysisMetadataSchema,
          v.description('Call-specific metadata created by the analysis.'),
        ),
        endTime: v.pipe(v.string(), v.description('The time at which the analysis ended.')),
      }),
    ),
    v.description('The result of an analysis.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1alpha1AnalysisResult' }),
)

export type GoogleCloudContactcenterinsightsV1alpha1AnalysisResult = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1alpha1AnalysisResultSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1AnnotatorSelectorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        issueModels: v.pipe(
          v.array(v.string()),
          v.description(
            'The issue model to run. If not provided, the most recently deployed topic model will be used. The provided issue model will only be used for inference if the issue model is deployed and if run_issue_model_annotator is set to true. If more than one issue model is provided, only the first provided issue model will be used for inference.',
          ),
        ),
        phraseMatchers: v.pipe(
          v.array(v.string()),
          v.description(
            'The list of phrase matchers to run. If not provided, all active phrase matchers will be used. If inactive phrase matchers are provided, they will not be used. Phrase matchers will be run only if run_phrase_matcher_annotator is set to true. Format: projects/{project}/locations/{location}/phraseMatchers/{phrase_matcher}',
          ),
        ),
        runEntityAnnotator: v.pipe(
          v.boolean(),
          v.description('Whether to run the entity annotator.'),
        ),
        runIntentAnnotator: v.pipe(
          v.boolean(),
          v.description('Whether to run the intent annotator.'),
        ),
        runInterruptionAnnotator: v.pipe(
          v.boolean(),
          v.description('Whether to run the interruption annotator.'),
        ),
        runIssueModelAnnotator: v.pipe(
          v.boolean(),
          v.description(
            'Whether to run the issue model annotator. A model should have already been deployed for this to take effect.',
          ),
        ),
        runPhraseMatcherAnnotator: v.pipe(
          v.boolean(),
          v.description('Whether to run the active phrase matcher annotator(s).'),
        ),
        runSentimentAnnotator: v.pipe(
          v.boolean(),
          v.description('Whether to run the sentiment annotator.'),
        ),
        runSilenceAnnotator: v.pipe(
          v.boolean(),
          v.description('Whether to run the silence annotator.'),
        ),
      }),
    ),
    v.description('Selector of all available annotators and phrase matchers to run.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1alpha1AnnotatorSelector' }),
)

export type GoogleCloudContactcenterinsightsV1alpha1AnnotatorSelector = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1alpha1AnnotatorSelectorSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1AnalysisSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        analysisResult: v.pipe(
          GoogleCloudContactcenterinsightsV1alpha1AnalysisResultSchema,
          v.description(
            'Output only. The result of the analysis, which is populated when the analysis finishes.',
          ),
          v.metadata({ readOnly: true }),
        ),
        annotatorSelector: v.pipe(
          GoogleCloudContactcenterinsightsV1alpha1AnnotatorSelectorSchema,
          v.description(
            'To select the annotators to run and the phrase matchers to use (if any). If not specified, all annotators will be run.',
          ),
        ),
        createTime: v.pipe(
          v.string(),
          v.description(
            'Output only. The time at which the analysis was created, which occurs when the long-running operation completes.',
          ),
          v.metadata({ readOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Immutable. The resource name of the analysis. Format: projects/{project}/locations/{location}/conversations/{conversation}/analyses/{analysis}',
          ),
        ),
        requestTime: v.pipe(
          v.string(),
          v.description('Output only. The time at which the analysis was requested.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('The analysis resource.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1alpha1Analysis' }),
)

export type GoogleCloudContactcenterinsightsV1alpha1Analysis = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1alpha1AnalysisSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1AnswerFeedbackSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        clicked: v.pipe(
          v.boolean(),
          v.description('Indicates whether an answer or item was clicked by the human agent.'),
        ),
        correctnessLevel: v.pipe(
          v.picklist([
            'CORRECTNESS_LEVEL_UNSPECIFIED',
            'NOT_CORRECT',
            'PARTIALLY_CORRECT',
            'FULLY_CORRECT',
          ]),
          v.description('The correctness level of an answer.'),
        ),
        displayed: v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether an answer or item was displayed to the human agent in the agent desktop UI.',
          ),
        ),
      }),
    ),
    v.description('The feedback that the customer has about a certain answer in the conversation.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1alpha1AnswerFeedback' }),
)

export type GoogleCloudContactcenterinsightsV1alpha1AnswerFeedback = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1alpha1AnswerFeedbackSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1ArticleSuggestionDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        confidenceScore: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            "The system's confidence score that this article is a good match for this conversation, ranging from 0.0 (completely uncertain) to 1.0 (completely certain).",
          ),
        ),
        metadata: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'Map that contains metadata about the Article Suggestion and the document that it originates from.',
          ),
        ),
        queryRecord: v.pipe(
          v.string(),
          v.description(
            'The name of the answer record. Format: projects/{project}/locations/{location}/answerRecords/{answer_record}',
          ),
        ),
        source: v.pipe(
          v.string(),
          v.description(
            'The knowledge document that this answer was extracted from. Format: projects/{project}/knowledgeBases/{knowledge_base}/documents/{document}',
          ),
        ),
        title: v.pipe(v.string(), v.description('Article title.')),
        uri: v.pipe(v.string(), v.description('Article URI.')),
      }),
    ),
    v.description('Agent Assist Article Suggestion data.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1alpha1ArticleSuggestionData' }),
)

export type GoogleCloudContactcenterinsightsV1alpha1ArticleSuggestionData = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1alpha1ArticleSuggestionDataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1BulkAnalyzeConversationsRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        analysisPercentage: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Required. Percentage of selected conversation to analyze, between [0, 100].',
          ),
        ),
        annotatorSelector: v.pipe(
          GoogleCloudContactcenterinsightsV1alpha1AnnotatorSelectorSchema,
          v.description(
            'To select the annotators to run and the phrase matchers to use (if any). If not specified, all annotators will be run.',
          ),
        ),
        filter: v.pipe(
          v.string(),
          v.description('Required. Filter used to select the subset of conversations to analyze.'),
        ),
        parent: v.pipe(
          v.string(),
          v.description('Required. The parent resource to create analyses in.'),
        ),
      }),
    ),
    v.description('The request to analyze conversations in bulk.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1alpha1BulkAnalyzeConversationsRequest' }),
)

export type GoogleCloudContactcenterinsightsV1alpha1BulkAnalyzeConversationsRequest = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1alpha1BulkAnalyzeConversationsRequestSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1BulkAnalyzeConversationsMetadataSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          completedAnalysesCount: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The number of requested analyses that have completed successfully so far.',
            ),
          ),
          createTime: v.pipe(v.string(), v.description('The time the operation was created.')),
          endTime: v.pipe(v.string(), v.description('The time the operation finished running.')),
          failedAnalysesCount: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('The number of requested analyses that have failed so far.'),
          ),
          request: v.pipe(
            GoogleCloudContactcenterinsightsV1alpha1BulkAnalyzeConversationsRequestSchema,
            v.description('The original request for bulk analyze.'),
          ),
          totalRequestedAnalysesCount: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Total number of analyses requested. Computed by the number of conversations returned by `filter` multiplied by `analysis_percentage` in the request.',
            ),
          ),
        }),
      ),
      v.description('The metadata for a bulk analyze conversations operation.'),
    ),
    v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1alpha1BulkAnalyzeConversationsMetadata' }),
  )

export type GoogleCloudContactcenterinsightsV1alpha1BulkAnalyzeConversationsMetadata =
  v.InferOutput<
    typeof GoogleCloudContactcenterinsightsV1alpha1BulkAnalyzeConversationsMetadataSchema
  >

export const GoogleCloudContactcenterinsightsV1alpha1BulkAnalyzeConversationsResponseSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          failedAnalysisCount: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Count of failed analyses.'),
          ),
          successfulAnalysisCount: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Count of successful analyses.'),
          ),
        }),
      ),
      v.description('The response for a bulk analyze conversations operation.'),
    ),
    v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1alpha1BulkAnalyzeConversationsResponse' }),
  )

export type GoogleCloudContactcenterinsightsV1alpha1BulkAnalyzeConversationsResponse =
  v.InferOutput<
    typeof GoogleCloudContactcenterinsightsV1alpha1BulkAnalyzeConversationsResponseSchema
  >

export const GoogleCloudContactcenterinsightsV1alpha1ConversationCallMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        agentChannel: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The audio channel that contains the agent.'),
        ),
        customerChannel: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The audio channel that contains the customer.'),
        ),
      }),
    ),
    v.description('Call-specific metadata.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1alpha1ConversationCallMetadata' }),
)

export type GoogleCloudContactcenterinsightsV1alpha1ConversationCallMetadata = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1alpha1ConversationCallMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1DialogflowSourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        audioUri: v.pipe(
          v.string(),
          v.description(
            'Cloud Storage URI that points to a file that contains the conversation audio.',
          ),
        ),
        dialogflowConversation: v.pipe(
          v.string(),
          v.description(
            'Output only. The name of the Dialogflow conversation that this conversation resource is derived from. Format: projects/{project}/locations/{location}/conversations/{conversation}',
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('A Dialogflow source of conversation data.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1alpha1DialogflowSource' }),
)

export type GoogleCloudContactcenterinsightsV1alpha1DialogflowSource = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1alpha1DialogflowSourceSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1GcsSourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        audioUri: v.pipe(
          v.string(),
          v.description(
            'Cloud Storage URI that points to a file that contains the conversation audio.',
          ),
        ),
        transcriptUri: v.pipe(
          v.string(),
          v.description(
            'Immutable. Cloud Storage URI that points to a file that contains the conversation transcript.',
          ),
        ),
      }),
    ),
    v.description('A Cloud Storage source of conversation data.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1alpha1GcsSource' }),
)

export type GoogleCloudContactcenterinsightsV1alpha1GcsSource = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1alpha1GcsSourceSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1ConversationDataSourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dialogflowSource: v.pipe(
          GoogleCloudContactcenterinsightsV1alpha1DialogflowSourceSchema,
          v.description('The source when the conversation comes from Dialogflow.'),
        ),
        gcsSource: v.pipe(
          GoogleCloudContactcenterinsightsV1alpha1GcsSourceSchema,
          v.description('A Cloud Storage location specification for the audio and transcript.'),
        ),
      }),
    ),
    v.description('The conversation source, which is a combination of transcript and audio.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1alpha1ConversationDataSource' }),
)

export type GoogleCloudContactcenterinsightsV1alpha1ConversationDataSource = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1alpha1ConversationDataSourceSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1DialogflowIntentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        displayName: v.pipe(v.string(), v.description('The human-readable name of the intent.')),
      }),
    ),
    v.description(
      'The data for a Dialogflow intent. Represents a detected intent in the conversation, e.g. MAKES_PROMISE.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1alpha1DialogflowIntent' }),
)

export type GoogleCloudContactcenterinsightsV1alpha1DialogflowIntent = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1alpha1DialogflowIntentSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1DialogflowInteractionDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'The confidence of the match ranging from 0.0 (completely uncertain) to 1.0 (completely certain).',
          ),
        ),
        dialogflowIntentId: v.pipe(
          v.string(),
          v.description(
            'The Dialogflow intent resource path. Format: projects/{project}/agent/{agent}/intents/{intent}',
          ),
        ),
      }),
    ),
    v.description('Dialogflow interaction data.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1alpha1DialogflowInteractionData' }),
)

export type GoogleCloudContactcenterinsightsV1alpha1DialogflowInteractionData = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1alpha1DialogflowInteractionDataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1FaqAnswerDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        answer: v.pipe(
          v.string(),
          v.description('The piece of text from the `source` knowledge base document.'),
        ),
        confidenceScore: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            "The system's confidence score that this answer is a good match for this conversation, ranging from 0.0 (completely uncertain) to 1.0 (completely certain).",
          ),
        ),
        metadata: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'Map that contains metadata about the FAQ answer and the document that it originates from.',
          ),
        ),
        queryRecord: v.pipe(
          v.string(),
          v.description(
            'The name of the answer record. Format: projects/{project}/locations/{location}/answerRecords/{answer_record}',
          ),
        ),
        question: v.pipe(v.string(), v.description('The corresponding FAQ question.')),
        source: v.pipe(
          v.string(),
          v.description(
            'The knowledge document that this answer was extracted from. Format: projects/{project}/knowledgeBases/{knowledge_base}/documents/{document}.',
          ),
        ),
      }),
    ),
    v.description('Agent Assist frequently-asked-question answer data.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1alpha1FaqAnswerData' }),
)

export type GoogleCloudContactcenterinsightsV1alpha1FaqAnswerData = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1alpha1FaqAnswerDataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1SmartComposeSuggestionDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        confidenceScore: v.pipe(
          v.number(),
          v.description(
            "The system's confidence score that this suggestion is a good match for this conversation, ranging from 0.0 (completely uncertain) to 1.0 (completely certain).",
          ),
        ),
        metadata: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'Map that contains metadata about the Smart Compose suggestion and the document from which it originates.',
          ),
        ),
        queryRecord: v.pipe(
          v.string(),
          v.description(
            'The name of the answer record. Format: projects/{project}/locations/{location}/answerRecords/{answer_record}',
          ),
        ),
        suggestion: v.pipe(v.string(), v.description('The content of the suggestion.')),
      }),
    ),
    v.description('Agent Assist Smart Compose suggestion data.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1alpha1SmartComposeSuggestionData' }),
)

export type GoogleCloudContactcenterinsightsV1alpha1SmartComposeSuggestionData = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1alpha1SmartComposeSuggestionDataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1SmartReplyDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        confidenceScore: v.pipe(
          v.number(),
          v.description(
            "The system's confidence score that this reply is a good match for this conversation, ranging from 0.0 (completely uncertain) to 1.0 (completely certain).",
          ),
        ),
        metadata: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'Map that contains metadata about the Smart Reply and the document from which it originates.',
          ),
        ),
        queryRecord: v.pipe(
          v.string(),
          v.description(
            'The name of the answer record. Format: projects/{project}/locations/{location}/answerRecords/{answer_record}',
          ),
        ),
        reply: v.pipe(v.string(), v.description('The content of the reply.')),
      }),
    ),
    v.description('Agent Assist Smart Reply data.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1alpha1SmartReplyData' }),
)

export type GoogleCloudContactcenterinsightsV1alpha1SmartReplyData = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1alpha1SmartReplyDataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1RuntimeAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotationId: v.pipe(
          v.string(),
          v.description(
            'The unique identifier of the annotation. Format: projects/{project}/locations/{location}/conversationDatasets/{dataset}/conversationDataItems/{data_item}/conversationAnnotations/{annotation}',
          ),
        ),
        answerFeedback: v.pipe(
          GoogleCloudContactcenterinsightsV1alpha1AnswerFeedbackSchema,
          v.description('The feedback that the customer has about the answer in `data`.'),
        ),
        articleSuggestion: v.pipe(
          GoogleCloudContactcenterinsightsV1alpha1ArticleSuggestionDataSchema,
          v.description('Agent Assist Article Suggestion data.'),
        ),
        createTime: v.pipe(
          v.string(),
          v.description('The time at which this annotation was created.'),
        ),
        dialogflowInteraction: v.pipe(
          GoogleCloudContactcenterinsightsV1alpha1DialogflowInteractionDataSchema,
          v.description('Dialogflow interaction data.'),
        ),
        endBoundary: v.pipe(
          GoogleCloudContactcenterinsightsV1alpha1AnnotationBoundarySchema,
          v.description('The boundary in the conversation where the annotation ends, inclusive.'),
        ),
        faqAnswer: v.pipe(
          GoogleCloudContactcenterinsightsV1alpha1FaqAnswerDataSchema,
          v.description('Agent Assist FAQ answer data.'),
        ),
        smartComposeSuggestion: v.pipe(
          GoogleCloudContactcenterinsightsV1alpha1SmartComposeSuggestionDataSchema,
          v.description('Agent Assist Smart Compose suggestion data.'),
        ),
        smartReply: v.pipe(
          GoogleCloudContactcenterinsightsV1alpha1SmartReplyDataSchema,
          v.description('Agent Assist Smart Reply data.'),
        ),
        startBoundary: v.pipe(
          GoogleCloudContactcenterinsightsV1alpha1AnnotationBoundarySchema,
          v.description('The boundary in the conversation where the annotation starts, inclusive.'),
        ),
      }),
    ),
    v.description('An annotation that was generated during the customer and agent interaction.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1alpha1RuntimeAnnotation' }),
)

export type GoogleCloudContactcenterinsightsV1alpha1RuntimeAnnotation = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1alpha1RuntimeAnnotationSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegmentDialogflowSegmentMetadataSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          smartReplyAllowlistCovered: v.pipe(
            v.boolean(),
            v.description(
              'Whether the transcript segment was covered under the configured smart reply allowlist in Agent Assist.',
            ),
          ),
        }),
      ),
      v.description('Metadata from Dialogflow relating to the current transcript segment.'),
    ),
    v.metadata({
      ref: 'GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegmentDialogflowSegmentMetadata',
    }),
  )

export type GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegmentDialogflowSegmentMetadata =
  v.InferOutput<
    typeof GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegmentDialogflowSegmentMetadataSchema
  >

export const GoogleCloudContactcenterinsightsV1alpha1ConversationParticipantSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dialogflowParticipant: v.pipe(
          v.string(),
          v.description(
            'Deprecated. Use `dialogflow_participant_name` instead. The name of the Dialogflow participant. Format: projects/{project}/locations/{location}/conversations/{conversation}/participants/{participant}',
          ),
        ),
        dialogflowParticipantName: v.pipe(
          v.string(),
          v.description(
            'The name of the participant provided by Dialogflow. Format: projects/{project}/locations/{location}/conversations/{conversation}/participants/{participant}',
          ),
        ),
        obfuscatedExternalUserId: v.pipe(
          v.string(),
          v.description('Obfuscated user ID from Dialogflow.'),
        ),
        role: v.pipe(
          v.picklist([
            'ROLE_UNSPECIFIED',
            'HUMAN_AGENT',
            'AUTOMATED_AGENT',
            'END_USER',
            'ANY_AGENT',
          ]),
          v.description('The role of the participant.'),
        ),
        userId: v.pipe(
          v.string(),
          v.description('A user-specified ID representing the participant.'),
        ),
      }),
    ),
    v.description('The call participant speaking for a given utterance.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1alpha1ConversationParticipant' }),
)

export type GoogleCloudContactcenterinsightsV1alpha1ConversationParticipant = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1alpha1ConversationParticipantSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegmentWordInfoSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          confidence: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description(
              'A confidence estimate between 0.0 and 1.0 of the fidelity of this word. A default value of 0.0 indicates that the value is unset.',
            ),
          ),
          endOffset: v.pipe(
            v.string(),
            v.description(
              'Time offset of the end of this word relative to the beginning of the total conversation.',
            ),
          ),
          startOffset: v.pipe(
            v.string(),
            v.description(
              'Time offset of the start of this word relative to the beginning of the total conversation.',
            ),
          ),
          word: v.pipe(
            v.string(),
            v.description('The word itself. Includes punctuation marks that surround the word.'),
          ),
        }),
      ),
      v.description('Word-level info for words in a transcript.'),
    ),
    v.metadata({
      ref: 'GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegmentWordInfo',
    }),
  )

export type GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegmentWordInfo =
  v.InferOutput<
    typeof GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegmentWordInfoSchema
  >

export const GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegmentSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          channelTag: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              "For conversations derived from multi-channel audio, this is the channel number corresponding to the audio from that channel. For audioChannelCount = N, its output values can range from '1' to 'N'. A channel tag of 0 indicates that the audio is mono.",
            ),
          ),
          confidence: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description(
              'A confidence estimate between 0.0 and 1.0 of the fidelity of this segment. A default value of 0.0 indicates that the value is unset.',
            ),
          ),
          dialogflowSegmentMetadata: v.pipe(
            GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegmentDialogflowSegmentMetadataSchema,
            v.description('CCAI metadata relating to the current transcript segment.'),
          ),
          languageCode: v.pipe(
            v.string(),
            v.description(
              'The language code of this segment as a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag. Example: "en-US".',
            ),
          ),
          messageTime: v.pipe(
            v.string(),
            v.description('The time that the message occurred, if provided.'),
          ),
          segmentParticipant: v.pipe(
            GoogleCloudContactcenterinsightsV1alpha1ConversationParticipantSchema,
            v.description('The participant of this segment.'),
          ),
          sentiment: v.pipe(
            GoogleCloudContactcenterinsightsV1alpha1SentimentDataSchema,
            v.description('The sentiment for this transcript segment.'),
          ),
          text: v.pipe(v.string(), v.description('The text of this segment.')),
          words: v.pipe(
            v.array(
              GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegmentWordInfoSchema,
            ),
            v.description('A list of the word-specific information for each word in the segment.'),
          ),
        }),
      ),
      v.description('A segment of a full transcript.'),
    ),
    v.metadata({
      ref: 'GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegment',
    }),
  )

export type GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegment =
  v.InferOutput<
    typeof GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegmentSchema
  >

export const GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        transcriptSegments: v.pipe(
          v.array(
            GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegmentSchema,
          ),
          v.description('A list of sequential transcript segments that comprise the conversation.'),
        ),
      }),
    ),
    v.description('A message representing the transcript of a conversation.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1alpha1ConversationTranscript' }),
)

export type GoogleCloudContactcenterinsightsV1alpha1ConversationTranscript = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1ConversationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        agentId: v.pipe(
          v.string(),
          v.description(
            'An opaque, user-specified string representing the human agent who handled the conversation.',
          ),
        ),
        callMetadata: v.pipe(
          GoogleCloudContactcenterinsightsV1alpha1ConversationCallMetadataSchema,
          v.description('Call-specific metadata.'),
        ),
        createTime: v.pipe(
          v.string(),
          v.description('Output only. The time at which the conversation was created.'),
          v.metadata({ readOnly: true }),
        ),
        dataSource: v.pipe(
          GoogleCloudContactcenterinsightsV1alpha1ConversationDataSourceSchema,
          v.description('The source of the audio and transcription for the conversation.'),
        ),
        dialogflowIntents: v.pipe(
          v.record(v.string(), GoogleCloudContactcenterinsightsV1alpha1DialogflowIntentSchema),
          v.description(
            'Output only. All the matched Dialogflow intents in the call. The key corresponds to a Dialogflow intent, format: projects/{project}/agent/{agent}/intents/{intent}',
          ),
          v.metadata({ readOnly: true }),
        ),
        duration: v.pipe(
          v.string(),
          v.description('Output only. The duration of the conversation.'),
          v.metadata({ readOnly: true }),
        ),
        expireTime: v.pipe(
          v.string(),
          v.description(
            'The time at which this conversation should expire. After this time, the conversation data and any associated analyses will be deleted.',
          ),
        ),
        labels: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'A map for the user to specify any custom fields. A maximum of 20 labels per conversation is allowed, with a maximum of 256 characters per entry.',
          ),
        ),
        languageCode: v.pipe(
          v.string(),
          v.description('A user-specified language code for the conversation.'),
        ),
        latestAnalysis: v.pipe(
          GoogleCloudContactcenterinsightsV1alpha1AnalysisSchema,
          v.description("Output only. The conversation's latest analysis, if one exists."),
          v.metadata({ readOnly: true }),
        ),
        medium: v.pipe(
          v.picklist(['MEDIUM_UNSPECIFIED', 'PHONE_CALL', 'CHAT']),
          v.description(
            'Immutable. The conversation medium, if unspecified will default to PHONE_CALL.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Immutable. The resource name of the conversation. Format: projects/{project}/locations/{location}/conversations/{conversation}',
          ),
        ),
        obfuscatedUserId: v.pipe(
          v.string(),
          v.description('Obfuscated user ID which the customer sent to us.'),
        ),
        runtimeAnnotations: v.pipe(
          v.array(GoogleCloudContactcenterinsightsV1alpha1RuntimeAnnotationSchema),
          v.description(
            'Output only. The annotations that were generated during the customer and agent interaction.',
          ),
          v.metadata({ readOnly: true }),
        ),
        startTime: v.pipe(v.string(), v.description('The time at which the conversation started.')),
        transcript: v.pipe(
          GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptSchema,
          v.description('Output only. The conversation transcript.'),
          v.metadata({ readOnly: true }),
        ),
        ttl: v.pipe(
          v.string(),
          v.description(
            'Input only. The TTL for this resource. If specified, then this TTL will be used to calculate the expire time.',
          ),
        ),
        turnCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Output only. The number of turns in the conversation.'),
          v.metadata({ readOnly: true }),
        ),
        updateTime: v.pipe(
          v.string(),
          v.description('Output only. The most recent time at which the conversation was updated.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('The conversation resource.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1alpha1Conversation' }),
)

export type GoogleCloudContactcenterinsightsV1alpha1Conversation = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1alpha1ConversationSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1CreateAnalysisOperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotatorSelector: v.pipe(
          GoogleCloudContactcenterinsightsV1alpha1AnnotatorSelectorSchema,
          v.description('Output only. The annotator selector used for the analysis (if any).'),
          v.metadata({ readOnly: true }),
        ),
        conversation: v.pipe(
          v.string(),
          v.description('Output only. The Conversation that this Analysis Operation belongs to.'),
          v.metadata({ readOnly: true }),
        ),
        createTime: v.pipe(
          v.string(),
          v.description('Output only. The time the operation was created.'),
          v.metadata({ readOnly: true }),
        ),
        endTime: v.pipe(
          v.string(),
          v.description('Output only. The time the operation finished running.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('Metadata for a create analysis operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1alpha1CreateAnalysisOperationMetadata' }),
)

export type GoogleCloudContactcenterinsightsV1alpha1CreateAnalysisOperationMetadata = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1alpha1CreateAnalysisOperationMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1IssueModelInputDataConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        filter: v.pipe(
          v.string(),
          v.description(
            'A filter to reduce the conversations used for training the model to a specific subset.',
          ),
        ),
        medium: v.pipe(
          v.picklist(['MEDIUM_UNSPECIFIED', 'PHONE_CALL', 'CHAT']),
          v.description(
            'Medium of conversations used in training data. This field is being deprecated. To specify the medium to be used in training a new issue model, set the `medium` field on `filter`.',
          ),
        ),
        trainingConversationsCount: v.pipe(
          v.string(),
          v.description('Output only. Number of conversations used in training. Output only.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('Configs for the input data used to create the issue model.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1alpha1IssueModelInputDataConfig' }),
)

export type GoogleCloudContactcenterinsightsV1alpha1IssueModelInputDataConfig = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1alpha1IssueModelInputDataConfigSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1IssueModelLabelStatsIssueStatsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        displayName: v.pipe(v.string(), v.description('Display name of the issue.')),
        issue: v.pipe(
          v.string(),
          v.description(
            'Issue resource. Format: projects/{project}/locations/{location}/issueModels/{issue_model}/issues/{issue}',
          ),
        ),
        labeledConversationsCount: v.pipe(
          v.string(),
          v.description('Number of conversations attached to the issue at this point in time.'),
        ),
      }),
    ),
    v.description('Aggregated statistics about an issue.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1alpha1IssueModelLabelStatsIssueStats' }),
)

export type GoogleCloudContactcenterinsightsV1alpha1IssueModelLabelStatsIssueStats = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1alpha1IssueModelLabelStatsIssueStatsSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1IssueModelLabelStatsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        analyzedConversationsCount: v.pipe(
          v.string(),
          v.description(
            'Number of conversations the issue model has analyzed at this point in time.',
          ),
        ),
        issueStats: v.pipe(
          v.record(
            v.string(),
            GoogleCloudContactcenterinsightsV1alpha1IssueModelLabelStatsIssueStatsSchema,
          ),
          v.description("Statistics on each issue. Key is the issue's resource name."),
        ),
        unclassifiedConversationsCount: v.pipe(
          v.string(),
          v.description(
            'Number of analyzed conversations for which no issue was applicable at this point in time.',
          ),
        ),
      }),
    ),
    v.description('Aggregated statistics about an issue model.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1alpha1IssueModelLabelStats' }),
)

export type GoogleCloudContactcenterinsightsV1alpha1IssueModelLabelStats = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1alpha1IssueModelLabelStatsSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1IssueModelSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        createTime: v.pipe(
          v.string(),
          v.description('Output only. The time at which this issue model was created.'),
          v.metadata({ readOnly: true }),
        ),
        displayName: v.pipe(
          v.string(),
          v.description('The representative name for the issue model.'),
        ),
        inputDataConfig: v.pipe(
          GoogleCloudContactcenterinsightsV1alpha1IssueModelInputDataConfigSchema,
          v.description('Configs for the input data that used to create the issue model.'),
        ),
        issueCount: v.pipe(
          v.string(),
          v.description('Output only. Number of issues in this issue model.'),
          v.metadata({ readOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Immutable. The resource name of the issue model. Format: projects/{project}/locations/{location}/issueModels/{issue_model}',
          ),
        ),
        state: v.pipe(
          v.picklist([
            'STATE_UNSPECIFIED',
            'UNDEPLOYED',
            'DEPLOYING',
            'DEPLOYED',
            'UNDEPLOYING',
            'DELETING',
          ]),
          v.description('Output only. State of the model.'),
          v.metadata({ readOnly: true }),
        ),
        trainingStats: v.pipe(
          GoogleCloudContactcenterinsightsV1alpha1IssueModelLabelStatsSchema,
          v.description(
            "Output only. Immutable. The issue model's label statistics on its training data.",
          ),
          v.metadata({ readOnly: true }),
        ),
        updateTime: v.pipe(
          v.string(),
          v.description('Output only. The most recent time at which the issue model was updated.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('The issue model resource.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1alpha1IssueModel' }),
)

export type GoogleCloudContactcenterinsightsV1alpha1IssueModel = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1alpha1IssueModelSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1CreateIssueModelRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        issueModel: v.pipe(
          GoogleCloudContactcenterinsightsV1alpha1IssueModelSchema,
          v.description('Required. The issue model to create.'),
        ),
        parent: v.pipe(
          v.string(),
          v.description('Required. The parent resource of the issue model.'),
        ),
      }),
    ),
    v.description('The request to create an issue model.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1alpha1CreateIssueModelRequest' }),
)

export type GoogleCloudContactcenterinsightsV1alpha1CreateIssueModelRequest = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1alpha1CreateIssueModelRequestSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1CreateIssueModelMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        createTime: v.pipe(
          v.string(),
          v.description('Output only. The time the operation was created.'),
          v.metadata({ readOnly: true }),
        ),
        endTime: v.pipe(
          v.string(),
          v.description('Output only. The time the operation finished running.'),
          v.metadata({ readOnly: true }),
        ),
        request: v.pipe(
          GoogleCloudContactcenterinsightsV1alpha1CreateIssueModelRequestSchema,
          v.description('The original request for creation.'),
        ),
      }),
    ),
    v.description('Metadata for creating an issue model.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1alpha1CreateIssueModelMetadata' }),
)

export type GoogleCloudContactcenterinsightsV1alpha1CreateIssueModelMetadata = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1alpha1CreateIssueModelMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1DeleteIssueModelRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(v.string(), v.description('Required. The name of the issue model to delete.')),
      }),
    ),
    v.description('The request to delete an issue model.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1alpha1DeleteIssueModelRequest' }),
)

export type GoogleCloudContactcenterinsightsV1alpha1DeleteIssueModelRequest = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1alpha1DeleteIssueModelRequestSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1DeleteIssueModelMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        createTime: v.pipe(
          v.string(),
          v.description('Output only. The time the operation was created.'),
          v.metadata({ readOnly: true }),
        ),
        endTime: v.pipe(
          v.string(),
          v.description('Output only. The time the operation finished running.'),
          v.metadata({ readOnly: true }),
        ),
        request: v.pipe(
          GoogleCloudContactcenterinsightsV1alpha1DeleteIssueModelRequestSchema,
          v.description('The original request for deletion.'),
        ),
      }),
    ),
    v.description('Metadata for deleting an issue model.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1alpha1DeleteIssueModelMetadata' }),
)

export type GoogleCloudContactcenterinsightsV1alpha1DeleteIssueModelMetadata = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1alpha1DeleteIssueModelMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1DeployIssueModelRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ name: v.pipe(v.string(), v.description('Required. The issue model to deploy.')) }),
    ),
    v.description('The request to deploy an issue model.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1alpha1DeployIssueModelRequest' }),
)

export type GoogleCloudContactcenterinsightsV1alpha1DeployIssueModelRequest = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1alpha1DeployIssueModelRequestSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1DeployIssueModelMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        createTime: v.pipe(
          v.string(),
          v.description('Output only. The time the operation was created.'),
          v.metadata({ readOnly: true }),
        ),
        endTime: v.pipe(
          v.string(),
          v.description('Output only. The time the operation finished running.'),
          v.metadata({ readOnly: true }),
        ),
        request: v.pipe(
          GoogleCloudContactcenterinsightsV1alpha1DeployIssueModelRequestSchema,
          v.description('The original request for deployment.'),
        ),
      }),
    ),
    v.description('Metadata for deploying an issue model.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1alpha1DeployIssueModelMetadata' }),
)

export type GoogleCloudContactcenterinsightsV1alpha1DeployIssueModelMetadata = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1alpha1DeployIssueModelMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1DeployIssueModelResponseSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('The response to deploy an issue model.')),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1alpha1DeployIssueModelResponse' }),
)

export type GoogleCloudContactcenterinsightsV1alpha1DeployIssueModelResponse = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1alpha1DeployIssueModelResponseSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataRequestBigQueryDestinationSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          dataset: v.pipe(
            v.string(),
            v.description(
              'Required. The name of the BigQuery dataset that the snapshot result should be exported to. If this dataset does not exist, the export call returns an INVALID_ARGUMENT error.',
            ),
          ),
          projectId: v.pipe(
            v.string(),
            v.description(
              'A project ID or number. If specified, then export will attempt to write data to this project instead of the resource project. Otherwise, the resource project will be used.',
            ),
          ),
          table: v.pipe(
            v.string(),
            v.description(
              'The BigQuery table name to which the insights data should be written. If this table does not exist, the export call returns an INVALID_ARGUMENT error.',
            ),
          ),
        }),
      ),
      v.description('A BigQuery Table Reference.'),
    ),
    v.metadata({
      ref: 'GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataRequestBigQueryDestination',
    }),
  )

export type GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataRequestBigQueryDestination =
  v.InferOutput<
    typeof GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataRequestBigQueryDestinationSchema
  >

export const GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bigQueryDestination: v.pipe(
          GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataRequestBigQueryDestinationSchema,
          v.description('Specified if sink is a BigQuery table.'),
        ),
        filter: v.pipe(
          v.string(),
          v.description(
            'A filter to reduce results to a specific subset. Useful for exporting conversations with specific properties.',
          ),
        ),
        kmsKey: v.pipe(
          v.string(),
          v.description(
            'A fully qualified KMS key name for BigQuery tables protected by CMEK. Format: projects/{project}/locations/{location}/keyRings/{keyring}/cryptoKeys/{key}/cryptoKeyVersions/{version}',
          ),
        ),
        parent: v.pipe(
          v.string(),
          v.description('Required. The parent resource to export data from.'),
        ),
        writeDisposition: v.pipe(
          v.picklist(['WRITE_DISPOSITION_UNSPECIFIED', 'WRITE_TRUNCATE', 'WRITE_APPEND']),
          v.description('Options for what to do if the destination table already exists.'),
        ),
      }),
    ),
    v.description('The request to export insights.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataRequest' }),
)

export type GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataRequest = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataRequestSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        createTime: v.pipe(
          v.string(),
          v.description('Output only. The time the operation was created.'),
          v.metadata({ readOnly: true }),
        ),
        endTime: v.pipe(
          v.string(),
          v.description('Output only. The time the operation finished running.'),
          v.metadata({ readOnly: true }),
        ),
        partialErrors: v.pipe(
          v.array(GoogleRpcStatusSchema),
          v.description(
            'Partial errors during export operation that might cause the operation output to be incomplete.',
          ),
        ),
        request: v.pipe(
          GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataRequestSchema,
          v.description('The original request for export.'),
        ),
      }),
    ),
    v.description('Metadata for an export insights operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataMetadata' }),
)

export type GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataMetadata = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataResponseSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('Response for an export insights operation.')),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataResponse' }),
)

export type GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataResponse = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataResponseSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1IngestConversationsMetadataIngestConversationsStatsSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          duplicatesSkippedCount: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Output only. The number of objects skipped because another conversation with the same transcript uri had already been ingested.',
            ),
            v.metadata({ readOnly: true }),
          ),
          failedIngestCount: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Output only. The number of objects which were unable to be ingested due to errors. The errors are populated in the partial_errors field.',
            ),
            v.metadata({ readOnly: true }),
          ),
          processedObjectCount: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Output only. The number of objects processed during the ingest operation.',
            ),
            v.metadata({ readOnly: true }),
          ),
          successfulIngestCount: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Output only. The number of new conversations added during this ingest operation.',
            ),
            v.metadata({ readOnly: true }),
          ),
        }),
      ),
      v.description('Statistics for IngestConversations operation.'),
    ),
    v.metadata({
      ref: 'GoogleCloudContactcenterinsightsV1alpha1IngestConversationsMetadataIngestConversationsStats',
    }),
  )

export type GoogleCloudContactcenterinsightsV1alpha1IngestConversationsMetadataIngestConversationsStats =
  v.InferOutput<
    typeof GoogleCloudContactcenterinsightsV1alpha1IngestConversationsMetadataIngestConversationsStatsSchema
  >

export const GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestConversationConfigSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          agentId: v.pipe(
            v.string(),
            v.description(
              'An opaque, user-specified string representing the human agent who handled the conversations.',
            ),
          ),
        }),
      ),
      v.description('Configuration that applies to all conversations.'),
    ),
    v.metadata({
      ref: 'GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestConversationConfig',
    }),
  )

export type GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestConversationConfig =
  v.InferOutput<
    typeof GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestConversationConfigSchema
  >

export const GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestGcsSourceSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          bucketUri: v.pipe(
            v.string(),
            v.description('Required. The Cloud Storage bucket containing source objects.'),
          ),
        }),
      ),
      v.description('Configuration for Cloud Storage bucket sources.'),
    ),
    v.metadata({
      ref: 'GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestGcsSource',
    }),
  )

export type GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestGcsSource =
  v.InferOutput<
    typeof GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestGcsSourceSchema
  >

export const GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestTranscriptObjectConfigSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          medium: v.pipe(
            v.picklist(['MEDIUM_UNSPECIFIED', 'PHONE_CALL', 'CHAT']),
            v.description('Required. The medium transcript objects represent.'),
          ),
        }),
      ),
      v.description('Configuration for processing transcript objects.'),
    ),
    v.metadata({
      ref: 'GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestTranscriptObjectConfig',
    }),
  )

export type GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestTranscriptObjectConfig =
  v.InferOutput<
    typeof GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestTranscriptObjectConfigSchema
  >

export const GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        conversationConfig: v.pipe(
          GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestConversationConfigSchema,
          v.description('Configuration that applies to all conversations.'),
        ),
        gcsSource: v.pipe(
          GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestGcsSourceSchema,
          v.description('A cloud storage bucket source.'),
        ),
        parent: v.pipe(
          v.string(),
          v.description('Required. The parent resource for new conversations.'),
        ),
        transcriptObjectConfig: v.pipe(
          GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestTranscriptObjectConfigSchema,
          v.description('Configuration for when `source` contains conversation transcripts.'),
        ),
      }),
    ),
    v.description('The request to ingest conversations.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequest' }),
)

export type GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequest = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1IngestConversationsMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        createTime: v.pipe(
          v.string(),
          v.description('Output only. The time the operation was created.'),
          v.metadata({ readOnly: true }),
        ),
        endTime: v.pipe(
          v.string(),
          v.description('Output only. The time the operation finished running.'),
          v.metadata({ readOnly: true }),
        ),
        ingestConversationsStats: v.pipe(
          GoogleCloudContactcenterinsightsV1alpha1IngestConversationsMetadataIngestConversationsStatsSchema,
          v.description('Output only. Statistics for IngestConversations operation.'),
          v.metadata({ readOnly: true }),
        ),
        partialErrors: v.pipe(
          v.array(GoogleRpcStatusSchema),
          v.description(
            'Output only. Partial errors during ingest operation that might cause the operation output to be incomplete.',
          ),
          v.metadata({ readOnly: true }),
        ),
        request: v.pipe(
          GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestSchema,
          v.description('Output only. The original request for ingest.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('The metadata for an IngestConversations operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1alpha1IngestConversationsMetadata' }),
)

export type GoogleCloudContactcenterinsightsV1alpha1IngestConversationsMetadata = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1alpha1IngestConversationsMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1IngestConversationsResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('The response to an IngestConversations operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1alpha1IngestConversationsResponse' }),
)

export type GoogleCloudContactcenterinsightsV1alpha1IngestConversationsResponse = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1alpha1IngestConversationsResponseSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1RedactionConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        deidentifyTemplate: v.pipe(
          v.string(),
          v.description(
            'The fully-qualified DLP deidentify template resource name. Format: `projects/{project}/deidentifyTemplates/{template}`',
          ),
        ),
        inspectTemplate: v.pipe(
          v.string(),
          v.description(
            'The fully-qualified DLP inspect template resource name. Format: `projects/{project}/inspectTemplates/{template}`',
          ),
        ),
      }),
    ),
    v.description('DLP resources used for redaction while ingesting conversations.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1alpha1RedactionConfig' }),
)

export type GoogleCloudContactcenterinsightsV1alpha1RedactionConfig = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1alpha1RedactionConfigSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1UndeployIssueModelRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(v.string(), v.description('Required. The issue model to undeploy.')),
      }),
    ),
    v.description('The request to undeploy an issue model.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1alpha1UndeployIssueModelRequest' }),
)

export type GoogleCloudContactcenterinsightsV1alpha1UndeployIssueModelRequest = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1alpha1UndeployIssueModelRequestSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1UndeployIssueModelMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        createTime: v.pipe(
          v.string(),
          v.description('Output only. The time the operation was created.'),
          v.metadata({ readOnly: true }),
        ),
        endTime: v.pipe(
          v.string(),
          v.description('Output only. The time the operation finished running.'),
          v.metadata({ readOnly: true }),
        ),
        request: v.pipe(
          GoogleCloudContactcenterinsightsV1alpha1UndeployIssueModelRequestSchema,
          v.description('The original request for undeployment.'),
        ),
      }),
    ),
    v.description('Metadata for undeploying an issue model.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1alpha1UndeployIssueModelMetadata' }),
)

export type GoogleCloudContactcenterinsightsV1alpha1UndeployIssueModelMetadata = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1alpha1UndeployIssueModelMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1UndeployIssueModelResponseSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('The response to undeploy an issue model.')),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1alpha1UndeployIssueModelResponse' }),
)

export type GoogleCloudContactcenterinsightsV1alpha1UndeployIssueModelResponse = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1alpha1UndeployIssueModelResponseSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1UploadConversationRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        conversation: v.pipe(
          GoogleCloudContactcenterinsightsV1alpha1ConversationSchema,
          v.description('Required. The conversation resource to create.'),
        ),
        conversationId: v.pipe(
          v.string(),
          v.description(
            "Optional. A unique ID for the new conversation. This ID will become the final component of the conversation's resource name. If no ID is specified, a server-generated ID will be used. This value should be 4-64 characters and must match the regular expression `^[a-z0-9-]{4,64}$`. Valid characters are `a-z-`",
          ),
        ),
        parent: v.pipe(
          v.string(),
          v.description('Required. The parent resource of the conversation.'),
        ),
        redactionConfig: v.pipe(
          GoogleCloudContactcenterinsightsV1alpha1RedactionConfigSchema,
          v.description(
            'Optional. DLP settings for transcript redaction. Optional, will default to the config specified in Settings.',
          ),
        ),
      }),
    ),
    v.description('Request to upload a conversation.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1alpha1UploadConversationRequest' }),
)

export type GoogleCloudContactcenterinsightsV1alpha1UploadConversationRequest = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1alpha1UploadConversationRequestSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1UploadConversationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        analysisOperation: v.pipe(
          v.string(),
          v.description(
            'Output only. The operation name for a successfully created analysis operation, if any.',
          ),
          v.metadata({ readOnly: true }),
        ),
        appliedRedactionConfig: v.pipe(
          GoogleCloudContactcenterinsightsV1alpha1RedactionConfigSchema,
          v.description('Output only. The redaction config applied to the uploaded conversation.'),
          v.metadata({ readOnly: true }),
        ),
        createTime: v.pipe(
          v.string(),
          v.description('Output only. The time the operation was created.'),
          v.metadata({ readOnly: true }),
        ),
        endTime: v.pipe(
          v.string(),
          v.description('Output only. The time the operation finished running.'),
          v.metadata({ readOnly: true }),
        ),
        request: v.pipe(
          GoogleCloudContactcenterinsightsV1alpha1UploadConversationRequestSchema,
          v.description('Output only. The original request.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('The metadata for an UploadConversation operation.'),
  ),
  v.metadata({ ref: 'GoogleCloudContactcenterinsightsV1alpha1UploadConversationMetadata' }),
)

export type GoogleCloudContactcenterinsightsV1alpha1UploadConversationMetadata = v.InferOutput<
  typeof GoogleCloudContactcenterinsightsV1alpha1UploadConversationMetadataSchema
>

export const GoogleLongrunningOperationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        done: v.pipe(
          v.boolean(),
          v.description(
            'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
          ),
        ),
        error: v.pipe(
          GoogleRpcStatusSchema,
          v.description('The error result of the operation in case of failure or cancellation.'),
        ),
        metadata: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
          v.description(
            'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
          ),
        ),
        response: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
          v.description(
            'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
          ),
        ),
      }),
    ),
    v.description(
      'This resource represents a long-running operation that is the result of a network API call.',
    ),
  ),
  v.metadata({ ref: 'GoogleLongrunningOperation' }),
)

export type GoogleLongrunningOperation = v.InferOutput<typeof GoogleLongrunningOperationSchema>

export const GoogleLongrunningListOperationsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        nextPageToken: v.pipe(v.string(), v.description('The standard List next-page token.')),
        operations: v.pipe(
          v.array(GoogleLongrunningOperationSchema),
          v.description('A list of operations that matches the specified filter in the request.'),
        ),
      }),
    ),
    v.description('The response message for Operations.ListOperations.'),
  ),
  v.metadata({ ref: 'GoogleLongrunningListOperationsResponse' }),
)

export type GoogleLongrunningListOperationsResponse = v.InferOutput<
  typeof GoogleLongrunningListOperationsResponseSchema
>

export const GoogleProtobufEmptySchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
    ),
  ),
  v.metadata({ ref: 'GoogleProtobufEmpty' }),
)

export type GoogleProtobufEmpty = v.InferOutput<typeof GoogleProtobufEmptySchema>

export const XgafvParamsSchema = resolver(v.picklist(['1', '2']))
export const AccessTokenParamsSchema = resolver(v.string())
export const AltParamsSchema = resolver(v.picklist(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(v.string())
export const FieldsParamsSchema = resolver(v.string())
export const KeyParamsSchema = resolver(v.string())
export const OauthTokenParamsSchema = resolver(v.string())
export const PrettyPrintParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const QuotaUserParamsSchema = resolver(v.string())
export const UploadTypeParamsSchema = resolver(v.string())
export const UploadProtocolParamsSchema = resolver(v.string())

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
