import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const GoogleCloudContactcenterinsightsV1AnnotationBoundarySchema = Type.Object(
  {
    transcriptIndex: Type.Optional(
      Type.Integer({
        description:
          'The index in the sequence of transcribed pieces of the conversation where the boundary is located. This index starts at zero.',
      }),
    ),
    wordIndex: Type.Optional(
      Type.Integer({
        description:
          'The word index of this boundary with respect to the first word in the transcript piece. This index starts at zero.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1AnnotationBoundary',
    description: 'A point in a conversation that marks the start or the end of an annotation.',
  },
)

export type GoogleCloudContactcenterinsightsV1AnnotationBoundary = Static<
  typeof GoogleCloudContactcenterinsightsV1AnnotationBoundarySchema
>

export const GoogleCloudContactcenterinsightsV1SentimentDataSchema = Type.Object(
  {
    magnitude: Type.Optional(
      Type.Number({
        description:
          'A non-negative number from 0 to infinity which represents the abolute magnitude of sentiment regardless of score.',
      }),
    ),
    score: Type.Optional(
      Type.Number({
        description: 'The sentiment score between -1.0 (negative) and 1.0 (positive).',
      }),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1SentimentData',
    description: 'The data for a sentiment annotation.',
  },
)

export type GoogleCloudContactcenterinsightsV1SentimentData = Static<
  typeof GoogleCloudContactcenterinsightsV1SentimentDataSchema
>

export const GoogleCloudContactcenterinsightsV1EntityMentionDataSchema = Type.Object(
  {
    entityUniqueId: Type.Optional(
      Type.String({
        description:
          'The key of this entity in conversation entities. Can be used to retrieve the exact `Entity` this mention is attached to.',
      }),
    ),
    sentiment: Type.Optional(GoogleCloudContactcenterinsightsV1SentimentDataSchema),
    type: Type.Optional(
      Type.Union(
        [Type.Literal('MENTION_TYPE_UNSPECIFIED'), Type.Literal('PROPER'), Type.Literal('COMMON')],
        { description: 'The type of the entity mention.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1EntityMentionData',
    description:
      'The data for an entity mention annotation. This represents a mention of an `Entity` in the conversation.',
  },
)

export type GoogleCloudContactcenterinsightsV1EntityMentionData = Static<
  typeof GoogleCloudContactcenterinsightsV1EntityMentionDataSchema
>

export const GoogleCloudContactcenterinsightsV1HoldDataSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudContactcenterinsightsV1HoldData',
    description: 'The data for a hold annotation.',
  },
)

export type GoogleCloudContactcenterinsightsV1HoldData = Static<
  typeof GoogleCloudContactcenterinsightsV1HoldDataSchema
>

export const GoogleCloudContactcenterinsightsV1IntentMatchDataSchema = Type.Object(
  {
    intentUniqueId: Type.Optional(
      Type.String({
        description:
          'The id of the matched intent. Can be used to retrieve the corresponding intent information.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1IntentMatchData',
    description:
      'The data for an intent match. Represents an intent match for a text segment in the conversation. A text segment can be part of a sentence, a complete sentence, or an utterance with multiple sentences.',
  },
)

export type GoogleCloudContactcenterinsightsV1IntentMatchData = Static<
  typeof GoogleCloudContactcenterinsightsV1IntentMatchDataSchema
>

export const GoogleCloudContactcenterinsightsV1InterruptionDataSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudContactcenterinsightsV1InterruptionData',
    description: 'The data for an interruption annotation.',
  },
)

export type GoogleCloudContactcenterinsightsV1InterruptionData = Static<
  typeof GoogleCloudContactcenterinsightsV1InterruptionDataSchema
>

export const GoogleCloudContactcenterinsightsV1IssueAssignmentSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description:
          'Immutable. Display name of the assigned issue. This field is set at time of analyis and immutable since then.',
      }),
    ),
    issue: Type.Optional(Type.String({ description: 'Resource name of the assigned issue.' })),
    score: Type.Optional(
      Type.Number({
        description:
          'Score indicating the likelihood of the issue assignment. currently bounded on [0,1].',
      }),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1IssueAssignment',
    description: 'Information about the issue.',
  },
)

export type GoogleCloudContactcenterinsightsV1IssueAssignment = Static<
  typeof GoogleCloudContactcenterinsightsV1IssueAssignmentSchema
>

export const GoogleCloudContactcenterinsightsV1IssueMatchDataSchema = Type.Object(
  { issueAssignment: Type.Optional(GoogleCloudContactcenterinsightsV1IssueAssignmentSchema) },
  {
    ref: 'GoogleCloudContactcenterinsightsV1IssueMatchData',
    description: 'The data for an issue match annotation.',
  },
)

export type GoogleCloudContactcenterinsightsV1IssueMatchData = Static<
  typeof GoogleCloudContactcenterinsightsV1IssueMatchDataSchema
>

export const GoogleCloudContactcenterinsightsV1PhraseMatchDataSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({ description: 'The human-readable name of the phrase matcher.' }),
    ),
    phraseMatcher: Type.Optional(
      Type.String({
        description: 'The unique identifier (the resource name) of the phrase matcher.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1PhraseMatchData',
    description:
      'The data for a matched phrase matcher. Represents information identifying a phrase matcher for a given match.',
  },
)

export type GoogleCloudContactcenterinsightsV1PhraseMatchData = Static<
  typeof GoogleCloudContactcenterinsightsV1PhraseMatchDataSchema
>

export const GoogleCloudContactcenterinsightsV1SilenceDataSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudContactcenterinsightsV1SilenceData',
    description: 'The data for a silence annotation.',
  },
)

export type GoogleCloudContactcenterinsightsV1SilenceData = Static<
  typeof GoogleCloudContactcenterinsightsV1SilenceDataSchema
>

export const GoogleCloudContactcenterinsightsV1CallAnnotationSchema = Type.Object(
  {
    annotationEndBoundary: Type.Optional(
      GoogleCloudContactcenterinsightsV1AnnotationBoundarySchema,
    ),
    annotationStartBoundary: Type.Optional(
      GoogleCloudContactcenterinsightsV1AnnotationBoundarySchema,
    ),
    channelTag: Type.Optional(
      Type.Integer({
        description:
          'The channel of the audio where the annotation occurs. For single-channel audio, this field is not populated.',
      }),
    ),
    entityMentionData: Type.Optional(GoogleCloudContactcenterinsightsV1EntityMentionDataSchema),
    holdData: Type.Optional(GoogleCloudContactcenterinsightsV1HoldDataSchema),
    intentMatchData: Type.Optional(GoogleCloudContactcenterinsightsV1IntentMatchDataSchema),
    interruptionData: Type.Optional(GoogleCloudContactcenterinsightsV1InterruptionDataSchema),
    issueMatchData: Type.Optional(GoogleCloudContactcenterinsightsV1IssueMatchDataSchema),
    phraseMatchData: Type.Optional(GoogleCloudContactcenterinsightsV1PhraseMatchDataSchema),
    sentimentData: Type.Optional(GoogleCloudContactcenterinsightsV1SentimentDataSchema),
    silenceData: Type.Optional(GoogleCloudContactcenterinsightsV1SilenceDataSchema),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1CallAnnotation',
    description: 'A piece of metadata that applies to a window of a call.',
  },
)

export type GoogleCloudContactcenterinsightsV1CallAnnotation = Static<
  typeof GoogleCloudContactcenterinsightsV1CallAnnotationSchema
>

export const GoogleCloudContactcenterinsightsV1EntitySchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({ description: 'The representative name for the entity.' }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Metadata associated with the entity. For most entity types, the metadata is a Wikipedia URL (`wikipedia_url`) and Knowledge Graph MID (`mid`), if they are available. For the metadata associated with other entity types, see the Type table below.',
      }),
    ),
    salience: Type.Optional(
      Type.Number({
        description:
          'The salience score associated with the entity in the [0, 1.0] range. The salience score for an entity provides information about the importance or centrality of that entity to the entire document text. Scores closer to 0 are less salient, while scores closer to 1.0 are highly salient.',
      }),
    ),
    sentiment: Type.Optional(GoogleCloudContactcenterinsightsV1SentimentDataSchema),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('TYPE_UNSPECIFIED'),
          Type.Literal('PERSON'),
          Type.Literal('LOCATION'),
          Type.Literal('ORGANIZATION'),
          Type.Literal('EVENT'),
          Type.Literal('WORK_OF_ART'),
          Type.Literal('CONSUMER_GOOD'),
          Type.Literal('OTHER'),
          Type.Literal('PHONE_NUMBER'),
          Type.Literal('ADDRESS'),
          Type.Literal('DATE'),
          Type.Literal('NUMBER'),
          Type.Literal('PRICE'),
        ],
        { description: 'The entity type.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1Entity',
    description:
      'The data for an entity annotation. Represents a phrase in the conversation that is a known entity, such as a person, an organization, or location.',
  },
)

export type GoogleCloudContactcenterinsightsV1Entity = Static<
  typeof GoogleCloudContactcenterinsightsV1EntitySchema
>

export const GoogleCloudContactcenterinsightsV1IntentSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({ description: 'The human-readable name of the intent.' }),
    ),
    id: Type.Optional(Type.String({ description: 'The unique identifier of the intent.' })),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1Intent',
    description:
      'The data for an intent. Represents a detected intent in the conversation, for example MAKES_PROMISE.',
  },
)

export type GoogleCloudContactcenterinsightsV1Intent = Static<
  typeof GoogleCloudContactcenterinsightsV1IntentSchema
>

export const GoogleCloudContactcenterinsightsV1IssueModelResultSchema = Type.Object(
  {
    issueModel: Type.Optional(
      Type.String({
        description:
          'Issue model that generates the result. Format: projects/{project}/locations/{location}/issueModels/{issue_model}',
      }),
    ),
    issues: Type.Optional(
      Type.Array(GoogleCloudContactcenterinsightsV1IssueAssignmentSchema, {
        description: 'All the matched issues.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1IssueModelResult',
    description: 'Issue Modeling result on a conversation.',
  },
)

export type GoogleCloudContactcenterinsightsV1IssueModelResult = Static<
  typeof GoogleCloudContactcenterinsightsV1IssueModelResultSchema
>

export const GoogleCloudContactcenterinsightsV1ConversationLevelSentimentSchema = Type.Object(
  {
    channelTag: Type.Optional(
      Type.Integer({ description: 'The channel of the audio that the data applies to.' }),
    ),
    sentimentData: Type.Optional(GoogleCloudContactcenterinsightsV1SentimentDataSchema),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1ConversationLevelSentiment',
    description: 'One channel of conversation-level sentiment data.',
  },
)

export type GoogleCloudContactcenterinsightsV1ConversationLevelSentiment = Static<
  typeof GoogleCloudContactcenterinsightsV1ConversationLevelSentimentSchema
>

export const GoogleCloudContactcenterinsightsV1AnalysisResultCallAnalysisMetadataSchema =
  Type.Object(
    {
      annotations: Type.Optional(
        Type.Array(GoogleCloudContactcenterinsightsV1CallAnnotationSchema, {
          description: 'A list of call annotations that apply to this call.',
        }),
      ),
      entities: Type.Optional(
        Type.Record(Type.String(), GoogleCloudContactcenterinsightsV1EntitySchema, {
          description: 'All the entities in the call.',
        }),
      ),
      intents: Type.Optional(
        Type.Record(Type.String(), GoogleCloudContactcenterinsightsV1IntentSchema, {
          description: 'All the matched intents in the call.',
        }),
      ),
      issueModelResult: Type.Optional(GoogleCloudContactcenterinsightsV1IssueModelResultSchema),
      phraseMatchers: Type.Optional(
        Type.Record(Type.String(), GoogleCloudContactcenterinsightsV1PhraseMatchDataSchema, {
          description: 'All the matched phrase matchers in the call.',
        }),
      ),
      sentiments: Type.Optional(
        Type.Array(GoogleCloudContactcenterinsightsV1ConversationLevelSentimentSchema, {
          description: 'Overall conversation-level sentiment for each channel of the call.',
        }),
      ),
    },
    {
      ref: 'GoogleCloudContactcenterinsightsV1AnalysisResultCallAnalysisMetadata',
      description: 'Call-specific metadata created during analysis.',
    },
  )

export type GoogleCloudContactcenterinsightsV1AnalysisResultCallAnalysisMetadata = Static<
  typeof GoogleCloudContactcenterinsightsV1AnalysisResultCallAnalysisMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1AnalysisResultSchema = Type.Object(
  {
    callAnalysisMetadata: Type.Optional(
      GoogleCloudContactcenterinsightsV1AnalysisResultCallAnalysisMetadataSchema,
    ),
    endTime: Type.Optional(Type.String({ description: 'The time at which the analysis ended.' })),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1AnalysisResult',
    description: 'The result of an analysis.',
  },
)

export type GoogleCloudContactcenterinsightsV1AnalysisResult = Static<
  typeof GoogleCloudContactcenterinsightsV1AnalysisResultSchema
>

export const GoogleCloudContactcenterinsightsV1AnnotatorSelectorSchema = Type.Object(
  {
    issueModels: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The issue model to run. If not provided, the most recently deployed topic model will be used. The provided issue model will only be used for inference if the issue model is deployed and if run_issue_model_annotator is set to true. If more than one issue model is provided, only the first provided issue model will be used for inference.',
      }),
    ),
    phraseMatchers: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of phrase matchers to run. If not provided, all active phrase matchers will be used. If inactive phrase matchers are provided, they will not be used. Phrase matchers will be run only if run_phrase_matcher_annotator is set to true. Format: projects/{project}/locations/{location}/phraseMatchers/{phrase_matcher}',
      }),
    ),
    runEntityAnnotator: Type.Optional(
      Type.Boolean({ description: 'Whether to run the entity annotator.' }),
    ),
    runIntentAnnotator: Type.Optional(
      Type.Boolean({ description: 'Whether to run the intent annotator.' }),
    ),
    runInterruptionAnnotator: Type.Optional(
      Type.Boolean({ description: 'Whether to run the interruption annotator.' }),
    ),
    runIssueModelAnnotator: Type.Optional(
      Type.Boolean({
        description:
          'Whether to run the issue model annotator. A model should have already been deployed for this to take effect.',
      }),
    ),
    runPhraseMatcherAnnotator: Type.Optional(
      Type.Boolean({ description: 'Whether to run the active phrase matcher annotator(s).' }),
    ),
    runSentimentAnnotator: Type.Optional(
      Type.Boolean({ description: 'Whether to run the sentiment annotator.' }),
    ),
    runSilenceAnnotator: Type.Optional(
      Type.Boolean({ description: 'Whether to run the silence annotator.' }),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1AnnotatorSelector',
    description: 'Selector of all available annotators and phrase matchers to run.',
  },
)

export type GoogleCloudContactcenterinsightsV1AnnotatorSelector = Static<
  typeof GoogleCloudContactcenterinsightsV1AnnotatorSelectorSchema
>

export const GoogleCloudContactcenterinsightsV1AnalysisSchema = Type.Object(
  {
    analysisResult: Type.Optional(GoogleCloudContactcenterinsightsV1AnalysisResultSchema),
    annotatorSelector: Type.Optional(GoogleCloudContactcenterinsightsV1AnnotatorSelectorSchema),
    createTime: Type.Optional(
      Type.String({
        description:
          'Output only. The time at which the analysis was created, which occurs when the long-running operation completes.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Immutable. The resource name of the analysis. Format: projects/{project}/locations/{location}/conversations/{conversation}/analyses/{analysis}',
      }),
    ),
    requestTime: Type.Optional(
      Type.String({
        description: 'Output only. The time at which the analysis was requested.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'GoogleCloudContactcenterinsightsV1Analysis', description: 'The analysis resource.' },
)

export type GoogleCloudContactcenterinsightsV1Analysis = Static<
  typeof GoogleCloudContactcenterinsightsV1AnalysisSchema
>

export const GoogleCloudContactcenterinsightsV1AnswerFeedbackSchema = Type.Object(
  {
    clicked: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether an answer or item was clicked by the human agent.',
      }),
    ),
    correctnessLevel: Type.Optional(
      Type.Union(
        [
          Type.Literal('CORRECTNESS_LEVEL_UNSPECIFIED'),
          Type.Literal('NOT_CORRECT'),
          Type.Literal('PARTIALLY_CORRECT'),
          Type.Literal('FULLY_CORRECT'),
        ],
        { description: 'The correctness level of an answer.' },
      ),
    ),
    displayed: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether an answer or item was displayed to the human agent in the agent desktop UI.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1AnswerFeedback',
    description: 'The feedback that the customer has about a certain answer in the conversation.',
  },
)

export type GoogleCloudContactcenterinsightsV1AnswerFeedback = Static<
  typeof GoogleCloudContactcenterinsightsV1AnswerFeedbackSchema
>

export const GoogleCloudContactcenterinsightsV1ArticleSuggestionDataSchema = Type.Object(
  {
    confidenceScore: Type.Optional(
      Type.Number({
        description:
          "The system's confidence score that this article is a good match for this conversation, ranging from 0.0 (completely uncertain) to 1.0 (completely certain).",
      }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Map that contains metadata about the Article Suggestion and the document that it originates from.',
      }),
    ),
    queryRecord: Type.Optional(
      Type.String({
        description:
          'The name of the answer record. Format: projects/{project}/locations/{location}/answerRecords/{answer_record}',
      }),
    ),
    source: Type.Optional(
      Type.String({
        description:
          'The knowledge document that this answer was extracted from. Format: projects/{project}/knowledgeBases/{knowledge_base}/documents/{document}',
      }),
    ),
    title: Type.Optional(Type.String({ description: 'Article title.' })),
    uri: Type.Optional(Type.String({ description: 'Article URI.' })),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1ArticleSuggestionData',
    description: 'Agent Assist Article Suggestion data.',
  },
)

export type GoogleCloudContactcenterinsightsV1ArticleSuggestionData = Static<
  typeof GoogleCloudContactcenterinsightsV1ArticleSuggestionDataSchema
>

export const GoogleCloudContactcenterinsightsV1BulkAnalyzeConversationsRequestSchema = Type.Object(
  {
    analysisPercentage: Type.Optional(
      Type.Number({
        description: 'Required. Percentage of selected conversation to analyze, between [0, 100].',
      }),
    ),
    annotatorSelector: Type.Optional(GoogleCloudContactcenterinsightsV1AnnotatorSelectorSchema),
    filter: Type.Optional(
      Type.String({
        description: 'Required. Filter used to select the subset of conversations to analyze.',
      }),
    ),
    parent: Type.Optional(
      Type.String({ description: 'Required. The parent resource to create analyses in.' }),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1BulkAnalyzeConversationsRequest',
    description: 'The request to analyze conversations in bulk.',
  },
)

export type GoogleCloudContactcenterinsightsV1BulkAnalyzeConversationsRequest = Static<
  typeof GoogleCloudContactcenterinsightsV1BulkAnalyzeConversationsRequestSchema
>

export const GoogleCloudContactcenterinsightsV1BulkAnalyzeConversationsMetadataSchema = Type.Object(
  {
    completedAnalysesCount: Type.Optional(
      Type.Integer({
        description: 'The number of requested analyses that have completed successfully so far.',
      }),
    ),
    createTime: Type.Optional(Type.String({ description: 'The time the operation was created.' })),
    endTime: Type.Optional(
      Type.String({ description: 'The time the operation finished running.' }),
    ),
    failedAnalysesCount: Type.Optional(
      Type.Integer({ description: 'The number of requested analyses that have failed so far.' }),
    ),
    request: Type.Optional(GoogleCloudContactcenterinsightsV1BulkAnalyzeConversationsRequestSchema),
    totalRequestedAnalysesCount: Type.Optional(
      Type.Integer({
        description:
          'Total number of analyses requested. Computed by the number of conversations returned by `filter` multiplied by `analysis_percentage` in the request.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1BulkAnalyzeConversationsMetadata',
    description: 'The metadata for a bulk analyze conversations operation.',
  },
)

export type GoogleCloudContactcenterinsightsV1BulkAnalyzeConversationsMetadata = Static<
  typeof GoogleCloudContactcenterinsightsV1BulkAnalyzeConversationsMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1BulkAnalyzeConversationsResponseSchema = Type.Object(
  {
    failedAnalysisCount: Type.Optional(Type.Integer({ description: 'Count of failed analyses.' })),
    successfulAnalysisCount: Type.Optional(
      Type.Integer({ description: 'Count of successful analyses.' }),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1BulkAnalyzeConversationsResponse',
    description: 'The response for a bulk analyze conversations operation.',
  },
)

export type GoogleCloudContactcenterinsightsV1BulkAnalyzeConversationsResponse = Static<
  typeof GoogleCloudContactcenterinsightsV1BulkAnalyzeConversationsResponseSchema
>

export const GoogleCloudContactcenterinsightsV1IssueModelLabelStatsIssueStatsSchema = Type.Object(
  {
    displayName: Type.Optional(Type.String({ description: 'Display name of the issue.' })),
    issue: Type.Optional(
      Type.String({
        description:
          'Issue resource. Format: projects/{project}/locations/{location}/issueModels/{issue_model}/issues/{issue}',
      }),
    ),
    labeledConversationsCount: Type.Optional(
      Type.String({
        description: 'Number of conversations attached to the issue at this point in time.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1IssueModelLabelStatsIssueStats',
    description: 'Aggregated statistics about an issue.',
  },
)

export type GoogleCloudContactcenterinsightsV1IssueModelLabelStatsIssueStats = Static<
  typeof GoogleCloudContactcenterinsightsV1IssueModelLabelStatsIssueStatsSchema
>

export const GoogleCloudContactcenterinsightsV1IssueModelLabelStatsSchema = Type.Object(
  {
    analyzedConversationsCount: Type.Optional(
      Type.String({
        description: 'Number of conversations the issue model has analyzed at this point in time.',
      }),
    ),
    issueStats: Type.Optional(
      Type.Record(
        Type.String(),
        GoogleCloudContactcenterinsightsV1IssueModelLabelStatsIssueStatsSchema,
        { description: "Statistics on each issue. Key is the issue's resource name." },
      ),
    ),
    unclassifiedConversationsCount: Type.Optional(
      Type.String({
        description:
          'Number of analyzed conversations for which no issue was applicable at this point in time.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1IssueModelLabelStats',
    description: 'Aggregated statistics about an issue model.',
  },
)

export type GoogleCloudContactcenterinsightsV1IssueModelLabelStats = Static<
  typeof GoogleCloudContactcenterinsightsV1IssueModelLabelStatsSchema
>

export const GoogleCloudContactcenterinsightsV1CalculateIssueModelStatsResponseSchema = Type.Object(
  { currentStats: Type.Optional(GoogleCloudContactcenterinsightsV1IssueModelLabelStatsSchema) },
  {
    ref: 'GoogleCloudContactcenterinsightsV1CalculateIssueModelStatsResponse',
    description: "Response of querying an issue model's statistics.",
  },
)

export type GoogleCloudContactcenterinsightsV1CalculateIssueModelStatsResponse = Static<
  typeof GoogleCloudContactcenterinsightsV1CalculateIssueModelStatsResponseSchema
>

export const GoogleCloudContactcenterinsightsV1CalculateStatsResponseTimeSeriesIntervalSchema =
  Type.Object(
    {
      conversationCount: Type.Optional(
        Type.Integer({ description: 'The number of conversations created in this interval.' }),
      ),
      startTime: Type.Optional(Type.String({ description: 'The start time of this interval.' })),
    },
    {
      ref: 'GoogleCloudContactcenterinsightsV1CalculateStatsResponseTimeSeriesInterval',
      description: 'A single interval in a time series.',
    },
  )

export type GoogleCloudContactcenterinsightsV1CalculateStatsResponseTimeSeriesInterval = Static<
  typeof GoogleCloudContactcenterinsightsV1CalculateStatsResponseTimeSeriesIntervalSchema
>

export const GoogleCloudContactcenterinsightsV1CalculateStatsResponseTimeSeriesSchema = Type.Object(
  {
    intervalDuration: Type.Optional(Type.String({ description: 'The duration of each interval.' })),
    points: Type.Optional(
      Type.Array(GoogleCloudContactcenterinsightsV1CalculateStatsResponseTimeSeriesIntervalSchema, {
        description:
          'An ordered list of intervals from earliest to latest, where each interval represents the number of conversations that transpired during the time window.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1CalculateStatsResponseTimeSeries',
    description: 'A time series representing conversations over time.',
  },
)

export type GoogleCloudContactcenterinsightsV1CalculateStatsResponseTimeSeries = Static<
  typeof GoogleCloudContactcenterinsightsV1CalculateStatsResponseTimeSeriesSchema
>

export const GoogleCloudContactcenterinsightsV1CalculateStatsResponseSchema = Type.Object(
  {
    averageDuration: Type.Optional(
      Type.String({
        description:
          'The average duration of all conversations. The average is calculated using only conversations that have a time duration.',
      }),
    ),
    averageTurnCount: Type.Optional(
      Type.Integer({ description: 'The average number of turns per conversation.' }),
    ),
    conversationCount: Type.Optional(
      Type.Integer({ description: 'The total number of conversations.' }),
    ),
    conversationCountTimeSeries: Type.Optional(
      GoogleCloudContactcenterinsightsV1CalculateStatsResponseTimeSeriesSchema,
    ),
    customHighlighterMatches: Type.Optional(
      Type.Record(Type.String(), Type.Integer(), {
        description:
          'A map associating each custom highlighter resource name with its respective number of matches in the set of conversations.',
      }),
    ),
    issueMatches: Type.Optional(
      Type.Record(Type.String(), Type.Integer(), {
        description:
          'A map associating each issue resource name with its respective number of matches in the set of conversations. Key has the format: `projects//locations//issueModels//issues/` Deprecated, use `issue_matches_stats` field instead.',
      }),
    ),
    issueMatchesStats: Type.Optional(
      Type.Record(
        Type.String(),
        GoogleCloudContactcenterinsightsV1IssueModelLabelStatsIssueStatsSchema,
        {
          description:
            'A map associating each issue resource name with its respective number of matches in the set of conversations. Key has the format: `projects//locations//issueModels//issues/`',
        },
      ),
    ),
    smartHighlighterMatches: Type.Optional(
      Type.Record(Type.String(), Type.Integer(), {
        description:
          'A map associating each smart highlighter display name with its respective number of matches in the set of conversations.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1CalculateStatsResponse',
    description: 'The response for calculating conversation statistics.',
  },
)

export type GoogleCloudContactcenterinsightsV1CalculateStatsResponse = Static<
  typeof GoogleCloudContactcenterinsightsV1CalculateStatsResponseSchema
>

export const GoogleCloudContactcenterinsightsV1ConversationCallMetadataSchema = Type.Object(
  {
    agentChannel: Type.Optional(
      Type.Integer({ description: 'The audio channel that contains the agent.' }),
    ),
    customerChannel: Type.Optional(
      Type.Integer({ description: 'The audio channel that contains the customer.' }),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1ConversationCallMetadata',
    description: 'Call-specific metadata.',
  },
)

export type GoogleCloudContactcenterinsightsV1ConversationCallMetadata = Static<
  typeof GoogleCloudContactcenterinsightsV1ConversationCallMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1DialogflowSourceSchema = Type.Object(
  {
    audioUri: Type.Optional(
      Type.String({
        description:
          'Cloud Storage URI that points to a file that contains the conversation audio.',
      }),
    ),
    dialogflowConversation: Type.Optional(
      Type.String({
        description:
          'Output only. The name of the Dialogflow conversation that this conversation resource is derived from. Format: projects/{project}/locations/{location}/conversations/{conversation}',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1DialogflowSource',
    description: 'A Dialogflow source of conversation data.',
  },
)

export type GoogleCloudContactcenterinsightsV1DialogflowSource = Static<
  typeof GoogleCloudContactcenterinsightsV1DialogflowSourceSchema
>

export const GoogleCloudContactcenterinsightsV1GcsSourceSchema = Type.Object(
  {
    audioUri: Type.Optional(
      Type.String({
        description:
          'Cloud Storage URI that points to a file that contains the conversation audio.',
      }),
    ),
    transcriptUri: Type.Optional(
      Type.String({
        description:
          'Immutable. Cloud Storage URI that points to a file that contains the conversation transcript.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1GcsSource',
    description: 'A Cloud Storage source of conversation data.',
  },
)

export type GoogleCloudContactcenterinsightsV1GcsSource = Static<
  typeof GoogleCloudContactcenterinsightsV1GcsSourceSchema
>

export const GoogleCloudContactcenterinsightsV1ConversationDataSourceSchema = Type.Object(
  {
    dialogflowSource: Type.Optional(GoogleCloudContactcenterinsightsV1DialogflowSourceSchema),
    gcsSource: Type.Optional(GoogleCloudContactcenterinsightsV1GcsSourceSchema),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1ConversationDataSource',
    description: 'The conversation source, which is a combination of transcript and audio.',
  },
)

export type GoogleCloudContactcenterinsightsV1ConversationDataSource = Static<
  typeof GoogleCloudContactcenterinsightsV1ConversationDataSourceSchema
>

export const GoogleCloudContactcenterinsightsV1DialogflowIntentSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({ description: 'The human-readable name of the intent.' }),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1DialogflowIntent',
    description:
      'The data for a Dialogflow intent. Represents a detected intent in the conversation, e.g. MAKES_PROMISE.',
  },
)

export type GoogleCloudContactcenterinsightsV1DialogflowIntent = Static<
  typeof GoogleCloudContactcenterinsightsV1DialogflowIntentSchema
>

export const GoogleCloudContactcenterinsightsV1DialogflowInteractionDataSchema = Type.Object(
  {
    confidence: Type.Optional(
      Type.Number({
        description:
          'The confidence of the match ranging from 0.0 (completely uncertain) to 1.0 (completely certain).',
      }),
    ),
    dialogflowIntentId: Type.Optional(
      Type.String({
        description:
          'The Dialogflow intent resource path. Format: projects/{project}/agent/{agent}/intents/{intent}',
      }),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1DialogflowInteractionData',
    description: 'Dialogflow interaction data.',
  },
)

export type GoogleCloudContactcenterinsightsV1DialogflowInteractionData = Static<
  typeof GoogleCloudContactcenterinsightsV1DialogflowInteractionDataSchema
>

export const GoogleCloudContactcenterinsightsV1FaqAnswerDataSchema = Type.Object(
  {
    answer: Type.Optional(
      Type.String({ description: 'The piece of text from the `source` knowledge base document.' }),
    ),
    confidenceScore: Type.Optional(
      Type.Number({
        description:
          "The system's confidence score that this answer is a good match for this conversation, ranging from 0.0 (completely uncertain) to 1.0 (completely certain).",
      }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Map that contains metadata about the FAQ answer and the document that it originates from.',
      }),
    ),
    queryRecord: Type.Optional(
      Type.String({
        description:
          'The name of the answer record. Format: projects/{project}/locations/{location}/answerRecords/{answer_record}',
      }),
    ),
    question: Type.Optional(Type.String({ description: 'The corresponding FAQ question.' })),
    source: Type.Optional(
      Type.String({
        description:
          'The knowledge document that this answer was extracted from. Format: projects/{project}/knowledgeBases/{knowledge_base}/documents/{document}.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1FaqAnswerData',
    description: 'Agent Assist frequently-asked-question answer data.',
  },
)

export type GoogleCloudContactcenterinsightsV1FaqAnswerData = Static<
  typeof GoogleCloudContactcenterinsightsV1FaqAnswerDataSchema
>

export const GoogleCloudContactcenterinsightsV1SmartComposeSuggestionDataSchema = Type.Object(
  {
    confidenceScore: Type.Optional(
      Type.Number({
        description:
          "The system's confidence score that this suggestion is a good match for this conversation, ranging from 0.0 (completely uncertain) to 1.0 (completely certain).",
      }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Map that contains metadata about the Smart Compose suggestion and the document from which it originates.',
      }),
    ),
    queryRecord: Type.Optional(
      Type.String({
        description:
          'The name of the answer record. Format: projects/{project}/locations/{location}/answerRecords/{answer_record}',
      }),
    ),
    suggestion: Type.Optional(Type.String({ description: 'The content of the suggestion.' })),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1SmartComposeSuggestionData',
    description: 'Agent Assist Smart Compose suggestion data.',
  },
)

export type GoogleCloudContactcenterinsightsV1SmartComposeSuggestionData = Static<
  typeof GoogleCloudContactcenterinsightsV1SmartComposeSuggestionDataSchema
>

export const GoogleCloudContactcenterinsightsV1SmartReplyDataSchema = Type.Object(
  {
    confidenceScore: Type.Optional(
      Type.Number({
        description:
          "The system's confidence score that this reply is a good match for this conversation, ranging from 0.0 (completely uncertain) to 1.0 (completely certain).",
      }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Map that contains metadata about the Smart Reply and the document from which it originates.',
      }),
    ),
    queryRecord: Type.Optional(
      Type.String({
        description:
          'The name of the answer record. Format: projects/{project}/locations/{location}/answerRecords/{answer_record}',
      }),
    ),
    reply: Type.Optional(Type.String({ description: 'The content of the reply.' })),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1SmartReplyData',
    description: 'Agent Assist Smart Reply data.',
  },
)

export type GoogleCloudContactcenterinsightsV1SmartReplyData = Static<
  typeof GoogleCloudContactcenterinsightsV1SmartReplyDataSchema
>

export const GoogleCloudContactcenterinsightsV1RuntimeAnnotationSchema = Type.Object(
  {
    annotationId: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the annotation. Format: projects/{project}/locations/{location}/conversationDatasets/{dataset}/conversationDataItems/{data_item}/conversationAnnotations/{annotation}',
      }),
    ),
    answerFeedback: Type.Optional(GoogleCloudContactcenterinsightsV1AnswerFeedbackSchema),
    articleSuggestion: Type.Optional(GoogleCloudContactcenterinsightsV1ArticleSuggestionDataSchema),
    createTime: Type.Optional(
      Type.String({ description: 'The time at which this annotation was created.' }),
    ),
    dialogflowInteraction: Type.Optional(
      GoogleCloudContactcenterinsightsV1DialogflowInteractionDataSchema,
    ),
    endBoundary: Type.Optional(GoogleCloudContactcenterinsightsV1AnnotationBoundarySchema),
    faqAnswer: Type.Optional(GoogleCloudContactcenterinsightsV1FaqAnswerDataSchema),
    smartComposeSuggestion: Type.Optional(
      GoogleCloudContactcenterinsightsV1SmartComposeSuggestionDataSchema,
    ),
    smartReply: Type.Optional(GoogleCloudContactcenterinsightsV1SmartReplyDataSchema),
    startBoundary: Type.Optional(GoogleCloudContactcenterinsightsV1AnnotationBoundarySchema),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1RuntimeAnnotation',
    description: 'An annotation that was generated during the customer and agent interaction.',
  },
)

export type GoogleCloudContactcenterinsightsV1RuntimeAnnotation = Static<
  typeof GoogleCloudContactcenterinsightsV1RuntimeAnnotationSchema
>

export const GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentDialogflowSegmentMetadataSchema =
  Type.Object(
    {
      smartReplyAllowlistCovered: Type.Optional(
        Type.Boolean({
          description:
            'Whether the transcript segment was covered under the configured smart reply allowlist in Agent Assist.',
        }),
      ),
    },
    {
      ref: 'GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentDialogflowSegmentMetadata',
      description: 'Metadata from Dialogflow relating to the current transcript segment.',
    },
  )

export type GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentDialogflowSegmentMetadata =
  Static<
    typeof GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentDialogflowSegmentMetadataSchema
  >

export const GoogleCloudContactcenterinsightsV1ConversationParticipantSchema = Type.Object(
  {
    dialogflowParticipant: Type.Optional(
      Type.String({
        description:
          'Deprecated. Use `dialogflow_participant_name` instead. The name of the Dialogflow participant. Format: projects/{project}/locations/{location}/conversations/{conversation}/participants/{participant}',
      }),
    ),
    dialogflowParticipantName: Type.Optional(
      Type.String({
        description:
          'The name of the participant provided by Dialogflow. Format: projects/{project}/locations/{location}/conversations/{conversation}/participants/{participant}',
      }),
    ),
    obfuscatedExternalUserId: Type.Optional(
      Type.String({ description: 'Obfuscated user ID from Dialogflow.' }),
    ),
    role: Type.Optional(
      Type.Union(
        [
          Type.Literal('ROLE_UNSPECIFIED'),
          Type.Literal('HUMAN_AGENT'),
          Type.Literal('AUTOMATED_AGENT'),
          Type.Literal('END_USER'),
          Type.Literal('ANY_AGENT'),
        ],
        { description: 'The role of the participant.' },
      ),
    ),
    userId: Type.Optional(
      Type.String({ description: 'A user-specified ID representing the participant.' }),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1ConversationParticipant',
    description: 'The call participant speaking for a given utterance.',
  },
)

export type GoogleCloudContactcenterinsightsV1ConversationParticipant = Static<
  typeof GoogleCloudContactcenterinsightsV1ConversationParticipantSchema
>

export const GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentWordInfoSchema =
  Type.Object(
    {
      confidence: Type.Optional(
        Type.Number({
          description:
            'A confidence estimate between 0.0 and 1.0 of the fidelity of this word. A default value of 0.0 indicates that the value is unset.',
        }),
      ),
      endOffset: Type.Optional(
        Type.String({
          description:
            'Time offset of the end of this word relative to the beginning of the total conversation.',
        }),
      ),
      startOffset: Type.Optional(
        Type.String({
          description:
            'Time offset of the start of this word relative to the beginning of the total conversation.',
        }),
      ),
      word: Type.Optional(
        Type.String({
          description: 'The word itself. Includes punctuation marks that surround the word.',
        }),
      ),
    },
    {
      ref: 'GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentWordInfo',
      description: 'Word-level info for words in a transcript.',
    },
  )

export type GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentWordInfo =
  Static<
    typeof GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentWordInfoSchema
  >

export const GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentSchema =
  Type.Object(
    {
      channelTag: Type.Optional(
        Type.Integer({
          description:
            "For conversations derived from multi-channel audio, this is the channel number corresponding to the audio from that channel. For audioChannelCount = N, its output values can range from '1' to 'N'. A channel tag of 0 indicates that the audio is mono.",
        }),
      ),
      confidence: Type.Optional(
        Type.Number({
          description:
            'A confidence estimate between 0.0 and 1.0 of the fidelity of this segment. A default value of 0.0 indicates that the value is unset.',
        }),
      ),
      dialogflowSegmentMetadata: Type.Optional(
        GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentDialogflowSegmentMetadataSchema,
      ),
      languageCode: Type.Optional(
        Type.String({
          description:
            'The language code of this segment as a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag. Example: "en-US".',
        }),
      ),
      messageTime: Type.Optional(
        Type.String({ description: 'The time that the message occurred, if provided.' }),
      ),
      segmentParticipant: Type.Optional(
        GoogleCloudContactcenterinsightsV1ConversationParticipantSchema,
      ),
      sentiment: Type.Optional(GoogleCloudContactcenterinsightsV1SentimentDataSchema),
      text: Type.Optional(Type.String({ description: 'The text of this segment.' })),
      words: Type.Optional(
        Type.Array(
          GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentWordInfoSchema,
          { description: 'A list of the word-specific information for each word in the segment.' },
        ),
      ),
    },
    {
      ref: 'GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegment',
      description: 'A segment of a full transcript.',
    },
  )

export type GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegment = Static<
  typeof GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentSchema
>

export const GoogleCloudContactcenterinsightsV1ConversationTranscriptSchema = Type.Object(
  {
    transcriptSegments: Type.Optional(
      Type.Array(GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentSchema, {
        description: 'A list of sequential transcript segments that comprise the conversation.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1ConversationTranscript',
    description: 'A message representing the transcript of a conversation.',
  },
)

export type GoogleCloudContactcenterinsightsV1ConversationTranscript = Static<
  typeof GoogleCloudContactcenterinsightsV1ConversationTranscriptSchema
>

export const GoogleCloudContactcenterinsightsV1ConversationSchema = Type.Object(
  {
    agentId: Type.Optional(
      Type.String({
        description:
          'An opaque, user-specified string representing the human agent who handled the conversation.',
      }),
    ),
    callMetadata: Type.Optional(GoogleCloudContactcenterinsightsV1ConversationCallMetadataSchema),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time at which the conversation was created.',
        readOnly: true,
      }),
    ),
    dataSource: Type.Optional(GoogleCloudContactcenterinsightsV1ConversationDataSourceSchema),
    dialogflowIntents: Type.Optional(
      Type.Record(Type.String(), GoogleCloudContactcenterinsightsV1DialogflowIntentSchema, {
        description:
          'Output only. All the matched Dialogflow intents in the call. The key corresponds to a Dialogflow intent, format: projects/{project}/agent/{agent}/intents/{intent}',
        readOnly: true,
      }),
    ),
    duration: Type.Optional(
      Type.String({
        description: 'Output only. The duration of the conversation.',
        readOnly: true,
      }),
    ),
    expireTime: Type.Optional(
      Type.String({
        description:
          'The time at which this conversation should expire. After this time, the conversation data and any associated analyses will be deleted.',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'A map for the user to specify any custom fields. A maximum of 20 labels per conversation is allowed, with a maximum of 256 characters per entry.',
      }),
    ),
    languageCode: Type.Optional(
      Type.String({ description: 'A user-specified language code for the conversation.' }),
    ),
    latestAnalysis: Type.Optional(GoogleCloudContactcenterinsightsV1AnalysisSchema),
    medium: Type.Optional(
      Type.Union(
        [Type.Literal('MEDIUM_UNSPECIFIED'), Type.Literal('PHONE_CALL'), Type.Literal('CHAT')],
        {
          description:
            'Immutable. The conversation medium, if unspecified will default to PHONE_CALL.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Immutable. The resource name of the conversation. Format: projects/{project}/locations/{location}/conversations/{conversation}',
      }),
    ),
    obfuscatedUserId: Type.Optional(
      Type.String({ description: 'Obfuscated user ID which the customer sent to us.' }),
    ),
    runtimeAnnotations: Type.Optional(
      Type.Array(GoogleCloudContactcenterinsightsV1RuntimeAnnotationSchema, {
        description:
          'Output only. The annotations that were generated during the customer and agent interaction.',
        readOnly: true,
      }),
    ),
    startTime: Type.Optional(
      Type.String({ description: 'The time at which the conversation started.' }),
    ),
    transcript: Type.Optional(GoogleCloudContactcenterinsightsV1ConversationTranscriptSchema),
    ttl: Type.Optional(
      Type.String({
        description:
          'Input only. The TTL for this resource. If specified, then this TTL will be used to calculate the expire time.',
      }),
    ),
    turnCount: Type.Optional(
      Type.Integer({
        description: 'Output only. The number of turns in the conversation.',
        readOnly: true,
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The most recent time at which the conversation was updated.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1Conversation',
    description: 'The conversation resource.',
  },
)

export type GoogleCloudContactcenterinsightsV1Conversation = Static<
  typeof GoogleCloudContactcenterinsightsV1ConversationSchema
>

export const GoogleCloudContactcenterinsightsV1CreateAnalysisOperationMetadataSchema = Type.Object(
  {
    annotatorSelector: Type.Optional(GoogleCloudContactcenterinsightsV1AnnotatorSelectorSchema),
    conversation: Type.Optional(
      Type.String({
        description: 'Output only. The Conversation that this Analysis Operation belongs to.',
        readOnly: true,
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the operation was created.',
        readOnly: true,
      }),
    ),
    endTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1CreateAnalysisOperationMetadata',
    description: 'Metadata for a create analysis operation.',
  },
)

export type GoogleCloudContactcenterinsightsV1CreateAnalysisOperationMetadata = Static<
  typeof GoogleCloudContactcenterinsightsV1CreateAnalysisOperationMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1IssueModelInputDataConfigSchema = Type.Object(
  {
    filter: Type.Optional(
      Type.String({
        description:
          'A filter to reduce the conversations used for training the model to a specific subset.',
      }),
    ),
    medium: Type.Optional(
      Type.Union(
        [Type.Literal('MEDIUM_UNSPECIFIED'), Type.Literal('PHONE_CALL'), Type.Literal('CHAT')],
        {
          description:
            'Medium of conversations used in training data. This field is being deprecated. To specify the medium to be used in training a new issue model, set the `medium` field on `filter`.',
        },
      ),
    ),
    trainingConversationsCount: Type.Optional(
      Type.String({
        description: 'Output only. Number of conversations used in training. Output only.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1IssueModelInputDataConfig',
    description: 'Configs for the input data used to create the issue model.',
  },
)

export type GoogleCloudContactcenterinsightsV1IssueModelInputDataConfig = Static<
  typeof GoogleCloudContactcenterinsightsV1IssueModelInputDataConfigSchema
>

export const GoogleCloudContactcenterinsightsV1IssueModelSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time at which this issue model was created.',
        readOnly: true,
      }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'The representative name for the issue model.' }),
    ),
    inputDataConfig: Type.Optional(
      GoogleCloudContactcenterinsightsV1IssueModelInputDataConfigSchema,
    ),
    issueCount: Type.Optional(
      Type.String({
        description: 'Output only. Number of issues in this issue model.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Immutable. The resource name of the issue model. Format: projects/{project}/locations/{location}/issueModels/{issue_model}',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('UNDEPLOYED'),
          Type.Literal('DEPLOYING'),
          Type.Literal('DEPLOYED'),
          Type.Literal('UNDEPLOYING'),
          Type.Literal('DELETING'),
        ],
        { description: 'Output only. State of the model.', readOnly: true },
      ),
    ),
    trainingStats: Type.Optional(GoogleCloudContactcenterinsightsV1IssueModelLabelStatsSchema),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The most recent time at which the issue model was updated.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'GoogleCloudContactcenterinsightsV1IssueModel', description: 'The issue model resource.' },
)

export type GoogleCloudContactcenterinsightsV1IssueModel = Static<
  typeof GoogleCloudContactcenterinsightsV1IssueModelSchema
>

export const GoogleCloudContactcenterinsightsV1CreateIssueModelRequestSchema = Type.Object(
  {
    issueModel: Type.Optional(GoogleCloudContactcenterinsightsV1IssueModelSchema),
    parent: Type.Optional(
      Type.String({ description: 'Required. The parent resource of the issue model.' }),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1CreateIssueModelRequest',
    description: 'The request to create an issue model.',
  },
)

export type GoogleCloudContactcenterinsightsV1CreateIssueModelRequest = Static<
  typeof GoogleCloudContactcenterinsightsV1CreateIssueModelRequestSchema
>

export const GoogleCloudContactcenterinsightsV1CreateIssueModelMetadataSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the operation was created.',
        readOnly: true,
      }),
    ),
    endTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
    request: Type.Optional(GoogleCloudContactcenterinsightsV1CreateIssueModelRequestSchema),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1CreateIssueModelMetadata',
    description: 'Metadata for creating an issue model.',
  },
)

export type GoogleCloudContactcenterinsightsV1CreateIssueModelMetadata = Static<
  typeof GoogleCloudContactcenterinsightsV1CreateIssueModelMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1DeleteIssueModelRequestSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'Required. The name of the issue model to delete.' }),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1DeleteIssueModelRequest',
    description: 'The request to delete an issue model.',
  },
)

export type GoogleCloudContactcenterinsightsV1DeleteIssueModelRequest = Static<
  typeof GoogleCloudContactcenterinsightsV1DeleteIssueModelRequestSchema
>

export const GoogleCloudContactcenterinsightsV1DeleteIssueModelMetadataSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the operation was created.',
        readOnly: true,
      }),
    ),
    endTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
    request: Type.Optional(GoogleCloudContactcenterinsightsV1DeleteIssueModelRequestSchema),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1DeleteIssueModelMetadata',
    description: 'Metadata for deleting an issue model.',
  },
)

export type GoogleCloudContactcenterinsightsV1DeleteIssueModelMetadata = Static<
  typeof GoogleCloudContactcenterinsightsV1DeleteIssueModelMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1DeployIssueModelRequestSchema = Type.Object(
  { name: Type.Optional(Type.String({ description: 'Required. The issue model to deploy.' })) },
  {
    ref: 'GoogleCloudContactcenterinsightsV1DeployIssueModelRequest',
    description: 'The request to deploy an issue model.',
  },
)

export type GoogleCloudContactcenterinsightsV1DeployIssueModelRequest = Static<
  typeof GoogleCloudContactcenterinsightsV1DeployIssueModelRequestSchema
>

export const GoogleCloudContactcenterinsightsV1DeployIssueModelMetadataSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the operation was created.',
        readOnly: true,
      }),
    ),
    endTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
    request: Type.Optional(GoogleCloudContactcenterinsightsV1DeployIssueModelRequestSchema),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1DeployIssueModelMetadata',
    description: 'Metadata for deploying an issue model.',
  },
)

export type GoogleCloudContactcenterinsightsV1DeployIssueModelMetadata = Static<
  typeof GoogleCloudContactcenterinsightsV1DeployIssueModelMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1DeployIssueModelResponseSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudContactcenterinsightsV1DeployIssueModelResponse',
    description: 'The response to deploy an issue model.',
  },
)

export type GoogleCloudContactcenterinsightsV1DeployIssueModelResponse = Static<
  typeof GoogleCloudContactcenterinsightsV1DeployIssueModelResponseSchema
>

export const GoogleCloudContactcenterinsightsV1ExactMatchConfigSchema = Type.Object(
  {
    caseSensitive: Type.Optional(
      Type.Boolean({
        description: 'Whether to consider case sensitivity when performing an exact match.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1ExactMatchConfig',
    description: 'Exact match configuration.',
  },
)

export type GoogleCloudContactcenterinsightsV1ExactMatchConfig = Static<
  typeof GoogleCloudContactcenterinsightsV1ExactMatchConfigSchema
>

export const GoogleRpcStatusSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Integer({
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: Type.Optional(
      Type.Array(
        Type.Record(
          Type.String(),
          Type.Any({
            description: 'Properties of the object. Contains field @type with type URL.',
          }),
        ),
        {
          description:
            'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        },
      ),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    ref: 'GoogleRpcStatus',
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export type GoogleRpcStatus = Static<typeof GoogleRpcStatusSchema>

export const GoogleCloudContactcenterinsightsV1ExportInsightsDataRequestBigQueryDestinationSchema =
  Type.Object(
    {
      dataset: Type.Optional(
        Type.String({
          description:
            'Required. The name of the BigQuery dataset that the snapshot result should be exported to. If this dataset does not exist, the export call returns an INVALID_ARGUMENT error.',
        }),
      ),
      projectId: Type.Optional(
        Type.String({
          description:
            'A project ID or number. If specified, then export will attempt to write data to this project instead of the resource project. Otherwise, the resource project will be used.',
        }),
      ),
      table: Type.Optional(
        Type.String({
          description:
            'The BigQuery table name to which the insights data should be written. If this table does not exist, the export call returns an INVALID_ARGUMENT error.',
        }),
      ),
    },
    {
      ref: 'GoogleCloudContactcenterinsightsV1ExportInsightsDataRequestBigQueryDestination',
      description: 'A BigQuery Table Reference.',
    },
  )

export type GoogleCloudContactcenterinsightsV1ExportInsightsDataRequestBigQueryDestination = Static<
  typeof GoogleCloudContactcenterinsightsV1ExportInsightsDataRequestBigQueryDestinationSchema
>

export const GoogleCloudContactcenterinsightsV1ExportInsightsDataRequestSchema = Type.Object(
  {
    bigQueryDestination: Type.Optional(
      GoogleCloudContactcenterinsightsV1ExportInsightsDataRequestBigQueryDestinationSchema,
    ),
    filter: Type.Optional(
      Type.String({
        description:
          'A filter to reduce results to a specific subset. Useful for exporting conversations with specific properties.',
      }),
    ),
    kmsKey: Type.Optional(
      Type.String({
        description:
          'A fully qualified KMS key name for BigQuery tables protected by CMEK. Format: projects/{project}/locations/{location}/keyRings/{keyring}/cryptoKeys/{key}/cryptoKeyVersions/{version}',
      }),
    ),
    parent: Type.Optional(
      Type.String({ description: 'Required. The parent resource to export data from.' }),
    ),
    writeDisposition: Type.Optional(
      Type.Union(
        [
          Type.Literal('WRITE_DISPOSITION_UNSPECIFIED'),
          Type.Literal('WRITE_TRUNCATE'),
          Type.Literal('WRITE_APPEND'),
        ],
        { description: 'Options for what to do if the destination table already exists.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1ExportInsightsDataRequest',
    description: 'The request to export insights.',
  },
)

export type GoogleCloudContactcenterinsightsV1ExportInsightsDataRequest = Static<
  typeof GoogleCloudContactcenterinsightsV1ExportInsightsDataRequestSchema
>

export const GoogleCloudContactcenterinsightsV1ExportInsightsDataMetadataSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the operation was created.',
        readOnly: true,
      }),
    ),
    endTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
    partialErrors: Type.Optional(
      Type.Array(GoogleRpcStatusSchema, {
        description:
          'Partial errors during export operation that might cause the operation output to be incomplete.',
      }),
    ),
    request: Type.Optional(GoogleCloudContactcenterinsightsV1ExportInsightsDataRequestSchema),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1ExportInsightsDataMetadata',
    description: 'Metadata for an export insights operation.',
  },
)

export type GoogleCloudContactcenterinsightsV1ExportInsightsDataMetadata = Static<
  typeof GoogleCloudContactcenterinsightsV1ExportInsightsDataMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1ExportInsightsDataResponseSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudContactcenterinsightsV1ExportInsightsDataResponse',
    description: 'Response for an export insights operation.',
  },
)

export type GoogleCloudContactcenterinsightsV1ExportInsightsDataResponse = Static<
  typeof GoogleCloudContactcenterinsightsV1ExportInsightsDataResponseSchema
>

export const GoogleCloudContactcenterinsightsV1IngestConversationsMetadataIngestConversationsStatsSchema =
  Type.Object(
    {
      duplicatesSkippedCount: Type.Optional(
        Type.Integer({
          description:
            'Output only. The number of objects skipped because another conversation with the same transcript uri had already been ingested.',
          readOnly: true,
        }),
      ),
      failedIngestCount: Type.Optional(
        Type.Integer({
          description:
            'Output only. The number of objects which were unable to be ingested due to errors. The errors are populated in the partial_errors field.',
          readOnly: true,
        }),
      ),
      processedObjectCount: Type.Optional(
        Type.Integer({
          description: 'Output only. The number of objects processed during the ingest operation.',
          readOnly: true,
        }),
      ),
      successfulIngestCount: Type.Optional(
        Type.Integer({
          description:
            'Output only. The number of new conversations added during this ingest operation.',
          readOnly: true,
        }),
      ),
    },
    {
      ref: 'GoogleCloudContactcenterinsightsV1IngestConversationsMetadataIngestConversationsStats',
      description: 'Statistics for IngestConversations operation.',
    },
  )

export type GoogleCloudContactcenterinsightsV1IngestConversationsMetadataIngestConversationsStats =
  Static<
    typeof GoogleCloudContactcenterinsightsV1IngestConversationsMetadataIngestConversationsStatsSchema
  >

export const GoogleCloudContactcenterinsightsV1IngestConversationsRequestConversationConfigSchema =
  Type.Object(
    {
      agentId: Type.Optional(
        Type.String({
          description:
            'An opaque, user-specified string representing the human agent who handled the conversations.',
        }),
      ),
    },
    {
      ref: 'GoogleCloudContactcenterinsightsV1IngestConversationsRequestConversationConfig',
      description: 'Configuration that applies to all conversations.',
    },
  )

export type GoogleCloudContactcenterinsightsV1IngestConversationsRequestConversationConfig = Static<
  typeof GoogleCloudContactcenterinsightsV1IngestConversationsRequestConversationConfigSchema
>

export const GoogleCloudContactcenterinsightsV1IngestConversationsRequestGcsSourceSchema =
  Type.Object(
    {
      bucketUri: Type.Optional(
        Type.String({
          description: 'Required. The Cloud Storage bucket containing source objects.',
        }),
      ),
    },
    {
      ref: 'GoogleCloudContactcenterinsightsV1IngestConversationsRequestGcsSource',
      description: 'Configuration for Cloud Storage bucket sources.',
    },
  )

export type GoogleCloudContactcenterinsightsV1IngestConversationsRequestGcsSource = Static<
  typeof GoogleCloudContactcenterinsightsV1IngestConversationsRequestGcsSourceSchema
>

export const GoogleCloudContactcenterinsightsV1IngestConversationsRequestTranscriptObjectConfigSchema =
  Type.Object(
    {
      medium: Type.Optional(
        Type.Union(
          [Type.Literal('MEDIUM_UNSPECIFIED'), Type.Literal('PHONE_CALL'), Type.Literal('CHAT')],
          { description: 'Required. The medium transcript objects represent.' },
        ),
      ),
    },
    {
      ref: 'GoogleCloudContactcenterinsightsV1IngestConversationsRequestTranscriptObjectConfig',
      description: 'Configuration for processing transcript objects.',
    },
  )

export type GoogleCloudContactcenterinsightsV1IngestConversationsRequestTranscriptObjectConfig =
  Static<
    typeof GoogleCloudContactcenterinsightsV1IngestConversationsRequestTranscriptObjectConfigSchema
  >

export const GoogleCloudContactcenterinsightsV1IngestConversationsRequestSchema = Type.Object(
  {
    conversationConfig: Type.Optional(
      GoogleCloudContactcenterinsightsV1IngestConversationsRequestConversationConfigSchema,
    ),
    gcsSource: Type.Optional(
      GoogleCloudContactcenterinsightsV1IngestConversationsRequestGcsSourceSchema,
    ),
    parent: Type.Optional(
      Type.String({ description: 'Required. The parent resource for new conversations.' }),
    ),
    transcriptObjectConfig: Type.Optional(
      GoogleCloudContactcenterinsightsV1IngestConversationsRequestTranscriptObjectConfigSchema,
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1IngestConversationsRequest',
    description: 'The request to ingest conversations.',
  },
)

export type GoogleCloudContactcenterinsightsV1IngestConversationsRequest = Static<
  typeof GoogleCloudContactcenterinsightsV1IngestConversationsRequestSchema
>

export const GoogleCloudContactcenterinsightsV1IngestConversationsMetadataSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the operation was created.',
        readOnly: true,
      }),
    ),
    endTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
    ingestConversationsStats: Type.Optional(
      GoogleCloudContactcenterinsightsV1IngestConversationsMetadataIngestConversationsStatsSchema,
    ),
    partialErrors: Type.Optional(
      Type.Array(GoogleRpcStatusSchema, {
        description:
          'Output only. Partial errors during ingest operation that might cause the operation output to be incomplete.',
        readOnly: true,
      }),
    ),
    request: Type.Optional(GoogleCloudContactcenterinsightsV1IngestConversationsRequestSchema),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1IngestConversationsMetadata',
    description: 'The metadata for an IngestConversations operation.',
  },
)

export type GoogleCloudContactcenterinsightsV1IngestConversationsMetadata = Static<
  typeof GoogleCloudContactcenterinsightsV1IngestConversationsMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1IngestConversationsResponseSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudContactcenterinsightsV1IngestConversationsResponse',
    description: 'The response to an IngestConversations operation.',
  },
)

export type GoogleCloudContactcenterinsightsV1IngestConversationsResponse = Static<
  typeof GoogleCloudContactcenterinsightsV1IngestConversationsResponseSchema
>

export const GoogleCloudContactcenterinsightsV1IssueSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time at which this issue was created.',
        readOnly: true,
      }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'The representative name for the issue.' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Immutable. The resource name of the issue. Format: projects/{project}/locations/{location}/issueModels/{issue_model}/issues/{issue}',
      }),
    ),
    sampleUtterances: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Output only. Resource names of the sample representative utterances that match to this issue.',
        readOnly: true,
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The most recent time that this issue was updated.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'GoogleCloudContactcenterinsightsV1Issue', description: 'The issue resource.' },
)

export type GoogleCloudContactcenterinsightsV1Issue = Static<
  typeof GoogleCloudContactcenterinsightsV1IssueSchema
>

export const GoogleCloudContactcenterinsightsV1ListAnalysesResponseSchema = Type.Object(
  {
    analyses: Type.Optional(
      Type.Array(GoogleCloudContactcenterinsightsV1AnalysisSchema, {
        description: 'The analyses that match the request.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1ListAnalysesResponse',
    description: 'The response to list analyses.',
  },
)

export type GoogleCloudContactcenterinsightsV1ListAnalysesResponse = Static<
  typeof GoogleCloudContactcenterinsightsV1ListAnalysesResponseSchema
>

export const GoogleCloudContactcenterinsightsV1ListConversationsResponseSchema = Type.Object(
  {
    conversations: Type.Optional(
      Type.Array(GoogleCloudContactcenterinsightsV1ConversationSchema, {
        description: 'The conversations that match the request.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token which can be sent as `page_token` to retrieve the next page. If this field is set, it means there is another page available. If it is not set, it means no other pages are available.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1ListConversationsResponse',
    description: 'The response of listing conversations.',
  },
)

export type GoogleCloudContactcenterinsightsV1ListConversationsResponse = Static<
  typeof GoogleCloudContactcenterinsightsV1ListConversationsResponseSchema
>

export const GoogleCloudContactcenterinsightsV1ListIssueModelsResponseSchema = Type.Object(
  {
    issueModels: Type.Optional(
      Type.Array(GoogleCloudContactcenterinsightsV1IssueModelSchema, {
        description: 'The issue models that match the request.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1ListIssueModelsResponse',
    description: 'The response of listing issue models.',
  },
)

export type GoogleCloudContactcenterinsightsV1ListIssueModelsResponse = Static<
  typeof GoogleCloudContactcenterinsightsV1ListIssueModelsResponseSchema
>

export const GoogleCloudContactcenterinsightsV1ListIssuesResponseSchema = Type.Object(
  {
    issues: Type.Optional(
      Type.Array(GoogleCloudContactcenterinsightsV1IssueSchema, {
        description: 'The issues that match the request.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1ListIssuesResponse',
    description: 'The response of listing issues.',
  },
)

export type GoogleCloudContactcenterinsightsV1ListIssuesResponse = Static<
  typeof GoogleCloudContactcenterinsightsV1ListIssuesResponseSchema
>

export const GoogleCloudContactcenterinsightsV1PhraseMatchRuleConfigSchema = Type.Object(
  { exactMatchConfig: Type.Optional(GoogleCloudContactcenterinsightsV1ExactMatchConfigSchema) },
  {
    ref: 'GoogleCloudContactcenterinsightsV1PhraseMatchRuleConfig',
    description: 'Configuration information of a phrase match rule.',
  },
)

export type GoogleCloudContactcenterinsightsV1PhraseMatchRuleConfig = Static<
  typeof GoogleCloudContactcenterinsightsV1PhraseMatchRuleConfigSchema
>

export const GoogleCloudContactcenterinsightsV1PhraseMatchRuleSchema = Type.Object(
  {
    config: Type.Optional(GoogleCloudContactcenterinsightsV1PhraseMatchRuleConfigSchema),
    negated: Type.Optional(
      Type.Boolean({
        description:
          'Specifies whether the phrase must be missing from the transcript segment or present in the transcript segment.',
      }),
    ),
    query: Type.Optional(Type.String({ description: 'Required. The phrase to be matched.' })),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1PhraseMatchRule',
    description: 'The data for a phrase match rule.',
  },
)

export type GoogleCloudContactcenterinsightsV1PhraseMatchRule = Static<
  typeof GoogleCloudContactcenterinsightsV1PhraseMatchRuleSchema
>

export const GoogleCloudContactcenterinsightsV1PhraseMatchRuleGroupSchema = Type.Object(
  {
    phraseMatchRules: Type.Optional(
      Type.Array(GoogleCloudContactcenterinsightsV1PhraseMatchRuleSchema, {
        description: 'A list of phrase match rules that are included in this group.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('PHRASE_MATCH_RULE_GROUP_TYPE_UNSPECIFIED'),
          Type.Literal('ALL_OF'),
          Type.Literal('ANY_OF'),
        ],
        { description: 'Required. The type of this phrase match rule group.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1PhraseMatchRuleGroup',
    description: 'A message representing a rule in the phrase matcher.',
  },
)

export type GoogleCloudContactcenterinsightsV1PhraseMatchRuleGroup = Static<
  typeof GoogleCloudContactcenterinsightsV1PhraseMatchRuleGroupSchema
>

export const GoogleCloudContactcenterinsightsV1PhraseMatcherSchema = Type.Object(
  {
    activationUpdateTime: Type.Optional(
      Type.String({
        description:
          'Output only. The most recent time at which the activation status was updated.',
        readOnly: true,
      }),
    ),
    active: Type.Optional(
      Type.Boolean({ description: 'Applies the phrase matcher only when it is active.' }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'The human-readable name of the phrase matcher.' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The resource name of the phrase matcher. Format: projects/{project}/locations/{location}/phraseMatchers/{phrase_matcher}',
      }),
    ),
    phraseMatchRuleGroups: Type.Optional(
      Type.Array(GoogleCloudContactcenterinsightsV1PhraseMatchRuleGroupSchema, {
        description: 'A list of phase match rule groups that are included in this matcher.',
      }),
    ),
    revisionCreateTime: Type.Optional(
      Type.String({
        description:
          'Output only. The timestamp of when the revision was created. It is also the create time when a new matcher is added.',
        readOnly: true,
      }),
    ),
    revisionId: Type.Optional(
      Type.String({
        description:
          'Output only. Immutable. The revision ID of the phrase matcher. A new revision is committed whenever the matcher is changed, except when it is activated or deactivated. A server generated random ID will be used. Example: locations/global/phraseMatchers/my-first-matcher@1234567',
        readOnly: true,
      }),
    ),
    roleMatch: Type.Optional(
      Type.Union(
        [
          Type.Literal('ROLE_UNSPECIFIED'),
          Type.Literal('HUMAN_AGENT'),
          Type.Literal('AUTOMATED_AGENT'),
          Type.Literal('END_USER'),
          Type.Literal('ANY_AGENT'),
        ],
        {
          description:
            'The role whose utterances the phrase matcher should be matched against. If the role is ROLE_UNSPECIFIED it will be matched against any utterances in the transcript.',
        },
      ),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('PHRASE_MATCHER_TYPE_UNSPECIFIED'),
          Type.Literal('ALL_OF'),
          Type.Literal('ANY_OF'),
        ],
        { description: 'Required. The type of this phrase matcher.' },
      ),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The most recent time at which the phrase matcher was updated.',
        readOnly: true,
      }),
    ),
    versionTag: Type.Optional(
      Type.String({
        description:
          'The customized version tag to use for the phrase matcher. If not specified, it will default to `revision_id`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1PhraseMatcher',
    description: 'The phrase matcher resource.',
  },
)

export type GoogleCloudContactcenterinsightsV1PhraseMatcher = Static<
  typeof GoogleCloudContactcenterinsightsV1PhraseMatcherSchema
>

export const GoogleCloudContactcenterinsightsV1ListPhraseMatchersResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    phraseMatchers: Type.Optional(
      Type.Array(GoogleCloudContactcenterinsightsV1PhraseMatcherSchema, {
        description: 'The phrase matchers that match the request.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1ListPhraseMatchersResponse',
    description: 'The response of listing phrase matchers.',
  },
)

export type GoogleCloudContactcenterinsightsV1ListPhraseMatchersResponse = Static<
  typeof GoogleCloudContactcenterinsightsV1ListPhraseMatchersResponseSchema
>

export const GoogleCloudContactcenterinsightsV1ViewSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time at which this view was created.',
        readOnly: true,
      }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'The human-readable display name of the view.' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Immutable. The resource name of the view. Format: projects/{project}/locations/{location}/views/{view}',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The most recent time at which the view was updated.',
        readOnly: true,
      }),
    ),
    value: Type.Optional(
      Type.String({ description: 'String with specific view properties, must be non-empty.' }),
    ),
  },
  { ref: 'GoogleCloudContactcenterinsightsV1View', description: 'The View resource.' },
)

export type GoogleCloudContactcenterinsightsV1View = Static<
  typeof GoogleCloudContactcenterinsightsV1ViewSchema
>

export const GoogleCloudContactcenterinsightsV1ListViewsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    views: Type.Optional(
      Type.Array(GoogleCloudContactcenterinsightsV1ViewSchema, {
        description: 'The views that match the request.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1ListViewsResponse',
    description: 'The response of listing views.',
  },
)

export type GoogleCloudContactcenterinsightsV1ListViewsResponse = Static<
  typeof GoogleCloudContactcenterinsightsV1ListViewsResponseSchema
>

export const GoogleCloudContactcenterinsightsV1RedactionConfigSchema = Type.Object(
  {
    deidentifyTemplate: Type.Optional(
      Type.String({
        description:
          'The fully-qualified DLP deidentify template resource name. Format: `projects/{project}/deidentifyTemplates/{template}`',
      }),
    ),
    inspectTemplate: Type.Optional(
      Type.String({
        description:
          'The fully-qualified DLP inspect template resource name. Format: `projects/{project}/inspectTemplates/{template}`',
      }),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1RedactionConfig',
    description: 'DLP resources used for redaction while ingesting conversations.',
  },
)

export type GoogleCloudContactcenterinsightsV1RedactionConfig = Static<
  typeof GoogleCloudContactcenterinsightsV1RedactionConfigSchema
>

export const GoogleCloudContactcenterinsightsV1SettingsAnalysisConfigSchema = Type.Object(
  {
    annotatorSelector: Type.Optional(GoogleCloudContactcenterinsightsV1AnnotatorSelectorSchema),
    runtimeIntegrationAnalysisPercentage: Type.Optional(
      Type.Number({
        description:
          'Percentage of conversations created using Dialogflow runtime integration to analyze automatically, between [0, 100].',
      }),
    ),
    uploadConversationAnalysisPercentage: Type.Optional(
      Type.Number({
        description:
          'Percentage of conversations created using the UploadConversation endpoint to analyze automatically, between [0, 100].',
      }),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1SettingsAnalysisConfig',
    description: 'Default configuration when creating Analyses in Insights.',
  },
)

export type GoogleCloudContactcenterinsightsV1SettingsAnalysisConfig = Static<
  typeof GoogleCloudContactcenterinsightsV1SettingsAnalysisConfigSchema
>

export const GoogleCloudContactcenterinsightsV1SettingsSchema = Type.Object(
  {
    analysisConfig: Type.Optional(GoogleCloudContactcenterinsightsV1SettingsAnalysisConfigSchema),
    conversationTtl: Type.Optional(
      Type.String({
        description:
          'The default TTL for newly-created conversations. If a conversation has a specified expiration, that value will be used instead. Changing this value will not change the expiration of existing conversations. Conversations with no expire time persist until they are deleted.',
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time at which the settings was created.',
        readOnly: true,
      }),
    ),
    languageCode: Type.Optional(
      Type.String({
        description:
          'A language code to be applied to each transcript segment unless the segment already specifies a language code. Language code defaults to "en-US" if it is neither specified on the segment nor here.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Immutable. The resource name of the settings resource. Format: projects/{project}/locations/{location}/settings',
      }),
    ),
    pubsubNotificationSettings: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'A map that maps a notification trigger to a Pub/Sub topic. Each time a specified trigger occurs, Insights will notify the corresponding Pub/Sub topic. Keys are notification triggers. Supported keys are: * "all-triggers": Notify each time any of the supported triggers occurs. * "create-analysis": Notify each time an analysis is created. * "create-conversation": Notify each time a conversation is created. * "export-insights-data": Notify each time an export is complete. * "update-conversation": Notify each time a conversation is updated via UpdateConversation. Values are Pub/Sub topics. The format of each Pub/Sub topic is: projects/{project}/topics/{topic}',
      }),
    ),
    redactionConfig: Type.Optional(GoogleCloudContactcenterinsightsV1RedactionConfigSchema),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The time at which the settings were last updated.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'GoogleCloudContactcenterinsightsV1Settings', description: 'The settings resource.' },
)

export type GoogleCloudContactcenterinsightsV1Settings = Static<
  typeof GoogleCloudContactcenterinsightsV1SettingsSchema
>

export const GoogleCloudContactcenterinsightsV1UndeployIssueModelRequestSchema = Type.Object(
  { name: Type.Optional(Type.String({ description: 'Required. The issue model to undeploy.' })) },
  {
    ref: 'GoogleCloudContactcenterinsightsV1UndeployIssueModelRequest',
    description: 'The request to undeploy an issue model.',
  },
)

export type GoogleCloudContactcenterinsightsV1UndeployIssueModelRequest = Static<
  typeof GoogleCloudContactcenterinsightsV1UndeployIssueModelRequestSchema
>

export const GoogleCloudContactcenterinsightsV1UndeployIssueModelMetadataSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the operation was created.',
        readOnly: true,
      }),
    ),
    endTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
    request: Type.Optional(GoogleCloudContactcenterinsightsV1UndeployIssueModelRequestSchema),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1UndeployIssueModelMetadata',
    description: 'Metadata for undeploying an issue model.',
  },
)

export type GoogleCloudContactcenterinsightsV1UndeployIssueModelMetadata = Static<
  typeof GoogleCloudContactcenterinsightsV1UndeployIssueModelMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1UndeployIssueModelResponseSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudContactcenterinsightsV1UndeployIssueModelResponse',
    description: 'The response to undeploy an issue model.',
  },
)

export type GoogleCloudContactcenterinsightsV1UndeployIssueModelResponse = Static<
  typeof GoogleCloudContactcenterinsightsV1UndeployIssueModelResponseSchema
>

export const GoogleCloudContactcenterinsightsV1UploadConversationRequestSchema = Type.Object(
  {
    conversation: Type.Optional(GoogleCloudContactcenterinsightsV1ConversationSchema),
    conversationId: Type.Optional(
      Type.String({
        description:
          "Optional. A unique ID for the new conversation. This ID will become the final component of the conversation's resource name. If no ID is specified, a server-generated ID will be used. This value should be 4-64 characters and must match the regular expression `^[a-z0-9-]{4,64}$`. Valid characters are `a-z-`",
      }),
    ),
    parent: Type.Optional(
      Type.String({ description: 'Required. The parent resource of the conversation.' }),
    ),
    redactionConfig: Type.Optional(GoogleCloudContactcenterinsightsV1RedactionConfigSchema),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1UploadConversationRequest',
    description: 'Request to upload a conversation.',
  },
)

export type GoogleCloudContactcenterinsightsV1UploadConversationRequest = Static<
  typeof GoogleCloudContactcenterinsightsV1UploadConversationRequestSchema
>

export const GoogleCloudContactcenterinsightsV1UploadConversationMetadataSchema = Type.Object(
  {
    analysisOperation: Type.Optional(
      Type.String({
        description:
          'Output only. The operation name for a successfully created analysis operation, if any.',
        readOnly: true,
      }),
    ),
    appliedRedactionConfig: Type.Optional(GoogleCloudContactcenterinsightsV1RedactionConfigSchema),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the operation was created.',
        readOnly: true,
      }),
    ),
    endTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
    request: Type.Optional(GoogleCloudContactcenterinsightsV1UploadConversationRequestSchema),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1UploadConversationMetadata',
    description: 'The metadata for an UploadConversation operation.',
  },
)

export type GoogleCloudContactcenterinsightsV1UploadConversationMetadata = Static<
  typeof GoogleCloudContactcenterinsightsV1UploadConversationMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1AnnotationBoundarySchema = Type.Object(
  {
    transcriptIndex: Type.Optional(
      Type.Integer({
        description:
          'The index in the sequence of transcribed pieces of the conversation where the boundary is located. This index starts at zero.',
      }),
    ),
    wordIndex: Type.Optional(
      Type.Integer({
        description:
          'The word index of this boundary with respect to the first word in the transcript piece. This index starts at zero.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1alpha1AnnotationBoundary',
    description: 'A point in a conversation that marks the start or the end of an annotation.',
  },
)

export type GoogleCloudContactcenterinsightsV1alpha1AnnotationBoundary = Static<
  typeof GoogleCloudContactcenterinsightsV1alpha1AnnotationBoundarySchema
>

export const GoogleCloudContactcenterinsightsV1alpha1SentimentDataSchema = Type.Object(
  {
    magnitude: Type.Optional(
      Type.Number({
        description:
          'A non-negative number from 0 to infinity which represents the abolute magnitude of sentiment regardless of score.',
      }),
    ),
    score: Type.Optional(
      Type.Number({
        description: 'The sentiment score between -1.0 (negative) and 1.0 (positive).',
      }),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1alpha1SentimentData',
    description: 'The data for a sentiment annotation.',
  },
)

export type GoogleCloudContactcenterinsightsV1alpha1SentimentData = Static<
  typeof GoogleCloudContactcenterinsightsV1alpha1SentimentDataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1EntityMentionDataSchema = Type.Object(
  {
    entityUniqueId: Type.Optional(
      Type.String({
        description:
          'The key of this entity in conversation entities. Can be used to retrieve the exact `Entity` this mention is attached to.',
      }),
    ),
    sentiment: Type.Optional(GoogleCloudContactcenterinsightsV1alpha1SentimentDataSchema),
    type: Type.Optional(
      Type.Union(
        [Type.Literal('MENTION_TYPE_UNSPECIFIED'), Type.Literal('PROPER'), Type.Literal('COMMON')],
        { description: 'The type of the entity mention.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1alpha1EntityMentionData',
    description:
      'The data for an entity mention annotation. This represents a mention of an `Entity` in the conversation.',
  },
)

export type GoogleCloudContactcenterinsightsV1alpha1EntityMentionData = Static<
  typeof GoogleCloudContactcenterinsightsV1alpha1EntityMentionDataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1HoldDataSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudContactcenterinsightsV1alpha1HoldData',
    description: 'The data for a hold annotation.',
  },
)

export type GoogleCloudContactcenterinsightsV1alpha1HoldData = Static<
  typeof GoogleCloudContactcenterinsightsV1alpha1HoldDataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1IntentMatchDataSchema = Type.Object(
  {
    intentUniqueId: Type.Optional(
      Type.String({
        description:
          'The id of the matched intent. Can be used to retrieve the corresponding intent information.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1alpha1IntentMatchData',
    description:
      'The data for an intent match. Represents an intent match for a text segment in the conversation. A text segment can be part of a sentence, a complete sentence, or an utterance with multiple sentences.',
  },
)

export type GoogleCloudContactcenterinsightsV1alpha1IntentMatchData = Static<
  typeof GoogleCloudContactcenterinsightsV1alpha1IntentMatchDataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1InterruptionDataSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudContactcenterinsightsV1alpha1InterruptionData',
    description: 'The data for an interruption annotation.',
  },
)

export type GoogleCloudContactcenterinsightsV1alpha1InterruptionData = Static<
  typeof GoogleCloudContactcenterinsightsV1alpha1InterruptionDataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1IssueAssignmentSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description:
          'Immutable. Display name of the assigned issue. This field is set at time of analyis and immutable since then.',
      }),
    ),
    issue: Type.Optional(Type.String({ description: 'Resource name of the assigned issue.' })),
    score: Type.Optional(
      Type.Number({
        description:
          'Score indicating the likelihood of the issue assignment. currently bounded on [0,1].',
      }),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1alpha1IssueAssignment',
    description: 'Information about the issue.',
  },
)

export type GoogleCloudContactcenterinsightsV1alpha1IssueAssignment = Static<
  typeof GoogleCloudContactcenterinsightsV1alpha1IssueAssignmentSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1IssueMatchDataSchema = Type.Object(
  { issueAssignment: Type.Optional(GoogleCloudContactcenterinsightsV1alpha1IssueAssignmentSchema) },
  {
    ref: 'GoogleCloudContactcenterinsightsV1alpha1IssueMatchData',
    description: 'The data for an issue match annotation.',
  },
)

export type GoogleCloudContactcenterinsightsV1alpha1IssueMatchData = Static<
  typeof GoogleCloudContactcenterinsightsV1alpha1IssueMatchDataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1PhraseMatchDataSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({ description: 'The human-readable name of the phrase matcher.' }),
    ),
    phraseMatcher: Type.Optional(
      Type.String({
        description: 'The unique identifier (the resource name) of the phrase matcher.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1alpha1PhraseMatchData',
    description:
      'The data for a matched phrase matcher. Represents information identifying a phrase matcher for a given match.',
  },
)

export type GoogleCloudContactcenterinsightsV1alpha1PhraseMatchData = Static<
  typeof GoogleCloudContactcenterinsightsV1alpha1PhraseMatchDataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1SilenceDataSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudContactcenterinsightsV1alpha1SilenceData',
    description: 'The data for a silence annotation.',
  },
)

export type GoogleCloudContactcenterinsightsV1alpha1SilenceData = Static<
  typeof GoogleCloudContactcenterinsightsV1alpha1SilenceDataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1CallAnnotationSchema = Type.Object(
  {
    annotationEndBoundary: Type.Optional(
      GoogleCloudContactcenterinsightsV1alpha1AnnotationBoundarySchema,
    ),
    annotationStartBoundary: Type.Optional(
      GoogleCloudContactcenterinsightsV1alpha1AnnotationBoundarySchema,
    ),
    channelTag: Type.Optional(
      Type.Integer({
        description:
          'The channel of the audio where the annotation occurs. For single-channel audio, this field is not populated.',
      }),
    ),
    entityMentionData: Type.Optional(
      GoogleCloudContactcenterinsightsV1alpha1EntityMentionDataSchema,
    ),
    holdData: Type.Optional(GoogleCloudContactcenterinsightsV1alpha1HoldDataSchema),
    intentMatchData: Type.Optional(GoogleCloudContactcenterinsightsV1alpha1IntentMatchDataSchema),
    interruptionData: Type.Optional(GoogleCloudContactcenterinsightsV1alpha1InterruptionDataSchema),
    issueMatchData: Type.Optional(GoogleCloudContactcenterinsightsV1alpha1IssueMatchDataSchema),
    phraseMatchData: Type.Optional(GoogleCloudContactcenterinsightsV1alpha1PhraseMatchDataSchema),
    sentimentData: Type.Optional(GoogleCloudContactcenterinsightsV1alpha1SentimentDataSchema),
    silenceData: Type.Optional(GoogleCloudContactcenterinsightsV1alpha1SilenceDataSchema),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1alpha1CallAnnotation',
    description: 'A piece of metadata that applies to a window of a call.',
  },
)

export type GoogleCloudContactcenterinsightsV1alpha1CallAnnotation = Static<
  typeof GoogleCloudContactcenterinsightsV1alpha1CallAnnotationSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1EntitySchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({ description: 'The representative name for the entity.' }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Metadata associated with the entity. For most entity types, the metadata is a Wikipedia URL (`wikipedia_url`) and Knowledge Graph MID (`mid`), if they are available. For the metadata associated with other entity types, see the Type table below.',
      }),
    ),
    salience: Type.Optional(
      Type.Number({
        description:
          'The salience score associated with the entity in the [0, 1.0] range. The salience score for an entity provides information about the importance or centrality of that entity to the entire document text. Scores closer to 0 are less salient, while scores closer to 1.0 are highly salient.',
      }),
    ),
    sentiment: Type.Optional(GoogleCloudContactcenterinsightsV1alpha1SentimentDataSchema),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('TYPE_UNSPECIFIED'),
          Type.Literal('PERSON'),
          Type.Literal('LOCATION'),
          Type.Literal('ORGANIZATION'),
          Type.Literal('EVENT'),
          Type.Literal('WORK_OF_ART'),
          Type.Literal('CONSUMER_GOOD'),
          Type.Literal('OTHER'),
          Type.Literal('PHONE_NUMBER'),
          Type.Literal('ADDRESS'),
          Type.Literal('DATE'),
          Type.Literal('NUMBER'),
          Type.Literal('PRICE'),
        ],
        { description: 'The entity type.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1alpha1Entity',
    description:
      'The data for an entity annotation. Represents a phrase in the conversation that is a known entity, such as a person, an organization, or location.',
  },
)

export type GoogleCloudContactcenterinsightsV1alpha1Entity = Static<
  typeof GoogleCloudContactcenterinsightsV1alpha1EntitySchema
>

export const GoogleCloudContactcenterinsightsV1alpha1IntentSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({ description: 'The human-readable name of the intent.' }),
    ),
    id: Type.Optional(Type.String({ description: 'The unique identifier of the intent.' })),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1alpha1Intent',
    description:
      'The data for an intent. Represents a detected intent in the conversation, for example MAKES_PROMISE.',
  },
)

export type GoogleCloudContactcenterinsightsV1alpha1Intent = Static<
  typeof GoogleCloudContactcenterinsightsV1alpha1IntentSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1IssueModelResultSchema = Type.Object(
  {
    issueModel: Type.Optional(
      Type.String({
        description:
          'Issue model that generates the result. Format: projects/{project}/locations/{location}/issueModels/{issue_model}',
      }),
    ),
    issues: Type.Optional(
      Type.Array(GoogleCloudContactcenterinsightsV1alpha1IssueAssignmentSchema, {
        description: 'All the matched issues.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1alpha1IssueModelResult',
    description: 'Issue Modeling result on a conversation.',
  },
)

export type GoogleCloudContactcenterinsightsV1alpha1IssueModelResult = Static<
  typeof GoogleCloudContactcenterinsightsV1alpha1IssueModelResultSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1ConversationLevelSentimentSchema = Type.Object(
  {
    channelTag: Type.Optional(
      Type.Integer({ description: 'The channel of the audio that the data applies to.' }),
    ),
    sentimentData: Type.Optional(GoogleCloudContactcenterinsightsV1alpha1SentimentDataSchema),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1alpha1ConversationLevelSentiment',
    description: 'One channel of conversation-level sentiment data.',
  },
)

export type GoogleCloudContactcenterinsightsV1alpha1ConversationLevelSentiment = Static<
  typeof GoogleCloudContactcenterinsightsV1alpha1ConversationLevelSentimentSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1AnalysisResultCallAnalysisMetadataSchema =
  Type.Object(
    {
      annotations: Type.Optional(
        Type.Array(GoogleCloudContactcenterinsightsV1alpha1CallAnnotationSchema, {
          description: 'A list of call annotations that apply to this call.',
        }),
      ),
      entities: Type.Optional(
        Type.Record(Type.String(), GoogleCloudContactcenterinsightsV1alpha1EntitySchema, {
          description: 'All the entities in the call.',
        }),
      ),
      intents: Type.Optional(
        Type.Record(Type.String(), GoogleCloudContactcenterinsightsV1alpha1IntentSchema, {
          description: 'All the matched intents in the call.',
        }),
      ),
      issueModelResult: Type.Optional(
        GoogleCloudContactcenterinsightsV1alpha1IssueModelResultSchema,
      ),
      phraseMatchers: Type.Optional(
        Type.Record(Type.String(), GoogleCloudContactcenterinsightsV1alpha1PhraseMatchDataSchema, {
          description: 'All the matched phrase matchers in the call.',
        }),
      ),
      sentiments: Type.Optional(
        Type.Array(GoogleCloudContactcenterinsightsV1alpha1ConversationLevelSentimentSchema, {
          description: 'Overall conversation-level sentiment for each channel of the call.',
        }),
      ),
    },
    {
      ref: 'GoogleCloudContactcenterinsightsV1alpha1AnalysisResultCallAnalysisMetadata',
      description: 'Call-specific metadata created during analysis.',
    },
  )

export type GoogleCloudContactcenterinsightsV1alpha1AnalysisResultCallAnalysisMetadata = Static<
  typeof GoogleCloudContactcenterinsightsV1alpha1AnalysisResultCallAnalysisMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1AnalysisResultSchema = Type.Object(
  {
    callAnalysisMetadata: Type.Optional(
      GoogleCloudContactcenterinsightsV1alpha1AnalysisResultCallAnalysisMetadataSchema,
    ),
    endTime: Type.Optional(Type.String({ description: 'The time at which the analysis ended.' })),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1alpha1AnalysisResult',
    description: 'The result of an analysis.',
  },
)

export type GoogleCloudContactcenterinsightsV1alpha1AnalysisResult = Static<
  typeof GoogleCloudContactcenterinsightsV1alpha1AnalysisResultSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1AnnotatorSelectorSchema = Type.Object(
  {
    issueModels: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The issue model to run. If not provided, the most recently deployed topic model will be used. The provided issue model will only be used for inference if the issue model is deployed and if run_issue_model_annotator is set to true. If more than one issue model is provided, only the first provided issue model will be used for inference.',
      }),
    ),
    phraseMatchers: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of phrase matchers to run. If not provided, all active phrase matchers will be used. If inactive phrase matchers are provided, they will not be used. Phrase matchers will be run only if run_phrase_matcher_annotator is set to true. Format: projects/{project}/locations/{location}/phraseMatchers/{phrase_matcher}',
      }),
    ),
    runEntityAnnotator: Type.Optional(
      Type.Boolean({ description: 'Whether to run the entity annotator.' }),
    ),
    runIntentAnnotator: Type.Optional(
      Type.Boolean({ description: 'Whether to run the intent annotator.' }),
    ),
    runInterruptionAnnotator: Type.Optional(
      Type.Boolean({ description: 'Whether to run the interruption annotator.' }),
    ),
    runIssueModelAnnotator: Type.Optional(
      Type.Boolean({
        description:
          'Whether to run the issue model annotator. A model should have already been deployed for this to take effect.',
      }),
    ),
    runPhraseMatcherAnnotator: Type.Optional(
      Type.Boolean({ description: 'Whether to run the active phrase matcher annotator(s).' }),
    ),
    runSentimentAnnotator: Type.Optional(
      Type.Boolean({ description: 'Whether to run the sentiment annotator.' }),
    ),
    runSilenceAnnotator: Type.Optional(
      Type.Boolean({ description: 'Whether to run the silence annotator.' }),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1alpha1AnnotatorSelector',
    description: 'Selector of all available annotators and phrase matchers to run.',
  },
)

export type GoogleCloudContactcenterinsightsV1alpha1AnnotatorSelector = Static<
  typeof GoogleCloudContactcenterinsightsV1alpha1AnnotatorSelectorSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1AnalysisSchema = Type.Object(
  {
    analysisResult: Type.Optional(GoogleCloudContactcenterinsightsV1alpha1AnalysisResultSchema),
    annotatorSelector: Type.Optional(
      GoogleCloudContactcenterinsightsV1alpha1AnnotatorSelectorSchema,
    ),
    createTime: Type.Optional(
      Type.String({
        description:
          'Output only. The time at which the analysis was created, which occurs when the long-running operation completes.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Immutable. The resource name of the analysis. Format: projects/{project}/locations/{location}/conversations/{conversation}/analyses/{analysis}',
      }),
    ),
    requestTime: Type.Optional(
      Type.String({
        description: 'Output only. The time at which the analysis was requested.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1alpha1Analysis',
    description: 'The analysis resource.',
  },
)

export type GoogleCloudContactcenterinsightsV1alpha1Analysis = Static<
  typeof GoogleCloudContactcenterinsightsV1alpha1AnalysisSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1AnswerFeedbackSchema = Type.Object(
  {
    clicked: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether an answer or item was clicked by the human agent.',
      }),
    ),
    correctnessLevel: Type.Optional(
      Type.Union(
        [
          Type.Literal('CORRECTNESS_LEVEL_UNSPECIFIED'),
          Type.Literal('NOT_CORRECT'),
          Type.Literal('PARTIALLY_CORRECT'),
          Type.Literal('FULLY_CORRECT'),
        ],
        { description: 'The correctness level of an answer.' },
      ),
    ),
    displayed: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether an answer or item was displayed to the human agent in the agent desktop UI.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1alpha1AnswerFeedback',
    description: 'The feedback that the customer has about a certain answer in the conversation.',
  },
)

export type GoogleCloudContactcenterinsightsV1alpha1AnswerFeedback = Static<
  typeof GoogleCloudContactcenterinsightsV1alpha1AnswerFeedbackSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1ArticleSuggestionDataSchema = Type.Object(
  {
    confidenceScore: Type.Optional(
      Type.Number({
        description:
          "The system's confidence score that this article is a good match for this conversation, ranging from 0.0 (completely uncertain) to 1.0 (completely certain).",
      }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Map that contains metadata about the Article Suggestion and the document that it originates from.',
      }),
    ),
    queryRecord: Type.Optional(
      Type.String({
        description:
          'The name of the answer record. Format: projects/{project}/locations/{location}/answerRecords/{answer_record}',
      }),
    ),
    source: Type.Optional(
      Type.String({
        description:
          'The knowledge document that this answer was extracted from. Format: projects/{project}/knowledgeBases/{knowledge_base}/documents/{document}',
      }),
    ),
    title: Type.Optional(Type.String({ description: 'Article title.' })),
    uri: Type.Optional(Type.String({ description: 'Article URI.' })),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1alpha1ArticleSuggestionData',
    description: 'Agent Assist Article Suggestion data.',
  },
)

export type GoogleCloudContactcenterinsightsV1alpha1ArticleSuggestionData = Static<
  typeof GoogleCloudContactcenterinsightsV1alpha1ArticleSuggestionDataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1BulkAnalyzeConversationsRequestSchema =
  Type.Object(
    {
      analysisPercentage: Type.Optional(
        Type.Number({
          description:
            'Required. Percentage of selected conversation to analyze, between [0, 100].',
        }),
      ),
      annotatorSelector: Type.Optional(
        GoogleCloudContactcenterinsightsV1alpha1AnnotatorSelectorSchema,
      ),
      filter: Type.Optional(
        Type.String({
          description: 'Required. Filter used to select the subset of conversations to analyze.',
        }),
      ),
      parent: Type.Optional(
        Type.String({ description: 'Required. The parent resource to create analyses in.' }),
      ),
    },
    {
      ref: 'GoogleCloudContactcenterinsightsV1alpha1BulkAnalyzeConversationsRequest',
      description: 'The request to analyze conversations in bulk.',
    },
  )

export type GoogleCloudContactcenterinsightsV1alpha1BulkAnalyzeConversationsRequest = Static<
  typeof GoogleCloudContactcenterinsightsV1alpha1BulkAnalyzeConversationsRequestSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1BulkAnalyzeConversationsMetadataSchema =
  Type.Object(
    {
      completedAnalysesCount: Type.Optional(
        Type.Integer({
          description: 'The number of requested analyses that have completed successfully so far.',
        }),
      ),
      createTime: Type.Optional(
        Type.String({ description: 'The time the operation was created.' }),
      ),
      endTime: Type.Optional(
        Type.String({ description: 'The time the operation finished running.' }),
      ),
      failedAnalysesCount: Type.Optional(
        Type.Integer({ description: 'The number of requested analyses that have failed so far.' }),
      ),
      request: Type.Optional(
        GoogleCloudContactcenterinsightsV1alpha1BulkAnalyzeConversationsRequestSchema,
      ),
      totalRequestedAnalysesCount: Type.Optional(
        Type.Integer({
          description:
            'Total number of analyses requested. Computed by the number of conversations returned by `filter` multiplied by `analysis_percentage` in the request.',
        }),
      ),
    },
    {
      ref: 'GoogleCloudContactcenterinsightsV1alpha1BulkAnalyzeConversationsMetadata',
      description: 'The metadata for a bulk analyze conversations operation.',
    },
  )

export type GoogleCloudContactcenterinsightsV1alpha1BulkAnalyzeConversationsMetadata = Static<
  typeof GoogleCloudContactcenterinsightsV1alpha1BulkAnalyzeConversationsMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1BulkAnalyzeConversationsResponseSchema =
  Type.Object(
    {
      failedAnalysisCount: Type.Optional(
        Type.Integer({ description: 'Count of failed analyses.' }),
      ),
      successfulAnalysisCount: Type.Optional(
        Type.Integer({ description: 'Count of successful analyses.' }),
      ),
    },
    {
      ref: 'GoogleCloudContactcenterinsightsV1alpha1BulkAnalyzeConversationsResponse',
      description: 'The response for a bulk analyze conversations operation.',
    },
  )

export type GoogleCloudContactcenterinsightsV1alpha1BulkAnalyzeConversationsResponse = Static<
  typeof GoogleCloudContactcenterinsightsV1alpha1BulkAnalyzeConversationsResponseSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1ConversationCallMetadataSchema = Type.Object(
  {
    agentChannel: Type.Optional(
      Type.Integer({ description: 'The audio channel that contains the agent.' }),
    ),
    customerChannel: Type.Optional(
      Type.Integer({ description: 'The audio channel that contains the customer.' }),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1alpha1ConversationCallMetadata',
    description: 'Call-specific metadata.',
  },
)

export type GoogleCloudContactcenterinsightsV1alpha1ConversationCallMetadata = Static<
  typeof GoogleCloudContactcenterinsightsV1alpha1ConversationCallMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1DialogflowSourceSchema = Type.Object(
  {
    audioUri: Type.Optional(
      Type.String({
        description:
          'Cloud Storage URI that points to a file that contains the conversation audio.',
      }),
    ),
    dialogflowConversation: Type.Optional(
      Type.String({
        description:
          'Output only. The name of the Dialogflow conversation that this conversation resource is derived from. Format: projects/{project}/locations/{location}/conversations/{conversation}',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1alpha1DialogflowSource',
    description: 'A Dialogflow source of conversation data.',
  },
)

export type GoogleCloudContactcenterinsightsV1alpha1DialogflowSource = Static<
  typeof GoogleCloudContactcenterinsightsV1alpha1DialogflowSourceSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1GcsSourceSchema = Type.Object(
  {
    audioUri: Type.Optional(
      Type.String({
        description:
          'Cloud Storage URI that points to a file that contains the conversation audio.',
      }),
    ),
    transcriptUri: Type.Optional(
      Type.String({
        description:
          'Immutable. Cloud Storage URI that points to a file that contains the conversation transcript.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1alpha1GcsSource',
    description: 'A Cloud Storage source of conversation data.',
  },
)

export type GoogleCloudContactcenterinsightsV1alpha1GcsSource = Static<
  typeof GoogleCloudContactcenterinsightsV1alpha1GcsSourceSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1ConversationDataSourceSchema = Type.Object(
  {
    dialogflowSource: Type.Optional(GoogleCloudContactcenterinsightsV1alpha1DialogflowSourceSchema),
    gcsSource: Type.Optional(GoogleCloudContactcenterinsightsV1alpha1GcsSourceSchema),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1alpha1ConversationDataSource',
    description: 'The conversation source, which is a combination of transcript and audio.',
  },
)

export type GoogleCloudContactcenterinsightsV1alpha1ConversationDataSource = Static<
  typeof GoogleCloudContactcenterinsightsV1alpha1ConversationDataSourceSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1DialogflowIntentSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({ description: 'The human-readable name of the intent.' }),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1alpha1DialogflowIntent',
    description:
      'The data for a Dialogflow intent. Represents a detected intent in the conversation, e.g. MAKES_PROMISE.',
  },
)

export type GoogleCloudContactcenterinsightsV1alpha1DialogflowIntent = Static<
  typeof GoogleCloudContactcenterinsightsV1alpha1DialogflowIntentSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1DialogflowInteractionDataSchema = Type.Object(
  {
    confidence: Type.Optional(
      Type.Number({
        description:
          'The confidence of the match ranging from 0.0 (completely uncertain) to 1.0 (completely certain).',
      }),
    ),
    dialogflowIntentId: Type.Optional(
      Type.String({
        description:
          'The Dialogflow intent resource path. Format: projects/{project}/agent/{agent}/intents/{intent}',
      }),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1alpha1DialogflowInteractionData',
    description: 'Dialogflow interaction data.',
  },
)

export type GoogleCloudContactcenterinsightsV1alpha1DialogflowInteractionData = Static<
  typeof GoogleCloudContactcenterinsightsV1alpha1DialogflowInteractionDataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1FaqAnswerDataSchema = Type.Object(
  {
    answer: Type.Optional(
      Type.String({ description: 'The piece of text from the `source` knowledge base document.' }),
    ),
    confidenceScore: Type.Optional(
      Type.Number({
        description:
          "The system's confidence score that this answer is a good match for this conversation, ranging from 0.0 (completely uncertain) to 1.0 (completely certain).",
      }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Map that contains metadata about the FAQ answer and the document that it originates from.',
      }),
    ),
    queryRecord: Type.Optional(
      Type.String({
        description:
          'The name of the answer record. Format: projects/{project}/locations/{location}/answerRecords/{answer_record}',
      }),
    ),
    question: Type.Optional(Type.String({ description: 'The corresponding FAQ question.' })),
    source: Type.Optional(
      Type.String({
        description:
          'The knowledge document that this answer was extracted from. Format: projects/{project}/knowledgeBases/{knowledge_base}/documents/{document}.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1alpha1FaqAnswerData',
    description: 'Agent Assist frequently-asked-question answer data.',
  },
)

export type GoogleCloudContactcenterinsightsV1alpha1FaqAnswerData = Static<
  typeof GoogleCloudContactcenterinsightsV1alpha1FaqAnswerDataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1SmartComposeSuggestionDataSchema = Type.Object(
  {
    confidenceScore: Type.Optional(
      Type.Number({
        description:
          "The system's confidence score that this suggestion is a good match for this conversation, ranging from 0.0 (completely uncertain) to 1.0 (completely certain).",
      }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Map that contains metadata about the Smart Compose suggestion and the document from which it originates.',
      }),
    ),
    queryRecord: Type.Optional(
      Type.String({
        description:
          'The name of the answer record. Format: projects/{project}/locations/{location}/answerRecords/{answer_record}',
      }),
    ),
    suggestion: Type.Optional(Type.String({ description: 'The content of the suggestion.' })),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1alpha1SmartComposeSuggestionData',
    description: 'Agent Assist Smart Compose suggestion data.',
  },
)

export type GoogleCloudContactcenterinsightsV1alpha1SmartComposeSuggestionData = Static<
  typeof GoogleCloudContactcenterinsightsV1alpha1SmartComposeSuggestionDataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1SmartReplyDataSchema = Type.Object(
  {
    confidenceScore: Type.Optional(
      Type.Number({
        description:
          "The system's confidence score that this reply is a good match for this conversation, ranging from 0.0 (completely uncertain) to 1.0 (completely certain).",
      }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Map that contains metadata about the Smart Reply and the document from which it originates.',
      }),
    ),
    queryRecord: Type.Optional(
      Type.String({
        description:
          'The name of the answer record. Format: projects/{project}/locations/{location}/answerRecords/{answer_record}',
      }),
    ),
    reply: Type.Optional(Type.String({ description: 'The content of the reply.' })),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1alpha1SmartReplyData',
    description: 'Agent Assist Smart Reply data.',
  },
)

export type GoogleCloudContactcenterinsightsV1alpha1SmartReplyData = Static<
  typeof GoogleCloudContactcenterinsightsV1alpha1SmartReplyDataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1RuntimeAnnotationSchema = Type.Object(
  {
    annotationId: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the annotation. Format: projects/{project}/locations/{location}/conversationDatasets/{dataset}/conversationDataItems/{data_item}/conversationAnnotations/{annotation}',
      }),
    ),
    answerFeedback: Type.Optional(GoogleCloudContactcenterinsightsV1alpha1AnswerFeedbackSchema),
    articleSuggestion: Type.Optional(
      GoogleCloudContactcenterinsightsV1alpha1ArticleSuggestionDataSchema,
    ),
    createTime: Type.Optional(
      Type.String({ description: 'The time at which this annotation was created.' }),
    ),
    dialogflowInteraction: Type.Optional(
      GoogleCloudContactcenterinsightsV1alpha1DialogflowInteractionDataSchema,
    ),
    endBoundary: Type.Optional(GoogleCloudContactcenterinsightsV1alpha1AnnotationBoundarySchema),
    faqAnswer: Type.Optional(GoogleCloudContactcenterinsightsV1alpha1FaqAnswerDataSchema),
    smartComposeSuggestion: Type.Optional(
      GoogleCloudContactcenterinsightsV1alpha1SmartComposeSuggestionDataSchema,
    ),
    smartReply: Type.Optional(GoogleCloudContactcenterinsightsV1alpha1SmartReplyDataSchema),
    startBoundary: Type.Optional(GoogleCloudContactcenterinsightsV1alpha1AnnotationBoundarySchema),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1alpha1RuntimeAnnotation',
    description: 'An annotation that was generated during the customer and agent interaction.',
  },
)

export type GoogleCloudContactcenterinsightsV1alpha1RuntimeAnnotation = Static<
  typeof GoogleCloudContactcenterinsightsV1alpha1RuntimeAnnotationSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegmentDialogflowSegmentMetadataSchema =
  Type.Object(
    {
      smartReplyAllowlistCovered: Type.Optional(
        Type.Boolean({
          description:
            'Whether the transcript segment was covered under the configured smart reply allowlist in Agent Assist.',
        }),
      ),
    },
    {
      ref: 'GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegmentDialogflowSegmentMetadata',
      description: 'Metadata from Dialogflow relating to the current transcript segment.',
    },
  )

export type GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegmentDialogflowSegmentMetadata =
  Static<
    typeof GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegmentDialogflowSegmentMetadataSchema
  >

export const GoogleCloudContactcenterinsightsV1alpha1ConversationParticipantSchema = Type.Object(
  {
    dialogflowParticipant: Type.Optional(
      Type.String({
        description:
          'Deprecated. Use `dialogflow_participant_name` instead. The name of the Dialogflow participant. Format: projects/{project}/locations/{location}/conversations/{conversation}/participants/{participant}',
      }),
    ),
    dialogflowParticipantName: Type.Optional(
      Type.String({
        description:
          'The name of the participant provided by Dialogflow. Format: projects/{project}/locations/{location}/conversations/{conversation}/participants/{participant}',
      }),
    ),
    obfuscatedExternalUserId: Type.Optional(
      Type.String({ description: 'Obfuscated user ID from Dialogflow.' }),
    ),
    role: Type.Optional(
      Type.Union(
        [
          Type.Literal('ROLE_UNSPECIFIED'),
          Type.Literal('HUMAN_AGENT'),
          Type.Literal('AUTOMATED_AGENT'),
          Type.Literal('END_USER'),
          Type.Literal('ANY_AGENT'),
        ],
        { description: 'The role of the participant.' },
      ),
    ),
    userId: Type.Optional(
      Type.String({ description: 'A user-specified ID representing the participant.' }),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1alpha1ConversationParticipant',
    description: 'The call participant speaking for a given utterance.',
  },
)

export type GoogleCloudContactcenterinsightsV1alpha1ConversationParticipant = Static<
  typeof GoogleCloudContactcenterinsightsV1alpha1ConversationParticipantSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegmentWordInfoSchema =
  Type.Object(
    {
      confidence: Type.Optional(
        Type.Number({
          description:
            'A confidence estimate between 0.0 and 1.0 of the fidelity of this word. A default value of 0.0 indicates that the value is unset.',
        }),
      ),
      endOffset: Type.Optional(
        Type.String({
          description:
            'Time offset of the end of this word relative to the beginning of the total conversation.',
        }),
      ),
      startOffset: Type.Optional(
        Type.String({
          description:
            'Time offset of the start of this word relative to the beginning of the total conversation.',
        }),
      ),
      word: Type.Optional(
        Type.String({
          description: 'The word itself. Includes punctuation marks that surround the word.',
        }),
      ),
    },
    {
      ref: 'GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegmentWordInfo',
      description: 'Word-level info for words in a transcript.',
    },
  )

export type GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegmentWordInfo =
  Static<
    typeof GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegmentWordInfoSchema
  >

export const GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegmentSchema =
  Type.Object(
    {
      channelTag: Type.Optional(
        Type.Integer({
          description:
            "For conversations derived from multi-channel audio, this is the channel number corresponding to the audio from that channel. For audioChannelCount = N, its output values can range from '1' to 'N'. A channel tag of 0 indicates that the audio is mono.",
        }),
      ),
      confidence: Type.Optional(
        Type.Number({
          description:
            'A confidence estimate between 0.0 and 1.0 of the fidelity of this segment. A default value of 0.0 indicates that the value is unset.',
        }),
      ),
      dialogflowSegmentMetadata: Type.Optional(
        GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegmentDialogflowSegmentMetadataSchema,
      ),
      languageCode: Type.Optional(
        Type.String({
          description:
            'The language code of this segment as a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag. Example: "en-US".',
        }),
      ),
      messageTime: Type.Optional(
        Type.String({ description: 'The time that the message occurred, if provided.' }),
      ),
      segmentParticipant: Type.Optional(
        GoogleCloudContactcenterinsightsV1alpha1ConversationParticipantSchema,
      ),
      sentiment: Type.Optional(GoogleCloudContactcenterinsightsV1alpha1SentimentDataSchema),
      text: Type.Optional(Type.String({ description: 'The text of this segment.' })),
      words: Type.Optional(
        Type.Array(
          GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegmentWordInfoSchema,
          { description: 'A list of the word-specific information for each word in the segment.' },
        ),
      ),
    },
    {
      ref: 'GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegment',
      description: 'A segment of a full transcript.',
    },
  )

export type GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegment =
  Static<
    typeof GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegmentSchema
  >

export const GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptSchema = Type.Object(
  {
    transcriptSegments: Type.Optional(
      Type.Array(
        GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegmentSchema,
        { description: 'A list of sequential transcript segments that comprise the conversation.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1alpha1ConversationTranscript',
    description: 'A message representing the transcript of a conversation.',
  },
)

export type GoogleCloudContactcenterinsightsV1alpha1ConversationTranscript = Static<
  typeof GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1ConversationSchema = Type.Object(
  {
    agentId: Type.Optional(
      Type.String({
        description:
          'An opaque, user-specified string representing the human agent who handled the conversation.',
      }),
    ),
    callMetadata: Type.Optional(
      GoogleCloudContactcenterinsightsV1alpha1ConversationCallMetadataSchema,
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time at which the conversation was created.',
        readOnly: true,
      }),
    ),
    dataSource: Type.Optional(GoogleCloudContactcenterinsightsV1alpha1ConversationDataSourceSchema),
    dialogflowIntents: Type.Optional(
      Type.Record(Type.String(), GoogleCloudContactcenterinsightsV1alpha1DialogflowIntentSchema, {
        description:
          'Output only. All the matched Dialogflow intents in the call. The key corresponds to a Dialogflow intent, format: projects/{project}/agent/{agent}/intents/{intent}',
        readOnly: true,
      }),
    ),
    duration: Type.Optional(
      Type.String({
        description: 'Output only. The duration of the conversation.',
        readOnly: true,
      }),
    ),
    expireTime: Type.Optional(
      Type.String({
        description:
          'The time at which this conversation should expire. After this time, the conversation data and any associated analyses will be deleted.',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'A map for the user to specify any custom fields. A maximum of 20 labels per conversation is allowed, with a maximum of 256 characters per entry.',
      }),
    ),
    languageCode: Type.Optional(
      Type.String({ description: 'A user-specified language code for the conversation.' }),
    ),
    latestAnalysis: Type.Optional(GoogleCloudContactcenterinsightsV1alpha1AnalysisSchema),
    medium: Type.Optional(
      Type.Union(
        [Type.Literal('MEDIUM_UNSPECIFIED'), Type.Literal('PHONE_CALL'), Type.Literal('CHAT')],
        {
          description:
            'Immutable. The conversation medium, if unspecified will default to PHONE_CALL.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Immutable. The resource name of the conversation. Format: projects/{project}/locations/{location}/conversations/{conversation}',
      }),
    ),
    obfuscatedUserId: Type.Optional(
      Type.String({ description: 'Obfuscated user ID which the customer sent to us.' }),
    ),
    runtimeAnnotations: Type.Optional(
      Type.Array(GoogleCloudContactcenterinsightsV1alpha1RuntimeAnnotationSchema, {
        description:
          'Output only. The annotations that were generated during the customer and agent interaction.',
        readOnly: true,
      }),
    ),
    startTime: Type.Optional(
      Type.String({ description: 'The time at which the conversation started.' }),
    ),
    transcript: Type.Optional(GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptSchema),
    ttl: Type.Optional(
      Type.String({
        description:
          'Input only. The TTL for this resource. If specified, then this TTL will be used to calculate the expire time.',
      }),
    ),
    turnCount: Type.Optional(
      Type.Integer({
        description: 'Output only. The number of turns in the conversation.',
        readOnly: true,
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The most recent time at which the conversation was updated.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1alpha1Conversation',
    description: 'The conversation resource.',
  },
)

export type GoogleCloudContactcenterinsightsV1alpha1Conversation = Static<
  typeof GoogleCloudContactcenterinsightsV1alpha1ConversationSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1CreateAnalysisOperationMetadataSchema =
  Type.Object(
    {
      annotatorSelector: Type.Optional(
        GoogleCloudContactcenterinsightsV1alpha1AnnotatorSelectorSchema,
      ),
      conversation: Type.Optional(
        Type.String({
          description: 'Output only. The Conversation that this Analysis Operation belongs to.',
          readOnly: true,
        }),
      ),
      createTime: Type.Optional(
        Type.String({
          description: 'Output only. The time the operation was created.',
          readOnly: true,
        }),
      ),
      endTime: Type.Optional(
        Type.String({
          description: 'Output only. The time the operation finished running.',
          readOnly: true,
        }),
      ),
    },
    {
      ref: 'GoogleCloudContactcenterinsightsV1alpha1CreateAnalysisOperationMetadata',
      description: 'Metadata for a create analysis operation.',
    },
  )

export type GoogleCloudContactcenterinsightsV1alpha1CreateAnalysisOperationMetadata = Static<
  typeof GoogleCloudContactcenterinsightsV1alpha1CreateAnalysisOperationMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1IssueModelInputDataConfigSchema = Type.Object(
  {
    filter: Type.Optional(
      Type.String({
        description:
          'A filter to reduce the conversations used for training the model to a specific subset.',
      }),
    ),
    medium: Type.Optional(
      Type.Union(
        [Type.Literal('MEDIUM_UNSPECIFIED'), Type.Literal('PHONE_CALL'), Type.Literal('CHAT')],
        {
          description:
            'Medium of conversations used in training data. This field is being deprecated. To specify the medium to be used in training a new issue model, set the `medium` field on `filter`.',
        },
      ),
    ),
    trainingConversationsCount: Type.Optional(
      Type.String({
        description: 'Output only. Number of conversations used in training. Output only.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1alpha1IssueModelInputDataConfig',
    description: 'Configs for the input data used to create the issue model.',
  },
)

export type GoogleCloudContactcenterinsightsV1alpha1IssueModelInputDataConfig = Static<
  typeof GoogleCloudContactcenterinsightsV1alpha1IssueModelInputDataConfigSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1IssueModelLabelStatsIssueStatsSchema =
  Type.Object(
    {
      displayName: Type.Optional(Type.String({ description: 'Display name of the issue.' })),
      issue: Type.Optional(
        Type.String({
          description:
            'Issue resource. Format: projects/{project}/locations/{location}/issueModels/{issue_model}/issues/{issue}',
        }),
      ),
      labeledConversationsCount: Type.Optional(
        Type.String({
          description: 'Number of conversations attached to the issue at this point in time.',
        }),
      ),
    },
    {
      ref: 'GoogleCloudContactcenterinsightsV1alpha1IssueModelLabelStatsIssueStats',
      description: 'Aggregated statistics about an issue.',
    },
  )

export type GoogleCloudContactcenterinsightsV1alpha1IssueModelLabelStatsIssueStats = Static<
  typeof GoogleCloudContactcenterinsightsV1alpha1IssueModelLabelStatsIssueStatsSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1IssueModelLabelStatsSchema = Type.Object(
  {
    analyzedConversationsCount: Type.Optional(
      Type.String({
        description: 'Number of conversations the issue model has analyzed at this point in time.',
      }),
    ),
    issueStats: Type.Optional(
      Type.Record(
        Type.String(),
        GoogleCloudContactcenterinsightsV1alpha1IssueModelLabelStatsIssueStatsSchema,
        { description: "Statistics on each issue. Key is the issue's resource name." },
      ),
    ),
    unclassifiedConversationsCount: Type.Optional(
      Type.String({
        description:
          'Number of analyzed conversations for which no issue was applicable at this point in time.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1alpha1IssueModelLabelStats',
    description: 'Aggregated statistics about an issue model.',
  },
)

export type GoogleCloudContactcenterinsightsV1alpha1IssueModelLabelStats = Static<
  typeof GoogleCloudContactcenterinsightsV1alpha1IssueModelLabelStatsSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1IssueModelSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time at which this issue model was created.',
        readOnly: true,
      }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'The representative name for the issue model.' }),
    ),
    inputDataConfig: Type.Optional(
      GoogleCloudContactcenterinsightsV1alpha1IssueModelInputDataConfigSchema,
    ),
    issueCount: Type.Optional(
      Type.String({
        description: 'Output only. Number of issues in this issue model.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Immutable. The resource name of the issue model. Format: projects/{project}/locations/{location}/issueModels/{issue_model}',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('UNDEPLOYED'),
          Type.Literal('DEPLOYING'),
          Type.Literal('DEPLOYED'),
          Type.Literal('UNDEPLOYING'),
          Type.Literal('DELETING'),
        ],
        { description: 'Output only. State of the model.', readOnly: true },
      ),
    ),
    trainingStats: Type.Optional(
      GoogleCloudContactcenterinsightsV1alpha1IssueModelLabelStatsSchema,
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The most recent time at which the issue model was updated.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1alpha1IssueModel',
    description: 'The issue model resource.',
  },
)

export type GoogleCloudContactcenterinsightsV1alpha1IssueModel = Static<
  typeof GoogleCloudContactcenterinsightsV1alpha1IssueModelSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1CreateIssueModelRequestSchema = Type.Object(
  {
    issueModel: Type.Optional(GoogleCloudContactcenterinsightsV1alpha1IssueModelSchema),
    parent: Type.Optional(
      Type.String({ description: 'Required. The parent resource of the issue model.' }),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1alpha1CreateIssueModelRequest',
    description: 'The request to create an issue model.',
  },
)

export type GoogleCloudContactcenterinsightsV1alpha1CreateIssueModelRequest = Static<
  typeof GoogleCloudContactcenterinsightsV1alpha1CreateIssueModelRequestSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1CreateIssueModelMetadataSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the operation was created.',
        readOnly: true,
      }),
    ),
    endTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
    request: Type.Optional(GoogleCloudContactcenterinsightsV1alpha1CreateIssueModelRequestSchema),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1alpha1CreateIssueModelMetadata',
    description: 'Metadata for creating an issue model.',
  },
)

export type GoogleCloudContactcenterinsightsV1alpha1CreateIssueModelMetadata = Static<
  typeof GoogleCloudContactcenterinsightsV1alpha1CreateIssueModelMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1DeleteIssueModelRequestSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'Required. The name of the issue model to delete.' }),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1alpha1DeleteIssueModelRequest',
    description: 'The request to delete an issue model.',
  },
)

export type GoogleCloudContactcenterinsightsV1alpha1DeleteIssueModelRequest = Static<
  typeof GoogleCloudContactcenterinsightsV1alpha1DeleteIssueModelRequestSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1DeleteIssueModelMetadataSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the operation was created.',
        readOnly: true,
      }),
    ),
    endTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
    request: Type.Optional(GoogleCloudContactcenterinsightsV1alpha1DeleteIssueModelRequestSchema),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1alpha1DeleteIssueModelMetadata',
    description: 'Metadata for deleting an issue model.',
  },
)

export type GoogleCloudContactcenterinsightsV1alpha1DeleteIssueModelMetadata = Static<
  typeof GoogleCloudContactcenterinsightsV1alpha1DeleteIssueModelMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1DeployIssueModelRequestSchema = Type.Object(
  { name: Type.Optional(Type.String({ description: 'Required. The issue model to deploy.' })) },
  {
    ref: 'GoogleCloudContactcenterinsightsV1alpha1DeployIssueModelRequest',
    description: 'The request to deploy an issue model.',
  },
)

export type GoogleCloudContactcenterinsightsV1alpha1DeployIssueModelRequest = Static<
  typeof GoogleCloudContactcenterinsightsV1alpha1DeployIssueModelRequestSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1DeployIssueModelMetadataSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the operation was created.',
        readOnly: true,
      }),
    ),
    endTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
    request: Type.Optional(GoogleCloudContactcenterinsightsV1alpha1DeployIssueModelRequestSchema),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1alpha1DeployIssueModelMetadata',
    description: 'Metadata for deploying an issue model.',
  },
)

export type GoogleCloudContactcenterinsightsV1alpha1DeployIssueModelMetadata = Static<
  typeof GoogleCloudContactcenterinsightsV1alpha1DeployIssueModelMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1DeployIssueModelResponseSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudContactcenterinsightsV1alpha1DeployIssueModelResponse',
    description: 'The response to deploy an issue model.',
  },
)

export type GoogleCloudContactcenterinsightsV1alpha1DeployIssueModelResponse = Static<
  typeof GoogleCloudContactcenterinsightsV1alpha1DeployIssueModelResponseSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataRequestBigQueryDestinationSchema =
  Type.Object(
    {
      dataset: Type.Optional(
        Type.String({
          description:
            'Required. The name of the BigQuery dataset that the snapshot result should be exported to. If this dataset does not exist, the export call returns an INVALID_ARGUMENT error.',
        }),
      ),
      projectId: Type.Optional(
        Type.String({
          description:
            'A project ID or number. If specified, then export will attempt to write data to this project instead of the resource project. Otherwise, the resource project will be used.',
        }),
      ),
      table: Type.Optional(
        Type.String({
          description:
            'The BigQuery table name to which the insights data should be written. If this table does not exist, the export call returns an INVALID_ARGUMENT error.',
        }),
      ),
    },
    {
      ref: 'GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataRequestBigQueryDestination',
      description: 'A BigQuery Table Reference.',
    },
  )

export type GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataRequestBigQueryDestination =
  Static<
    typeof GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataRequestBigQueryDestinationSchema
  >

export const GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataRequestSchema = Type.Object(
  {
    bigQueryDestination: Type.Optional(
      GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataRequestBigQueryDestinationSchema,
    ),
    filter: Type.Optional(
      Type.String({
        description:
          'A filter to reduce results to a specific subset. Useful for exporting conversations with specific properties.',
      }),
    ),
    kmsKey: Type.Optional(
      Type.String({
        description:
          'A fully qualified KMS key name for BigQuery tables protected by CMEK. Format: projects/{project}/locations/{location}/keyRings/{keyring}/cryptoKeys/{key}/cryptoKeyVersions/{version}',
      }),
    ),
    parent: Type.Optional(
      Type.String({ description: 'Required. The parent resource to export data from.' }),
    ),
    writeDisposition: Type.Optional(
      Type.Union(
        [
          Type.Literal('WRITE_DISPOSITION_UNSPECIFIED'),
          Type.Literal('WRITE_TRUNCATE'),
          Type.Literal('WRITE_APPEND'),
        ],
        { description: 'Options for what to do if the destination table already exists.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataRequest',
    description: 'The request to export insights.',
  },
)

export type GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataRequest = Static<
  typeof GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataRequestSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataMetadataSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the operation was created.',
        readOnly: true,
      }),
    ),
    endTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
    partialErrors: Type.Optional(
      Type.Array(GoogleRpcStatusSchema, {
        description:
          'Partial errors during export operation that might cause the operation output to be incomplete.',
      }),
    ),
    request: Type.Optional(GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataRequestSchema),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataMetadata',
    description: 'Metadata for an export insights operation.',
  },
)

export type GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataMetadata = Static<
  typeof GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataResponseSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataResponse',
    description: 'Response for an export insights operation.',
  },
)

export type GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataResponse = Static<
  typeof GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataResponseSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1IngestConversationsMetadataIngestConversationsStatsSchema =
  Type.Object(
    {
      duplicatesSkippedCount: Type.Optional(
        Type.Integer({
          description:
            'Output only. The number of objects skipped because another conversation with the same transcript uri had already been ingested.',
          readOnly: true,
        }),
      ),
      failedIngestCount: Type.Optional(
        Type.Integer({
          description:
            'Output only. The number of objects which were unable to be ingested due to errors. The errors are populated in the partial_errors field.',
          readOnly: true,
        }),
      ),
      processedObjectCount: Type.Optional(
        Type.Integer({
          description: 'Output only. The number of objects processed during the ingest operation.',
          readOnly: true,
        }),
      ),
      successfulIngestCount: Type.Optional(
        Type.Integer({
          description:
            'Output only. The number of new conversations added during this ingest operation.',
          readOnly: true,
        }),
      ),
    },
    {
      ref: 'GoogleCloudContactcenterinsightsV1alpha1IngestConversationsMetadataIngestConversationsStats',
      description: 'Statistics for IngestConversations operation.',
    },
  )

export type GoogleCloudContactcenterinsightsV1alpha1IngestConversationsMetadataIngestConversationsStats =
  Static<
    typeof GoogleCloudContactcenterinsightsV1alpha1IngestConversationsMetadataIngestConversationsStatsSchema
  >

export const GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestConversationConfigSchema =
  Type.Object(
    {
      agentId: Type.Optional(
        Type.String({
          description:
            'An opaque, user-specified string representing the human agent who handled the conversations.',
        }),
      ),
    },
    {
      ref: 'GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestConversationConfig',
      description: 'Configuration that applies to all conversations.',
    },
  )

export type GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestConversationConfig =
  Static<
    typeof GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestConversationConfigSchema
  >

export const GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestGcsSourceSchema =
  Type.Object(
    {
      bucketUri: Type.Optional(
        Type.String({
          description: 'Required. The Cloud Storage bucket containing source objects.',
        }),
      ),
    },
    {
      ref: 'GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestGcsSource',
      description: 'Configuration for Cloud Storage bucket sources.',
    },
  )

export type GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestGcsSource = Static<
  typeof GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestGcsSourceSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestTranscriptObjectConfigSchema =
  Type.Object(
    {
      medium: Type.Optional(
        Type.Union(
          [Type.Literal('MEDIUM_UNSPECIFIED'), Type.Literal('PHONE_CALL'), Type.Literal('CHAT')],
          { description: 'Required. The medium transcript objects represent.' },
        ),
      ),
    },
    {
      ref: 'GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestTranscriptObjectConfig',
      description: 'Configuration for processing transcript objects.',
    },
  )

export type GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestTranscriptObjectConfig =
  Static<
    typeof GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestTranscriptObjectConfigSchema
  >

export const GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestSchema = Type.Object(
  {
    conversationConfig: Type.Optional(
      GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestConversationConfigSchema,
    ),
    gcsSource: Type.Optional(
      GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestGcsSourceSchema,
    ),
    parent: Type.Optional(
      Type.String({ description: 'Required. The parent resource for new conversations.' }),
    ),
    transcriptObjectConfig: Type.Optional(
      GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestTranscriptObjectConfigSchema,
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequest',
    description: 'The request to ingest conversations.',
  },
)

export type GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequest = Static<
  typeof GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1IngestConversationsMetadataSchema =
  Type.Object(
    {
      createTime: Type.Optional(
        Type.String({
          description: 'Output only. The time the operation was created.',
          readOnly: true,
        }),
      ),
      endTime: Type.Optional(
        Type.String({
          description: 'Output only. The time the operation finished running.',
          readOnly: true,
        }),
      ),
      ingestConversationsStats: Type.Optional(
        GoogleCloudContactcenterinsightsV1alpha1IngestConversationsMetadataIngestConversationsStatsSchema,
      ),
      partialErrors: Type.Optional(
        Type.Array(GoogleRpcStatusSchema, {
          description:
            'Output only. Partial errors during ingest operation that might cause the operation output to be incomplete.',
          readOnly: true,
        }),
      ),
      request: Type.Optional(
        GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestSchema,
      ),
    },
    {
      ref: 'GoogleCloudContactcenterinsightsV1alpha1IngestConversationsMetadata',
      description: 'The metadata for an IngestConversations operation.',
    },
  )

export type GoogleCloudContactcenterinsightsV1alpha1IngestConversationsMetadata = Static<
  typeof GoogleCloudContactcenterinsightsV1alpha1IngestConversationsMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1IngestConversationsResponseSchema =
  Type.Object(
    {},
    {
      ref: 'GoogleCloudContactcenterinsightsV1alpha1IngestConversationsResponse',
      description: 'The response to an IngestConversations operation.',
    },
  )

export type GoogleCloudContactcenterinsightsV1alpha1IngestConversationsResponse = Static<
  typeof GoogleCloudContactcenterinsightsV1alpha1IngestConversationsResponseSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1RedactionConfigSchema = Type.Object(
  {
    deidentifyTemplate: Type.Optional(
      Type.String({
        description:
          'The fully-qualified DLP deidentify template resource name. Format: `projects/{project}/deidentifyTemplates/{template}`',
      }),
    ),
    inspectTemplate: Type.Optional(
      Type.String({
        description:
          'The fully-qualified DLP inspect template resource name. Format: `projects/{project}/inspectTemplates/{template}`',
      }),
    ),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1alpha1RedactionConfig',
    description: 'DLP resources used for redaction while ingesting conversations.',
  },
)

export type GoogleCloudContactcenterinsightsV1alpha1RedactionConfig = Static<
  typeof GoogleCloudContactcenterinsightsV1alpha1RedactionConfigSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1UndeployIssueModelRequestSchema = Type.Object(
  { name: Type.Optional(Type.String({ description: 'Required. The issue model to undeploy.' })) },
  {
    ref: 'GoogleCloudContactcenterinsightsV1alpha1UndeployIssueModelRequest',
    description: 'The request to undeploy an issue model.',
  },
)

export type GoogleCloudContactcenterinsightsV1alpha1UndeployIssueModelRequest = Static<
  typeof GoogleCloudContactcenterinsightsV1alpha1UndeployIssueModelRequestSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1UndeployIssueModelMetadataSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the operation was created.',
        readOnly: true,
      }),
    ),
    endTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
    request: Type.Optional(GoogleCloudContactcenterinsightsV1alpha1UndeployIssueModelRequestSchema),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1alpha1UndeployIssueModelMetadata',
    description: 'Metadata for undeploying an issue model.',
  },
)

export type GoogleCloudContactcenterinsightsV1alpha1UndeployIssueModelMetadata = Static<
  typeof GoogleCloudContactcenterinsightsV1alpha1UndeployIssueModelMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1UndeployIssueModelResponseSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudContactcenterinsightsV1alpha1UndeployIssueModelResponse',
    description: 'The response to undeploy an issue model.',
  },
)

export type GoogleCloudContactcenterinsightsV1alpha1UndeployIssueModelResponse = Static<
  typeof GoogleCloudContactcenterinsightsV1alpha1UndeployIssueModelResponseSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1UploadConversationRequestSchema = Type.Object(
  {
    conversation: Type.Optional(GoogleCloudContactcenterinsightsV1alpha1ConversationSchema),
    conversationId: Type.Optional(
      Type.String({
        description:
          "Optional. A unique ID for the new conversation. This ID will become the final component of the conversation's resource name. If no ID is specified, a server-generated ID will be used. This value should be 4-64 characters and must match the regular expression `^[a-z0-9-]{4,64}$`. Valid characters are `a-z-`",
      }),
    ),
    parent: Type.Optional(
      Type.String({ description: 'Required. The parent resource of the conversation.' }),
    ),
    redactionConfig: Type.Optional(GoogleCloudContactcenterinsightsV1alpha1RedactionConfigSchema),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1alpha1UploadConversationRequest',
    description: 'Request to upload a conversation.',
  },
)

export type GoogleCloudContactcenterinsightsV1alpha1UploadConversationRequest = Static<
  typeof GoogleCloudContactcenterinsightsV1alpha1UploadConversationRequestSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1UploadConversationMetadataSchema = Type.Object(
  {
    analysisOperation: Type.Optional(
      Type.String({
        description:
          'Output only. The operation name for a successfully created analysis operation, if any.',
        readOnly: true,
      }),
    ),
    appliedRedactionConfig: Type.Optional(
      GoogleCloudContactcenterinsightsV1alpha1RedactionConfigSchema,
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the operation was created.',
        readOnly: true,
      }),
    ),
    endTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
    request: Type.Optional(GoogleCloudContactcenterinsightsV1alpha1UploadConversationRequestSchema),
  },
  {
    ref: 'GoogleCloudContactcenterinsightsV1alpha1UploadConversationMetadata',
    description: 'The metadata for an UploadConversation operation.',
  },
)

export type GoogleCloudContactcenterinsightsV1alpha1UploadConversationMetadata = Static<
  typeof GoogleCloudContactcenterinsightsV1alpha1UploadConversationMetadataSchema
>

export const GoogleLongrunningOperationSchema = Type.Object(
  {
    done: Type.Optional(
      Type.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: Type.Optional(GoogleRpcStatusSchema),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        },
      ),
    ),
  },
  {
    ref: 'GoogleLongrunningOperation',
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export type GoogleLongrunningOperation = Static<typeof GoogleLongrunningOperationSchema>

export const GoogleLongrunningListOperationsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'The standard List next-page token.' }),
    ),
    operations: Type.Optional(
      Type.Array(GoogleLongrunningOperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  {
    ref: 'GoogleLongrunningListOperationsResponse',
    description: 'The response message for Operations.ListOperations.',
  },
)

export type GoogleLongrunningListOperationsResponse = Static<
  typeof GoogleLongrunningListOperationsResponseSchema
>

export const GoogleProtobufEmptySchema = Type.Object(
  {},
  {
    ref: 'GoogleProtobufEmpty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type GoogleProtobufEmpty = Static<typeof GoogleProtobufEmptySchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
