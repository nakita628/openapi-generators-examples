import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const GoogleCloudContactcenterinsightsV1AnnotationBoundarySchema = Schema.Struct({
  transcriptIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The index in the sequence of transcribed pieces of the conversation where the boundary is located. This index starts at zero.',
    }),
  ),
  wordIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The word index of this boundary with respect to the first word in the transcript piece. This index starts at zero.',
    }),
  ),
}).annotate({
  description: 'A point in a conversation that marks the start or the end of an annotation.',
})

export type GoogleCloudContactcenterinsightsV1AnnotationBoundary = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1AnnotationBoundarySchema
>

export const GoogleCloudContactcenterinsightsV1SentimentDataSchema = Schema.Struct({
  magnitude: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'A non-negative number from 0 to infinity which represents the abolute magnitude of sentiment regardless of score.',
    }),
  ),
  score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The sentiment score between -1.0 (negative) and 1.0 (positive).' }),
  ),
}).annotate({ description: 'The data for a sentiment annotation.' })

export type GoogleCloudContactcenterinsightsV1SentimentData = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1SentimentDataSchema
>

export const GoogleCloudContactcenterinsightsV1EntityMentionDataSchema = Schema.Struct({
  entityUniqueId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The key of this entity in conversation entities. Can be used to retrieve the exact `Entity` this mention is attached to.',
    }),
  ),
  sentiment: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1SentimentDataSchema.annotate({
      description: 'Sentiment expressed for this mention of the entity.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['MENTION_TYPE_UNSPECIFIED', 'PROPER', 'COMMON']).annotate({
      description: 'The type of the entity mention.',
    }),
  ),
}).annotate({
  description:
    'The data for an entity mention annotation. This represents a mention of an `Entity` in the conversation.',
})

export type GoogleCloudContactcenterinsightsV1EntityMentionData = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1EntityMentionDataSchema
>

export const GoogleCloudContactcenterinsightsV1HoldDataSchema = Schema.Struct({}).annotate({
  description: 'The data for a hold annotation.',
})

export type GoogleCloudContactcenterinsightsV1HoldData = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1HoldDataSchema
>

export const GoogleCloudContactcenterinsightsV1IntentMatchDataSchema = Schema.Struct({
  intentUniqueId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The id of the matched intent. Can be used to retrieve the corresponding intent information.',
    }),
  ),
}).annotate({
  description:
    'The data for an intent match. Represents an intent match for a text segment in the conversation. A text segment can be part of a sentence, a complete sentence, or an utterance with multiple sentences.',
})

export type GoogleCloudContactcenterinsightsV1IntentMatchData = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1IntentMatchDataSchema
>

export const GoogleCloudContactcenterinsightsV1InterruptionDataSchema = Schema.Struct({}).annotate({
  description: 'The data for an interruption annotation.',
})

export type GoogleCloudContactcenterinsightsV1InterruptionData = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1InterruptionDataSchema
>

export const GoogleCloudContactcenterinsightsV1IssueAssignmentSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. Display name of the assigned issue. This field is set at time of analyis and immutable since then.',
    }),
  ),
  issue: Schema.optionalKey(
    Schema.String.annotate({ description: 'Resource name of the assigned issue.' }),
  ),
  score: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Score indicating the likelihood of the issue assignment. currently bounded on [0,1].',
    }),
  ),
}).annotate({ description: 'Information about the issue.' })

export type GoogleCloudContactcenterinsightsV1IssueAssignment = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1IssueAssignmentSchema
>

export const GoogleCloudContactcenterinsightsV1IssueMatchDataSchema = Schema.Struct({
  issueAssignment: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1IssueAssignmentSchema.annotate({
      description: "Information about the issue's assignment.",
    }),
  ),
}).annotate({ description: 'The data for an issue match annotation.' })

export type GoogleCloudContactcenterinsightsV1IssueMatchData = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1IssueMatchDataSchema
>

export const GoogleCloudContactcenterinsightsV1PhraseMatchDataSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The human-readable name of the phrase matcher.' }),
  ),
  phraseMatcher: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier (the resource name) of the phrase matcher.',
    }),
  ),
}).annotate({
  description:
    'The data for a matched phrase matcher. Represents information identifying a phrase matcher for a given match.',
})

export type GoogleCloudContactcenterinsightsV1PhraseMatchData = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1PhraseMatchDataSchema
>

export const GoogleCloudContactcenterinsightsV1SilenceDataSchema = Schema.Struct({}).annotate({
  description: 'The data for a silence annotation.',
})

export type GoogleCloudContactcenterinsightsV1SilenceData = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1SilenceDataSchema
>

export const GoogleCloudContactcenterinsightsV1CallAnnotationSchema = Schema.Struct({
  annotationEndBoundary: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1AnnotationBoundarySchema.annotate({
      description: 'The boundary in the conversation where the annotation ends, inclusive.',
    }),
  ),
  annotationStartBoundary: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1AnnotationBoundarySchema.annotate({
      description: 'The boundary in the conversation where the annotation starts, inclusive.',
    }),
  ),
  channelTag: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The channel of the audio where the annotation occurs. For single-channel audio, this field is not populated.',
    }),
  ),
  entityMentionData: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1EntityMentionDataSchema.annotate({
      description: 'Data specifying an entity mention.',
    }),
  ),
  holdData: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1HoldDataSchema.annotate({
      description: 'Data specifying a hold.',
    }),
  ),
  intentMatchData: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1IntentMatchDataSchema.annotate({
      description: 'Data specifying an intent match.',
    }),
  ),
  interruptionData: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1InterruptionDataSchema.annotate({
      description: 'Data specifying an interruption.',
    }),
  ),
  issueMatchData: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1IssueMatchDataSchema.annotate({
      description: 'Data specifying an issue match.',
    }),
  ),
  phraseMatchData: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1PhraseMatchDataSchema.annotate({
      description: 'Data specifying a phrase match.',
    }),
  ),
  sentimentData: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1SentimentDataSchema.annotate({
      description: 'Data specifying sentiment.',
    }),
  ),
  silenceData: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1SilenceDataSchema.annotate({
      description: 'Data specifying silence.',
    }),
  ),
}).annotate({ description: 'A piece of metadata that applies to a window of a call.' })

export type GoogleCloudContactcenterinsightsV1CallAnnotation = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1CallAnnotationSchema
>

export const GoogleCloudContactcenterinsightsV1EntitySchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The representative name for the entity.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Metadata associated with the entity. For most entity types, the metadata is a Wikipedia URL (`wikipedia_url`) and Knowledge Graph MID (`mid`), if they are available. For the metadata associated with other entity types, see the Type table below.',
    }),
  ),
  salience: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The salience score associated with the entity in the [0, 1.0] range. The salience score for an entity provides information about the importance or centrality of that entity to the entire document text. Scores closer to 0 are less salient, while scores closer to 1.0 are highly salient.',
    }),
  ),
  sentiment: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1SentimentDataSchema.annotate({
      description: 'The aggregate sentiment expressed for this entity in the conversation.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'The entity type.' }),
  ),
}).annotate({
  description:
    'The data for an entity annotation. Represents a phrase in the conversation that is a known entity, such as a person, an organization, or location.',
})

export type GoogleCloudContactcenterinsightsV1Entity = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1EntitySchema
>

export const GoogleCloudContactcenterinsightsV1IntentSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The human-readable name of the intent.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique identifier of the intent.' }),
  ),
}).annotate({
  description:
    'The data for an intent. Represents a detected intent in the conversation, for example MAKES_PROMISE.',
})

export type GoogleCloudContactcenterinsightsV1Intent = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1IntentSchema
>

export const GoogleCloudContactcenterinsightsV1IssueModelResultSchema = Schema.Struct({
  issueModel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Issue model that generates the result. Format: projects/{project}/locations/{location}/issueModels/{issue_model}',
    }),
  ),
  issues: Schema.optionalKey(
    Schema.Array(GoogleCloudContactcenterinsightsV1IssueAssignmentSchema).annotate({
      description: 'All the matched issues.',
    }),
  ),
}).annotate({ description: 'Issue Modeling result on a conversation.' })

export type GoogleCloudContactcenterinsightsV1IssueModelResult = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1IssueModelResultSchema
>

export const GoogleCloudContactcenterinsightsV1ConversationLevelSentimentSchema = Schema.Struct({
  channelTag: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The channel of the audio that the data applies to.',
    }),
  ),
  sentimentData: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1SentimentDataSchema.annotate({
      description: 'Data specifying sentiment.',
    }),
  ),
}).annotate({ description: 'One channel of conversation-level sentiment data.' })

export type GoogleCloudContactcenterinsightsV1ConversationLevelSentiment = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1ConversationLevelSentimentSchema
>

export const GoogleCloudContactcenterinsightsV1AnalysisResultCallAnalysisMetadataSchema =
  Schema.Struct({
    annotations: Schema.optionalKey(
      Schema.Array(GoogleCloudContactcenterinsightsV1CallAnnotationSchema).annotate({
        description: 'A list of call annotations that apply to this call.',
      }),
    ),
    entities: Schema.optionalKey(
      Schema.Record(Schema.String, GoogleCloudContactcenterinsightsV1EntitySchema).annotate({
        description: 'All the entities in the call.',
      }),
    ),
    intents: Schema.optionalKey(
      Schema.Record(Schema.String, GoogleCloudContactcenterinsightsV1IntentSchema).annotate({
        description: 'All the matched intents in the call.',
      }),
    ),
    issueModelResult: Schema.optionalKey(
      GoogleCloudContactcenterinsightsV1IssueModelResultSchema.annotate({
        description: 'Overall conversation-level issue modeling result.',
      }),
    ),
    phraseMatchers: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        GoogleCloudContactcenterinsightsV1PhraseMatchDataSchema,
      ).annotate({ description: 'All the matched phrase matchers in the call.' }),
    ),
    sentiments: Schema.optionalKey(
      Schema.Array(GoogleCloudContactcenterinsightsV1ConversationLevelSentimentSchema).annotate({
        description: 'Overall conversation-level sentiment for each channel of the call.',
      }),
    ),
  }).annotate({ description: 'Call-specific metadata created during analysis.' })

export type GoogleCloudContactcenterinsightsV1AnalysisResultCallAnalysisMetadata =
  Schema.Schema.Type<
    typeof GoogleCloudContactcenterinsightsV1AnalysisResultCallAnalysisMetadataSchema
  >

export const GoogleCloudContactcenterinsightsV1AnalysisResultSchema = Schema.Struct({
  callAnalysisMetadata: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1AnalysisResultCallAnalysisMetadataSchema.annotate({
      description: 'Call-specific metadata created by the analysis.',
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time at which the analysis ended.' }),
  ),
}).annotate({ description: 'The result of an analysis.' })

export type GoogleCloudContactcenterinsightsV1AnalysisResult = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1AnalysisResultSchema
>

export const GoogleCloudContactcenterinsightsV1AnnotatorSelectorSchema = Schema.Struct({
  issueModels: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The issue model to run. If not provided, the most recently deployed topic model will be used. The provided issue model will only be used for inference if the issue model is deployed and if run_issue_model_annotator is set to true. If more than one issue model is provided, only the first provided issue model will be used for inference.',
    }),
  ),
  phraseMatchers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The list of phrase matchers to run. If not provided, all active phrase matchers will be used. If inactive phrase matchers are provided, they will not be used. Phrase matchers will be run only if run_phrase_matcher_annotator is set to true. Format: projects/{project}/locations/{location}/phraseMatchers/{phrase_matcher}',
    }),
  ),
  runEntityAnnotator: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether to run the entity annotator.' }),
  ),
  runIntentAnnotator: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether to run the intent annotator.' }),
  ),
  runInterruptionAnnotator: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether to run the interruption annotator.' }),
  ),
  runIssueModelAnnotator: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether to run the issue model annotator. A model should have already been deployed for this to take effect.',
    }),
  ),
  runPhraseMatcherAnnotator: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to run the active phrase matcher annotator(s).',
    }),
  ),
  runSentimentAnnotator: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether to run the sentiment annotator.' }),
  ),
  runSilenceAnnotator: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether to run the silence annotator.' }),
  ),
}).annotate({ description: 'Selector of all available annotators and phrase matchers to run.' })

export type GoogleCloudContactcenterinsightsV1AnnotatorSelector = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1AnnotatorSelectorSchema
>

export const GoogleCloudContactcenterinsightsV1AnalysisSchema = Schema.Struct({
  analysisResult: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1AnalysisResultSchema.annotate({
      description:
        'Output only. The result of the analysis, which is populated when the analysis finishes.',
      readOnly: true,
    }),
  ),
  annotatorSelector: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1AnnotatorSelectorSchema.annotate({
      description:
        'To select the annotators to run and the phrase matchers to use (if any). If not specified, all annotators will be run.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The time at which the analysis was created, which occurs when the long-running operation completes.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The resource name of the analysis. Format: projects/{project}/locations/{location}/conversations/{conversation}/analyses/{analysis}',
    }),
  ),
  requestTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time at which the analysis was requested.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'The analysis resource.' })

export type GoogleCloudContactcenterinsightsV1Analysis = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1AnalysisSchema
>

export const GoogleCloudContactcenterinsightsV1AnswerFeedbackSchema = Schema.Struct({
  clicked: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether an answer or item was clicked by the human agent.',
    }),
  ),
  correctnessLevel: Schema.optionalKey(
    Schema.Literals([
      'CORRECTNESS_LEVEL_UNSPECIFIED',
      'NOT_CORRECT',
      'PARTIALLY_CORRECT',
      'FULLY_CORRECT',
    ]).annotate({ description: 'The correctness level of an answer.' }),
  ),
  displayed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether an answer or item was displayed to the human agent in the agent desktop UI.',
    }),
  ),
}).annotate({
  description: 'The feedback that the customer has about a certain answer in the conversation.',
})

export type GoogleCloudContactcenterinsightsV1AnswerFeedback = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1AnswerFeedbackSchema
>

export const GoogleCloudContactcenterinsightsV1ArticleSuggestionDataSchema = Schema.Struct({
  confidenceScore: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        "The system's confidence score that this article is a good match for this conversation, ranging from 0.0 (completely uncertain) to 1.0 (completely certain).",
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Map that contains metadata about the Article Suggestion and the document that it originates from.',
    }),
  ),
  queryRecord: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the answer record. Format: projects/{project}/locations/{location}/answerRecords/{answer_record}',
    }),
  ),
  source: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The knowledge document that this answer was extracted from. Format: projects/{project}/knowledgeBases/{knowledge_base}/documents/{document}',
    }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Article title.' })),
  uri: Schema.optionalKey(Schema.String.annotate({ description: 'Article URI.' })),
}).annotate({ description: 'Agent Assist Article Suggestion data.' })

export type GoogleCloudContactcenterinsightsV1ArticleSuggestionData = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1ArticleSuggestionDataSchema
>

export const GoogleCloudContactcenterinsightsV1BulkAnalyzeConversationsRequestSchema =
  Schema.Struct({
    analysisPercentage: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({
        description: 'Required. Percentage of selected conversation to analyze, between [0, 100].',
      }),
    ),
    annotatorSelector: Schema.optionalKey(
      GoogleCloudContactcenterinsightsV1AnnotatorSelectorSchema.annotate({
        description:
          'To select the annotators to run and the phrase matchers to use (if any). If not specified, all annotators will be run.',
      }),
    ),
    filter: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Required. Filter used to select the subset of conversations to analyze.',
      }),
    ),
    parent: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Required. The parent resource to create analyses in.',
      }),
    ),
  }).annotate({ description: 'The request to analyze conversations in bulk.' })

export type GoogleCloudContactcenterinsightsV1BulkAnalyzeConversationsRequest = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1BulkAnalyzeConversationsRequestSchema
>

export const GoogleCloudContactcenterinsightsV1BulkAnalyzeConversationsMetadataSchema =
  Schema.Struct({
    completedAnalysesCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The number of requested analyses that have completed successfully so far.',
      }),
    ),
    createTime: Schema.optionalKey(
      Schema.String.annotate({ description: 'The time the operation was created.' }),
    ),
    endTime: Schema.optionalKey(
      Schema.String.annotate({ description: 'The time the operation finished running.' }),
    ),
    failedAnalysesCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The number of requested analyses that have failed so far.',
      }),
    ),
    request: Schema.optionalKey(
      GoogleCloudContactcenterinsightsV1BulkAnalyzeConversationsRequestSchema.annotate({
        description: 'The original request for bulk analyze.',
      }),
    ),
    totalRequestedAnalysesCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Total number of analyses requested. Computed by the number of conversations returned by `filter` multiplied by `analysis_percentage` in the request.',
      }),
    ),
  }).annotate({ description: 'The metadata for a bulk analyze conversations operation.' })

export type GoogleCloudContactcenterinsightsV1BulkAnalyzeConversationsMetadata = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1BulkAnalyzeConversationsMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1BulkAnalyzeConversationsResponseSchema =
  Schema.Struct({
    failedAnalysisCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'Count of failed analyses.' }),
    ),
    successfulAnalysisCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Count of successful analyses.',
      }),
    ),
  }).annotate({ description: 'The response for a bulk analyze conversations operation.' })

export type GoogleCloudContactcenterinsightsV1BulkAnalyzeConversationsResponse = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1BulkAnalyzeConversationsResponseSchema
>

export const GoogleCloudContactcenterinsightsV1IssueModelLabelStatsIssueStatsSchema = Schema.Struct(
  {
    displayName: Schema.optionalKey(
      Schema.String.annotate({ description: 'Display name of the issue.' }),
    ),
    issue: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Issue resource. Format: projects/{project}/locations/{location}/issueModels/{issue_model}/issues/{issue}',
      }),
    ),
    labeledConversationsCount: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Number of conversations attached to the issue at this point in time.',
      }),
    ),
  },
).annotate({ description: 'Aggregated statistics about an issue.' })

export type GoogleCloudContactcenterinsightsV1IssueModelLabelStatsIssueStats = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1IssueModelLabelStatsIssueStatsSchema
>

export const GoogleCloudContactcenterinsightsV1IssueModelLabelStatsSchema = Schema.Struct({
  analyzedConversationsCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Number of conversations the issue model has analyzed at this point in time.',
    }),
  ),
  issueStats: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      GoogleCloudContactcenterinsightsV1IssueModelLabelStatsIssueStatsSchema,
    ).annotate({ description: "Statistics on each issue. Key is the issue's resource name." }),
  ),
  unclassifiedConversationsCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Number of analyzed conversations for which no issue was applicable at this point in time.',
    }),
  ),
}).annotate({ description: 'Aggregated statistics about an issue model.' })

export type GoogleCloudContactcenterinsightsV1IssueModelLabelStats = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1IssueModelLabelStatsSchema
>

export const GoogleCloudContactcenterinsightsV1CalculateIssueModelStatsResponseSchema =
  Schema.Struct({
    currentStats: Schema.optionalKey(
      GoogleCloudContactcenterinsightsV1IssueModelLabelStatsSchema.annotate({
        description:
          'The latest label statistics for the queried issue model. Includes results on both training data and data labeled after deployment.',
      }),
    ),
  }).annotate({ description: "Response of querying an issue model's statistics." })

export type GoogleCloudContactcenterinsightsV1CalculateIssueModelStatsResponse = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1CalculateIssueModelStatsResponseSchema
>

export const GoogleCloudContactcenterinsightsV1CalculateStatsResponseTimeSeriesIntervalSchema =
  Schema.Struct({
    conversationCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The number of conversations created in this interval.',
      }),
    ),
    startTime: Schema.optionalKey(
      Schema.String.annotate({ description: 'The start time of this interval.' }),
    ),
  }).annotate({ description: 'A single interval in a time series.' })

export type GoogleCloudContactcenterinsightsV1CalculateStatsResponseTimeSeriesInterval =
  Schema.Schema.Type<
    typeof GoogleCloudContactcenterinsightsV1CalculateStatsResponseTimeSeriesIntervalSchema
  >

export const GoogleCloudContactcenterinsightsV1CalculateStatsResponseTimeSeriesSchema =
  Schema.Struct({
    intervalDuration: Schema.optionalKey(
      Schema.String.annotate({ description: 'The duration of each interval.' }),
    ),
    points: Schema.optionalKey(
      Schema.Array(
        GoogleCloudContactcenterinsightsV1CalculateStatsResponseTimeSeriesIntervalSchema,
      ).annotate({
        description:
          'An ordered list of intervals from earliest to latest, where each interval represents the number of conversations that transpired during the time window.',
      }),
    ),
  }).annotate({ description: 'A time series representing conversations over time.' })

export type GoogleCloudContactcenterinsightsV1CalculateStatsResponseTimeSeries = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1CalculateStatsResponseTimeSeriesSchema
>

export const GoogleCloudContactcenterinsightsV1CalculateStatsResponseSchema = Schema.Struct({
  averageDuration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The average duration of all conversations. The average is calculated using only conversations that have a time duration.',
    }),
  ),
  averageTurnCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The average number of turns per conversation.',
    }),
  ),
  conversationCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of conversations.',
    }),
  ),
  conversationCountTimeSeries: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1CalculateStatsResponseTimeSeriesSchema.annotate({
      description:
        'A time series representing the count of conversations created over time that match that requested filter criteria.',
    }),
  ),
  customHighlighterMatches: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'A map associating each custom highlighter resource name with its respective number of matches in the set of conversations.',
    }),
  ),
  issueMatches: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'A map associating each issue resource name with its respective number of matches in the set of conversations. Key has the format: `projects//locations//issueModels//issues/` Deprecated, use `issue_matches_stats` field instead.',
    }),
  ),
  issueMatchesStats: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      GoogleCloudContactcenterinsightsV1IssueModelLabelStatsIssueStatsSchema,
    ).annotate({
      description:
        'A map associating each issue resource name with its respective number of matches in the set of conversations. Key has the format: `projects//locations//issueModels//issues/`',
    }),
  ),
  smartHighlighterMatches: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'A map associating each smart highlighter display name with its respective number of matches in the set of conversations.',
    }),
  ),
}).annotate({ description: 'The response for calculating conversation statistics.' })

export type GoogleCloudContactcenterinsightsV1CalculateStatsResponse = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1CalculateStatsResponseSchema
>

export const GoogleCloudContactcenterinsightsV1ConversationCallMetadataSchema = Schema.Struct({
  agentChannel: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The audio channel that contains the agent.',
    }),
  ),
  customerChannel: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The audio channel that contains the customer.',
    }),
  ),
}).annotate({ description: 'Call-specific metadata.' })

export type GoogleCloudContactcenterinsightsV1ConversationCallMetadata = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1ConversationCallMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1DialogflowSourceSchema = Schema.Struct({
  audioUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Cloud Storage URI that points to a file that contains the conversation audio.',
    }),
  ),
  dialogflowConversation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The name of the Dialogflow conversation that this conversation resource is derived from. Format: projects/{project}/locations/{location}/conversations/{conversation}',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'A Dialogflow source of conversation data.' })

export type GoogleCloudContactcenterinsightsV1DialogflowSource = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1DialogflowSourceSchema
>

export const GoogleCloudContactcenterinsightsV1GcsSourceSchema = Schema.Struct({
  audioUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Cloud Storage URI that points to a file that contains the conversation audio.',
    }),
  ),
  transcriptUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. Cloud Storage URI that points to a file that contains the conversation transcript.',
    }),
  ),
}).annotate({ description: 'A Cloud Storage source of conversation data.' })

export type GoogleCloudContactcenterinsightsV1GcsSource = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1GcsSourceSchema
>

export const GoogleCloudContactcenterinsightsV1ConversationDataSourceSchema = Schema.Struct({
  dialogflowSource: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1DialogflowSourceSchema.annotate({
      description: 'The source when the conversation comes from Dialogflow.',
    }),
  ),
  gcsSource: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1GcsSourceSchema.annotate({
      description: 'A Cloud Storage location specification for the audio and transcript.',
    }),
  ),
}).annotate({
  description: 'The conversation source, which is a combination of transcript and audio.',
})

export type GoogleCloudContactcenterinsightsV1ConversationDataSource = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1ConversationDataSourceSchema
>

export const GoogleCloudContactcenterinsightsV1DialogflowIntentSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The human-readable name of the intent.' }),
  ),
}).annotate({
  description:
    'The data for a Dialogflow intent. Represents a detected intent in the conversation, e.g. MAKES_PROMISE.',
})

export type GoogleCloudContactcenterinsightsV1DialogflowIntent = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1DialogflowIntentSchema
>

export const GoogleCloudContactcenterinsightsV1DialogflowInteractionDataSchema = Schema.Struct({
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The confidence of the match ranging from 0.0 (completely uncertain) to 1.0 (completely certain).',
    }),
  ),
  dialogflowIntentId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Dialogflow intent resource path. Format: projects/{project}/agent/{agent}/intents/{intent}',
    }),
  ),
}).annotate({ description: 'Dialogflow interaction data.' })

export type GoogleCloudContactcenterinsightsV1DialogflowInteractionData = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1DialogflowInteractionDataSchema
>

export const GoogleCloudContactcenterinsightsV1FaqAnswerDataSchema = Schema.Struct({
  answer: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The piece of text from the `source` knowledge base document.',
    }),
  ),
  confidenceScore: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        "The system's confidence score that this answer is a good match for this conversation, ranging from 0.0 (completely uncertain) to 1.0 (completely certain).",
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Map that contains metadata about the FAQ answer and the document that it originates from.',
    }),
  ),
  queryRecord: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the answer record. Format: projects/{project}/locations/{location}/answerRecords/{answer_record}',
    }),
  ),
  question: Schema.optionalKey(
    Schema.String.annotate({ description: 'The corresponding FAQ question.' }),
  ),
  source: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The knowledge document that this answer was extracted from. Format: projects/{project}/knowledgeBases/{knowledge_base}/documents/{document}.',
    }),
  ),
}).annotate({ description: 'Agent Assist frequently-asked-question answer data.' })

export type GoogleCloudContactcenterinsightsV1FaqAnswerData = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1FaqAnswerDataSchema
>

export const GoogleCloudContactcenterinsightsV1SmartComposeSuggestionDataSchema = Schema.Struct({
  confidenceScore: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The system's confidence score that this suggestion is a good match for this conversation, ranging from 0.0 (completely uncertain) to 1.0 (completely certain).",
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Map that contains metadata about the Smart Compose suggestion and the document from which it originates.',
    }),
  ),
  queryRecord: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the answer record. Format: projects/{project}/locations/{location}/answerRecords/{answer_record}',
    }),
  ),
  suggestion: Schema.optionalKey(
    Schema.String.annotate({ description: 'The content of the suggestion.' }),
  ),
}).annotate({ description: 'Agent Assist Smart Compose suggestion data.' })

export type GoogleCloudContactcenterinsightsV1SmartComposeSuggestionData = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1SmartComposeSuggestionDataSchema
>

export const GoogleCloudContactcenterinsightsV1SmartReplyDataSchema = Schema.Struct({
  confidenceScore: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The system's confidence score that this reply is a good match for this conversation, ranging from 0.0 (completely uncertain) to 1.0 (completely certain).",
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Map that contains metadata about the Smart Reply and the document from which it originates.',
    }),
  ),
  queryRecord: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the answer record. Format: projects/{project}/locations/{location}/answerRecords/{answer_record}',
    }),
  ),
  reply: Schema.optionalKey(Schema.String.annotate({ description: 'The content of the reply.' })),
}).annotate({ description: 'Agent Assist Smart Reply data.' })

export type GoogleCloudContactcenterinsightsV1SmartReplyData = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1SmartReplyDataSchema
>

export const GoogleCloudContactcenterinsightsV1RuntimeAnnotationSchema = Schema.Struct({
  annotationId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier of the annotation. Format: projects/{project}/locations/{location}/conversationDatasets/{dataset}/conversationDataItems/{data_item}/conversationAnnotations/{annotation}',
    }),
  ),
  answerFeedback: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1AnswerFeedbackSchema.annotate({
      description: 'The feedback that the customer has about the answer in `data`.',
    }),
  ),
  articleSuggestion: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1ArticleSuggestionDataSchema.annotate({
      description: 'Agent Assist Article Suggestion data.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time at which this annotation was created.' }),
  ),
  dialogflowInteraction: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1DialogflowInteractionDataSchema.annotate({
      description: 'Dialogflow interaction data.',
    }),
  ),
  endBoundary: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1AnnotationBoundarySchema.annotate({
      description: 'The boundary in the conversation where the annotation ends, inclusive.',
    }),
  ),
  faqAnswer: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1FaqAnswerDataSchema.annotate({
      description: 'Agent Assist FAQ answer data.',
    }),
  ),
  smartComposeSuggestion: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1SmartComposeSuggestionDataSchema.annotate({
      description: 'Agent Assist Smart Compose suggestion data.',
    }),
  ),
  smartReply: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1SmartReplyDataSchema.annotate({
      description: 'Agent Assist Smart Reply data.',
    }),
  ),
  startBoundary: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1AnnotationBoundarySchema.annotate({
      description: 'The boundary in the conversation where the annotation starts, inclusive.',
    }),
  ),
}).annotate({
  description: 'An annotation that was generated during the customer and agent interaction.',
})

export type GoogleCloudContactcenterinsightsV1RuntimeAnnotation = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1RuntimeAnnotationSchema
>

export const GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentDialogflowSegmentMetadataSchema =
  Schema.Struct({
    smartReplyAllowlistCovered: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether the transcript segment was covered under the configured smart reply allowlist in Agent Assist.',
      }),
    ),
  }).annotate({
    description: 'Metadata from Dialogflow relating to the current transcript segment.',
  })

export type GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentDialogflowSegmentMetadata =
  Schema.Schema.Type<
    typeof GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentDialogflowSegmentMetadataSchema
  >

export const GoogleCloudContactcenterinsightsV1ConversationParticipantSchema = Schema.Struct({
  dialogflowParticipant: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Deprecated. Use `dialogflow_participant_name` instead. The name of the Dialogflow participant. Format: projects/{project}/locations/{location}/conversations/{conversation}/participants/{participant}',
    }),
  ),
  dialogflowParticipantName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the participant provided by Dialogflow. Format: projects/{project}/locations/{location}/conversations/{conversation}/participants/{participant}',
    }),
  ),
  obfuscatedExternalUserId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Obfuscated user ID from Dialogflow.' }),
  ),
  role: Schema.optionalKey(
    Schema.Literals([
      'ROLE_UNSPECIFIED',
      'HUMAN_AGENT',
      'AUTOMATED_AGENT',
      'END_USER',
      'ANY_AGENT',
    ]).annotate({ description: 'The role of the participant.' }),
  ),
  userId: Schema.optionalKey(
    Schema.String.annotate({ description: 'A user-specified ID representing the participant.' }),
  ),
}).annotate({ description: 'The call participant speaking for a given utterance.' })

export type GoogleCloudContactcenterinsightsV1ConversationParticipant = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1ConversationParticipantSchema
>

export const GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentWordInfoSchema =
  Schema.Struct({
    confidence: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({
        description:
          'A confidence estimate between 0.0 and 1.0 of the fidelity of this word. A default value of 0.0 indicates that the value is unset.',
      }),
    ),
    endOffset: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Time offset of the end of this word relative to the beginning of the total conversation.',
      }),
    ),
    startOffset: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Time offset of the start of this word relative to the beginning of the total conversation.',
      }),
    ),
    word: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The word itself. Includes punctuation marks that surround the word.',
      }),
    ),
  }).annotate({ description: 'Word-level info for words in a transcript.' })

export type GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentWordInfo =
  Schema.Schema.Type<
    typeof GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentWordInfoSchema
  >

export const GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentSchema =
  Schema.Struct({
    channelTag: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          "For conversations derived from multi-channel audio, this is the channel number corresponding to the audio from that channel. For audioChannelCount = N, its output values can range from '1' to 'N'. A channel tag of 0 indicates that the audio is mono.",
      }),
    ),
    confidence: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({
        description:
          'A confidence estimate between 0.0 and 1.0 of the fidelity of this segment. A default value of 0.0 indicates that the value is unset.',
      }),
    ),
    dialogflowSegmentMetadata: Schema.optionalKey(
      GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentDialogflowSegmentMetadataSchema.annotate(
        { description: 'CCAI metadata relating to the current transcript segment.' },
      ),
    ),
    languageCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The language code of this segment as a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag. Example: "en-US".',
      }),
    ),
    messageTime: Schema.optionalKey(
      Schema.String.annotate({ description: 'The time that the message occurred, if provided.' }),
    ),
    segmentParticipant: Schema.optionalKey(
      GoogleCloudContactcenterinsightsV1ConversationParticipantSchema.annotate({
        description: 'The participant of this segment.',
      }),
    ),
    sentiment: Schema.optionalKey(
      GoogleCloudContactcenterinsightsV1SentimentDataSchema.annotate({
        description: 'The sentiment for this transcript segment.',
      }),
    ),
    text: Schema.optionalKey(Schema.String.annotate({ description: 'The text of this segment.' })),
    words: Schema.optionalKey(
      Schema.Array(
        GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentWordInfoSchema,
      ).annotate({
        description: 'A list of the word-specific information for each word in the segment.',
      }),
    ),
  }).annotate({ description: 'A segment of a full transcript.' })

export type GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegment =
  Schema.Schema.Type<
    typeof GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentSchema
  >

export const GoogleCloudContactcenterinsightsV1ConversationTranscriptSchema = Schema.Struct({
  transcriptSegments: Schema.optionalKey(
    Schema.Array(
      GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentSchema,
    ).annotate({
      description: 'A list of sequential transcript segments that comprise the conversation.',
    }),
  ),
}).annotate({ description: 'A message representing the transcript of a conversation.' })

export type GoogleCloudContactcenterinsightsV1ConversationTranscript = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1ConversationTranscriptSchema
>

export const GoogleCloudContactcenterinsightsV1ConversationSchema = Schema.Struct({
  agentId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An opaque, user-specified string representing the human agent who handled the conversation.',
    }),
  ),
  callMetadata: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1ConversationCallMetadataSchema.annotate({
      description: 'Call-specific metadata.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time at which the conversation was created.',
      readOnly: true,
    }),
  ),
  dataSource: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1ConversationDataSourceSchema.annotate({
      description: 'The source of the audio and transcription for the conversation.',
    }),
  ),
  dialogflowIntents: Schema.optionalKey(
    Schema.Record(Schema.String, GoogleCloudContactcenterinsightsV1DialogflowIntentSchema).annotate(
      {
        description:
          'Output only. All the matched Dialogflow intents in the call. The key corresponds to a Dialogflow intent, format: projects/{project}/agent/{agent}/intents/{intent}',
        readOnly: true,
      },
    ),
  ),
  duration: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The duration of the conversation.',
      readOnly: true,
    }),
  ),
  expireTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time at which this conversation should expire. After this time, the conversation data and any associated analyses will be deleted.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'A map for the user to specify any custom fields. A maximum of 20 labels per conversation is allowed, with a maximum of 256 characters per entry.',
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'A user-specified language code for the conversation.' }),
  ),
  latestAnalysis: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1AnalysisSchema.annotate({
      description: "Output only. The conversation's latest analysis, if one exists.",
      readOnly: true,
    }),
  ),
  medium: Schema.optionalKey(
    Schema.Literals(['MEDIUM_UNSPECIFIED', 'PHONE_CALL', 'CHAT']).annotate({
      description: 'Immutable. The conversation medium, if unspecified will default to PHONE_CALL.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The resource name of the conversation. Format: projects/{project}/locations/{location}/conversations/{conversation}',
    }),
  ),
  obfuscatedUserId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Obfuscated user ID which the customer sent to us.' }),
  ),
  runtimeAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudContactcenterinsightsV1RuntimeAnnotationSchema).annotate({
      description:
        'Output only. The annotations that were generated during the customer and agent interaction.',
      readOnly: true,
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time at which the conversation started.' }),
  ),
  transcript: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1ConversationTranscriptSchema.annotate({
      description: 'Output only. The conversation transcript.',
      readOnly: true,
    }),
  ),
  ttl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Input only. The TTL for this resource. If specified, then this TTL will be used to calculate the expire time.',
    }),
  ),
  turnCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. The number of turns in the conversation.',
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The most recent time at which the conversation was updated.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'The conversation resource.' })

export type GoogleCloudContactcenterinsightsV1Conversation = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1ConversationSchema
>

export const GoogleCloudContactcenterinsightsV1CreateAnalysisOperationMetadataSchema =
  Schema.Struct({
    annotatorSelector: Schema.optionalKey(
      GoogleCloudContactcenterinsightsV1AnnotatorSelectorSchema.annotate({
        description: 'Output only. The annotator selector used for the analysis (if any).',
        readOnly: true,
      }),
    ),
    conversation: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Output only. The Conversation that this Analysis Operation belongs to.',
        readOnly: true,
      }),
    ),
    createTime: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Output only. The time the operation was created.',
        readOnly: true,
      }),
    ),
    endTime: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
  }).annotate({ description: 'Metadata for a create analysis operation.' })

export type GoogleCloudContactcenterinsightsV1CreateAnalysisOperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1CreateAnalysisOperationMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1IssueModelInputDataConfigSchema = Schema.Struct({
  filter: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A filter to reduce the conversations used for training the model to a specific subset.',
    }),
  ),
  medium: Schema.optionalKey(
    Schema.Literals(['MEDIUM_UNSPECIFIED', 'PHONE_CALL', 'CHAT']).annotate({
      description:
        'Medium of conversations used in training data. This field is being deprecated. To specify the medium to be used in training a new issue model, set the `medium` field on `filter`.',
    }),
  ),
  trainingConversationsCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Number of conversations used in training. Output only.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Configs for the input data used to create the issue model.' })

export type GoogleCloudContactcenterinsightsV1IssueModelInputDataConfig = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1IssueModelInputDataConfigSchema
>

export const GoogleCloudContactcenterinsightsV1IssueModelSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time at which this issue model was created.',
      readOnly: true,
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The representative name for the issue model.' }),
  ),
  inputDataConfig: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1IssueModelInputDataConfigSchema.annotate({
      description: 'Configs for the input data that used to create the issue model.',
    }),
  ),
  issueCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Number of issues in this issue model.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The resource name of the issue model. Format: projects/{project}/locations/{location}/issueModels/{issue_model}',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'UNDEPLOYED',
      'DEPLOYING',
      'DEPLOYED',
      'UNDEPLOYING',
      'DELETING',
    ]).annotate({ description: 'Output only. State of the model.', readOnly: true }),
  ),
  trainingStats: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1IssueModelLabelStatsSchema.annotate({
      description:
        "Output only. Immutable. The issue model's label statistics on its training data.",
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The most recent time at which the issue model was updated.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'The issue model resource.' })

export type GoogleCloudContactcenterinsightsV1IssueModel = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1IssueModelSchema
>

export const GoogleCloudContactcenterinsightsV1CreateIssueModelRequestSchema = Schema.Struct({
  issueModel: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1IssueModelSchema.annotate({
      description: 'Required. The issue model to create.',
    }),
  ),
  parent: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The parent resource of the issue model.' }),
  ),
}).annotate({ description: 'The request to create an issue model.' })

export type GoogleCloudContactcenterinsightsV1CreateIssueModelRequest = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1CreateIssueModelRequestSchema
>

export const GoogleCloudContactcenterinsightsV1CreateIssueModelMetadataSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the operation was created.',
      readOnly: true,
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the operation finished running.',
      readOnly: true,
    }),
  ),
  request: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1CreateIssueModelRequestSchema.annotate({
      description: 'The original request for creation.',
    }),
  ),
}).annotate({ description: 'Metadata for creating an issue model.' })

export type GoogleCloudContactcenterinsightsV1CreateIssueModelMetadata = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1CreateIssueModelMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1DeleteIssueModelRequestSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The name of the issue model to delete.' }),
  ),
}).annotate({ description: 'The request to delete an issue model.' })

export type GoogleCloudContactcenterinsightsV1DeleteIssueModelRequest = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1DeleteIssueModelRequestSchema
>

export const GoogleCloudContactcenterinsightsV1DeleteIssueModelMetadataSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the operation was created.',
      readOnly: true,
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the operation finished running.',
      readOnly: true,
    }),
  ),
  request: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1DeleteIssueModelRequestSchema.annotate({
      description: 'The original request for deletion.',
    }),
  ),
}).annotate({ description: 'Metadata for deleting an issue model.' })

export type GoogleCloudContactcenterinsightsV1DeleteIssueModelMetadata = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1DeleteIssueModelMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1DeployIssueModelRequestSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The issue model to deploy.' }),
  ),
}).annotate({ description: 'The request to deploy an issue model.' })

export type GoogleCloudContactcenterinsightsV1DeployIssueModelRequest = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1DeployIssueModelRequestSchema
>

export const GoogleCloudContactcenterinsightsV1DeployIssueModelMetadataSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the operation was created.',
      readOnly: true,
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the operation finished running.',
      readOnly: true,
    }),
  ),
  request: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1DeployIssueModelRequestSchema.annotate({
      description: 'The original request for deployment.',
    }),
  ),
}).annotate({ description: 'Metadata for deploying an issue model.' })

export type GoogleCloudContactcenterinsightsV1DeployIssueModelMetadata = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1DeployIssueModelMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1DeployIssueModelResponseSchema = Schema.Struct(
  {},
).annotate({ description: 'The response to deploy an issue model.' })

export type GoogleCloudContactcenterinsightsV1DeployIssueModelResponse = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1DeployIssueModelResponseSchema
>

export const GoogleCloudContactcenterinsightsV1ExactMatchConfigSchema = Schema.Struct({
  caseSensitive: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to consider case sensitivity when performing an exact match.',
    }),
  ),
}).annotate({ description: 'Exact match configuration.' })

export type GoogleCloudContactcenterinsightsV1ExactMatchConfig = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1ExactMatchConfigSchema
>

export const GoogleRpcStatusSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The status code, which should be an enum value of google.rpc.Code.',
    }),
  ),
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({
          description: 'Properties of the object. Contains field @type with type URL.',
        }),
      ),
    ).annotate({
      description:
        'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
    }),
  ),
}).annotate({
  description:
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
})

export type GoogleRpcStatus = Schema.Schema.Type<typeof GoogleRpcStatusSchema>

export const GoogleCloudContactcenterinsightsV1ExportInsightsDataRequestBigQueryDestinationSchema =
  Schema.Struct({
    dataset: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Required. The name of the BigQuery dataset that the snapshot result should be exported to. If this dataset does not exist, the export call returns an INVALID_ARGUMENT error.',
      }),
    ),
    projectId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A project ID or number. If specified, then export will attempt to write data to this project instead of the resource project. Otherwise, the resource project will be used.',
      }),
    ),
    table: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The BigQuery table name to which the insights data should be written. If this table does not exist, the export call returns an INVALID_ARGUMENT error.',
      }),
    ),
  }).annotate({ description: 'A BigQuery Table Reference.' })

export type GoogleCloudContactcenterinsightsV1ExportInsightsDataRequestBigQueryDestination =
  Schema.Schema.Type<
    typeof GoogleCloudContactcenterinsightsV1ExportInsightsDataRequestBigQueryDestinationSchema
  >

export const GoogleCloudContactcenterinsightsV1ExportInsightsDataRequestSchema = Schema.Struct({
  bigQueryDestination: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1ExportInsightsDataRequestBigQueryDestinationSchema.annotate({
      description: 'Specified if sink is a BigQuery table.',
    }),
  ),
  filter: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A filter to reduce results to a specific subset. Useful for exporting conversations with specific properties.',
    }),
  ),
  kmsKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A fully qualified KMS key name for BigQuery tables protected by CMEK. Format: projects/{project}/locations/{location}/keyRings/{keyring}/cryptoKeys/{key}/cryptoKeyVersions/{version}',
    }),
  ),
  parent: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The parent resource to export data from.' }),
  ),
  writeDisposition: Schema.optionalKey(
    Schema.Literals(['WRITE_DISPOSITION_UNSPECIFIED', 'WRITE_TRUNCATE', 'WRITE_APPEND']).annotate({
      description: 'Options for what to do if the destination table already exists.',
    }),
  ),
}).annotate({ description: 'The request to export insights.' })

export type GoogleCloudContactcenterinsightsV1ExportInsightsDataRequest = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1ExportInsightsDataRequestSchema
>

export const GoogleCloudContactcenterinsightsV1ExportInsightsDataMetadataSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the operation was created.',
      readOnly: true,
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the operation finished running.',
      readOnly: true,
    }),
  ),
  partialErrors: Schema.optionalKey(
    Schema.Array(GoogleRpcStatusSchema).annotate({
      description:
        'Partial errors during export operation that might cause the operation output to be incomplete.',
    }),
  ),
  request: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1ExportInsightsDataRequestSchema.annotate({
      description: 'The original request for export.',
    }),
  ),
}).annotate({ description: 'Metadata for an export insights operation.' })

export type GoogleCloudContactcenterinsightsV1ExportInsightsDataMetadata = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1ExportInsightsDataMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1ExportInsightsDataResponseSchema = Schema.Struct(
  {},
).annotate({ description: 'Response for an export insights operation.' })

export type GoogleCloudContactcenterinsightsV1ExportInsightsDataResponse = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1ExportInsightsDataResponseSchema
>

export const GoogleCloudContactcenterinsightsV1IngestConversationsMetadataIngestConversationsStatsSchema =
  Schema.Struct({
    duplicatesSkippedCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Output only. The number of objects skipped because another conversation with the same transcript uri had already been ingested.',
        readOnly: true,
      }),
    ),
    failedIngestCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Output only. The number of objects which were unable to be ingested due to errors. The errors are populated in the partial_errors field.',
        readOnly: true,
      }),
    ),
    processedObjectCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Output only. The number of objects processed during the ingest operation.',
        readOnly: true,
      }),
    ),
    successfulIngestCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Output only. The number of new conversations added during this ingest operation.',
        readOnly: true,
      }),
    ),
  }).annotate({ description: 'Statistics for IngestConversations operation.' })

export type GoogleCloudContactcenterinsightsV1IngestConversationsMetadataIngestConversationsStats =
  Schema.Schema.Type<
    typeof GoogleCloudContactcenterinsightsV1IngestConversationsMetadataIngestConversationsStatsSchema
  >

export const GoogleCloudContactcenterinsightsV1IngestConversationsRequestConversationConfigSchema =
  Schema.Struct({
    agentId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'An opaque, user-specified string representing the human agent who handled the conversations.',
      }),
    ),
  }).annotate({ description: 'Configuration that applies to all conversations.' })

export type GoogleCloudContactcenterinsightsV1IngestConversationsRequestConversationConfig =
  Schema.Schema.Type<
    typeof GoogleCloudContactcenterinsightsV1IngestConversationsRequestConversationConfigSchema
  >

export const GoogleCloudContactcenterinsightsV1IngestConversationsRequestGcsSourceSchema =
  Schema.Struct({
    bucketUri: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Required. The Cloud Storage bucket containing source objects.',
      }),
    ),
  }).annotate({ description: 'Configuration for Cloud Storage bucket sources.' })

export type GoogleCloudContactcenterinsightsV1IngestConversationsRequestGcsSource =
  Schema.Schema.Type<
    typeof GoogleCloudContactcenterinsightsV1IngestConversationsRequestGcsSourceSchema
  >

export const GoogleCloudContactcenterinsightsV1IngestConversationsRequestTranscriptObjectConfigSchema =
  Schema.Struct({
    medium: Schema.optionalKey(
      Schema.Literals(['MEDIUM_UNSPECIFIED', 'PHONE_CALL', 'CHAT']).annotate({
        description: 'Required. The medium transcript objects represent.',
      }),
    ),
  }).annotate({ description: 'Configuration for processing transcript objects.' })

export type GoogleCloudContactcenterinsightsV1IngestConversationsRequestTranscriptObjectConfig =
  Schema.Schema.Type<
    typeof GoogleCloudContactcenterinsightsV1IngestConversationsRequestTranscriptObjectConfigSchema
  >

export const GoogleCloudContactcenterinsightsV1IngestConversationsRequestSchema = Schema.Struct({
  conversationConfig: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1IngestConversationsRequestConversationConfigSchema.annotate({
      description: 'Configuration that applies to all conversations.',
    }),
  ),
  gcsSource: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1IngestConversationsRequestGcsSourceSchema.annotate({
      description: 'A cloud storage bucket source.',
    }),
  ),
  parent: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The parent resource for new conversations.' }),
  ),
  transcriptObjectConfig: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1IngestConversationsRequestTranscriptObjectConfigSchema.annotate(
      { description: 'Configuration for when `source` contains conversation transcripts.' },
    ),
  ),
}).annotate({ description: 'The request to ingest conversations.' })

export type GoogleCloudContactcenterinsightsV1IngestConversationsRequest = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1IngestConversationsRequestSchema
>

export const GoogleCloudContactcenterinsightsV1IngestConversationsMetadataSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the operation was created.',
      readOnly: true,
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the operation finished running.',
      readOnly: true,
    }),
  ),
  ingestConversationsStats: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1IngestConversationsMetadataIngestConversationsStatsSchema.annotate(
      { description: 'Output only. Statistics for IngestConversations operation.', readOnly: true },
    ),
  ),
  partialErrors: Schema.optionalKey(
    Schema.Array(GoogleRpcStatusSchema).annotate({
      description:
        'Output only. Partial errors during ingest operation that might cause the operation output to be incomplete.',
      readOnly: true,
    }),
  ),
  request: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1IngestConversationsRequestSchema.annotate({
      description: 'Output only. The original request for ingest.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'The metadata for an IngestConversations operation.' })

export type GoogleCloudContactcenterinsightsV1IngestConversationsMetadata = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1IngestConversationsMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1IngestConversationsResponseSchema = Schema.Struct(
  {},
).annotate({ description: 'The response to an IngestConversations operation.' })

export type GoogleCloudContactcenterinsightsV1IngestConversationsResponse = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1IngestConversationsResponseSchema
>

export const GoogleCloudContactcenterinsightsV1IssueSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time at which this issue was created.',
      readOnly: true,
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The representative name for the issue.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The resource name of the issue. Format: projects/{project}/locations/{location}/issueModels/{issue_model}/issues/{issue}',
    }),
  ),
  sampleUtterances: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Output only. Resource names of the sample representative utterances that match to this issue.',
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The most recent time that this issue was updated.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'The issue resource.' })

export type GoogleCloudContactcenterinsightsV1Issue = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1IssueSchema
>

export const GoogleCloudContactcenterinsightsV1ListAnalysesResponseSchema = Schema.Struct({
  analyses: Schema.optionalKey(
    Schema.Array(GoogleCloudContactcenterinsightsV1AnalysisSchema).annotate({
      description: 'The analyses that match the request.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
}).annotate({ description: 'The response to list analyses.' })

export type GoogleCloudContactcenterinsightsV1ListAnalysesResponse = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1ListAnalysesResponseSchema
>

export const GoogleCloudContactcenterinsightsV1ListConversationsResponseSchema = Schema.Struct({
  conversations: Schema.optionalKey(
    Schema.Array(GoogleCloudContactcenterinsightsV1ConversationSchema).annotate({
      description: 'The conversations that match the request.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token which can be sent as `page_token` to retrieve the next page. If this field is set, it means there is another page available. If it is not set, it means no other pages are available.',
    }),
  ),
}).annotate({ description: 'The response of listing conversations.' })

export type GoogleCloudContactcenterinsightsV1ListConversationsResponse = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1ListConversationsResponseSchema
>

export const GoogleCloudContactcenterinsightsV1ListIssueModelsResponseSchema = Schema.Struct({
  issueModels: Schema.optionalKey(
    Schema.Array(GoogleCloudContactcenterinsightsV1IssueModelSchema).annotate({
      description: 'The issue models that match the request.',
    }),
  ),
}).annotate({ description: 'The response of listing issue models.' })

export type GoogleCloudContactcenterinsightsV1ListIssueModelsResponse = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1ListIssueModelsResponseSchema
>

export const GoogleCloudContactcenterinsightsV1ListIssuesResponseSchema = Schema.Struct({
  issues: Schema.optionalKey(
    Schema.Array(GoogleCloudContactcenterinsightsV1IssueSchema).annotate({
      description: 'The issues that match the request.',
    }),
  ),
}).annotate({ description: 'The response of listing issues.' })

export type GoogleCloudContactcenterinsightsV1ListIssuesResponse = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1ListIssuesResponseSchema
>

export const GoogleCloudContactcenterinsightsV1PhraseMatchRuleConfigSchema = Schema.Struct({
  exactMatchConfig: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1ExactMatchConfigSchema.annotate({
      description: 'The configuration for the exact match rule.',
    }),
  ),
}).annotate({ description: 'Configuration information of a phrase match rule.' })

export type GoogleCloudContactcenterinsightsV1PhraseMatchRuleConfig = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1PhraseMatchRuleConfigSchema
>

export const GoogleCloudContactcenterinsightsV1PhraseMatchRuleSchema = Schema.Struct({
  config: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1PhraseMatchRuleConfigSchema.annotate({
      description:
        'Provides additional information about the rule that specifies how to apply the rule.',
    }),
  ),
  negated: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Specifies whether the phrase must be missing from the transcript segment or present in the transcript segment.',
    }),
  ),
  query: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The phrase to be matched.' }),
  ),
}).annotate({ description: 'The data for a phrase match rule.' })

export type GoogleCloudContactcenterinsightsV1PhraseMatchRule = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1PhraseMatchRuleSchema
>

export const GoogleCloudContactcenterinsightsV1PhraseMatchRuleGroupSchema = Schema.Struct({
  phraseMatchRules: Schema.optionalKey(
    Schema.Array(GoogleCloudContactcenterinsightsV1PhraseMatchRuleSchema).annotate({
      description: 'A list of phrase match rules that are included in this group.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['PHRASE_MATCH_RULE_GROUP_TYPE_UNSPECIFIED', 'ALL_OF', 'ANY_OF']).annotate({
      description: 'Required. The type of this phrase match rule group.',
    }),
  ),
}).annotate({ description: 'A message representing a rule in the phrase matcher.' })

export type GoogleCloudContactcenterinsightsV1PhraseMatchRuleGroup = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1PhraseMatchRuleGroupSchema
>

export const GoogleCloudContactcenterinsightsV1PhraseMatcherSchema = Schema.Struct({
  activationUpdateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The most recent time at which the activation status was updated.',
      readOnly: true,
    }),
  ),
  active: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Applies the phrase matcher only when it is active.' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The human-readable name of the phrase matcher.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the phrase matcher. Format: projects/{project}/locations/{location}/phraseMatchers/{phrase_matcher}',
    }),
  ),
  phraseMatchRuleGroups: Schema.optionalKey(
    Schema.Array(GoogleCloudContactcenterinsightsV1PhraseMatchRuleGroupSchema).annotate({
      description: 'A list of phase match rule groups that are included in this matcher.',
    }),
  ),
  revisionCreateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The timestamp of when the revision was created. It is also the create time when a new matcher is added.',
      readOnly: true,
    }),
  ),
  revisionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Immutable. The revision ID of the phrase matcher. A new revision is committed whenever the matcher is changed, except when it is activated or deactivated. A server generated random ID will be used. Example: locations/global/phraseMatchers/my-first-matcher@1234567',
      readOnly: true,
    }),
  ),
  roleMatch: Schema.optionalKey(
    Schema.Literals([
      'ROLE_UNSPECIFIED',
      'HUMAN_AGENT',
      'AUTOMATED_AGENT',
      'END_USER',
      'ANY_AGENT',
    ]).annotate({
      description:
        'The role whose utterances the phrase matcher should be matched against. If the role is ROLE_UNSPECIFIED it will be matched against any utterances in the transcript.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['PHRASE_MATCHER_TYPE_UNSPECIFIED', 'ALL_OF', 'ANY_OF']).annotate({
      description: 'Required. The type of this phrase matcher.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The most recent time at which the phrase matcher was updated.',
      readOnly: true,
    }),
  ),
  versionTag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The customized version tag to use for the phrase matcher. If not specified, it will default to `revision_id`.',
    }),
  ),
}).annotate({ description: 'The phrase matcher resource.' })

export type GoogleCloudContactcenterinsightsV1PhraseMatcher = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1PhraseMatcherSchema
>

export const GoogleCloudContactcenterinsightsV1ListPhraseMatchersResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
  phraseMatchers: Schema.optionalKey(
    Schema.Array(GoogleCloudContactcenterinsightsV1PhraseMatcherSchema).annotate({
      description: 'The phrase matchers that match the request.',
    }),
  ),
}).annotate({ description: 'The response of listing phrase matchers.' })

export type GoogleCloudContactcenterinsightsV1ListPhraseMatchersResponse = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1ListPhraseMatchersResponseSchema
>

export const GoogleCloudContactcenterinsightsV1ViewSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time at which this view was created.',
      readOnly: true,
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The human-readable display name of the view.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The resource name of the view. Format: projects/{project}/locations/{location}/views/{view}',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The most recent time at which the view was updated.',
      readOnly: true,
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'String with specific view properties, must be non-empty.',
    }),
  ),
}).annotate({ description: 'The View resource.' })

export type GoogleCloudContactcenterinsightsV1View = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1ViewSchema
>

export const GoogleCloudContactcenterinsightsV1ListViewsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
  views: Schema.optionalKey(
    Schema.Array(GoogleCloudContactcenterinsightsV1ViewSchema).annotate({
      description: 'The views that match the request.',
    }),
  ),
}).annotate({ description: 'The response of listing views.' })

export type GoogleCloudContactcenterinsightsV1ListViewsResponse = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1ListViewsResponseSchema
>

export const GoogleCloudContactcenterinsightsV1RedactionConfigSchema = Schema.Struct({
  deidentifyTemplate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fully-qualified DLP deidentify template resource name. Format: `projects/{project}/deidentifyTemplates/{template}`',
    }),
  ),
  inspectTemplate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fully-qualified DLP inspect template resource name. Format: `projects/{project}/inspectTemplates/{template}`',
    }),
  ),
}).annotate({ description: 'DLP resources used for redaction while ingesting conversations.' })

export type GoogleCloudContactcenterinsightsV1RedactionConfig = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1RedactionConfigSchema
>

export const GoogleCloudContactcenterinsightsV1SettingsAnalysisConfigSchema = Schema.Struct({
  annotatorSelector: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1AnnotatorSelectorSchema.annotate({
      description:
        'To select the annotators to run and the phrase matchers to use (if any). If not specified, all annotators will be run.',
    }),
  ),
  runtimeIntegrationAnalysisPercentage: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Percentage of conversations created using Dialogflow runtime integration to analyze automatically, between [0, 100].',
    }),
  ),
  uploadConversationAnalysisPercentage: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Percentage of conversations created using the UploadConversation endpoint to analyze automatically, between [0, 100].',
    }),
  ),
}).annotate({ description: 'Default configuration when creating Analyses in Insights.' })

export type GoogleCloudContactcenterinsightsV1SettingsAnalysisConfig = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1SettingsAnalysisConfigSchema
>

export const GoogleCloudContactcenterinsightsV1SettingsSchema = Schema.Struct({
  analysisConfig: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1SettingsAnalysisConfigSchema.annotate({
      description: 'Default analysis settings.',
    }),
  ),
  conversationTtl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The default TTL for newly-created conversations. If a conversation has a specified expiration, that value will be used instead. Changing this value will not change the expiration of existing conversations. Conversations with no expire time persist until they are deleted.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time at which the settings was created.',
      readOnly: true,
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A language code to be applied to each transcript segment unless the segment already specifies a language code. Language code defaults to "en-US" if it is neither specified on the segment nor here.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The resource name of the settings resource. Format: projects/{project}/locations/{location}/settings',
    }),
  ),
  pubsubNotificationSettings: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'A map that maps a notification trigger to a Pub/Sub topic. Each time a specified trigger occurs, Insights will notify the corresponding Pub/Sub topic. Keys are notification triggers. Supported keys are: * "all-triggers": Notify each time any of the supported triggers occurs. * "create-analysis": Notify each time an analysis is created. * "create-conversation": Notify each time a conversation is created. * "export-insights-data": Notify each time an export is complete. * "update-conversation": Notify each time a conversation is updated via UpdateConversation. Values are Pub/Sub topics. The format of each Pub/Sub topic is: projects/{project}/topics/{topic}',
    }),
  ),
  redactionConfig: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1RedactionConfigSchema.annotate({
      description: 'Default DLP redaction resources to be applied while ingesting conversations.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time at which the settings were last updated.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'The settings resource.' })

export type GoogleCloudContactcenterinsightsV1Settings = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1SettingsSchema
>

export const GoogleCloudContactcenterinsightsV1UndeployIssueModelRequestSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The issue model to undeploy.' }),
  ),
}).annotate({ description: 'The request to undeploy an issue model.' })

export type GoogleCloudContactcenterinsightsV1UndeployIssueModelRequest = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1UndeployIssueModelRequestSchema
>

export const GoogleCloudContactcenterinsightsV1UndeployIssueModelMetadataSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the operation was created.',
      readOnly: true,
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the operation finished running.',
      readOnly: true,
    }),
  ),
  request: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1UndeployIssueModelRequestSchema.annotate({
      description: 'The original request for undeployment.',
    }),
  ),
}).annotate({ description: 'Metadata for undeploying an issue model.' })

export type GoogleCloudContactcenterinsightsV1UndeployIssueModelMetadata = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1UndeployIssueModelMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1UndeployIssueModelResponseSchema = Schema.Struct(
  {},
).annotate({ description: 'The response to undeploy an issue model.' })

export type GoogleCloudContactcenterinsightsV1UndeployIssueModelResponse = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1UndeployIssueModelResponseSchema
>

export const GoogleCloudContactcenterinsightsV1UploadConversationRequestSchema = Schema.Struct({
  conversation: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1ConversationSchema.annotate({
      description: 'Required. The conversation resource to create.',
    }),
  ),
  conversationId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. A unique ID for the new conversation. This ID will become the final component of the conversation's resource name. If no ID is specified, a server-generated ID will be used. This value should be 4-64 characters and must match the regular expression `^[a-z0-9-]{4,64}$`. Valid characters are `a-z-`",
    }),
  ),
  parent: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The parent resource of the conversation.' }),
  ),
  redactionConfig: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1RedactionConfigSchema.annotate({
      description:
        'Optional. DLP settings for transcript redaction. Optional, will default to the config specified in Settings.',
    }),
  ),
}).annotate({ description: 'Request to upload a conversation.' })

export type GoogleCloudContactcenterinsightsV1UploadConversationRequest = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1UploadConversationRequestSchema
>

export const GoogleCloudContactcenterinsightsV1UploadConversationMetadataSchema = Schema.Struct({
  analysisOperation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The operation name for a successfully created analysis operation, if any.',
      readOnly: true,
    }),
  ),
  appliedRedactionConfig: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1RedactionConfigSchema.annotate({
      description: 'Output only. The redaction config applied to the uploaded conversation.',
      readOnly: true,
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the operation was created.',
      readOnly: true,
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the operation finished running.',
      readOnly: true,
    }),
  ),
  request: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1UploadConversationRequestSchema.annotate({
      description: 'Output only. The original request.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'The metadata for an UploadConversation operation.' })

export type GoogleCloudContactcenterinsightsV1UploadConversationMetadata = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1UploadConversationMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1AnnotationBoundarySchema = Schema.Struct({
  transcriptIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The index in the sequence of transcribed pieces of the conversation where the boundary is located. This index starts at zero.',
    }),
  ),
  wordIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The word index of this boundary with respect to the first word in the transcript piece. This index starts at zero.',
    }),
  ),
}).annotate({
  description: 'A point in a conversation that marks the start or the end of an annotation.',
})

export type GoogleCloudContactcenterinsightsV1alpha1AnnotationBoundary = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1alpha1AnnotationBoundarySchema
>

export const GoogleCloudContactcenterinsightsV1alpha1SentimentDataSchema = Schema.Struct({
  magnitude: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'A non-negative number from 0 to infinity which represents the abolute magnitude of sentiment regardless of score.',
    }),
  ),
  score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The sentiment score between -1.0 (negative) and 1.0 (positive).' }),
  ),
}).annotate({ description: 'The data for a sentiment annotation.' })

export type GoogleCloudContactcenterinsightsV1alpha1SentimentData = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1alpha1SentimentDataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1EntityMentionDataSchema = Schema.Struct({
  entityUniqueId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The key of this entity in conversation entities. Can be used to retrieve the exact `Entity` this mention is attached to.',
    }),
  ),
  sentiment: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1alpha1SentimentDataSchema.annotate({
      description: 'Sentiment expressed for this mention of the entity.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['MENTION_TYPE_UNSPECIFIED', 'PROPER', 'COMMON']).annotate({
      description: 'The type of the entity mention.',
    }),
  ),
}).annotate({
  description:
    'The data for an entity mention annotation. This represents a mention of an `Entity` in the conversation.',
})

export type GoogleCloudContactcenterinsightsV1alpha1EntityMentionData = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1alpha1EntityMentionDataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1HoldDataSchema = Schema.Struct({}).annotate({
  description: 'The data for a hold annotation.',
})

export type GoogleCloudContactcenterinsightsV1alpha1HoldData = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1alpha1HoldDataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1IntentMatchDataSchema = Schema.Struct({
  intentUniqueId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The id of the matched intent. Can be used to retrieve the corresponding intent information.',
    }),
  ),
}).annotate({
  description:
    'The data for an intent match. Represents an intent match for a text segment in the conversation. A text segment can be part of a sentence, a complete sentence, or an utterance with multiple sentences.',
})

export type GoogleCloudContactcenterinsightsV1alpha1IntentMatchData = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1alpha1IntentMatchDataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1InterruptionDataSchema = Schema.Struct(
  {},
).annotate({ description: 'The data for an interruption annotation.' })

export type GoogleCloudContactcenterinsightsV1alpha1InterruptionData = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1alpha1InterruptionDataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1IssueAssignmentSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. Display name of the assigned issue. This field is set at time of analyis and immutable since then.',
    }),
  ),
  issue: Schema.optionalKey(
    Schema.String.annotate({ description: 'Resource name of the assigned issue.' }),
  ),
  score: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Score indicating the likelihood of the issue assignment. currently bounded on [0,1].',
    }),
  ),
}).annotate({ description: 'Information about the issue.' })

export type GoogleCloudContactcenterinsightsV1alpha1IssueAssignment = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1alpha1IssueAssignmentSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1IssueMatchDataSchema = Schema.Struct({
  issueAssignment: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1alpha1IssueAssignmentSchema.annotate({
      description: "Information about the issue's assignment.",
    }),
  ),
}).annotate({ description: 'The data for an issue match annotation.' })

export type GoogleCloudContactcenterinsightsV1alpha1IssueMatchData = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1alpha1IssueMatchDataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1PhraseMatchDataSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The human-readable name of the phrase matcher.' }),
  ),
  phraseMatcher: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier (the resource name) of the phrase matcher.',
    }),
  ),
}).annotate({
  description:
    'The data for a matched phrase matcher. Represents information identifying a phrase matcher for a given match.',
})

export type GoogleCloudContactcenterinsightsV1alpha1PhraseMatchData = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1alpha1PhraseMatchDataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1SilenceDataSchema = Schema.Struct({}).annotate(
  { description: 'The data for a silence annotation.' },
)

export type GoogleCloudContactcenterinsightsV1alpha1SilenceData = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1alpha1SilenceDataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1CallAnnotationSchema = Schema.Struct({
  annotationEndBoundary: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1alpha1AnnotationBoundarySchema.annotate({
      description: 'The boundary in the conversation where the annotation ends, inclusive.',
    }),
  ),
  annotationStartBoundary: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1alpha1AnnotationBoundarySchema.annotate({
      description: 'The boundary in the conversation where the annotation starts, inclusive.',
    }),
  ),
  channelTag: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The channel of the audio where the annotation occurs. For single-channel audio, this field is not populated.',
    }),
  ),
  entityMentionData: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1alpha1EntityMentionDataSchema.annotate({
      description: 'Data specifying an entity mention.',
    }),
  ),
  holdData: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1alpha1HoldDataSchema.annotate({
      description: 'Data specifying a hold.',
    }),
  ),
  intentMatchData: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1alpha1IntentMatchDataSchema.annotate({
      description: 'Data specifying an intent match.',
    }),
  ),
  interruptionData: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1alpha1InterruptionDataSchema.annotate({
      description: 'Data specifying an interruption.',
    }),
  ),
  issueMatchData: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1alpha1IssueMatchDataSchema.annotate({
      description: 'Data specifying an issue match.',
    }),
  ),
  phraseMatchData: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1alpha1PhraseMatchDataSchema.annotate({
      description: 'Data specifying a phrase match.',
    }),
  ),
  sentimentData: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1alpha1SentimentDataSchema.annotate({
      description: 'Data specifying sentiment.',
    }),
  ),
  silenceData: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1alpha1SilenceDataSchema.annotate({
      description: 'Data specifying silence.',
    }),
  ),
}).annotate({ description: 'A piece of metadata that applies to a window of a call.' })

export type GoogleCloudContactcenterinsightsV1alpha1CallAnnotation = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1alpha1CallAnnotationSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1EntitySchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The representative name for the entity.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Metadata associated with the entity. For most entity types, the metadata is a Wikipedia URL (`wikipedia_url`) and Knowledge Graph MID (`mid`), if they are available. For the metadata associated with other entity types, see the Type table below.',
    }),
  ),
  salience: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The salience score associated with the entity in the [0, 1.0] range. The salience score for an entity provides information about the importance or centrality of that entity to the entire document text. Scores closer to 0 are less salient, while scores closer to 1.0 are highly salient.',
    }),
  ),
  sentiment: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1alpha1SentimentDataSchema.annotate({
      description: 'The aggregate sentiment expressed for this entity in the conversation.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'The entity type.' }),
  ),
}).annotate({
  description:
    'The data for an entity annotation. Represents a phrase in the conversation that is a known entity, such as a person, an organization, or location.',
})

export type GoogleCloudContactcenterinsightsV1alpha1Entity = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1alpha1EntitySchema
>

export const GoogleCloudContactcenterinsightsV1alpha1IntentSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The human-readable name of the intent.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique identifier of the intent.' }),
  ),
}).annotate({
  description:
    'The data for an intent. Represents a detected intent in the conversation, for example MAKES_PROMISE.',
})

export type GoogleCloudContactcenterinsightsV1alpha1Intent = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1alpha1IntentSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1IssueModelResultSchema = Schema.Struct({
  issueModel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Issue model that generates the result. Format: projects/{project}/locations/{location}/issueModels/{issue_model}',
    }),
  ),
  issues: Schema.optionalKey(
    Schema.Array(GoogleCloudContactcenterinsightsV1alpha1IssueAssignmentSchema).annotate({
      description: 'All the matched issues.',
    }),
  ),
}).annotate({ description: 'Issue Modeling result on a conversation.' })

export type GoogleCloudContactcenterinsightsV1alpha1IssueModelResult = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1alpha1IssueModelResultSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1ConversationLevelSentimentSchema =
  Schema.Struct({
    channelTag: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The channel of the audio that the data applies to.',
      }),
    ),
    sentimentData: Schema.optionalKey(
      GoogleCloudContactcenterinsightsV1alpha1SentimentDataSchema.annotate({
        description: 'Data specifying sentiment.',
      }),
    ),
  }).annotate({ description: 'One channel of conversation-level sentiment data.' })

export type GoogleCloudContactcenterinsightsV1alpha1ConversationLevelSentiment = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1alpha1ConversationLevelSentimentSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1AnalysisResultCallAnalysisMetadataSchema =
  Schema.Struct({
    annotations: Schema.optionalKey(
      Schema.Array(GoogleCloudContactcenterinsightsV1alpha1CallAnnotationSchema).annotate({
        description: 'A list of call annotations that apply to this call.',
      }),
    ),
    entities: Schema.optionalKey(
      Schema.Record(Schema.String, GoogleCloudContactcenterinsightsV1alpha1EntitySchema).annotate({
        description: 'All the entities in the call.',
      }),
    ),
    intents: Schema.optionalKey(
      Schema.Record(Schema.String, GoogleCloudContactcenterinsightsV1alpha1IntentSchema).annotate({
        description: 'All the matched intents in the call.',
      }),
    ),
    issueModelResult: Schema.optionalKey(
      GoogleCloudContactcenterinsightsV1alpha1IssueModelResultSchema.annotate({
        description: 'Overall conversation-level issue modeling result.',
      }),
    ),
    phraseMatchers: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        GoogleCloudContactcenterinsightsV1alpha1PhraseMatchDataSchema,
      ).annotate({ description: 'All the matched phrase matchers in the call.' }),
    ),
    sentiments: Schema.optionalKey(
      Schema.Array(
        GoogleCloudContactcenterinsightsV1alpha1ConversationLevelSentimentSchema,
      ).annotate({
        description: 'Overall conversation-level sentiment for each channel of the call.',
      }),
    ),
  }).annotate({ description: 'Call-specific metadata created during analysis.' })

export type GoogleCloudContactcenterinsightsV1alpha1AnalysisResultCallAnalysisMetadata =
  Schema.Schema.Type<
    typeof GoogleCloudContactcenterinsightsV1alpha1AnalysisResultCallAnalysisMetadataSchema
  >

export const GoogleCloudContactcenterinsightsV1alpha1AnalysisResultSchema = Schema.Struct({
  callAnalysisMetadata: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1alpha1AnalysisResultCallAnalysisMetadataSchema.annotate({
      description: 'Call-specific metadata created by the analysis.',
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time at which the analysis ended.' }),
  ),
}).annotate({ description: 'The result of an analysis.' })

export type GoogleCloudContactcenterinsightsV1alpha1AnalysisResult = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1alpha1AnalysisResultSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1AnnotatorSelectorSchema = Schema.Struct({
  issueModels: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The issue model to run. If not provided, the most recently deployed topic model will be used. The provided issue model will only be used for inference if the issue model is deployed and if run_issue_model_annotator is set to true. If more than one issue model is provided, only the first provided issue model will be used for inference.',
    }),
  ),
  phraseMatchers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The list of phrase matchers to run. If not provided, all active phrase matchers will be used. If inactive phrase matchers are provided, they will not be used. Phrase matchers will be run only if run_phrase_matcher_annotator is set to true. Format: projects/{project}/locations/{location}/phraseMatchers/{phrase_matcher}',
    }),
  ),
  runEntityAnnotator: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether to run the entity annotator.' }),
  ),
  runIntentAnnotator: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether to run the intent annotator.' }),
  ),
  runInterruptionAnnotator: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether to run the interruption annotator.' }),
  ),
  runIssueModelAnnotator: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether to run the issue model annotator. A model should have already been deployed for this to take effect.',
    }),
  ),
  runPhraseMatcherAnnotator: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to run the active phrase matcher annotator(s).',
    }),
  ),
  runSentimentAnnotator: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether to run the sentiment annotator.' }),
  ),
  runSilenceAnnotator: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether to run the silence annotator.' }),
  ),
}).annotate({ description: 'Selector of all available annotators and phrase matchers to run.' })

export type GoogleCloudContactcenterinsightsV1alpha1AnnotatorSelector = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1alpha1AnnotatorSelectorSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1AnalysisSchema = Schema.Struct({
  analysisResult: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1alpha1AnalysisResultSchema.annotate({
      description:
        'Output only. The result of the analysis, which is populated when the analysis finishes.',
      readOnly: true,
    }),
  ),
  annotatorSelector: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1alpha1AnnotatorSelectorSchema.annotate({
      description:
        'To select the annotators to run and the phrase matchers to use (if any). If not specified, all annotators will be run.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The time at which the analysis was created, which occurs when the long-running operation completes.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The resource name of the analysis. Format: projects/{project}/locations/{location}/conversations/{conversation}/analyses/{analysis}',
    }),
  ),
  requestTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time at which the analysis was requested.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'The analysis resource.' })

export type GoogleCloudContactcenterinsightsV1alpha1Analysis = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1alpha1AnalysisSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1AnswerFeedbackSchema = Schema.Struct({
  clicked: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether an answer or item was clicked by the human agent.',
    }),
  ),
  correctnessLevel: Schema.optionalKey(
    Schema.Literals([
      'CORRECTNESS_LEVEL_UNSPECIFIED',
      'NOT_CORRECT',
      'PARTIALLY_CORRECT',
      'FULLY_CORRECT',
    ]).annotate({ description: 'The correctness level of an answer.' }),
  ),
  displayed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether an answer or item was displayed to the human agent in the agent desktop UI.',
    }),
  ),
}).annotate({
  description: 'The feedback that the customer has about a certain answer in the conversation.',
})

export type GoogleCloudContactcenterinsightsV1alpha1AnswerFeedback = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1alpha1AnswerFeedbackSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1ArticleSuggestionDataSchema = Schema.Struct({
  confidenceScore: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        "The system's confidence score that this article is a good match for this conversation, ranging from 0.0 (completely uncertain) to 1.0 (completely certain).",
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Map that contains metadata about the Article Suggestion and the document that it originates from.',
    }),
  ),
  queryRecord: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the answer record. Format: projects/{project}/locations/{location}/answerRecords/{answer_record}',
    }),
  ),
  source: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The knowledge document that this answer was extracted from. Format: projects/{project}/knowledgeBases/{knowledge_base}/documents/{document}',
    }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Article title.' })),
  uri: Schema.optionalKey(Schema.String.annotate({ description: 'Article URI.' })),
}).annotate({ description: 'Agent Assist Article Suggestion data.' })

export type GoogleCloudContactcenterinsightsV1alpha1ArticleSuggestionData = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1alpha1ArticleSuggestionDataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1BulkAnalyzeConversationsRequestSchema =
  Schema.Struct({
    analysisPercentage: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({
        description: 'Required. Percentage of selected conversation to analyze, between [0, 100].',
      }),
    ),
    annotatorSelector: Schema.optionalKey(
      GoogleCloudContactcenterinsightsV1alpha1AnnotatorSelectorSchema.annotate({
        description:
          'To select the annotators to run and the phrase matchers to use (if any). If not specified, all annotators will be run.',
      }),
    ),
    filter: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Required. Filter used to select the subset of conversations to analyze.',
      }),
    ),
    parent: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Required. The parent resource to create analyses in.',
      }),
    ),
  }).annotate({ description: 'The request to analyze conversations in bulk.' })

export type GoogleCloudContactcenterinsightsV1alpha1BulkAnalyzeConversationsRequest =
  Schema.Schema.Type<
    typeof GoogleCloudContactcenterinsightsV1alpha1BulkAnalyzeConversationsRequestSchema
  >

export const GoogleCloudContactcenterinsightsV1alpha1BulkAnalyzeConversationsMetadataSchema =
  Schema.Struct({
    completedAnalysesCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The number of requested analyses that have completed successfully so far.',
      }),
    ),
    createTime: Schema.optionalKey(
      Schema.String.annotate({ description: 'The time the operation was created.' }),
    ),
    endTime: Schema.optionalKey(
      Schema.String.annotate({ description: 'The time the operation finished running.' }),
    ),
    failedAnalysesCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The number of requested analyses that have failed so far.',
      }),
    ),
    request: Schema.optionalKey(
      GoogleCloudContactcenterinsightsV1alpha1BulkAnalyzeConversationsRequestSchema.annotate({
        description: 'The original request for bulk analyze.',
      }),
    ),
    totalRequestedAnalysesCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Total number of analyses requested. Computed by the number of conversations returned by `filter` multiplied by `analysis_percentage` in the request.',
      }),
    ),
  }).annotate({ description: 'The metadata for a bulk analyze conversations operation.' })

export type GoogleCloudContactcenterinsightsV1alpha1BulkAnalyzeConversationsMetadata =
  Schema.Schema.Type<
    typeof GoogleCloudContactcenterinsightsV1alpha1BulkAnalyzeConversationsMetadataSchema
  >

export const GoogleCloudContactcenterinsightsV1alpha1BulkAnalyzeConversationsResponseSchema =
  Schema.Struct({
    failedAnalysisCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'Count of failed analyses.' }),
    ),
    successfulAnalysisCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Count of successful analyses.',
      }),
    ),
  }).annotate({ description: 'The response for a bulk analyze conversations operation.' })

export type GoogleCloudContactcenterinsightsV1alpha1BulkAnalyzeConversationsResponse =
  Schema.Schema.Type<
    typeof GoogleCloudContactcenterinsightsV1alpha1BulkAnalyzeConversationsResponseSchema
  >

export const GoogleCloudContactcenterinsightsV1alpha1ConversationCallMetadataSchema = Schema.Struct(
  {
    agentChannel: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The audio channel that contains the agent.',
      }),
    ),
    customerChannel: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The audio channel that contains the customer.',
      }),
    ),
  },
).annotate({ description: 'Call-specific metadata.' })

export type GoogleCloudContactcenterinsightsV1alpha1ConversationCallMetadata = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1alpha1ConversationCallMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1DialogflowSourceSchema = Schema.Struct({
  audioUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Cloud Storage URI that points to a file that contains the conversation audio.',
    }),
  ),
  dialogflowConversation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The name of the Dialogflow conversation that this conversation resource is derived from. Format: projects/{project}/locations/{location}/conversations/{conversation}',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'A Dialogflow source of conversation data.' })

export type GoogleCloudContactcenterinsightsV1alpha1DialogflowSource = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1alpha1DialogflowSourceSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1GcsSourceSchema = Schema.Struct({
  audioUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Cloud Storage URI that points to a file that contains the conversation audio.',
    }),
  ),
  transcriptUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. Cloud Storage URI that points to a file that contains the conversation transcript.',
    }),
  ),
}).annotate({ description: 'A Cloud Storage source of conversation data.' })

export type GoogleCloudContactcenterinsightsV1alpha1GcsSource = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1alpha1GcsSourceSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1ConversationDataSourceSchema = Schema.Struct({
  dialogflowSource: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1alpha1DialogflowSourceSchema.annotate({
      description: 'The source when the conversation comes from Dialogflow.',
    }),
  ),
  gcsSource: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1alpha1GcsSourceSchema.annotate({
      description: 'A Cloud Storage location specification for the audio and transcript.',
    }),
  ),
}).annotate({
  description: 'The conversation source, which is a combination of transcript and audio.',
})

export type GoogleCloudContactcenterinsightsV1alpha1ConversationDataSource = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1alpha1ConversationDataSourceSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1DialogflowIntentSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The human-readable name of the intent.' }),
  ),
}).annotate({
  description:
    'The data for a Dialogflow intent. Represents a detected intent in the conversation, e.g. MAKES_PROMISE.',
})

export type GoogleCloudContactcenterinsightsV1alpha1DialogflowIntent = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1alpha1DialogflowIntentSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1DialogflowInteractionDataSchema =
  Schema.Struct({
    confidence: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({
        description:
          'The confidence of the match ranging from 0.0 (completely uncertain) to 1.0 (completely certain).',
      }),
    ),
    dialogflowIntentId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The Dialogflow intent resource path. Format: projects/{project}/agent/{agent}/intents/{intent}',
      }),
    ),
  }).annotate({ description: 'Dialogflow interaction data.' })

export type GoogleCloudContactcenterinsightsV1alpha1DialogflowInteractionData = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1alpha1DialogflowInteractionDataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1FaqAnswerDataSchema = Schema.Struct({
  answer: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The piece of text from the `source` knowledge base document.',
    }),
  ),
  confidenceScore: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        "The system's confidence score that this answer is a good match for this conversation, ranging from 0.0 (completely uncertain) to 1.0 (completely certain).",
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Map that contains metadata about the FAQ answer and the document that it originates from.',
    }),
  ),
  queryRecord: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the answer record. Format: projects/{project}/locations/{location}/answerRecords/{answer_record}',
    }),
  ),
  question: Schema.optionalKey(
    Schema.String.annotate({ description: 'The corresponding FAQ question.' }),
  ),
  source: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The knowledge document that this answer was extracted from. Format: projects/{project}/knowledgeBases/{knowledge_base}/documents/{document}.',
    }),
  ),
}).annotate({ description: 'Agent Assist frequently-asked-question answer data.' })

export type GoogleCloudContactcenterinsightsV1alpha1FaqAnswerData = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1alpha1FaqAnswerDataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1SmartComposeSuggestionDataSchema =
  Schema.Struct({
    confidenceScore: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The system's confidence score that this suggestion is a good match for this conversation, ranging from 0.0 (completely uncertain) to 1.0 (completely certain).",
      }),
    ),
    metadata: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description:
          'Map that contains metadata about the Smart Compose suggestion and the document from which it originates.',
      }),
    ),
    queryRecord: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The name of the answer record. Format: projects/{project}/locations/{location}/answerRecords/{answer_record}',
      }),
    ),
    suggestion: Schema.optionalKey(
      Schema.String.annotate({ description: 'The content of the suggestion.' }),
    ),
  }).annotate({ description: 'Agent Assist Smart Compose suggestion data.' })

export type GoogleCloudContactcenterinsightsV1alpha1SmartComposeSuggestionData = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1alpha1SmartComposeSuggestionDataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1SmartReplyDataSchema = Schema.Struct({
  confidenceScore: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The system's confidence score that this reply is a good match for this conversation, ranging from 0.0 (completely uncertain) to 1.0 (completely certain).",
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Map that contains metadata about the Smart Reply and the document from which it originates.',
    }),
  ),
  queryRecord: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the answer record. Format: projects/{project}/locations/{location}/answerRecords/{answer_record}',
    }),
  ),
  reply: Schema.optionalKey(Schema.String.annotate({ description: 'The content of the reply.' })),
}).annotate({ description: 'Agent Assist Smart Reply data.' })

export type GoogleCloudContactcenterinsightsV1alpha1SmartReplyData = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1alpha1SmartReplyDataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1RuntimeAnnotationSchema = Schema.Struct({
  annotationId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier of the annotation. Format: projects/{project}/locations/{location}/conversationDatasets/{dataset}/conversationDataItems/{data_item}/conversationAnnotations/{annotation}',
    }),
  ),
  answerFeedback: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1alpha1AnswerFeedbackSchema.annotate({
      description: 'The feedback that the customer has about the answer in `data`.',
    }),
  ),
  articleSuggestion: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1alpha1ArticleSuggestionDataSchema.annotate({
      description: 'Agent Assist Article Suggestion data.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time at which this annotation was created.' }),
  ),
  dialogflowInteraction: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1alpha1DialogflowInteractionDataSchema.annotate({
      description: 'Dialogflow interaction data.',
    }),
  ),
  endBoundary: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1alpha1AnnotationBoundarySchema.annotate({
      description: 'The boundary in the conversation where the annotation ends, inclusive.',
    }),
  ),
  faqAnswer: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1alpha1FaqAnswerDataSchema.annotate({
      description: 'Agent Assist FAQ answer data.',
    }),
  ),
  smartComposeSuggestion: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1alpha1SmartComposeSuggestionDataSchema.annotate({
      description: 'Agent Assist Smart Compose suggestion data.',
    }),
  ),
  smartReply: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1alpha1SmartReplyDataSchema.annotate({
      description: 'Agent Assist Smart Reply data.',
    }),
  ),
  startBoundary: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1alpha1AnnotationBoundarySchema.annotate({
      description: 'The boundary in the conversation where the annotation starts, inclusive.',
    }),
  ),
}).annotate({
  description: 'An annotation that was generated during the customer and agent interaction.',
})

export type GoogleCloudContactcenterinsightsV1alpha1RuntimeAnnotation = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1alpha1RuntimeAnnotationSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegmentDialogflowSegmentMetadataSchema =
  Schema.Struct({
    smartReplyAllowlistCovered: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether the transcript segment was covered under the configured smart reply allowlist in Agent Assist.',
      }),
    ),
  }).annotate({
    description: 'Metadata from Dialogflow relating to the current transcript segment.',
  })

export type GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegmentDialogflowSegmentMetadata =
  Schema.Schema.Type<
    typeof GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegmentDialogflowSegmentMetadataSchema
  >

export const GoogleCloudContactcenterinsightsV1alpha1ConversationParticipantSchema = Schema.Struct({
  dialogflowParticipant: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Deprecated. Use `dialogflow_participant_name` instead. The name of the Dialogflow participant. Format: projects/{project}/locations/{location}/conversations/{conversation}/participants/{participant}',
    }),
  ),
  dialogflowParticipantName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the participant provided by Dialogflow. Format: projects/{project}/locations/{location}/conversations/{conversation}/participants/{participant}',
    }),
  ),
  obfuscatedExternalUserId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Obfuscated user ID from Dialogflow.' }),
  ),
  role: Schema.optionalKey(
    Schema.Literals([
      'ROLE_UNSPECIFIED',
      'HUMAN_AGENT',
      'AUTOMATED_AGENT',
      'END_USER',
      'ANY_AGENT',
    ]).annotate({ description: 'The role of the participant.' }),
  ),
  userId: Schema.optionalKey(
    Schema.String.annotate({ description: 'A user-specified ID representing the participant.' }),
  ),
}).annotate({ description: 'The call participant speaking for a given utterance.' })

export type GoogleCloudContactcenterinsightsV1alpha1ConversationParticipant = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1alpha1ConversationParticipantSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegmentWordInfoSchema =
  Schema.Struct({
    confidence: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({
        description:
          'A confidence estimate between 0.0 and 1.0 of the fidelity of this word. A default value of 0.0 indicates that the value is unset.',
      }),
    ),
    endOffset: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Time offset of the end of this word relative to the beginning of the total conversation.',
      }),
    ),
    startOffset: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Time offset of the start of this word relative to the beginning of the total conversation.',
      }),
    ),
    word: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The word itself. Includes punctuation marks that surround the word.',
      }),
    ),
  }).annotate({ description: 'Word-level info for words in a transcript.' })

export type GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegmentWordInfo =
  Schema.Schema.Type<
    typeof GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegmentWordInfoSchema
  >

export const GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegmentSchema =
  Schema.Struct({
    channelTag: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          "For conversations derived from multi-channel audio, this is the channel number corresponding to the audio from that channel. For audioChannelCount = N, its output values can range from '1' to 'N'. A channel tag of 0 indicates that the audio is mono.",
      }),
    ),
    confidence: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({
        description:
          'A confidence estimate between 0.0 and 1.0 of the fidelity of this segment. A default value of 0.0 indicates that the value is unset.',
      }),
    ),
    dialogflowSegmentMetadata: Schema.optionalKey(
      GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegmentDialogflowSegmentMetadataSchema.annotate(
        { description: 'CCAI metadata relating to the current transcript segment.' },
      ),
    ),
    languageCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The language code of this segment as a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag. Example: "en-US".',
      }),
    ),
    messageTime: Schema.optionalKey(
      Schema.String.annotate({ description: 'The time that the message occurred, if provided.' }),
    ),
    segmentParticipant: Schema.optionalKey(
      GoogleCloudContactcenterinsightsV1alpha1ConversationParticipantSchema.annotate({
        description: 'The participant of this segment.',
      }),
    ),
    sentiment: Schema.optionalKey(
      GoogleCloudContactcenterinsightsV1alpha1SentimentDataSchema.annotate({
        description: 'The sentiment for this transcript segment.',
      }),
    ),
    text: Schema.optionalKey(Schema.String.annotate({ description: 'The text of this segment.' })),
    words: Schema.optionalKey(
      Schema.Array(
        GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegmentWordInfoSchema,
      ).annotate({
        description: 'A list of the word-specific information for each word in the segment.',
      }),
    ),
  }).annotate({ description: 'A segment of a full transcript.' })

export type GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegment =
  Schema.Schema.Type<
    typeof GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegmentSchema
  >

export const GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptSchema = Schema.Struct({
  transcriptSegments: Schema.optionalKey(
    Schema.Array(
      GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegmentSchema,
    ).annotate({
      description: 'A list of sequential transcript segments that comprise the conversation.',
    }),
  ),
}).annotate({ description: 'A message representing the transcript of a conversation.' })

export type GoogleCloudContactcenterinsightsV1alpha1ConversationTranscript = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1ConversationSchema = Schema.Struct({
  agentId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An opaque, user-specified string representing the human agent who handled the conversation.',
    }),
  ),
  callMetadata: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1alpha1ConversationCallMetadataSchema.annotate({
      description: 'Call-specific metadata.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time at which the conversation was created.',
      readOnly: true,
    }),
  ),
  dataSource: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1alpha1ConversationDataSourceSchema.annotate({
      description: 'The source of the audio and transcription for the conversation.',
    }),
  ),
  dialogflowIntents: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      GoogleCloudContactcenterinsightsV1alpha1DialogflowIntentSchema,
    ).annotate({
      description:
        'Output only. All the matched Dialogflow intents in the call. The key corresponds to a Dialogflow intent, format: projects/{project}/agent/{agent}/intents/{intent}',
      readOnly: true,
    }),
  ),
  duration: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The duration of the conversation.',
      readOnly: true,
    }),
  ),
  expireTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time at which this conversation should expire. After this time, the conversation data and any associated analyses will be deleted.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'A map for the user to specify any custom fields. A maximum of 20 labels per conversation is allowed, with a maximum of 256 characters per entry.',
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'A user-specified language code for the conversation.' }),
  ),
  latestAnalysis: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1alpha1AnalysisSchema.annotate({
      description: "Output only. The conversation's latest analysis, if one exists.",
      readOnly: true,
    }),
  ),
  medium: Schema.optionalKey(
    Schema.Literals(['MEDIUM_UNSPECIFIED', 'PHONE_CALL', 'CHAT']).annotate({
      description: 'Immutable. The conversation medium, if unspecified will default to PHONE_CALL.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The resource name of the conversation. Format: projects/{project}/locations/{location}/conversations/{conversation}',
    }),
  ),
  obfuscatedUserId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Obfuscated user ID which the customer sent to us.' }),
  ),
  runtimeAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudContactcenterinsightsV1alpha1RuntimeAnnotationSchema).annotate({
      description:
        'Output only. The annotations that were generated during the customer and agent interaction.',
      readOnly: true,
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time at which the conversation started.' }),
  ),
  transcript: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptSchema.annotate({
      description: 'Output only. The conversation transcript.',
      readOnly: true,
    }),
  ),
  ttl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Input only. The TTL for this resource. If specified, then this TTL will be used to calculate the expire time.',
    }),
  ),
  turnCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. The number of turns in the conversation.',
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The most recent time at which the conversation was updated.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'The conversation resource.' })

export type GoogleCloudContactcenterinsightsV1alpha1Conversation = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1alpha1ConversationSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1CreateAnalysisOperationMetadataSchema =
  Schema.Struct({
    annotatorSelector: Schema.optionalKey(
      GoogleCloudContactcenterinsightsV1alpha1AnnotatorSelectorSchema.annotate({
        description: 'Output only. The annotator selector used for the analysis (if any).',
        readOnly: true,
      }),
    ),
    conversation: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Output only. The Conversation that this Analysis Operation belongs to.',
        readOnly: true,
      }),
    ),
    createTime: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Output only. The time the operation was created.',
        readOnly: true,
      }),
    ),
    endTime: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
  }).annotate({ description: 'Metadata for a create analysis operation.' })

export type GoogleCloudContactcenterinsightsV1alpha1CreateAnalysisOperationMetadata =
  Schema.Schema.Type<
    typeof GoogleCloudContactcenterinsightsV1alpha1CreateAnalysisOperationMetadataSchema
  >

export const GoogleCloudContactcenterinsightsV1alpha1IssueModelInputDataConfigSchema =
  Schema.Struct({
    filter: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A filter to reduce the conversations used for training the model to a specific subset.',
      }),
    ),
    medium: Schema.optionalKey(
      Schema.Literals(['MEDIUM_UNSPECIFIED', 'PHONE_CALL', 'CHAT']).annotate({
        description:
          'Medium of conversations used in training data. This field is being deprecated. To specify the medium to be used in training a new issue model, set the `medium` field on `filter`.',
      }),
    ),
    trainingConversationsCount: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Output only. Number of conversations used in training. Output only.',
        readOnly: true,
      }),
    ),
  }).annotate({ description: 'Configs for the input data used to create the issue model.' })

export type GoogleCloudContactcenterinsightsV1alpha1IssueModelInputDataConfig = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1alpha1IssueModelInputDataConfigSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1IssueModelLabelStatsIssueStatsSchema =
  Schema.Struct({
    displayName: Schema.optionalKey(
      Schema.String.annotate({ description: 'Display name of the issue.' }),
    ),
    issue: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Issue resource. Format: projects/{project}/locations/{location}/issueModels/{issue_model}/issues/{issue}',
      }),
    ),
    labeledConversationsCount: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Number of conversations attached to the issue at this point in time.',
      }),
    ),
  }).annotate({ description: 'Aggregated statistics about an issue.' })

export type GoogleCloudContactcenterinsightsV1alpha1IssueModelLabelStatsIssueStats =
  Schema.Schema.Type<
    typeof GoogleCloudContactcenterinsightsV1alpha1IssueModelLabelStatsIssueStatsSchema
  >

export const GoogleCloudContactcenterinsightsV1alpha1IssueModelLabelStatsSchema = Schema.Struct({
  analyzedConversationsCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Number of conversations the issue model has analyzed at this point in time.',
    }),
  ),
  issueStats: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      GoogleCloudContactcenterinsightsV1alpha1IssueModelLabelStatsIssueStatsSchema,
    ).annotate({ description: "Statistics on each issue. Key is the issue's resource name." }),
  ),
  unclassifiedConversationsCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Number of analyzed conversations for which no issue was applicable at this point in time.',
    }),
  ),
}).annotate({ description: 'Aggregated statistics about an issue model.' })

export type GoogleCloudContactcenterinsightsV1alpha1IssueModelLabelStats = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1alpha1IssueModelLabelStatsSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1IssueModelSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time at which this issue model was created.',
      readOnly: true,
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The representative name for the issue model.' }),
  ),
  inputDataConfig: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1alpha1IssueModelInputDataConfigSchema.annotate({
      description: 'Configs for the input data that used to create the issue model.',
    }),
  ),
  issueCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Number of issues in this issue model.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The resource name of the issue model. Format: projects/{project}/locations/{location}/issueModels/{issue_model}',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'UNDEPLOYED',
      'DEPLOYING',
      'DEPLOYED',
      'UNDEPLOYING',
      'DELETING',
    ]).annotate({ description: 'Output only. State of the model.', readOnly: true }),
  ),
  trainingStats: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1alpha1IssueModelLabelStatsSchema.annotate({
      description:
        "Output only. Immutable. The issue model's label statistics on its training data.",
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The most recent time at which the issue model was updated.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'The issue model resource.' })

export type GoogleCloudContactcenterinsightsV1alpha1IssueModel = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1alpha1IssueModelSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1CreateIssueModelRequestSchema = Schema.Struct({
  issueModel: Schema.optionalKey(
    GoogleCloudContactcenterinsightsV1alpha1IssueModelSchema.annotate({
      description: 'Required. The issue model to create.',
    }),
  ),
  parent: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The parent resource of the issue model.' }),
  ),
}).annotate({ description: 'The request to create an issue model.' })

export type GoogleCloudContactcenterinsightsV1alpha1CreateIssueModelRequest = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1alpha1CreateIssueModelRequestSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1CreateIssueModelMetadataSchema = Schema.Struct(
  {
    createTime: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Output only. The time the operation was created.',
        readOnly: true,
      }),
    ),
    endTime: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
    request: Schema.optionalKey(
      GoogleCloudContactcenterinsightsV1alpha1CreateIssueModelRequestSchema.annotate({
        description: 'The original request for creation.',
      }),
    ),
  },
).annotate({ description: 'Metadata for creating an issue model.' })

export type GoogleCloudContactcenterinsightsV1alpha1CreateIssueModelMetadata = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1alpha1CreateIssueModelMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1DeleteIssueModelRequestSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The name of the issue model to delete.' }),
  ),
}).annotate({ description: 'The request to delete an issue model.' })

export type GoogleCloudContactcenterinsightsV1alpha1DeleteIssueModelRequest = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1alpha1DeleteIssueModelRequestSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1DeleteIssueModelMetadataSchema = Schema.Struct(
  {
    createTime: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Output only. The time the operation was created.',
        readOnly: true,
      }),
    ),
    endTime: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
    request: Schema.optionalKey(
      GoogleCloudContactcenterinsightsV1alpha1DeleteIssueModelRequestSchema.annotate({
        description: 'The original request for deletion.',
      }),
    ),
  },
).annotate({ description: 'Metadata for deleting an issue model.' })

export type GoogleCloudContactcenterinsightsV1alpha1DeleteIssueModelMetadata = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1alpha1DeleteIssueModelMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1DeployIssueModelRequestSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The issue model to deploy.' }),
  ),
}).annotate({ description: 'The request to deploy an issue model.' })

export type GoogleCloudContactcenterinsightsV1alpha1DeployIssueModelRequest = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1alpha1DeployIssueModelRequestSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1DeployIssueModelMetadataSchema = Schema.Struct(
  {
    createTime: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Output only. The time the operation was created.',
        readOnly: true,
      }),
    ),
    endTime: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
    request: Schema.optionalKey(
      GoogleCloudContactcenterinsightsV1alpha1DeployIssueModelRequestSchema.annotate({
        description: 'The original request for deployment.',
      }),
    ),
  },
).annotate({ description: 'Metadata for deploying an issue model.' })

export type GoogleCloudContactcenterinsightsV1alpha1DeployIssueModelMetadata = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1alpha1DeployIssueModelMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1DeployIssueModelResponseSchema = Schema.Struct(
  {},
).annotate({ description: 'The response to deploy an issue model.' })

export type GoogleCloudContactcenterinsightsV1alpha1DeployIssueModelResponse = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1alpha1DeployIssueModelResponseSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataRequestBigQueryDestinationSchema =
  Schema.Struct({
    dataset: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Required. The name of the BigQuery dataset that the snapshot result should be exported to. If this dataset does not exist, the export call returns an INVALID_ARGUMENT error.',
      }),
    ),
    projectId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A project ID or number. If specified, then export will attempt to write data to this project instead of the resource project. Otherwise, the resource project will be used.',
      }),
    ),
    table: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The BigQuery table name to which the insights data should be written. If this table does not exist, the export call returns an INVALID_ARGUMENT error.',
      }),
    ),
  }).annotate({ description: 'A BigQuery Table Reference.' })

export type GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataRequestBigQueryDestination =
  Schema.Schema.Type<
    typeof GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataRequestBigQueryDestinationSchema
  >

export const GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataRequestSchema =
  Schema.Struct({
    bigQueryDestination: Schema.optionalKey(
      GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataRequestBigQueryDestinationSchema.annotate(
        { description: 'Specified if sink is a BigQuery table.' },
      ),
    ),
    filter: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A filter to reduce results to a specific subset. Useful for exporting conversations with specific properties.',
      }),
    ),
    kmsKey: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A fully qualified KMS key name for BigQuery tables protected by CMEK. Format: projects/{project}/locations/{location}/keyRings/{keyring}/cryptoKeys/{key}/cryptoKeyVersions/{version}',
      }),
    ),
    parent: Schema.optionalKey(
      Schema.String.annotate({ description: 'Required. The parent resource to export data from.' }),
    ),
    writeDisposition: Schema.optionalKey(
      Schema.Literals(['WRITE_DISPOSITION_UNSPECIFIED', 'WRITE_TRUNCATE', 'WRITE_APPEND']).annotate(
        { description: 'Options for what to do if the destination table already exists.' },
      ),
    ),
  }).annotate({ description: 'The request to export insights.' })

export type GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataRequest = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataRequestSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataMetadataSchema =
  Schema.Struct({
    createTime: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Output only. The time the operation was created.',
        readOnly: true,
      }),
    ),
    endTime: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
    partialErrors: Schema.optionalKey(
      Schema.Array(GoogleRpcStatusSchema).annotate({
        description:
          'Partial errors during export operation that might cause the operation output to be incomplete.',
      }),
    ),
    request: Schema.optionalKey(
      GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataRequestSchema.annotate({
        description: 'The original request for export.',
      }),
    ),
  }).annotate({ description: 'Metadata for an export insights operation.' })

export type GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataMetadata = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataResponseSchema =
  Schema.Struct({}).annotate({ description: 'Response for an export insights operation.' })

export type GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataResponse = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataResponseSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1IngestConversationsMetadataIngestConversationsStatsSchema =
  Schema.Struct({
    duplicatesSkippedCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Output only. The number of objects skipped because another conversation with the same transcript uri had already been ingested.',
        readOnly: true,
      }),
    ),
    failedIngestCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Output only. The number of objects which were unable to be ingested due to errors. The errors are populated in the partial_errors field.',
        readOnly: true,
      }),
    ),
    processedObjectCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Output only. The number of objects processed during the ingest operation.',
        readOnly: true,
      }),
    ),
    successfulIngestCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Output only. The number of new conversations added during this ingest operation.',
        readOnly: true,
      }),
    ),
  }).annotate({ description: 'Statistics for IngestConversations operation.' })

export type GoogleCloudContactcenterinsightsV1alpha1IngestConversationsMetadataIngestConversationsStats =
  Schema.Schema.Type<
    typeof GoogleCloudContactcenterinsightsV1alpha1IngestConversationsMetadataIngestConversationsStatsSchema
  >

export const GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestConversationConfigSchema =
  Schema.Struct({
    agentId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'An opaque, user-specified string representing the human agent who handled the conversations.',
      }),
    ),
  }).annotate({ description: 'Configuration that applies to all conversations.' })

export type GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestConversationConfig =
  Schema.Schema.Type<
    typeof GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestConversationConfigSchema
  >

export const GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestGcsSourceSchema =
  Schema.Struct({
    bucketUri: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Required. The Cloud Storage bucket containing source objects.',
      }),
    ),
  }).annotate({ description: 'Configuration for Cloud Storage bucket sources.' })

export type GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestGcsSource =
  Schema.Schema.Type<
    typeof GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestGcsSourceSchema
  >

export const GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestTranscriptObjectConfigSchema =
  Schema.Struct({
    medium: Schema.optionalKey(
      Schema.Literals(['MEDIUM_UNSPECIFIED', 'PHONE_CALL', 'CHAT']).annotate({
        description: 'Required. The medium transcript objects represent.',
      }),
    ),
  }).annotate({ description: 'Configuration for processing transcript objects.' })

export type GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestTranscriptObjectConfig =
  Schema.Schema.Type<
    typeof GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestTranscriptObjectConfigSchema
  >

export const GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestSchema =
  Schema.Struct({
    conversationConfig: Schema.optionalKey(
      GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestConversationConfigSchema.annotate(
        { description: 'Configuration that applies to all conversations.' },
      ),
    ),
    gcsSource: Schema.optionalKey(
      GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestGcsSourceSchema.annotate({
        description: 'A cloud storage bucket source.',
      }),
    ),
    parent: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Required. The parent resource for new conversations.',
      }),
    ),
    transcriptObjectConfig: Schema.optionalKey(
      GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestTranscriptObjectConfigSchema.annotate(
        { description: 'Configuration for when `source` contains conversation transcripts.' },
      ),
    ),
  }).annotate({ description: 'The request to ingest conversations.' })

export type GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequest = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1IngestConversationsMetadataSchema =
  Schema.Struct({
    createTime: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Output only. The time the operation was created.',
        readOnly: true,
      }),
    ),
    endTime: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
    ingestConversationsStats: Schema.optionalKey(
      GoogleCloudContactcenterinsightsV1alpha1IngestConversationsMetadataIngestConversationsStatsSchema.annotate(
        {
          description: 'Output only. Statistics for IngestConversations operation.',
          readOnly: true,
        },
      ),
    ),
    partialErrors: Schema.optionalKey(
      Schema.Array(GoogleRpcStatusSchema).annotate({
        description:
          'Output only. Partial errors during ingest operation that might cause the operation output to be incomplete.',
        readOnly: true,
      }),
    ),
    request: Schema.optionalKey(
      GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestSchema.annotate({
        description: 'Output only. The original request for ingest.',
        readOnly: true,
      }),
    ),
  }).annotate({ description: 'The metadata for an IngestConversations operation.' })

export type GoogleCloudContactcenterinsightsV1alpha1IngestConversationsMetadata =
  Schema.Schema.Type<
    typeof GoogleCloudContactcenterinsightsV1alpha1IngestConversationsMetadataSchema
  >

export const GoogleCloudContactcenterinsightsV1alpha1IngestConversationsResponseSchema =
  Schema.Struct({}).annotate({ description: 'The response to an IngestConversations operation.' })

export type GoogleCloudContactcenterinsightsV1alpha1IngestConversationsResponse =
  Schema.Schema.Type<
    typeof GoogleCloudContactcenterinsightsV1alpha1IngestConversationsResponseSchema
  >

export const GoogleCloudContactcenterinsightsV1alpha1RedactionConfigSchema = Schema.Struct({
  deidentifyTemplate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fully-qualified DLP deidentify template resource name. Format: `projects/{project}/deidentifyTemplates/{template}`',
    }),
  ),
  inspectTemplate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fully-qualified DLP inspect template resource name. Format: `projects/{project}/inspectTemplates/{template}`',
    }),
  ),
}).annotate({ description: 'DLP resources used for redaction while ingesting conversations.' })

export type GoogleCloudContactcenterinsightsV1alpha1RedactionConfig = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1alpha1RedactionConfigSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1UndeployIssueModelRequestSchema =
  Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'Required. The issue model to undeploy.' }),
    ),
  }).annotate({ description: 'The request to undeploy an issue model.' })

export type GoogleCloudContactcenterinsightsV1alpha1UndeployIssueModelRequest = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1alpha1UndeployIssueModelRequestSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1UndeployIssueModelMetadataSchema =
  Schema.Struct({
    createTime: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Output only. The time the operation was created.',
        readOnly: true,
      }),
    ),
    endTime: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
    request: Schema.optionalKey(
      GoogleCloudContactcenterinsightsV1alpha1UndeployIssueModelRequestSchema.annotate({
        description: 'The original request for undeployment.',
      }),
    ),
  }).annotate({ description: 'Metadata for undeploying an issue model.' })

export type GoogleCloudContactcenterinsightsV1alpha1UndeployIssueModelMetadata = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1alpha1UndeployIssueModelMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1UndeployIssueModelResponseSchema =
  Schema.Struct({}).annotate({ description: 'The response to undeploy an issue model.' })

export type GoogleCloudContactcenterinsightsV1alpha1UndeployIssueModelResponse = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1alpha1UndeployIssueModelResponseSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1UploadConversationRequestSchema =
  Schema.Struct({
    conversation: Schema.optionalKey(
      GoogleCloudContactcenterinsightsV1alpha1ConversationSchema.annotate({
        description: 'Required. The conversation resource to create.',
      }),
    ),
    conversationId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Optional. A unique ID for the new conversation. This ID will become the final component of the conversation's resource name. If no ID is specified, a server-generated ID will be used. This value should be 4-64 characters and must match the regular expression `^[a-z0-9-]{4,64}$`. Valid characters are `a-z-`",
      }),
    ),
    parent: Schema.optionalKey(
      Schema.String.annotate({ description: 'Required. The parent resource of the conversation.' }),
    ),
    redactionConfig: Schema.optionalKey(
      GoogleCloudContactcenterinsightsV1alpha1RedactionConfigSchema.annotate({
        description:
          'Optional. DLP settings for transcript redaction. Optional, will default to the config specified in Settings.',
      }),
    ),
  }).annotate({ description: 'Request to upload a conversation.' })

export type GoogleCloudContactcenterinsightsV1alpha1UploadConversationRequest = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1alpha1UploadConversationRequestSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1UploadConversationMetadataSchema =
  Schema.Struct({
    analysisOperation: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Output only. The operation name for a successfully created analysis operation, if any.',
        readOnly: true,
      }),
    ),
    appliedRedactionConfig: Schema.optionalKey(
      GoogleCloudContactcenterinsightsV1alpha1RedactionConfigSchema.annotate({
        description: 'Output only. The redaction config applied to the uploaded conversation.',
        readOnly: true,
      }),
    ),
    createTime: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Output only. The time the operation was created.',
        readOnly: true,
      }),
    ),
    endTime: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
    request: Schema.optionalKey(
      GoogleCloudContactcenterinsightsV1alpha1UploadConversationRequestSchema.annotate({
        description: 'Output only. The original request.',
        readOnly: true,
      }),
    ),
  }).annotate({ description: 'The metadata for an UploadConversation operation.' })

export type GoogleCloudContactcenterinsightsV1alpha1UploadConversationMetadata = Schema.Schema.Type<
  typeof GoogleCloudContactcenterinsightsV1alpha1UploadConversationMetadataSchema
>

export const GoogleLongrunningOperationSchema = Schema.Struct({
  done: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
    }),
  ),
  error: Schema.optionalKey(
    GoogleRpcStatusSchema.annotate({
      description: 'The error result of the operation in case of failure or cancellation.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
    }),
  ),
  response: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
    }),
  ),
}).annotate({
  description:
    'This resource represents a long-running operation that is the result of a network API call.',
})

export type GoogleLongrunningOperation = Schema.Schema.Type<typeof GoogleLongrunningOperationSchema>

export const GoogleLongrunningListOperationsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The standard List next-page token.' }),
  ),
  operations: Schema.optionalKey(
    Schema.Array(GoogleLongrunningOperationSchema).annotate({
      description: 'A list of operations that matches the specified filter in the request.',
    }),
  ),
}).annotate({ description: 'The response message for Operations.ListOperations.' })

export type GoogleLongrunningListOperationsResponse = Schema.Schema.Type<
  typeof GoogleLongrunningListOperationsResponseSchema
>

export const GoogleProtobufEmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type GoogleProtobufEmpty = Schema.Schema.Type<typeof GoogleProtobufEmptySchema>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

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
  param: Schema.toStandardSchemaV1(Schema.Struct({ issueModel: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    GoogleCloudContactcenterinsightsV1CalculateIssueModelStatsResponseSchema,
  ),
})

export const getV1LocationConversationsCalculateStatsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ location: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    GoogleCloudContactcenterinsightsV1CalculateStatsResponseSchema,
  ),
})

export const getV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      view: Schema.optionalKey(Schema.Literals(['CONVERSATION_VIEW_UNSPECIFIED', 'FULL', 'BASIC'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudContactcenterinsightsV1ViewSchema),
})

export const deleteV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      force: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleProtobufEmptySchema),
})

export const patchV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudContactcenterinsightsV1ViewSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudContactcenterinsightsV1ViewSchema),
})

export const getV1NameOperationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleLongrunningListOperationsResponseSchema),
})

export const postV1NameCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleProtobufEmptySchema),
})

export const postV1NameDeployHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudContactcenterinsightsV1DeployIssueModelRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const postV1NameUndeployHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    GoogleCloudContactcenterinsightsV1UndeployIssueModelRequestSchema,
  ),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const getV1ParentAnalysesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudContactcenterinsightsV1ListAnalysesResponseSchema),
})

export const postV1ParentAnalysesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudContactcenterinsightsV1AnalysisSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const getV1ParentConversationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      view: Schema.optionalKey(Schema.Literals(['CONVERSATION_VIEW_UNSPECIFIED', 'FULL', 'BASIC'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    GoogleCloudContactcenterinsightsV1ListConversationsResponseSchema,
  ),
})

export const postV1ParentConversationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      conversationId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudContactcenterinsightsV1ConversationSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudContactcenterinsightsV1ConversationSchema),
})

export const postV1ParentConversationsBulkAnalyzeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    GoogleCloudContactcenterinsightsV1BulkAnalyzeConversationsRequestSchema,
  ),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const postV1ParentConversationsIngestHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    GoogleCloudContactcenterinsightsV1IngestConversationsRequestSchema,
  ),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const postV1ParentConversationsUploadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    GoogleCloudContactcenterinsightsV1UploadConversationRequestSchema,
  ),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const postV1ParentInsightsdataExportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    GoogleCloudContactcenterinsightsV1ExportInsightsDataRequestSchema,
  ),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const getV1ParentIssueModelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    GoogleCloudContactcenterinsightsV1ListIssueModelsResponseSchema,
  ),
})

export const postV1ParentIssueModelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudContactcenterinsightsV1IssueModelSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const getV1ParentIssuesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudContactcenterinsightsV1ListIssuesResponseSchema),
})

export const getV1ParentPhraseMatchersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    GoogleCloudContactcenterinsightsV1ListPhraseMatchersResponseSchema,
  ),
})

export const postV1ParentPhraseMatchersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudContactcenterinsightsV1PhraseMatcherSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudContactcenterinsightsV1PhraseMatcherSchema),
})

export const getV1ParentViewsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudContactcenterinsightsV1ListViewsResponseSchema),
})

export const postV1ParentViewsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudContactcenterinsightsV1ViewSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudContactcenterinsightsV1ViewSchema),
})
