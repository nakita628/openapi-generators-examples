import { t } from 'elysia'

export const GoogleCloudContactcenterinsightsV1AnnotationBoundarySchema = t.Object(
  {
    transcriptIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The index in the sequence of transcribed pieces of the conversation where the boundary is located. This index starts at zero.',
      }),
    ),
    wordIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The word index of this boundary with respect to the first word in the transcript piece. This index starts at zero.',
      }),
    ),
  },
  { description: 'A point in a conversation that marks the start or the end of an annotation.' },
)

export const GoogleCloudContactcenterinsightsV1SentimentDataSchema = t.Object(
  {
    magnitude: t.Optional(
      t.Number({
        format: 'float',
        description:
          'A non-negative number from 0 to infinity which represents the abolute magnitude of sentiment regardless of score.',
      }),
    ),
    score: t.Optional(
      t.Number({
        format: 'float',
        description: 'The sentiment score between -1.0 (negative) and 1.0 (positive).',
      }),
    ),
  },
  { description: 'The data for a sentiment annotation.' },
)

export const GoogleCloudContactcenterinsightsV1EntityMentionDataSchema = t.Object(
  {
    entityUniqueId: t.Optional(
      t.String({
        description:
          'The key of this entity in conversation entities. Can be used to retrieve the exact `Entity` this mention is attached to.',
      }),
    ),
    sentiment: t.Optional(GoogleCloudContactcenterinsightsV1SentimentDataSchema),
    type: t.Optional(
      t.UnionEnum(['MENTION_TYPE_UNSPECIFIED', 'PROPER', 'COMMON'], {
        description: 'The type of the entity mention.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'The data for an entity mention annotation. This represents a mention of an `Entity` in the conversation.',
  },
)

export const GoogleCloudContactcenterinsightsV1HoldDataSchema = t.Object(
  {},
  { description: 'The data for a hold annotation.' },
)

export const GoogleCloudContactcenterinsightsV1IntentMatchDataSchema = t.Object(
  {
    intentUniqueId: t.Optional(
      t.String({
        description:
          'The id of the matched intent. Can be used to retrieve the corresponding intent information.',
      }),
    ),
  },
  {
    description:
      'The data for an intent match. Represents an intent match for a text segment in the conversation. A text segment can be part of a sentence, a complete sentence, or an utterance with multiple sentences.',
  },
)

export const GoogleCloudContactcenterinsightsV1InterruptionDataSchema = t.Object(
  {},
  { description: 'The data for an interruption annotation.' },
)

export const GoogleCloudContactcenterinsightsV1IssueAssignmentSchema = t.Object(
  {
    displayName: t.Optional(
      t.String({
        description:
          'Immutable. Display name of the assigned issue. This field is set at time of analyis and immutable since then.',
      }),
    ),
    issue: t.Optional(t.String({ description: 'Resource name of the assigned issue.' })),
    score: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Score indicating the likelihood of the issue assignment. currently bounded on [0,1].',
      }),
    ),
  },
  { description: 'Information about the issue.' },
)

export const GoogleCloudContactcenterinsightsV1IssueMatchDataSchema = t.Object(
  { issueAssignment: t.Optional(GoogleCloudContactcenterinsightsV1IssueAssignmentSchema) },
  { description: 'The data for an issue match annotation.' },
)

export const GoogleCloudContactcenterinsightsV1PhraseMatchDataSchema = t.Object(
  {
    displayName: t.Optional(
      t.String({ description: 'The human-readable name of the phrase matcher.' }),
    ),
    phraseMatcher: t.Optional(
      t.String({ description: 'The unique identifier (the resource name) of the phrase matcher.' }),
    ),
  },
  {
    description:
      'The data for a matched phrase matcher. Represents information identifying a phrase matcher for a given match.',
  },
)

export const GoogleCloudContactcenterinsightsV1SilenceDataSchema = t.Object(
  {},
  { description: 'The data for a silence annotation.' },
)

export const GoogleCloudContactcenterinsightsV1CallAnnotationSchema = t.Object(
  {
    annotationEndBoundary: t.Optional(GoogleCloudContactcenterinsightsV1AnnotationBoundarySchema),
    annotationStartBoundary: t.Optional(GoogleCloudContactcenterinsightsV1AnnotationBoundarySchema),
    channelTag: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The channel of the audio where the annotation occurs. For single-channel audio, this field is not populated.',
      }),
    ),
    entityMentionData: t.Optional(GoogleCloudContactcenterinsightsV1EntityMentionDataSchema),
    holdData: t.Optional(GoogleCloudContactcenterinsightsV1HoldDataSchema),
    intentMatchData: t.Optional(GoogleCloudContactcenterinsightsV1IntentMatchDataSchema),
    interruptionData: t.Optional(GoogleCloudContactcenterinsightsV1InterruptionDataSchema),
    issueMatchData: t.Optional(GoogleCloudContactcenterinsightsV1IssueMatchDataSchema),
    phraseMatchData: t.Optional(GoogleCloudContactcenterinsightsV1PhraseMatchDataSchema),
    sentimentData: t.Optional(GoogleCloudContactcenterinsightsV1SentimentDataSchema),
    silenceData: t.Optional(GoogleCloudContactcenterinsightsV1SilenceDataSchema),
  },
  { description: 'A piece of metadata that applies to a window of a call.' },
)

export const GoogleCloudContactcenterinsightsV1EntitySchema = t.Object(
  {
    displayName: t.Optional(t.String({ description: 'The representative name for the entity.' })),
    metadata: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Metadata associated with the entity. For most entity types, the metadata is a Wikipedia URL (`wikipedia_url`) and Knowledge Graph MID (`mid`), if they are available. For the metadata associated with other entity types, see the Type table below.',
      }),
    ),
    salience: t.Optional(
      t.Number({
        format: 'float',
        description:
          'The salience score associated with the entity in the [0, 1.0] range. The salience score for an entity provides information about the importance or centrality of that entity to the entire document text. Scores closer to 0 are less salient, while scores closer to 1.0 are highly salient.',
      }),
    ),
    sentiment: t.Optional(GoogleCloudContactcenterinsightsV1SentimentDataSchema),
    type: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'The entity type.', default: undefined },
      ),
    ),
  },
  {
    description:
      'The data for an entity annotation. Represents a phrase in the conversation that is a known entity, such as a person, an organization, or location.',
  },
)

export const GoogleCloudContactcenterinsightsV1IntentSchema = t.Object(
  {
    displayName: t.Optional(t.String({ description: 'The human-readable name of the intent.' })),
    id: t.Optional(t.String({ description: 'The unique identifier of the intent.' })),
  },
  {
    description:
      'The data for an intent. Represents a detected intent in the conversation, for example MAKES_PROMISE.',
  },
)

export const GoogleCloudContactcenterinsightsV1IssueModelResultSchema = t.Object(
  {
    issueModel: t.Optional(
      t.String({
        description:
          'Issue model that generates the result. Format: projects/{project}/locations/{location}/issueModels/{issue_model}',
      }),
    ),
    issues: t.Optional(
      t.Array(GoogleCloudContactcenterinsightsV1IssueAssignmentSchema, {
        description: 'All the matched issues.',
      }),
    ),
  },
  { description: 'Issue Modeling result on a conversation.' },
)

export const GoogleCloudContactcenterinsightsV1ConversationLevelSentimentSchema = t.Object(
  {
    channelTag: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The channel of the audio that the data applies to.',
      }),
    ),
    sentimentData: t.Optional(GoogleCloudContactcenterinsightsV1SentimentDataSchema),
  },
  { description: 'One channel of conversation-level sentiment data.' },
)

export const GoogleCloudContactcenterinsightsV1AnalysisResultCallAnalysisMetadataSchema = t.Object(
  {
    annotations: t.Optional(
      t.Array(GoogleCloudContactcenterinsightsV1CallAnnotationSchema, {
        description: 'A list of call annotations that apply to this call.',
      }),
    ),
    entities: t.Optional(
      t.Record(t.String(), GoogleCloudContactcenterinsightsV1EntitySchema, {
        description: 'All the entities in the call.',
      }),
    ),
    intents: t.Optional(
      t.Record(t.String(), GoogleCloudContactcenterinsightsV1IntentSchema, {
        description: 'All the matched intents in the call.',
      }),
    ),
    issueModelResult: t.Optional(GoogleCloudContactcenterinsightsV1IssueModelResultSchema),
    phraseMatchers: t.Optional(
      t.Record(t.String(), GoogleCloudContactcenterinsightsV1PhraseMatchDataSchema, {
        description: 'All the matched phrase matchers in the call.',
      }),
    ),
    sentiments: t.Optional(
      t.Array(GoogleCloudContactcenterinsightsV1ConversationLevelSentimentSchema, {
        description: 'Overall conversation-level sentiment for each channel of the call.',
      }),
    ),
  },
  { description: 'Call-specific metadata created during analysis.' },
)

export const GoogleCloudContactcenterinsightsV1AnalysisResultSchema = t.Object(
  {
    callAnalysisMetadata: t.Optional(
      GoogleCloudContactcenterinsightsV1AnalysisResultCallAnalysisMetadataSchema,
    ),
    endTime: t.Optional(t.String({ description: 'The time at which the analysis ended.' })),
  },
  { description: 'The result of an analysis.' },
)

export const GoogleCloudContactcenterinsightsV1AnnotatorSelectorSchema = t.Object(
  {
    issueModels: t.Optional(
      t.Array(t.String(), {
        description:
          'The issue model to run. If not provided, the most recently deployed topic model will be used. The provided issue model will only be used for inference if the issue model is deployed and if run_issue_model_annotator is set to true. If more than one issue model is provided, only the first provided issue model will be used for inference.',
      }),
    ),
    phraseMatchers: t.Optional(
      t.Array(t.String(), {
        description:
          'The list of phrase matchers to run. If not provided, all active phrase matchers will be used. If inactive phrase matchers are provided, they will not be used. Phrase matchers will be run only if run_phrase_matcher_annotator is set to true. Format: projects/{project}/locations/{location}/phraseMatchers/{phrase_matcher}',
      }),
    ),
    runEntityAnnotator: t.Optional(
      t.Boolean({ description: 'Whether to run the entity annotator.' }),
    ),
    runIntentAnnotator: t.Optional(
      t.Boolean({ description: 'Whether to run the intent annotator.' }),
    ),
    runInterruptionAnnotator: t.Optional(
      t.Boolean({ description: 'Whether to run the interruption annotator.' }),
    ),
    runIssueModelAnnotator: t.Optional(
      t.Boolean({
        description:
          'Whether to run the issue model annotator. A model should have already been deployed for this to take effect.',
      }),
    ),
    runPhraseMatcherAnnotator: t.Optional(
      t.Boolean({ description: 'Whether to run the active phrase matcher annotator(s).' }),
    ),
    runSentimentAnnotator: t.Optional(
      t.Boolean({ description: 'Whether to run the sentiment annotator.' }),
    ),
    runSilenceAnnotator: t.Optional(
      t.Boolean({ description: 'Whether to run the silence annotator.' }),
    ),
  },
  { description: 'Selector of all available annotators and phrase matchers to run.' },
)

export const GoogleCloudContactcenterinsightsV1AnalysisSchema = t.Object(
  {
    analysisResult: t.ReadonlyOptional(GoogleCloudContactcenterinsightsV1AnalysisResultSchema),
    annotatorSelector: t.Optional(GoogleCloudContactcenterinsightsV1AnnotatorSelectorSchema),
    createTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The time at which the analysis was created, which occurs when the long-running operation completes.',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Immutable. The resource name of the analysis. Format: projects/{project}/locations/{location}/conversations/{conversation}/analyses/{analysis}',
      }),
    ),
    requestTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time at which the analysis was requested.',
        readOnly: true,
      }),
    ),
  },
  { description: 'The analysis resource.' },
)

export const GoogleCloudContactcenterinsightsV1AnswerFeedbackSchema = t.Object(
  {
    clicked: t.Optional(
      t.Boolean({
        description: 'Indicates whether an answer or item was clicked by the human agent.',
      }),
    ),
    correctnessLevel: t.Optional(
      t.UnionEnum(
        ['CORRECTNESS_LEVEL_UNSPECIFIED', 'NOT_CORRECT', 'PARTIALLY_CORRECT', 'FULLY_CORRECT'],
        { description: 'The correctness level of an answer.', default: undefined },
      ),
    ),
    displayed: t.Optional(
      t.Boolean({
        description:
          'Indicates whether an answer or item was displayed to the human agent in the agent desktop UI.',
      }),
    ),
  },
  { description: 'The feedback that the customer has about a certain answer in the conversation.' },
)

export const GoogleCloudContactcenterinsightsV1ArticleSuggestionDataSchema = t.Object(
  {
    confidenceScore: t.Optional(
      t.Number({
        format: 'float',
        description:
          "The system's confidence score that this article is a good match for this conversation, ranging from 0.0 (completely uncertain) to 1.0 (completely certain).",
      }),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Map that contains metadata about the Article Suggestion and the document that it originates from.',
      }),
    ),
    queryRecord: t.Optional(
      t.String({
        description:
          'The name of the answer record. Format: projects/{project}/locations/{location}/answerRecords/{answer_record}',
      }),
    ),
    source: t.Optional(
      t.String({
        description:
          'The knowledge document that this answer was extracted from. Format: projects/{project}/knowledgeBases/{knowledge_base}/documents/{document}',
      }),
    ),
    title: t.Optional(t.String({ description: 'Article title.' })),
    uri: t.Optional(t.String({ description: 'Article URI.' })),
  },
  { description: 'Agent Assist Article Suggestion data.' },
)

export const GoogleCloudContactcenterinsightsV1BulkAnalyzeConversationsRequestSchema = t.Object(
  {
    analysisPercentage: t.Optional(
      t.Number({
        format: 'float',
        description: 'Required. Percentage of selected conversation to analyze, between [0, 100].',
      }),
    ),
    annotatorSelector: t.Optional(GoogleCloudContactcenterinsightsV1AnnotatorSelectorSchema),
    filter: t.Optional(
      t.String({
        description: 'Required. Filter used to select the subset of conversations to analyze.',
      }),
    ),
    parent: t.Optional(
      t.String({ description: 'Required. The parent resource to create analyses in.' }),
    ),
  },
  { description: 'The request to analyze conversations in bulk.' },
)

export const GoogleCloudContactcenterinsightsV1BulkAnalyzeConversationsMetadataSchema = t.Object(
  {
    completedAnalysesCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of requested analyses that have completed successfully so far.',
      }),
    ),
    createTime: t.Optional(t.String({ description: 'The time the operation was created.' })),
    endTime: t.Optional(t.String({ description: 'The time the operation finished running.' })),
    failedAnalysesCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of requested analyses that have failed so far.',
      }),
    ),
    request: t.Optional(GoogleCloudContactcenterinsightsV1BulkAnalyzeConversationsRequestSchema),
    totalRequestedAnalysesCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Total number of analyses requested. Computed by the number of conversations returned by `filter` multiplied by `analysis_percentage` in the request.',
      }),
    ),
  },
  { description: 'The metadata for a bulk analyze conversations operation.' },
)

export const GoogleCloudContactcenterinsightsV1BulkAnalyzeConversationsResponseSchema = t.Object(
  {
    failedAnalysisCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Count of failed analyses.',
      }),
    ),
    successfulAnalysisCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Count of successful analyses.',
      }),
    ),
  },
  { description: 'The response for a bulk analyze conversations operation.' },
)

export const GoogleCloudContactcenterinsightsV1IssueModelLabelStatsIssueStatsSchema = t.Object(
  {
    displayName: t.Optional(t.String({ description: 'Display name of the issue.' })),
    issue: t.Optional(
      t.String({
        description:
          'Issue resource. Format: projects/{project}/locations/{location}/issueModels/{issue_model}/issues/{issue}',
      }),
    ),
    labeledConversationsCount: t.Optional(
      t.String({
        description: 'Number of conversations attached to the issue at this point in time.',
      }),
    ),
  },
  { description: 'Aggregated statistics about an issue.' },
)

export const GoogleCloudContactcenterinsightsV1IssueModelLabelStatsSchema = t.Object(
  {
    analyzedConversationsCount: t.Optional(
      t.String({
        description: 'Number of conversations the issue model has analyzed at this point in time.',
      }),
    ),
    issueStats: t.Optional(
      t.Record(t.String(), GoogleCloudContactcenterinsightsV1IssueModelLabelStatsIssueStatsSchema, {
        description: "Statistics on each issue. Key is the issue's resource name.",
      }),
    ),
    unclassifiedConversationsCount: t.Optional(
      t.String({
        description:
          'Number of analyzed conversations for which no issue was applicable at this point in time.',
      }),
    ),
  },
  { description: 'Aggregated statistics about an issue model.' },
)

export const GoogleCloudContactcenterinsightsV1CalculateIssueModelStatsResponseSchema = t.Object(
  { currentStats: t.Optional(GoogleCloudContactcenterinsightsV1IssueModelLabelStatsSchema) },
  { description: "Response of querying an issue model's statistics." },
)

export const GoogleCloudContactcenterinsightsV1CalculateStatsResponseTimeSeriesIntervalSchema =
  t.Object(
    {
      conversationCount: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'The number of conversations created in this interval.',
        }),
      ),
      startTime: t.Optional(t.String({ description: 'The start time of this interval.' })),
    },
    { description: 'A single interval in a time series.' },
  )

export const GoogleCloudContactcenterinsightsV1CalculateStatsResponseTimeSeriesSchema = t.Object(
  {
    intervalDuration: t.Optional(t.String({ description: 'The duration of each interval.' })),
    points: t.Optional(
      t.Array(GoogleCloudContactcenterinsightsV1CalculateStatsResponseTimeSeriesIntervalSchema, {
        description:
          'An ordered list of intervals from earliest to latest, where each interval represents the number of conversations that transpired during the time window.',
      }),
    ),
  },
  { description: 'A time series representing conversations over time.' },
)

export const GoogleCloudContactcenterinsightsV1CalculateStatsResponseSchema = t.Object(
  {
    averageDuration: t.Optional(
      t.String({
        description:
          'The average duration of all conversations. The average is calculated using only conversations that have a time duration.',
      }),
    ),
    averageTurnCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The average number of turns per conversation.',
      }),
    ),
    conversationCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The total number of conversations.',
      }),
    ),
    conversationCountTimeSeries: t.Optional(
      GoogleCloudContactcenterinsightsV1CalculateStatsResponseTimeSeriesSchema,
    ),
    customHighlighterMatches: t.Optional(
      t.Record(
        t.String(),
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        {
          description:
            'A map associating each custom highlighter resource name with its respective number of matches in the set of conversations.',
        },
      ),
    ),
    issueMatches: t.Optional(
      t.Record(
        t.String(),
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        {
          description:
            'A map associating each issue resource name with its respective number of matches in the set of conversations. Key has the format: `projects//locations//issueModels//issues/` Deprecated, use `issue_matches_stats` field instead.',
        },
      ),
    ),
    issueMatchesStats: t.Optional(
      t.Record(t.String(), GoogleCloudContactcenterinsightsV1IssueModelLabelStatsIssueStatsSchema, {
        description:
          'A map associating each issue resource name with its respective number of matches in the set of conversations. Key has the format: `projects//locations//issueModels//issues/`',
      }),
    ),
    smartHighlighterMatches: t.Optional(
      t.Record(
        t.String(),
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        {
          description:
            'A map associating each smart highlighter display name with its respective number of matches in the set of conversations.',
        },
      ),
    ),
  },
  { description: 'The response for calculating conversation statistics.' },
)

export const GoogleCloudContactcenterinsightsV1ConversationCallMetadataSchema = t.Object(
  {
    agentChannel: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The audio channel that contains the agent.',
      }),
    ),
    customerChannel: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The audio channel that contains the customer.',
      }),
    ),
  },
  { description: 'Call-specific metadata.' },
)

export const GoogleCloudContactcenterinsightsV1DialogflowSourceSchema = t.Object(
  {
    audioUri: t.Optional(
      t.String({
        description:
          'Cloud Storage URI that points to a file that contains the conversation audio.',
      }),
    ),
    dialogflowConversation: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The name of the Dialogflow conversation that this conversation resource is derived from. Format: projects/{project}/locations/{location}/conversations/{conversation}',
        readOnly: true,
      }),
    ),
  },
  { description: 'A Dialogflow source of conversation data.' },
)

export const GoogleCloudContactcenterinsightsV1GcsSourceSchema = t.Object(
  {
    audioUri: t.Optional(
      t.String({
        description:
          'Cloud Storage URI that points to a file that contains the conversation audio.',
      }),
    ),
    transcriptUri: t.Optional(
      t.String({
        description:
          'Immutable. Cloud Storage URI that points to a file that contains the conversation transcript.',
      }),
    ),
  },
  { description: 'A Cloud Storage source of conversation data.' },
)

export const GoogleCloudContactcenterinsightsV1ConversationDataSourceSchema = t.Object(
  {
    dialogflowSource: t.Optional(GoogleCloudContactcenterinsightsV1DialogflowSourceSchema),
    gcsSource: t.Optional(GoogleCloudContactcenterinsightsV1GcsSourceSchema),
  },
  { description: 'The conversation source, which is a combination of transcript and audio.' },
)

export const GoogleCloudContactcenterinsightsV1DialogflowIntentSchema = t.Object(
  { displayName: t.Optional(t.String({ description: 'The human-readable name of the intent.' })) },
  {
    description:
      'The data for a Dialogflow intent. Represents a detected intent in the conversation, e.g. MAKES_PROMISE.',
  },
)

export const GoogleCloudContactcenterinsightsV1DialogflowInteractionDataSchema = t.Object(
  {
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description:
          'The confidence of the match ranging from 0.0 (completely uncertain) to 1.0 (completely certain).',
      }),
    ),
    dialogflowIntentId: t.Optional(
      t.String({
        description:
          'The Dialogflow intent resource path. Format: projects/{project}/agent/{agent}/intents/{intent}',
      }),
    ),
  },
  { description: 'Dialogflow interaction data.' },
)

export const GoogleCloudContactcenterinsightsV1FaqAnswerDataSchema = t.Object(
  {
    answer: t.Optional(
      t.String({ description: 'The piece of text from the `source` knowledge base document.' }),
    ),
    confidenceScore: t.Optional(
      t.Number({
        format: 'float',
        description:
          "The system's confidence score that this answer is a good match for this conversation, ranging from 0.0 (completely uncertain) to 1.0 (completely certain).",
      }),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Map that contains metadata about the FAQ answer and the document that it originates from.',
      }),
    ),
    queryRecord: t.Optional(
      t.String({
        description:
          'The name of the answer record. Format: projects/{project}/locations/{location}/answerRecords/{answer_record}',
      }),
    ),
    question: t.Optional(t.String({ description: 'The corresponding FAQ question.' })),
    source: t.Optional(
      t.String({
        description:
          'The knowledge document that this answer was extracted from. Format: projects/{project}/knowledgeBases/{knowledge_base}/documents/{document}.',
      }),
    ),
  },
  { description: 'Agent Assist frequently-asked-question answer data.' },
)

export const GoogleCloudContactcenterinsightsV1SmartComposeSuggestionDataSchema = t.Object(
  {
    confidenceScore: t.Optional(
      t.Number({
        format: 'double',
        description:
          "The system's confidence score that this suggestion is a good match for this conversation, ranging from 0.0 (completely uncertain) to 1.0 (completely certain).",
      }),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Map that contains metadata about the Smart Compose suggestion and the document from which it originates.',
      }),
    ),
    queryRecord: t.Optional(
      t.String({
        description:
          'The name of the answer record. Format: projects/{project}/locations/{location}/answerRecords/{answer_record}',
      }),
    ),
    suggestion: t.Optional(t.String({ description: 'The content of the suggestion.' })),
  },
  { description: 'Agent Assist Smart Compose suggestion data.' },
)

export const GoogleCloudContactcenterinsightsV1SmartReplyDataSchema = t.Object(
  {
    confidenceScore: t.Optional(
      t.Number({
        format: 'double',
        description:
          "The system's confidence score that this reply is a good match for this conversation, ranging from 0.0 (completely uncertain) to 1.0 (completely certain).",
      }),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Map that contains metadata about the Smart Reply and the document from which it originates.',
      }),
    ),
    queryRecord: t.Optional(
      t.String({
        description:
          'The name of the answer record. Format: projects/{project}/locations/{location}/answerRecords/{answer_record}',
      }),
    ),
    reply: t.Optional(t.String({ description: 'The content of the reply.' })),
  },
  { description: 'Agent Assist Smart Reply data.' },
)

export const GoogleCloudContactcenterinsightsV1RuntimeAnnotationSchema = t.Object(
  {
    annotationId: t.Optional(
      t.String({
        description:
          'The unique identifier of the annotation. Format: projects/{project}/locations/{location}/conversationDatasets/{dataset}/conversationDataItems/{data_item}/conversationAnnotations/{annotation}',
      }),
    ),
    answerFeedback: t.Optional(GoogleCloudContactcenterinsightsV1AnswerFeedbackSchema),
    articleSuggestion: t.Optional(GoogleCloudContactcenterinsightsV1ArticleSuggestionDataSchema),
    createTime: t.Optional(
      t.String({ description: 'The time at which this annotation was created.' }),
    ),
    dialogflowInteraction: t.Optional(
      GoogleCloudContactcenterinsightsV1DialogflowInteractionDataSchema,
    ),
    endBoundary: t.Optional(GoogleCloudContactcenterinsightsV1AnnotationBoundarySchema),
    faqAnswer: t.Optional(GoogleCloudContactcenterinsightsV1FaqAnswerDataSchema),
    smartComposeSuggestion: t.Optional(
      GoogleCloudContactcenterinsightsV1SmartComposeSuggestionDataSchema,
    ),
    smartReply: t.Optional(GoogleCloudContactcenterinsightsV1SmartReplyDataSchema),
    startBoundary: t.Optional(GoogleCloudContactcenterinsightsV1AnnotationBoundarySchema),
  },
  { description: 'An annotation that was generated during the customer and agent interaction.' },
)

export const GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentDialogflowSegmentMetadataSchema =
  t.Object(
    {
      smartReplyAllowlistCovered: t.Optional(
        t.Boolean({
          description:
            'Whether the transcript segment was covered under the configured smart reply allowlist in Agent Assist.',
        }),
      ),
    },
    { description: 'Metadata from Dialogflow relating to the current transcript segment.' },
  )

export const GoogleCloudContactcenterinsightsV1ConversationParticipantSchema = t.Object(
  {
    dialogflowParticipant: t.Optional(
      t.String({
        description:
          'Deprecated. Use `dialogflow_participant_name` instead. The name of the Dialogflow participant. Format: projects/{project}/locations/{location}/conversations/{conversation}/participants/{participant}',
      }),
    ),
    dialogflowParticipantName: t.Optional(
      t.String({
        description:
          'The name of the participant provided by Dialogflow. Format: projects/{project}/locations/{location}/conversations/{conversation}/participants/{participant}',
      }),
    ),
    obfuscatedExternalUserId: t.Optional(
      t.String({ description: 'Obfuscated user ID from Dialogflow.' }),
    ),
    role: t.Optional(
      t.UnionEnum(['ROLE_UNSPECIFIED', 'HUMAN_AGENT', 'AUTOMATED_AGENT', 'END_USER', 'ANY_AGENT'], {
        description: 'The role of the participant.',
        default: undefined,
      }),
    ),
    userId: t.Optional(
      t.String({ description: 'A user-specified ID representing the participant.' }),
    ),
  },
  { description: 'The call participant speaking for a given utterance.' },
)

export const GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentWordInfoSchema =
  t.Object(
    {
      confidence: t.Optional(
        t.Number({
          format: 'float',
          description:
            'A confidence estimate between 0.0 and 1.0 of the fidelity of this word. A default value of 0.0 indicates that the value is unset.',
        }),
      ),
      endOffset: t.Optional(
        t.String({
          description:
            'Time offset of the end of this word relative to the beginning of the total conversation.',
        }),
      ),
      startOffset: t.Optional(
        t.String({
          description:
            'Time offset of the start of this word relative to the beginning of the total conversation.',
        }),
      ),
      word: t.Optional(
        t.String({
          description: 'The word itself. Includes punctuation marks that surround the word.',
        }),
      ),
    },
    { description: 'Word-level info for words in a transcript.' },
  )

export const GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentSchema =
  t.Object(
    {
      channelTag: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            "For conversations derived from multi-channel audio, this is the channel number corresponding to the audio from that channel. For audioChannelCount = N, its output values can range from '1' to 'N'. A channel tag of 0 indicates that the audio is mono.",
        }),
      ),
      confidence: t.Optional(
        t.Number({
          format: 'float',
          description:
            'A confidence estimate between 0.0 and 1.0 of the fidelity of this segment. A default value of 0.0 indicates that the value is unset.',
        }),
      ),
      dialogflowSegmentMetadata: t.Optional(
        GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentDialogflowSegmentMetadataSchema,
      ),
      languageCode: t.Optional(
        t.String({
          description:
            'The language code of this segment as a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag. Example: "en-US".',
        }),
      ),
      messageTime: t.Optional(
        t.String({ description: 'The time that the message occurred, if provided.' }),
      ),
      segmentParticipant: t.Optional(
        GoogleCloudContactcenterinsightsV1ConversationParticipantSchema,
      ),
      sentiment: t.Optional(GoogleCloudContactcenterinsightsV1SentimentDataSchema),
      text: t.Optional(t.String({ description: 'The text of this segment.' })),
      words: t.Optional(
        t.Array(
          GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentWordInfoSchema,
          { description: 'A list of the word-specific information for each word in the segment.' },
        ),
      ),
    },
    { description: 'A segment of a full transcript.' },
  )

export const GoogleCloudContactcenterinsightsV1ConversationTranscriptSchema = t.Object(
  {
    transcriptSegments: t.Optional(
      t.Array(GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentSchema, {
        description: 'A list of sequential transcript segments that comprise the conversation.',
      }),
    ),
  },
  { description: 'A message representing the transcript of a conversation.' },
)

export const GoogleCloudContactcenterinsightsV1ConversationSchema = t.Object(
  {
    agentId: t.Optional(
      t.String({
        description:
          'An opaque, user-specified string representing the human agent who handled the conversation.',
      }),
    ),
    callMetadata: t.Optional(GoogleCloudContactcenterinsightsV1ConversationCallMetadataSchema),
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time at which the conversation was created.',
        readOnly: true,
      }),
    ),
    dataSource: t.Optional(GoogleCloudContactcenterinsightsV1ConversationDataSourceSchema),
    dialogflowIntents: t.ReadonlyOptional(
      t.Record(t.String(), GoogleCloudContactcenterinsightsV1DialogflowIntentSchema, {
        description:
          'Output only. All the matched Dialogflow intents in the call. The key corresponds to a Dialogflow intent, format: projects/{project}/agent/{agent}/intents/{intent}',
        readOnly: true,
      }),
    ),
    duration: t.ReadonlyOptional(
      t.String({ description: 'Output only. The duration of the conversation.', readOnly: true }),
    ),
    expireTime: t.Optional(
      t.String({
        description:
          'The time at which this conversation should expire. After this time, the conversation data and any associated analyses will be deleted.',
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'A map for the user to specify any custom fields. A maximum of 20 labels per conversation is allowed, with a maximum of 256 characters per entry.',
      }),
    ),
    languageCode: t.Optional(
      t.String({ description: 'A user-specified language code for the conversation.' }),
    ),
    latestAnalysis: t.ReadonlyOptional(GoogleCloudContactcenterinsightsV1AnalysisSchema),
    medium: t.Optional(
      t.UnionEnum(['MEDIUM_UNSPECIFIED', 'PHONE_CALL', 'CHAT'], {
        description:
          'Immutable. The conversation medium, if unspecified will default to PHONE_CALL.',
        default: undefined,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Immutable. The resource name of the conversation. Format: projects/{project}/locations/{location}/conversations/{conversation}',
      }),
    ),
    obfuscatedUserId: t.Optional(
      t.String({ description: 'Obfuscated user ID which the customer sent to us.' }),
    ),
    runtimeAnnotations: t.ReadonlyOptional(
      t.Array(GoogleCloudContactcenterinsightsV1RuntimeAnnotationSchema, {
        description:
          'Output only. The annotations that were generated during the customer and agent interaction.',
        readOnly: true,
      }),
    ),
    startTime: t.Optional(t.String({ description: 'The time at which the conversation started.' })),
    transcript: t.ReadonlyOptional(GoogleCloudContactcenterinsightsV1ConversationTranscriptSchema),
    ttl: t.Optional(
      t.String({
        description:
          'Input only. The TTL for this resource. If specified, then this TTL will be used to calculate the expire time.',
      }),
    ),
    turnCount: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. The number of turns in the conversation.',
        readOnly: true,
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The most recent time at which the conversation was updated.',
        readOnly: true,
      }),
    ),
  },
  { description: 'The conversation resource.' },
)

export const GoogleCloudContactcenterinsightsV1CreateAnalysisOperationMetadataSchema = t.Object(
  {
    annotatorSelector: t.ReadonlyOptional(
      GoogleCloudContactcenterinsightsV1AnnotatorSelectorSchema,
    ),
    conversation: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The Conversation that this Analysis Operation belongs to.',
        readOnly: true,
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The time the operation was created.', readOnly: true }),
    ),
    endTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Metadata for a create analysis operation.' },
)

export const GoogleCloudContactcenterinsightsV1IssueModelInputDataConfigSchema = t.Object(
  {
    filter: t.Optional(
      t.String({
        description:
          'A filter to reduce the conversations used for training the model to a specific subset.',
      }),
    ),
    medium: t.Optional(
      t.UnionEnum(['MEDIUM_UNSPECIFIED', 'PHONE_CALL', 'CHAT'], {
        description:
          'Medium of conversations used in training data. This field is being deprecated. To specify the medium to be used in training a new issue model, set the `medium` field on `filter`.',
        default: undefined,
      }),
    ),
    trainingConversationsCount: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Number of conversations used in training. Output only.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Configs for the input data used to create the issue model.' },
)

export const GoogleCloudContactcenterinsightsV1IssueModelSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time at which this issue model was created.',
        readOnly: true,
      }),
    ),
    displayName: t.Optional(
      t.String({ description: 'The representative name for the issue model.' }),
    ),
    inputDataConfig: t.Optional(GoogleCloudContactcenterinsightsV1IssueModelInputDataConfigSchema),
    issueCount: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Number of issues in this issue model.',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Immutable. The resource name of the issue model. Format: projects/{project}/locations/{location}/issueModels/{issue_model}',
      }),
    ),
    state: t.ReadonlyOptional(
      t.UnionEnum(
        ['STATE_UNSPECIFIED', 'UNDEPLOYED', 'DEPLOYING', 'DEPLOYED', 'UNDEPLOYING', 'DELETING'],
        { description: 'Output only. State of the model.', readOnly: true, default: undefined },
      ),
    ),
    trainingStats: t.ReadonlyOptional(GoogleCloudContactcenterinsightsV1IssueModelLabelStatsSchema),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The most recent time at which the issue model was updated.',
        readOnly: true,
      }),
    ),
  },
  { description: 'The issue model resource.' },
)

export const GoogleCloudContactcenterinsightsV1CreateIssueModelRequestSchema = t.Object(
  {
    issueModel: t.Optional(GoogleCloudContactcenterinsightsV1IssueModelSchema),
    parent: t.Optional(
      t.String({ description: 'Required. The parent resource of the issue model.' }),
    ),
  },
  { description: 'The request to create an issue model.' },
)

export const GoogleCloudContactcenterinsightsV1CreateIssueModelMetadataSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The time the operation was created.', readOnly: true }),
    ),
    endTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
    request: t.Optional(GoogleCloudContactcenterinsightsV1CreateIssueModelRequestSchema),
  },
  { description: 'Metadata for creating an issue model.' },
)

export const GoogleCloudContactcenterinsightsV1DeleteIssueModelRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Required. The name of the issue model to delete.' })),
  },
  { description: 'The request to delete an issue model.' },
)

export const GoogleCloudContactcenterinsightsV1DeleteIssueModelMetadataSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The time the operation was created.', readOnly: true }),
    ),
    endTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
    request: t.Optional(GoogleCloudContactcenterinsightsV1DeleteIssueModelRequestSchema),
  },
  { description: 'Metadata for deleting an issue model.' },
)

export const GoogleCloudContactcenterinsightsV1DeployIssueModelRequestSchema = t.Object(
  { name: t.Optional(t.String({ description: 'Required. The issue model to deploy.' })) },
  { description: 'The request to deploy an issue model.' },
)

export const GoogleCloudContactcenterinsightsV1DeployIssueModelMetadataSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The time the operation was created.', readOnly: true }),
    ),
    endTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
    request: t.Optional(GoogleCloudContactcenterinsightsV1DeployIssueModelRequestSchema),
  },
  { description: 'Metadata for deploying an issue model.' },
)

export const GoogleCloudContactcenterinsightsV1DeployIssueModelResponseSchema = t.Object(
  {},
  { description: 'The response to deploy an issue model.' },
)

export const GoogleCloudContactcenterinsightsV1ExactMatchConfigSchema = t.Object(
  {
    caseSensitive: t.Optional(
      t.Boolean({
        description: 'Whether to consider case sensitivity when performing an exact match.',
      }),
    ),
  },
  { description: 'Exact match configuration.' },
)

export const GoogleRpcStatusSchema = t.Object(
  {
    code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: t.Optional(
      t.Array(t.Record(t.String(), t.Unknown()), {
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export const GoogleCloudContactcenterinsightsV1ExportInsightsDataRequestBigQueryDestinationSchema =
  t.Object(
    {
      dataset: t.Optional(
        t.String({
          description:
            'Required. The name of the BigQuery dataset that the snapshot result should be exported to. If this dataset does not exist, the export call returns an INVALID_ARGUMENT error.',
        }),
      ),
      projectId: t.Optional(
        t.String({
          description:
            'A project ID or number. If specified, then export will attempt to write data to this project instead of the resource project. Otherwise, the resource project will be used.',
        }),
      ),
      table: t.Optional(
        t.String({
          description:
            'The BigQuery table name to which the insights data should be written. If this table does not exist, the export call returns an INVALID_ARGUMENT error.',
        }),
      ),
    },
    { description: 'A BigQuery Table Reference.' },
  )

export const GoogleCloudContactcenterinsightsV1ExportInsightsDataRequestSchema = t.Object(
  {
    bigQueryDestination: t.Optional(
      GoogleCloudContactcenterinsightsV1ExportInsightsDataRequestBigQueryDestinationSchema,
    ),
    filter: t.Optional(
      t.String({
        description:
          'A filter to reduce results to a specific subset. Useful for exporting conversations with specific properties.',
      }),
    ),
    kmsKey: t.Optional(
      t.String({
        description:
          'A fully qualified KMS key name for BigQuery tables protected by CMEK. Format: projects/{project}/locations/{location}/keyRings/{keyring}/cryptoKeys/{key}/cryptoKeyVersions/{version}',
      }),
    ),
    parent: t.Optional(
      t.String({ description: 'Required. The parent resource to export data from.' }),
    ),
    writeDisposition: t.Optional(
      t.UnionEnum(['WRITE_DISPOSITION_UNSPECIFIED', 'WRITE_TRUNCATE', 'WRITE_APPEND'], {
        description: 'Options for what to do if the destination table already exists.',
        default: undefined,
      }),
    ),
  },
  { description: 'The request to export insights.' },
)

export const GoogleCloudContactcenterinsightsV1ExportInsightsDataMetadataSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The time the operation was created.', readOnly: true }),
    ),
    endTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
    partialErrors: t.Optional(
      t.Array(GoogleRpcStatusSchema, {
        description:
          'Partial errors during export operation that might cause the operation output to be incomplete.',
      }),
    ),
    request: t.Optional(GoogleCloudContactcenterinsightsV1ExportInsightsDataRequestSchema),
  },
  { description: 'Metadata for an export insights operation.' },
)

export const GoogleCloudContactcenterinsightsV1ExportInsightsDataResponseSchema = t.Object(
  {},
  { description: 'Response for an export insights operation.' },
)

export const GoogleCloudContactcenterinsightsV1IngestConversationsMetadataIngestConversationsStatsSchema =
  t.Object(
    {
      duplicatesSkippedCount: t.ReadonlyOptional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'Output only. The number of objects skipped because another conversation with the same transcript uri had already been ingested.',
          readOnly: true,
        }),
      ),
      failedIngestCount: t.ReadonlyOptional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'Output only. The number of objects which were unable to be ingested due to errors. The errors are populated in the partial_errors field.',
          readOnly: true,
        }),
      ),
      processedObjectCount: t.ReadonlyOptional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Output only. The number of objects processed during the ingest operation.',
          readOnly: true,
        }),
      ),
      successfulIngestCount: t.ReadonlyOptional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'Output only. The number of new conversations added during this ingest operation.',
          readOnly: true,
        }),
      ),
    },
    { description: 'Statistics for IngestConversations operation.' },
  )

export const GoogleCloudContactcenterinsightsV1IngestConversationsRequestConversationConfigSchema =
  t.Object(
    {
      agentId: t.Optional(
        t.String({
          description:
            'An opaque, user-specified string representing the human agent who handled the conversations.',
        }),
      ),
    },
    { description: 'Configuration that applies to all conversations.' },
  )

export const GoogleCloudContactcenterinsightsV1IngestConversationsRequestGcsSourceSchema = t.Object(
  {
    bucketUri: t.Optional(
      t.String({ description: 'Required. The Cloud Storage bucket containing source objects.' }),
    ),
  },
  { description: 'Configuration for Cloud Storage bucket sources.' },
)

export const GoogleCloudContactcenterinsightsV1IngestConversationsRequestTranscriptObjectConfigSchema =
  t.Object(
    {
      medium: t.Optional(
        t.UnionEnum(['MEDIUM_UNSPECIFIED', 'PHONE_CALL', 'CHAT'], {
          description: 'Required. The medium transcript objects represent.',
          default: undefined,
        }),
      ),
    },
    { description: 'Configuration for processing transcript objects.' },
  )

export const GoogleCloudContactcenterinsightsV1IngestConversationsRequestSchema = t.Object(
  {
    conversationConfig: t.Optional(
      GoogleCloudContactcenterinsightsV1IngestConversationsRequestConversationConfigSchema,
    ),
    gcsSource: t.Optional(
      GoogleCloudContactcenterinsightsV1IngestConversationsRequestGcsSourceSchema,
    ),
    parent: t.Optional(
      t.String({ description: 'Required. The parent resource for new conversations.' }),
    ),
    transcriptObjectConfig: t.Optional(
      GoogleCloudContactcenterinsightsV1IngestConversationsRequestTranscriptObjectConfigSchema,
    ),
  },
  { description: 'The request to ingest conversations.' },
)

export const GoogleCloudContactcenterinsightsV1IngestConversationsMetadataSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The time the operation was created.', readOnly: true }),
    ),
    endTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
    ingestConversationsStats: t.ReadonlyOptional(
      GoogleCloudContactcenterinsightsV1IngestConversationsMetadataIngestConversationsStatsSchema,
    ),
    partialErrors: t.ReadonlyOptional(
      t.Array(GoogleRpcStatusSchema, {
        description:
          'Output only. Partial errors during ingest operation that might cause the operation output to be incomplete.',
        readOnly: true,
      }),
    ),
    request: t.ReadonlyOptional(GoogleCloudContactcenterinsightsV1IngestConversationsRequestSchema),
  },
  { description: 'The metadata for an IngestConversations operation.' },
)

export const GoogleCloudContactcenterinsightsV1IngestConversationsResponseSchema = t.Object(
  {},
  { description: 'The response to an IngestConversations operation.' },
)

export const GoogleCloudContactcenterinsightsV1IssueSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time at which this issue was created.',
        readOnly: true,
      }),
    ),
    displayName: t.Optional(t.String({ description: 'The representative name for the issue.' })),
    name: t.Optional(
      t.String({
        description:
          'Immutable. The resource name of the issue. Format: projects/{project}/locations/{location}/issueModels/{issue_model}/issues/{issue}',
      }),
    ),
    sampleUtterances: t.ReadonlyOptional(
      t.Array(t.String(), {
        description:
          'Output only. Resource names of the sample representative utterances that match to this issue.',
        readOnly: true,
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The most recent time that this issue was updated.',
        readOnly: true,
      }),
    ),
  },
  { description: 'The issue resource.' },
)

export const GoogleCloudContactcenterinsightsV1ListAnalysesResponseSchema = t.Object(
  {
    analyses: t.Optional(
      t.Array(GoogleCloudContactcenterinsightsV1AnalysisSchema, {
        description: 'The analyses that match the request.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  { description: 'The response to list analyses.' },
)

export const GoogleCloudContactcenterinsightsV1ListConversationsResponseSchema = t.Object(
  {
    conversations: t.Optional(
      t.Array(GoogleCloudContactcenterinsightsV1ConversationSchema, {
        description: 'The conversations that match the request.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token which can be sent as `page_token` to retrieve the next page. If this field is set, it means there is another page available. If it is not set, it means no other pages are available.',
      }),
    ),
  },
  { description: 'The response of listing conversations.' },
)

export const GoogleCloudContactcenterinsightsV1ListIssueModelsResponseSchema = t.Object(
  {
    issueModels: t.Optional(
      t.Array(GoogleCloudContactcenterinsightsV1IssueModelSchema, {
        description: 'The issue models that match the request.',
      }),
    ),
  },
  { description: 'The response of listing issue models.' },
)

export const GoogleCloudContactcenterinsightsV1ListIssuesResponseSchema = t.Object(
  {
    issues: t.Optional(
      t.Array(GoogleCloudContactcenterinsightsV1IssueSchema, {
        description: 'The issues that match the request.',
      }),
    ),
  },
  { description: 'The response of listing issues.' },
)

export const GoogleCloudContactcenterinsightsV1PhraseMatchRuleConfigSchema = t.Object(
  { exactMatchConfig: t.Optional(GoogleCloudContactcenterinsightsV1ExactMatchConfigSchema) },
  { description: 'Configuration information of a phrase match rule.' },
)

export const GoogleCloudContactcenterinsightsV1PhraseMatchRuleSchema = t.Object(
  {
    config: t.Optional(GoogleCloudContactcenterinsightsV1PhraseMatchRuleConfigSchema),
    negated: t.Optional(
      t.Boolean({
        description:
          'Specifies whether the phrase must be missing from the transcript segment or present in the transcript segment.',
      }),
    ),
    query: t.Optional(t.String({ description: 'Required. The phrase to be matched.' })),
  },
  { description: 'The data for a phrase match rule.' },
)

export const GoogleCloudContactcenterinsightsV1PhraseMatchRuleGroupSchema = t.Object(
  {
    phraseMatchRules: t.Optional(
      t.Array(GoogleCloudContactcenterinsightsV1PhraseMatchRuleSchema, {
        description: 'A list of phrase match rules that are included in this group.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['PHRASE_MATCH_RULE_GROUP_TYPE_UNSPECIFIED', 'ALL_OF', 'ANY_OF'], {
        description: 'Required. The type of this phrase match rule group.',
        default: undefined,
      }),
    ),
  },
  { description: 'A message representing a rule in the phrase matcher.' },
)

export const GoogleCloudContactcenterinsightsV1PhraseMatcherSchema = t.Object(
  {
    activationUpdateTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The most recent time at which the activation status was updated.',
        readOnly: true,
      }),
    ),
    active: t.Optional(
      t.Boolean({ description: 'Applies the phrase matcher only when it is active.' }),
    ),
    displayName: t.Optional(
      t.String({ description: 'The human-readable name of the phrase matcher.' }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The resource name of the phrase matcher. Format: projects/{project}/locations/{location}/phraseMatchers/{phrase_matcher}',
      }),
    ),
    phraseMatchRuleGroups: t.Optional(
      t.Array(GoogleCloudContactcenterinsightsV1PhraseMatchRuleGroupSchema, {
        description: 'A list of phase match rule groups that are included in this matcher.',
      }),
    ),
    revisionCreateTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The timestamp of when the revision was created. It is also the create time when a new matcher is added.',
        readOnly: true,
      }),
    ),
    revisionId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Immutable. The revision ID of the phrase matcher. A new revision is committed whenever the matcher is changed, except when it is activated or deactivated. A server generated random ID will be used. Example: locations/global/phraseMatchers/my-first-matcher@1234567',
        readOnly: true,
      }),
    ),
    roleMatch: t.Optional(
      t.UnionEnum(['ROLE_UNSPECIFIED', 'HUMAN_AGENT', 'AUTOMATED_AGENT', 'END_USER', 'ANY_AGENT'], {
        description:
          'The role whose utterances the phrase matcher should be matched against. If the role is ROLE_UNSPECIFIED it will be matched against any utterances in the transcript.',
        default: undefined,
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['PHRASE_MATCHER_TYPE_UNSPECIFIED', 'ALL_OF', 'ANY_OF'], {
        description: 'Required. The type of this phrase matcher.',
        default: undefined,
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The most recent time at which the phrase matcher was updated.',
        readOnly: true,
      }),
    ),
    versionTag: t.Optional(
      t.String({
        description:
          'The customized version tag to use for the phrase matcher. If not specified, it will default to `revision_id`.',
      }),
    ),
  },
  { description: 'The phrase matcher resource.' },
)

export const GoogleCloudContactcenterinsightsV1ListPhraseMatchersResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    phraseMatchers: t.Optional(
      t.Array(GoogleCloudContactcenterinsightsV1PhraseMatcherSchema, {
        description: 'The phrase matchers that match the request.',
      }),
    ),
  },
  { description: 'The response of listing phrase matchers.' },
)

export const GoogleCloudContactcenterinsightsV1ViewSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time at which this view was created.',
        readOnly: true,
      }),
    ),
    displayName: t.Optional(
      t.String({ description: 'The human-readable display name of the view.' }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Immutable. The resource name of the view. Format: projects/{project}/locations/{location}/views/{view}',
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The most recent time at which the view was updated.',
        readOnly: true,
      }),
    ),
    value: t.Optional(
      t.String({ description: 'String with specific view properties, must be non-empty.' }),
    ),
  },
  { description: 'The View resource.' },
)

export const GoogleCloudContactcenterinsightsV1ListViewsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    views: t.Optional(
      t.Array(GoogleCloudContactcenterinsightsV1ViewSchema, {
        description: 'The views that match the request.',
      }),
    ),
  },
  { description: 'The response of listing views.' },
)

export const GoogleCloudContactcenterinsightsV1RedactionConfigSchema = t.Object(
  {
    deidentifyTemplate: t.Optional(
      t.String({
        description:
          'The fully-qualified DLP deidentify template resource name. Format: `projects/{project}/deidentifyTemplates/{template}`',
      }),
    ),
    inspectTemplate: t.Optional(
      t.String({
        description:
          'The fully-qualified DLP inspect template resource name. Format: `projects/{project}/inspectTemplates/{template}`',
      }),
    ),
  },
  { description: 'DLP resources used for redaction while ingesting conversations.' },
)

export const GoogleCloudContactcenterinsightsV1SettingsAnalysisConfigSchema = t.Object(
  {
    annotatorSelector: t.Optional(GoogleCloudContactcenterinsightsV1AnnotatorSelectorSchema),
    runtimeIntegrationAnalysisPercentage: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Percentage of conversations created using Dialogflow runtime integration to analyze automatically, between [0, 100].',
      }),
    ),
    uploadConversationAnalysisPercentage: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Percentage of conversations created using the UploadConversation endpoint to analyze automatically, between [0, 100].',
      }),
    ),
  },
  { description: 'Default configuration when creating Analyses in Insights.' },
)

export const GoogleCloudContactcenterinsightsV1SettingsSchema = t.Object(
  {
    analysisConfig: t.Optional(GoogleCloudContactcenterinsightsV1SettingsAnalysisConfigSchema),
    conversationTtl: t.Optional(
      t.String({
        description:
          'The default TTL for newly-created conversations. If a conversation has a specified expiration, that value will be used instead. Changing this value will not change the expiration of existing conversations. Conversations with no expire time persist until they are deleted.',
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time at which the settings was created.',
        readOnly: true,
      }),
    ),
    languageCode: t.Optional(
      t.String({
        description:
          'A language code to be applied to each transcript segment unless the segment already specifies a language code. Language code defaults to "en-US" if it is neither specified on the segment nor here.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Immutable. The resource name of the settings resource. Format: projects/{project}/locations/{location}/settings',
      }),
    ),
    pubsubNotificationSettings: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'A map that maps a notification trigger to a Pub/Sub topic. Each time a specified trigger occurs, Insights will notify the corresponding Pub/Sub topic. Keys are notification triggers. Supported keys are: * "all-triggers": Notify each time any of the supported triggers occurs. * "create-analysis": Notify each time an analysis is created. * "create-conversation": Notify each time a conversation is created. * "export-insights-data": Notify each time an export is complete. * "update-conversation": Notify each time a conversation is updated via UpdateConversation. Values are Pub/Sub topics. The format of each Pub/Sub topic is: projects/{project}/topics/{topic}',
      }),
    ),
    redactionConfig: t.Optional(GoogleCloudContactcenterinsightsV1RedactionConfigSchema),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time at which the settings were last updated.',
        readOnly: true,
      }),
    ),
  },
  { description: 'The settings resource.' },
)

export const GoogleCloudContactcenterinsightsV1UndeployIssueModelRequestSchema = t.Object(
  { name: t.Optional(t.String({ description: 'Required. The issue model to undeploy.' })) },
  { description: 'The request to undeploy an issue model.' },
)

export const GoogleCloudContactcenterinsightsV1UndeployIssueModelMetadataSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The time the operation was created.', readOnly: true }),
    ),
    endTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
    request: t.Optional(GoogleCloudContactcenterinsightsV1UndeployIssueModelRequestSchema),
  },
  { description: 'Metadata for undeploying an issue model.' },
)

export const GoogleCloudContactcenterinsightsV1UndeployIssueModelResponseSchema = t.Object(
  {},
  { description: 'The response to undeploy an issue model.' },
)

export const GoogleCloudContactcenterinsightsV1UploadConversationRequestSchema = t.Object(
  {
    conversation: t.Optional(GoogleCloudContactcenterinsightsV1ConversationSchema),
    conversationId: t.Optional(
      t.String({
        description:
          "Optional. A unique ID for the new conversation. This ID will become the final component of the conversation's resource name. If no ID is specified, a server-generated ID will be used. This value should be 4-64 characters and must match the regular expression `^[a-z0-9-]{4,64}$`. Valid characters are `a-z-`",
      }),
    ),
    parent: t.Optional(
      t.String({ description: 'Required. The parent resource of the conversation.' }),
    ),
    redactionConfig: t.Optional(GoogleCloudContactcenterinsightsV1RedactionConfigSchema),
  },
  { description: 'Request to upload a conversation.' },
)

export const GoogleCloudContactcenterinsightsV1UploadConversationMetadataSchema = t.Object(
  {
    analysisOperation: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The operation name for a successfully created analysis operation, if any.',
        readOnly: true,
      }),
    ),
    appliedRedactionConfig: t.ReadonlyOptional(
      GoogleCloudContactcenterinsightsV1RedactionConfigSchema,
    ),
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The time the operation was created.', readOnly: true }),
    ),
    endTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
    request: t.ReadonlyOptional(GoogleCloudContactcenterinsightsV1UploadConversationRequestSchema),
  },
  { description: 'The metadata for an UploadConversation operation.' },
)

export const GoogleCloudContactcenterinsightsV1alpha1AnnotationBoundarySchema = t.Object(
  {
    transcriptIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The index in the sequence of transcribed pieces of the conversation where the boundary is located. This index starts at zero.',
      }),
    ),
    wordIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The word index of this boundary with respect to the first word in the transcript piece. This index starts at zero.',
      }),
    ),
  },
  { description: 'A point in a conversation that marks the start or the end of an annotation.' },
)

export const GoogleCloudContactcenterinsightsV1alpha1SentimentDataSchema = t.Object(
  {
    magnitude: t.Optional(
      t.Number({
        format: 'float',
        description:
          'A non-negative number from 0 to infinity which represents the abolute magnitude of sentiment regardless of score.',
      }),
    ),
    score: t.Optional(
      t.Number({
        format: 'float',
        description: 'The sentiment score between -1.0 (negative) and 1.0 (positive).',
      }),
    ),
  },
  { description: 'The data for a sentiment annotation.' },
)

export const GoogleCloudContactcenterinsightsV1alpha1EntityMentionDataSchema = t.Object(
  {
    entityUniqueId: t.Optional(
      t.String({
        description:
          'The key of this entity in conversation entities. Can be used to retrieve the exact `Entity` this mention is attached to.',
      }),
    ),
    sentiment: t.Optional(GoogleCloudContactcenterinsightsV1alpha1SentimentDataSchema),
    type: t.Optional(
      t.UnionEnum(['MENTION_TYPE_UNSPECIFIED', 'PROPER', 'COMMON'], {
        description: 'The type of the entity mention.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'The data for an entity mention annotation. This represents a mention of an `Entity` in the conversation.',
  },
)

export const GoogleCloudContactcenterinsightsV1alpha1HoldDataSchema = t.Object(
  {},
  { description: 'The data for a hold annotation.' },
)

export const GoogleCloudContactcenterinsightsV1alpha1IntentMatchDataSchema = t.Object(
  {
    intentUniqueId: t.Optional(
      t.String({
        description:
          'The id of the matched intent. Can be used to retrieve the corresponding intent information.',
      }),
    ),
  },
  {
    description:
      'The data for an intent match. Represents an intent match for a text segment in the conversation. A text segment can be part of a sentence, a complete sentence, or an utterance with multiple sentences.',
  },
)

export const GoogleCloudContactcenterinsightsV1alpha1InterruptionDataSchema = t.Object(
  {},
  { description: 'The data for an interruption annotation.' },
)

export const GoogleCloudContactcenterinsightsV1alpha1IssueAssignmentSchema = t.Object(
  {
    displayName: t.Optional(
      t.String({
        description:
          'Immutable. Display name of the assigned issue. This field is set at time of analyis and immutable since then.',
      }),
    ),
    issue: t.Optional(t.String({ description: 'Resource name of the assigned issue.' })),
    score: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Score indicating the likelihood of the issue assignment. currently bounded on [0,1].',
      }),
    ),
  },
  { description: 'Information about the issue.' },
)

export const GoogleCloudContactcenterinsightsV1alpha1IssueMatchDataSchema = t.Object(
  { issueAssignment: t.Optional(GoogleCloudContactcenterinsightsV1alpha1IssueAssignmentSchema) },
  { description: 'The data for an issue match annotation.' },
)

export const GoogleCloudContactcenterinsightsV1alpha1PhraseMatchDataSchema = t.Object(
  {
    displayName: t.Optional(
      t.String({ description: 'The human-readable name of the phrase matcher.' }),
    ),
    phraseMatcher: t.Optional(
      t.String({ description: 'The unique identifier (the resource name) of the phrase matcher.' }),
    ),
  },
  {
    description:
      'The data for a matched phrase matcher. Represents information identifying a phrase matcher for a given match.',
  },
)

export const GoogleCloudContactcenterinsightsV1alpha1SilenceDataSchema = t.Object(
  {},
  { description: 'The data for a silence annotation.' },
)

export const GoogleCloudContactcenterinsightsV1alpha1CallAnnotationSchema = t.Object(
  {
    annotationEndBoundary: t.Optional(
      GoogleCloudContactcenterinsightsV1alpha1AnnotationBoundarySchema,
    ),
    annotationStartBoundary: t.Optional(
      GoogleCloudContactcenterinsightsV1alpha1AnnotationBoundarySchema,
    ),
    channelTag: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The channel of the audio where the annotation occurs. For single-channel audio, this field is not populated.',
      }),
    ),
    entityMentionData: t.Optional(GoogleCloudContactcenterinsightsV1alpha1EntityMentionDataSchema),
    holdData: t.Optional(GoogleCloudContactcenterinsightsV1alpha1HoldDataSchema),
    intentMatchData: t.Optional(GoogleCloudContactcenterinsightsV1alpha1IntentMatchDataSchema),
    interruptionData: t.Optional(GoogleCloudContactcenterinsightsV1alpha1InterruptionDataSchema),
    issueMatchData: t.Optional(GoogleCloudContactcenterinsightsV1alpha1IssueMatchDataSchema),
    phraseMatchData: t.Optional(GoogleCloudContactcenterinsightsV1alpha1PhraseMatchDataSchema),
    sentimentData: t.Optional(GoogleCloudContactcenterinsightsV1alpha1SentimentDataSchema),
    silenceData: t.Optional(GoogleCloudContactcenterinsightsV1alpha1SilenceDataSchema),
  },
  { description: 'A piece of metadata that applies to a window of a call.' },
)

export const GoogleCloudContactcenterinsightsV1alpha1EntitySchema = t.Object(
  {
    displayName: t.Optional(t.String({ description: 'The representative name for the entity.' })),
    metadata: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Metadata associated with the entity. For most entity types, the metadata is a Wikipedia URL (`wikipedia_url`) and Knowledge Graph MID (`mid`), if they are available. For the metadata associated with other entity types, see the Type table below.',
      }),
    ),
    salience: t.Optional(
      t.Number({
        format: 'float',
        description:
          'The salience score associated with the entity in the [0, 1.0] range. The salience score for an entity provides information about the importance or centrality of that entity to the entire document text. Scores closer to 0 are less salient, while scores closer to 1.0 are highly salient.',
      }),
    ),
    sentiment: t.Optional(GoogleCloudContactcenterinsightsV1alpha1SentimentDataSchema),
    type: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'The entity type.', default: undefined },
      ),
    ),
  },
  {
    description:
      'The data for an entity annotation. Represents a phrase in the conversation that is a known entity, such as a person, an organization, or location.',
  },
)

export const GoogleCloudContactcenterinsightsV1alpha1IntentSchema = t.Object(
  {
    displayName: t.Optional(t.String({ description: 'The human-readable name of the intent.' })),
    id: t.Optional(t.String({ description: 'The unique identifier of the intent.' })),
  },
  {
    description:
      'The data for an intent. Represents a detected intent in the conversation, for example MAKES_PROMISE.',
  },
)

export const GoogleCloudContactcenterinsightsV1alpha1IssueModelResultSchema = t.Object(
  {
    issueModel: t.Optional(
      t.String({
        description:
          'Issue model that generates the result. Format: projects/{project}/locations/{location}/issueModels/{issue_model}',
      }),
    ),
    issues: t.Optional(
      t.Array(GoogleCloudContactcenterinsightsV1alpha1IssueAssignmentSchema, {
        description: 'All the matched issues.',
      }),
    ),
  },
  { description: 'Issue Modeling result on a conversation.' },
)

export const GoogleCloudContactcenterinsightsV1alpha1ConversationLevelSentimentSchema = t.Object(
  {
    channelTag: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The channel of the audio that the data applies to.',
      }),
    ),
    sentimentData: t.Optional(GoogleCloudContactcenterinsightsV1alpha1SentimentDataSchema),
  },
  { description: 'One channel of conversation-level sentiment data.' },
)

export const GoogleCloudContactcenterinsightsV1alpha1AnalysisResultCallAnalysisMetadataSchema =
  t.Object(
    {
      annotations: t.Optional(
        t.Array(GoogleCloudContactcenterinsightsV1alpha1CallAnnotationSchema, {
          description: 'A list of call annotations that apply to this call.',
        }),
      ),
      entities: t.Optional(
        t.Record(t.String(), GoogleCloudContactcenterinsightsV1alpha1EntitySchema, {
          description: 'All the entities in the call.',
        }),
      ),
      intents: t.Optional(
        t.Record(t.String(), GoogleCloudContactcenterinsightsV1alpha1IntentSchema, {
          description: 'All the matched intents in the call.',
        }),
      ),
      issueModelResult: t.Optional(GoogleCloudContactcenterinsightsV1alpha1IssueModelResultSchema),
      phraseMatchers: t.Optional(
        t.Record(t.String(), GoogleCloudContactcenterinsightsV1alpha1PhraseMatchDataSchema, {
          description: 'All the matched phrase matchers in the call.',
        }),
      ),
      sentiments: t.Optional(
        t.Array(GoogleCloudContactcenterinsightsV1alpha1ConversationLevelSentimentSchema, {
          description: 'Overall conversation-level sentiment for each channel of the call.',
        }),
      ),
    },
    { description: 'Call-specific metadata created during analysis.' },
  )

export const GoogleCloudContactcenterinsightsV1alpha1AnalysisResultSchema = t.Object(
  {
    callAnalysisMetadata: t.Optional(
      GoogleCloudContactcenterinsightsV1alpha1AnalysisResultCallAnalysisMetadataSchema,
    ),
    endTime: t.Optional(t.String({ description: 'The time at which the analysis ended.' })),
  },
  { description: 'The result of an analysis.' },
)

export const GoogleCloudContactcenterinsightsV1alpha1AnnotatorSelectorSchema = t.Object(
  {
    issueModels: t.Optional(
      t.Array(t.String(), {
        description:
          'The issue model to run. If not provided, the most recently deployed topic model will be used. The provided issue model will only be used for inference if the issue model is deployed and if run_issue_model_annotator is set to true. If more than one issue model is provided, only the first provided issue model will be used for inference.',
      }),
    ),
    phraseMatchers: t.Optional(
      t.Array(t.String(), {
        description:
          'The list of phrase matchers to run. If not provided, all active phrase matchers will be used. If inactive phrase matchers are provided, they will not be used. Phrase matchers will be run only if run_phrase_matcher_annotator is set to true. Format: projects/{project}/locations/{location}/phraseMatchers/{phrase_matcher}',
      }),
    ),
    runEntityAnnotator: t.Optional(
      t.Boolean({ description: 'Whether to run the entity annotator.' }),
    ),
    runIntentAnnotator: t.Optional(
      t.Boolean({ description: 'Whether to run the intent annotator.' }),
    ),
    runInterruptionAnnotator: t.Optional(
      t.Boolean({ description: 'Whether to run the interruption annotator.' }),
    ),
    runIssueModelAnnotator: t.Optional(
      t.Boolean({
        description:
          'Whether to run the issue model annotator. A model should have already been deployed for this to take effect.',
      }),
    ),
    runPhraseMatcherAnnotator: t.Optional(
      t.Boolean({ description: 'Whether to run the active phrase matcher annotator(s).' }),
    ),
    runSentimentAnnotator: t.Optional(
      t.Boolean({ description: 'Whether to run the sentiment annotator.' }),
    ),
    runSilenceAnnotator: t.Optional(
      t.Boolean({ description: 'Whether to run the silence annotator.' }),
    ),
  },
  { description: 'Selector of all available annotators and phrase matchers to run.' },
)

export const GoogleCloudContactcenterinsightsV1alpha1AnalysisSchema = t.Object(
  {
    analysisResult: t.ReadonlyOptional(
      GoogleCloudContactcenterinsightsV1alpha1AnalysisResultSchema,
    ),
    annotatorSelector: t.Optional(GoogleCloudContactcenterinsightsV1alpha1AnnotatorSelectorSchema),
    createTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The time at which the analysis was created, which occurs when the long-running operation completes.',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Immutable. The resource name of the analysis. Format: projects/{project}/locations/{location}/conversations/{conversation}/analyses/{analysis}',
      }),
    ),
    requestTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time at which the analysis was requested.',
        readOnly: true,
      }),
    ),
  },
  { description: 'The analysis resource.' },
)

export const GoogleCloudContactcenterinsightsV1alpha1AnswerFeedbackSchema = t.Object(
  {
    clicked: t.Optional(
      t.Boolean({
        description: 'Indicates whether an answer or item was clicked by the human agent.',
      }),
    ),
    correctnessLevel: t.Optional(
      t.UnionEnum(
        ['CORRECTNESS_LEVEL_UNSPECIFIED', 'NOT_CORRECT', 'PARTIALLY_CORRECT', 'FULLY_CORRECT'],
        { description: 'The correctness level of an answer.', default: undefined },
      ),
    ),
    displayed: t.Optional(
      t.Boolean({
        description:
          'Indicates whether an answer or item was displayed to the human agent in the agent desktop UI.',
      }),
    ),
  },
  { description: 'The feedback that the customer has about a certain answer in the conversation.' },
)

export const GoogleCloudContactcenterinsightsV1alpha1ArticleSuggestionDataSchema = t.Object(
  {
    confidenceScore: t.Optional(
      t.Number({
        format: 'float',
        description:
          "The system's confidence score that this article is a good match for this conversation, ranging from 0.0 (completely uncertain) to 1.0 (completely certain).",
      }),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Map that contains metadata about the Article Suggestion and the document that it originates from.',
      }),
    ),
    queryRecord: t.Optional(
      t.String({
        description:
          'The name of the answer record. Format: projects/{project}/locations/{location}/answerRecords/{answer_record}',
      }),
    ),
    source: t.Optional(
      t.String({
        description:
          'The knowledge document that this answer was extracted from. Format: projects/{project}/knowledgeBases/{knowledge_base}/documents/{document}',
      }),
    ),
    title: t.Optional(t.String({ description: 'Article title.' })),
    uri: t.Optional(t.String({ description: 'Article URI.' })),
  },
  { description: 'Agent Assist Article Suggestion data.' },
)

export const GoogleCloudContactcenterinsightsV1alpha1BulkAnalyzeConversationsRequestSchema =
  t.Object(
    {
      analysisPercentage: t.Optional(
        t.Number({
          format: 'float',
          description:
            'Required. Percentage of selected conversation to analyze, between [0, 100].',
        }),
      ),
      annotatorSelector: t.Optional(
        GoogleCloudContactcenterinsightsV1alpha1AnnotatorSelectorSchema,
      ),
      filter: t.Optional(
        t.String({
          description: 'Required. Filter used to select the subset of conversations to analyze.',
        }),
      ),
      parent: t.Optional(
        t.String({ description: 'Required. The parent resource to create analyses in.' }),
      ),
    },
    { description: 'The request to analyze conversations in bulk.' },
  )

export const GoogleCloudContactcenterinsightsV1alpha1BulkAnalyzeConversationsMetadataSchema =
  t.Object(
    {
      completedAnalysesCount: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'The number of requested analyses that have completed successfully so far.',
        }),
      ),
      createTime: t.Optional(t.String({ description: 'The time the operation was created.' })),
      endTime: t.Optional(t.String({ description: 'The time the operation finished running.' })),
      failedAnalysesCount: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'The number of requested analyses that have failed so far.',
        }),
      ),
      request: t.Optional(
        GoogleCloudContactcenterinsightsV1alpha1BulkAnalyzeConversationsRequestSchema,
      ),
      totalRequestedAnalysesCount: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'Total number of analyses requested. Computed by the number of conversations returned by `filter` multiplied by `analysis_percentage` in the request.',
        }),
      ),
    },
    { description: 'The metadata for a bulk analyze conversations operation.' },
  )

export const GoogleCloudContactcenterinsightsV1alpha1BulkAnalyzeConversationsResponseSchema =
  t.Object(
    {
      failedAnalysisCount: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Count of failed analyses.',
        }),
      ),
      successfulAnalysisCount: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Count of successful analyses.',
        }),
      ),
    },
    { description: 'The response for a bulk analyze conversations operation.' },
  )

export const GoogleCloudContactcenterinsightsV1alpha1ConversationCallMetadataSchema = t.Object(
  {
    agentChannel: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The audio channel that contains the agent.',
      }),
    ),
    customerChannel: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The audio channel that contains the customer.',
      }),
    ),
  },
  { description: 'Call-specific metadata.' },
)

export const GoogleCloudContactcenterinsightsV1alpha1DialogflowSourceSchema = t.Object(
  {
    audioUri: t.Optional(
      t.String({
        description:
          'Cloud Storage URI that points to a file that contains the conversation audio.',
      }),
    ),
    dialogflowConversation: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The name of the Dialogflow conversation that this conversation resource is derived from. Format: projects/{project}/locations/{location}/conversations/{conversation}',
        readOnly: true,
      }),
    ),
  },
  { description: 'A Dialogflow source of conversation data.' },
)

export const GoogleCloudContactcenterinsightsV1alpha1GcsSourceSchema = t.Object(
  {
    audioUri: t.Optional(
      t.String({
        description:
          'Cloud Storage URI that points to a file that contains the conversation audio.',
      }),
    ),
    transcriptUri: t.Optional(
      t.String({
        description:
          'Immutable. Cloud Storage URI that points to a file that contains the conversation transcript.',
      }),
    ),
  },
  { description: 'A Cloud Storage source of conversation data.' },
)

export const GoogleCloudContactcenterinsightsV1alpha1ConversationDataSourceSchema = t.Object(
  {
    dialogflowSource: t.Optional(GoogleCloudContactcenterinsightsV1alpha1DialogflowSourceSchema),
    gcsSource: t.Optional(GoogleCloudContactcenterinsightsV1alpha1GcsSourceSchema),
  },
  { description: 'The conversation source, which is a combination of transcript and audio.' },
)

export const GoogleCloudContactcenterinsightsV1alpha1DialogflowIntentSchema = t.Object(
  { displayName: t.Optional(t.String({ description: 'The human-readable name of the intent.' })) },
  {
    description:
      'The data for a Dialogflow intent. Represents a detected intent in the conversation, e.g. MAKES_PROMISE.',
  },
)

export const GoogleCloudContactcenterinsightsV1alpha1DialogflowInteractionDataSchema = t.Object(
  {
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description:
          'The confidence of the match ranging from 0.0 (completely uncertain) to 1.0 (completely certain).',
      }),
    ),
    dialogflowIntentId: t.Optional(
      t.String({
        description:
          'The Dialogflow intent resource path. Format: projects/{project}/agent/{agent}/intents/{intent}',
      }),
    ),
  },
  { description: 'Dialogflow interaction data.' },
)

export const GoogleCloudContactcenterinsightsV1alpha1FaqAnswerDataSchema = t.Object(
  {
    answer: t.Optional(
      t.String({ description: 'The piece of text from the `source` knowledge base document.' }),
    ),
    confidenceScore: t.Optional(
      t.Number({
        format: 'float',
        description:
          "The system's confidence score that this answer is a good match for this conversation, ranging from 0.0 (completely uncertain) to 1.0 (completely certain).",
      }),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Map that contains metadata about the FAQ answer and the document that it originates from.',
      }),
    ),
    queryRecord: t.Optional(
      t.String({
        description:
          'The name of the answer record. Format: projects/{project}/locations/{location}/answerRecords/{answer_record}',
      }),
    ),
    question: t.Optional(t.String({ description: 'The corresponding FAQ question.' })),
    source: t.Optional(
      t.String({
        description:
          'The knowledge document that this answer was extracted from. Format: projects/{project}/knowledgeBases/{knowledge_base}/documents/{document}.',
      }),
    ),
  },
  { description: 'Agent Assist frequently-asked-question answer data.' },
)

export const GoogleCloudContactcenterinsightsV1alpha1SmartComposeSuggestionDataSchema = t.Object(
  {
    confidenceScore: t.Optional(
      t.Number({
        format: 'double',
        description:
          "The system's confidence score that this suggestion is a good match for this conversation, ranging from 0.0 (completely uncertain) to 1.0 (completely certain).",
      }),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Map that contains metadata about the Smart Compose suggestion and the document from which it originates.',
      }),
    ),
    queryRecord: t.Optional(
      t.String({
        description:
          'The name of the answer record. Format: projects/{project}/locations/{location}/answerRecords/{answer_record}',
      }),
    ),
    suggestion: t.Optional(t.String({ description: 'The content of the suggestion.' })),
  },
  { description: 'Agent Assist Smart Compose suggestion data.' },
)

export const GoogleCloudContactcenterinsightsV1alpha1SmartReplyDataSchema = t.Object(
  {
    confidenceScore: t.Optional(
      t.Number({
        format: 'double',
        description:
          "The system's confidence score that this reply is a good match for this conversation, ranging from 0.0 (completely uncertain) to 1.0 (completely certain).",
      }),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Map that contains metadata about the Smart Reply and the document from which it originates.',
      }),
    ),
    queryRecord: t.Optional(
      t.String({
        description:
          'The name of the answer record. Format: projects/{project}/locations/{location}/answerRecords/{answer_record}',
      }),
    ),
    reply: t.Optional(t.String({ description: 'The content of the reply.' })),
  },
  { description: 'Agent Assist Smart Reply data.' },
)

export const GoogleCloudContactcenterinsightsV1alpha1RuntimeAnnotationSchema = t.Object(
  {
    annotationId: t.Optional(
      t.String({
        description:
          'The unique identifier of the annotation. Format: projects/{project}/locations/{location}/conversationDatasets/{dataset}/conversationDataItems/{data_item}/conversationAnnotations/{annotation}',
      }),
    ),
    answerFeedback: t.Optional(GoogleCloudContactcenterinsightsV1alpha1AnswerFeedbackSchema),
    articleSuggestion: t.Optional(
      GoogleCloudContactcenterinsightsV1alpha1ArticleSuggestionDataSchema,
    ),
    createTime: t.Optional(
      t.String({ description: 'The time at which this annotation was created.' }),
    ),
    dialogflowInteraction: t.Optional(
      GoogleCloudContactcenterinsightsV1alpha1DialogflowInteractionDataSchema,
    ),
    endBoundary: t.Optional(GoogleCloudContactcenterinsightsV1alpha1AnnotationBoundarySchema),
    faqAnswer: t.Optional(GoogleCloudContactcenterinsightsV1alpha1FaqAnswerDataSchema),
    smartComposeSuggestion: t.Optional(
      GoogleCloudContactcenterinsightsV1alpha1SmartComposeSuggestionDataSchema,
    ),
    smartReply: t.Optional(GoogleCloudContactcenterinsightsV1alpha1SmartReplyDataSchema),
    startBoundary: t.Optional(GoogleCloudContactcenterinsightsV1alpha1AnnotationBoundarySchema),
  },
  { description: 'An annotation that was generated during the customer and agent interaction.' },
)

export const GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegmentDialogflowSegmentMetadataSchema =
  t.Object(
    {
      smartReplyAllowlistCovered: t.Optional(
        t.Boolean({
          description:
            'Whether the transcript segment was covered under the configured smart reply allowlist in Agent Assist.',
        }),
      ),
    },
    { description: 'Metadata from Dialogflow relating to the current transcript segment.' },
  )

export const GoogleCloudContactcenterinsightsV1alpha1ConversationParticipantSchema = t.Object(
  {
    dialogflowParticipant: t.Optional(
      t.String({
        description:
          'Deprecated. Use `dialogflow_participant_name` instead. The name of the Dialogflow participant. Format: projects/{project}/locations/{location}/conversations/{conversation}/participants/{participant}',
      }),
    ),
    dialogflowParticipantName: t.Optional(
      t.String({
        description:
          'The name of the participant provided by Dialogflow. Format: projects/{project}/locations/{location}/conversations/{conversation}/participants/{participant}',
      }),
    ),
    obfuscatedExternalUserId: t.Optional(
      t.String({ description: 'Obfuscated user ID from Dialogflow.' }),
    ),
    role: t.Optional(
      t.UnionEnum(['ROLE_UNSPECIFIED', 'HUMAN_AGENT', 'AUTOMATED_AGENT', 'END_USER', 'ANY_AGENT'], {
        description: 'The role of the participant.',
        default: undefined,
      }),
    ),
    userId: t.Optional(
      t.String({ description: 'A user-specified ID representing the participant.' }),
    ),
  },
  { description: 'The call participant speaking for a given utterance.' },
)

export const GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegmentWordInfoSchema =
  t.Object(
    {
      confidence: t.Optional(
        t.Number({
          format: 'float',
          description:
            'A confidence estimate between 0.0 and 1.0 of the fidelity of this word. A default value of 0.0 indicates that the value is unset.',
        }),
      ),
      endOffset: t.Optional(
        t.String({
          description:
            'Time offset of the end of this word relative to the beginning of the total conversation.',
        }),
      ),
      startOffset: t.Optional(
        t.String({
          description:
            'Time offset of the start of this word relative to the beginning of the total conversation.',
        }),
      ),
      word: t.Optional(
        t.String({
          description: 'The word itself. Includes punctuation marks that surround the word.',
        }),
      ),
    },
    { description: 'Word-level info for words in a transcript.' },
  )

export const GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegmentSchema =
  t.Object(
    {
      channelTag: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            "For conversations derived from multi-channel audio, this is the channel number corresponding to the audio from that channel. For audioChannelCount = N, its output values can range from '1' to 'N'. A channel tag of 0 indicates that the audio is mono.",
        }),
      ),
      confidence: t.Optional(
        t.Number({
          format: 'float',
          description:
            'A confidence estimate between 0.0 and 1.0 of the fidelity of this segment. A default value of 0.0 indicates that the value is unset.',
        }),
      ),
      dialogflowSegmentMetadata: t.Optional(
        GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegmentDialogflowSegmentMetadataSchema,
      ),
      languageCode: t.Optional(
        t.String({
          description:
            'The language code of this segment as a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag. Example: "en-US".',
        }),
      ),
      messageTime: t.Optional(
        t.String({ description: 'The time that the message occurred, if provided.' }),
      ),
      segmentParticipant: t.Optional(
        GoogleCloudContactcenterinsightsV1alpha1ConversationParticipantSchema,
      ),
      sentiment: t.Optional(GoogleCloudContactcenterinsightsV1alpha1SentimentDataSchema),
      text: t.Optional(t.String({ description: 'The text of this segment.' })),
      words: t.Optional(
        t.Array(
          GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegmentWordInfoSchema,
          { description: 'A list of the word-specific information for each word in the segment.' },
        ),
      ),
    },
    { description: 'A segment of a full transcript.' },
  )

export const GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptSchema = t.Object(
  {
    transcriptSegments: t.Optional(
      t.Array(
        GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegmentSchema,
        { description: 'A list of sequential transcript segments that comprise the conversation.' },
      ),
    ),
  },
  { description: 'A message representing the transcript of a conversation.' },
)

export const GoogleCloudContactcenterinsightsV1alpha1ConversationSchema = t.Object(
  {
    agentId: t.Optional(
      t.String({
        description:
          'An opaque, user-specified string representing the human agent who handled the conversation.',
      }),
    ),
    callMetadata: t.Optional(
      GoogleCloudContactcenterinsightsV1alpha1ConversationCallMetadataSchema,
    ),
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time at which the conversation was created.',
        readOnly: true,
      }),
    ),
    dataSource: t.Optional(GoogleCloudContactcenterinsightsV1alpha1ConversationDataSourceSchema),
    dialogflowIntents: t.ReadonlyOptional(
      t.Record(t.String(), GoogleCloudContactcenterinsightsV1alpha1DialogflowIntentSchema, {
        description:
          'Output only. All the matched Dialogflow intents in the call. The key corresponds to a Dialogflow intent, format: projects/{project}/agent/{agent}/intents/{intent}',
        readOnly: true,
      }),
    ),
    duration: t.ReadonlyOptional(
      t.String({ description: 'Output only. The duration of the conversation.', readOnly: true }),
    ),
    expireTime: t.Optional(
      t.String({
        description:
          'The time at which this conversation should expire. After this time, the conversation data and any associated analyses will be deleted.',
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'A map for the user to specify any custom fields. A maximum of 20 labels per conversation is allowed, with a maximum of 256 characters per entry.',
      }),
    ),
    languageCode: t.Optional(
      t.String({ description: 'A user-specified language code for the conversation.' }),
    ),
    latestAnalysis: t.ReadonlyOptional(GoogleCloudContactcenterinsightsV1alpha1AnalysisSchema),
    medium: t.Optional(
      t.UnionEnum(['MEDIUM_UNSPECIFIED', 'PHONE_CALL', 'CHAT'], {
        description:
          'Immutable. The conversation medium, if unspecified will default to PHONE_CALL.',
        default: undefined,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Immutable. The resource name of the conversation. Format: projects/{project}/locations/{location}/conversations/{conversation}',
      }),
    ),
    obfuscatedUserId: t.Optional(
      t.String({ description: 'Obfuscated user ID which the customer sent to us.' }),
    ),
    runtimeAnnotations: t.ReadonlyOptional(
      t.Array(GoogleCloudContactcenterinsightsV1alpha1RuntimeAnnotationSchema, {
        description:
          'Output only. The annotations that were generated during the customer and agent interaction.',
        readOnly: true,
      }),
    ),
    startTime: t.Optional(t.String({ description: 'The time at which the conversation started.' })),
    transcript: t.ReadonlyOptional(
      GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptSchema,
    ),
    ttl: t.Optional(
      t.String({
        description:
          'Input only. The TTL for this resource. If specified, then this TTL will be used to calculate the expire time.',
      }),
    ),
    turnCount: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. The number of turns in the conversation.',
        readOnly: true,
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The most recent time at which the conversation was updated.',
        readOnly: true,
      }),
    ),
  },
  { description: 'The conversation resource.' },
)

export const GoogleCloudContactcenterinsightsV1alpha1CreateAnalysisOperationMetadataSchema =
  t.Object(
    {
      annotatorSelector: t.ReadonlyOptional(
        GoogleCloudContactcenterinsightsV1alpha1AnnotatorSelectorSchema,
      ),
      conversation: t.ReadonlyOptional(
        t.String({
          description: 'Output only. The Conversation that this Analysis Operation belongs to.',
          readOnly: true,
        }),
      ),
      createTime: t.ReadonlyOptional(
        t.String({
          description: 'Output only. The time the operation was created.',
          readOnly: true,
        }),
      ),
      endTime: t.ReadonlyOptional(
        t.String({
          description: 'Output only. The time the operation finished running.',
          readOnly: true,
        }),
      ),
    },
    { description: 'Metadata for a create analysis operation.' },
  )

export const GoogleCloudContactcenterinsightsV1alpha1IssueModelInputDataConfigSchema = t.Object(
  {
    filter: t.Optional(
      t.String({
        description:
          'A filter to reduce the conversations used for training the model to a specific subset.',
      }),
    ),
    medium: t.Optional(
      t.UnionEnum(['MEDIUM_UNSPECIFIED', 'PHONE_CALL', 'CHAT'], {
        description:
          'Medium of conversations used in training data. This field is being deprecated. To specify the medium to be used in training a new issue model, set the `medium` field on `filter`.',
        default: undefined,
      }),
    ),
    trainingConversationsCount: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Number of conversations used in training. Output only.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Configs for the input data used to create the issue model.' },
)

export const GoogleCloudContactcenterinsightsV1alpha1IssueModelLabelStatsIssueStatsSchema =
  t.Object(
    {
      displayName: t.Optional(t.String({ description: 'Display name of the issue.' })),
      issue: t.Optional(
        t.String({
          description:
            'Issue resource. Format: projects/{project}/locations/{location}/issueModels/{issue_model}/issues/{issue}',
        }),
      ),
      labeledConversationsCount: t.Optional(
        t.String({
          description: 'Number of conversations attached to the issue at this point in time.',
        }),
      ),
    },
    { description: 'Aggregated statistics about an issue.' },
  )

export const GoogleCloudContactcenterinsightsV1alpha1IssueModelLabelStatsSchema = t.Object(
  {
    analyzedConversationsCount: t.Optional(
      t.String({
        description: 'Number of conversations the issue model has analyzed at this point in time.',
      }),
    ),
    issueStats: t.Optional(
      t.Record(
        t.String(),
        GoogleCloudContactcenterinsightsV1alpha1IssueModelLabelStatsIssueStatsSchema,
        { description: "Statistics on each issue. Key is the issue's resource name." },
      ),
    ),
    unclassifiedConversationsCount: t.Optional(
      t.String({
        description:
          'Number of analyzed conversations for which no issue was applicable at this point in time.',
      }),
    ),
  },
  { description: 'Aggregated statistics about an issue model.' },
)

export const GoogleCloudContactcenterinsightsV1alpha1IssueModelSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time at which this issue model was created.',
        readOnly: true,
      }),
    ),
    displayName: t.Optional(
      t.String({ description: 'The representative name for the issue model.' }),
    ),
    inputDataConfig: t.Optional(
      GoogleCloudContactcenterinsightsV1alpha1IssueModelInputDataConfigSchema,
    ),
    issueCount: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Number of issues in this issue model.',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Immutable. The resource name of the issue model. Format: projects/{project}/locations/{location}/issueModels/{issue_model}',
      }),
    ),
    state: t.ReadonlyOptional(
      t.UnionEnum(
        ['STATE_UNSPECIFIED', 'UNDEPLOYED', 'DEPLOYING', 'DEPLOYED', 'UNDEPLOYING', 'DELETING'],
        { description: 'Output only. State of the model.', readOnly: true, default: undefined },
      ),
    ),
    trainingStats: t.ReadonlyOptional(
      GoogleCloudContactcenterinsightsV1alpha1IssueModelLabelStatsSchema,
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The most recent time at which the issue model was updated.',
        readOnly: true,
      }),
    ),
  },
  { description: 'The issue model resource.' },
)

export const GoogleCloudContactcenterinsightsV1alpha1CreateIssueModelRequestSchema = t.Object(
  {
    issueModel: t.Optional(GoogleCloudContactcenterinsightsV1alpha1IssueModelSchema),
    parent: t.Optional(
      t.String({ description: 'Required. The parent resource of the issue model.' }),
    ),
  },
  { description: 'The request to create an issue model.' },
)

export const GoogleCloudContactcenterinsightsV1alpha1CreateIssueModelMetadataSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The time the operation was created.', readOnly: true }),
    ),
    endTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
    request: t.Optional(GoogleCloudContactcenterinsightsV1alpha1CreateIssueModelRequestSchema),
  },
  { description: 'Metadata for creating an issue model.' },
)

export const GoogleCloudContactcenterinsightsV1alpha1DeleteIssueModelRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Required. The name of the issue model to delete.' })),
  },
  { description: 'The request to delete an issue model.' },
)

export const GoogleCloudContactcenterinsightsV1alpha1DeleteIssueModelMetadataSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The time the operation was created.', readOnly: true }),
    ),
    endTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
    request: t.Optional(GoogleCloudContactcenterinsightsV1alpha1DeleteIssueModelRequestSchema),
  },
  { description: 'Metadata for deleting an issue model.' },
)

export const GoogleCloudContactcenterinsightsV1alpha1DeployIssueModelRequestSchema = t.Object(
  { name: t.Optional(t.String({ description: 'Required. The issue model to deploy.' })) },
  { description: 'The request to deploy an issue model.' },
)

export const GoogleCloudContactcenterinsightsV1alpha1DeployIssueModelMetadataSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The time the operation was created.', readOnly: true }),
    ),
    endTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
    request: t.Optional(GoogleCloudContactcenterinsightsV1alpha1DeployIssueModelRequestSchema),
  },
  { description: 'Metadata for deploying an issue model.' },
)

export const GoogleCloudContactcenterinsightsV1alpha1DeployIssueModelResponseSchema = t.Object(
  {},
  { description: 'The response to deploy an issue model.' },
)

export const GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataRequestBigQueryDestinationSchema =
  t.Object(
    {
      dataset: t.Optional(
        t.String({
          description:
            'Required. The name of the BigQuery dataset that the snapshot result should be exported to. If this dataset does not exist, the export call returns an INVALID_ARGUMENT error.',
        }),
      ),
      projectId: t.Optional(
        t.String({
          description:
            'A project ID or number. If specified, then export will attempt to write data to this project instead of the resource project. Otherwise, the resource project will be used.',
        }),
      ),
      table: t.Optional(
        t.String({
          description:
            'The BigQuery table name to which the insights data should be written. If this table does not exist, the export call returns an INVALID_ARGUMENT error.',
        }),
      ),
    },
    { description: 'A BigQuery Table Reference.' },
  )

export const GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataRequestSchema = t.Object(
  {
    bigQueryDestination: t.Optional(
      GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataRequestBigQueryDestinationSchema,
    ),
    filter: t.Optional(
      t.String({
        description:
          'A filter to reduce results to a specific subset. Useful for exporting conversations with specific properties.',
      }),
    ),
    kmsKey: t.Optional(
      t.String({
        description:
          'A fully qualified KMS key name for BigQuery tables protected by CMEK. Format: projects/{project}/locations/{location}/keyRings/{keyring}/cryptoKeys/{key}/cryptoKeyVersions/{version}',
      }),
    ),
    parent: t.Optional(
      t.String({ description: 'Required. The parent resource to export data from.' }),
    ),
    writeDisposition: t.Optional(
      t.UnionEnum(['WRITE_DISPOSITION_UNSPECIFIED', 'WRITE_TRUNCATE', 'WRITE_APPEND'], {
        description: 'Options for what to do if the destination table already exists.',
        default: undefined,
      }),
    ),
  },
  { description: 'The request to export insights.' },
)

export const GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataMetadataSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The time the operation was created.', readOnly: true }),
    ),
    endTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
    partialErrors: t.Optional(
      t.Array(GoogleRpcStatusSchema, {
        description:
          'Partial errors during export operation that might cause the operation output to be incomplete.',
      }),
    ),
    request: t.Optional(GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataRequestSchema),
  },
  { description: 'Metadata for an export insights operation.' },
)

export const GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataResponseSchema = t.Object(
  {},
  { description: 'Response for an export insights operation.' },
)

export const GoogleCloudContactcenterinsightsV1alpha1IngestConversationsMetadataIngestConversationsStatsSchema =
  t.Object(
    {
      duplicatesSkippedCount: t.ReadonlyOptional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'Output only. The number of objects skipped because another conversation with the same transcript uri had already been ingested.',
          readOnly: true,
        }),
      ),
      failedIngestCount: t.ReadonlyOptional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'Output only. The number of objects which were unable to be ingested due to errors. The errors are populated in the partial_errors field.',
          readOnly: true,
        }),
      ),
      processedObjectCount: t.ReadonlyOptional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Output only. The number of objects processed during the ingest operation.',
          readOnly: true,
        }),
      ),
      successfulIngestCount: t.ReadonlyOptional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'Output only. The number of new conversations added during this ingest operation.',
          readOnly: true,
        }),
      ),
    },
    { description: 'Statistics for IngestConversations operation.' },
  )

export const GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestConversationConfigSchema =
  t.Object(
    {
      agentId: t.Optional(
        t.String({
          description:
            'An opaque, user-specified string representing the human agent who handled the conversations.',
        }),
      ),
    },
    { description: 'Configuration that applies to all conversations.' },
  )

export const GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestGcsSourceSchema =
  t.Object(
    {
      bucketUri: t.Optional(
        t.String({ description: 'Required. The Cloud Storage bucket containing source objects.' }),
      ),
    },
    { description: 'Configuration for Cloud Storage bucket sources.' },
  )

export const GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestTranscriptObjectConfigSchema =
  t.Object(
    {
      medium: t.Optional(
        t.UnionEnum(['MEDIUM_UNSPECIFIED', 'PHONE_CALL', 'CHAT'], {
          description: 'Required. The medium transcript objects represent.',
          default: undefined,
        }),
      ),
    },
    { description: 'Configuration for processing transcript objects.' },
  )

export const GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestSchema = t.Object(
  {
    conversationConfig: t.Optional(
      GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestConversationConfigSchema,
    ),
    gcsSource: t.Optional(
      GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestGcsSourceSchema,
    ),
    parent: t.Optional(
      t.String({ description: 'Required. The parent resource for new conversations.' }),
    ),
    transcriptObjectConfig: t.Optional(
      GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestTranscriptObjectConfigSchema,
    ),
  },
  { description: 'The request to ingest conversations.' },
)

export const GoogleCloudContactcenterinsightsV1alpha1IngestConversationsMetadataSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The time the operation was created.', readOnly: true }),
    ),
    endTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
    ingestConversationsStats: t.ReadonlyOptional(
      GoogleCloudContactcenterinsightsV1alpha1IngestConversationsMetadataIngestConversationsStatsSchema,
    ),
    partialErrors: t.ReadonlyOptional(
      t.Array(GoogleRpcStatusSchema, {
        description:
          'Output only. Partial errors during ingest operation that might cause the operation output to be incomplete.',
        readOnly: true,
      }),
    ),
    request: t.ReadonlyOptional(
      GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestSchema,
    ),
  },
  { description: 'The metadata for an IngestConversations operation.' },
)

export const GoogleCloudContactcenterinsightsV1alpha1IngestConversationsResponseSchema = t.Object(
  {},
  { description: 'The response to an IngestConversations operation.' },
)

export const GoogleCloudContactcenterinsightsV1alpha1RedactionConfigSchema = t.Object(
  {
    deidentifyTemplate: t.Optional(
      t.String({
        description:
          'The fully-qualified DLP deidentify template resource name. Format: `projects/{project}/deidentifyTemplates/{template}`',
      }),
    ),
    inspectTemplate: t.Optional(
      t.String({
        description:
          'The fully-qualified DLP inspect template resource name. Format: `projects/{project}/inspectTemplates/{template}`',
      }),
    ),
  },
  { description: 'DLP resources used for redaction while ingesting conversations.' },
)

export const GoogleCloudContactcenterinsightsV1alpha1UndeployIssueModelRequestSchema = t.Object(
  { name: t.Optional(t.String({ description: 'Required. The issue model to undeploy.' })) },
  { description: 'The request to undeploy an issue model.' },
)

export const GoogleCloudContactcenterinsightsV1alpha1UndeployIssueModelMetadataSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The time the operation was created.', readOnly: true }),
    ),
    endTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
    request: t.Optional(GoogleCloudContactcenterinsightsV1alpha1UndeployIssueModelRequestSchema),
  },
  { description: 'Metadata for undeploying an issue model.' },
)

export const GoogleCloudContactcenterinsightsV1alpha1UndeployIssueModelResponseSchema = t.Object(
  {},
  { description: 'The response to undeploy an issue model.' },
)

export const GoogleCloudContactcenterinsightsV1alpha1UploadConversationRequestSchema = t.Object(
  {
    conversation: t.Optional(GoogleCloudContactcenterinsightsV1alpha1ConversationSchema),
    conversationId: t.Optional(
      t.String({
        description:
          "Optional. A unique ID for the new conversation. This ID will become the final component of the conversation's resource name. If no ID is specified, a server-generated ID will be used. This value should be 4-64 characters and must match the regular expression `^[a-z0-9-]{4,64}$`. Valid characters are `a-z-`",
      }),
    ),
    parent: t.Optional(
      t.String({ description: 'Required. The parent resource of the conversation.' }),
    ),
    redactionConfig: t.Optional(GoogleCloudContactcenterinsightsV1alpha1RedactionConfigSchema),
  },
  { description: 'Request to upload a conversation.' },
)

export const GoogleCloudContactcenterinsightsV1alpha1UploadConversationMetadataSchema = t.Object(
  {
    analysisOperation: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The operation name for a successfully created analysis operation, if any.',
        readOnly: true,
      }),
    ),
    appliedRedactionConfig: t.ReadonlyOptional(
      GoogleCloudContactcenterinsightsV1alpha1RedactionConfigSchema,
    ),
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The time the operation was created.', readOnly: true }),
    ),
    endTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
    request: t.ReadonlyOptional(
      GoogleCloudContactcenterinsightsV1alpha1UploadConversationRequestSchema,
    ),
  },
  { description: 'The metadata for an UploadConversation operation.' },
)

export const GoogleLongrunningOperationSchema = t.Object(
  {
    done: t.Optional(
      t.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: t.Optional(GoogleRpcStatusSchema),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      }),
    ),
  },
  {
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export const GoogleLongrunningListOperationsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(t.String({ description: 'The standard List next-page token.' })),
    operations: t.Optional(
      t.Array(GoogleLongrunningOperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  { description: 'The response message for Operations.ListOperations.' },
)

export const GoogleProtobufEmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)
