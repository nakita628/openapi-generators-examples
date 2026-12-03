import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const GoogleCloudContactcenterinsightsV1AnnotationBoundarySchema = z
  .object({
    transcriptIndex: z
      .int32()
      .meta({
        description:
          'The index in the sequence of transcribed pieces of the conversation where the boundary is located. This index starts at zero.',
      })
      .exactOptional(),
    wordIndex: z
      .int32()
      .meta({
        description:
          'The word index of this boundary with respect to the first word in the transcript piece. This index starts at zero.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'A point in a conversation that marks the start or the end of an annotation.',
  })

export type GoogleCloudContactcenterinsightsV1AnnotationBoundary = z.infer<
  typeof GoogleCloudContactcenterinsightsV1AnnotationBoundarySchema
>

export const GoogleCloudContactcenterinsightsV1SentimentDataSchema = z
  .object({
    magnitude: z
      .float32()
      .meta({
        description:
          'A non-negative number from 0 to infinity which represents the abolute magnitude of sentiment regardless of score.',
      })
      .exactOptional(),
    score: z
      .float32()
      .meta({ description: 'The sentiment score between -1.0 (negative) and 1.0 (positive).' })
      .exactOptional(),
  })
  .meta({ description: 'The data for a sentiment annotation.' })

export type GoogleCloudContactcenterinsightsV1SentimentData = z.infer<
  typeof GoogleCloudContactcenterinsightsV1SentimentDataSchema
>

export const GoogleCloudContactcenterinsightsV1EntityMentionDataSchema = z
  .object({
    entityUniqueId: z
      .string()
      .meta({
        description:
          'The key of this entity in conversation entities. Can be used to retrieve the exact `Entity` this mention is attached to.',
      })
      .exactOptional(),
    sentiment: GoogleCloudContactcenterinsightsV1SentimentDataSchema.meta({
      description: 'Sentiment expressed for this mention of the entity.',
    }).exactOptional(),
    type: z
      .enum(['MENTION_TYPE_UNSPECIFIED', 'PROPER', 'COMMON'])
      .meta({ description: 'The type of the entity mention.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The data for an entity mention annotation. This represents a mention of an `Entity` in the conversation.',
  })

export type GoogleCloudContactcenterinsightsV1EntityMentionData = z.infer<
  typeof GoogleCloudContactcenterinsightsV1EntityMentionDataSchema
>

export const GoogleCloudContactcenterinsightsV1HoldDataSchema = z
  .object({})
  .meta({ description: 'The data for a hold annotation.' })

export type GoogleCloudContactcenterinsightsV1HoldData = z.infer<
  typeof GoogleCloudContactcenterinsightsV1HoldDataSchema
>

export const GoogleCloudContactcenterinsightsV1IntentMatchDataSchema = z
  .object({
    intentUniqueId: z
      .string()
      .meta({
        description:
          'The id of the matched intent. Can be used to retrieve the corresponding intent information.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The data for an intent match. Represents an intent match for a text segment in the conversation. A text segment can be part of a sentence, a complete sentence, or an utterance with multiple sentences.',
  })

export type GoogleCloudContactcenterinsightsV1IntentMatchData = z.infer<
  typeof GoogleCloudContactcenterinsightsV1IntentMatchDataSchema
>

export const GoogleCloudContactcenterinsightsV1InterruptionDataSchema = z
  .object({})
  .meta({ description: 'The data for an interruption annotation.' })

export type GoogleCloudContactcenterinsightsV1InterruptionData = z.infer<
  typeof GoogleCloudContactcenterinsightsV1InterruptionDataSchema
>

export const GoogleCloudContactcenterinsightsV1IssueAssignmentSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description:
          'Immutable. Display name of the assigned issue. This field is set at time of analyis and immutable since then.',
      })
      .exactOptional(),
    issue: z.string().meta({ description: 'Resource name of the assigned issue.' }).exactOptional(),
    score: z
      .number()
      .meta({
        description:
          'Score indicating the likelihood of the issue assignment. currently bounded on [0,1].',
      })
      .exactOptional(),
  })
  .meta({ description: 'Information about the issue.' })

export type GoogleCloudContactcenterinsightsV1IssueAssignment = z.infer<
  typeof GoogleCloudContactcenterinsightsV1IssueAssignmentSchema
>

export const GoogleCloudContactcenterinsightsV1IssueMatchDataSchema = z
  .object({
    issueAssignment: GoogleCloudContactcenterinsightsV1IssueAssignmentSchema.meta({
      description: "Information about the issue's assignment.",
    }).exactOptional(),
  })
  .meta({ description: 'The data for an issue match annotation.' })

export type GoogleCloudContactcenterinsightsV1IssueMatchData = z.infer<
  typeof GoogleCloudContactcenterinsightsV1IssueMatchDataSchema
>

export const GoogleCloudContactcenterinsightsV1PhraseMatchDataSchema = z
  .object({
    displayName: z
      .string()
      .meta({ description: 'The human-readable name of the phrase matcher.' })
      .exactOptional(),
    phraseMatcher: z
      .string()
      .meta({ description: 'The unique identifier (the resource name) of the phrase matcher.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The data for a matched phrase matcher. Represents information identifying a phrase matcher for a given match.',
  })

export type GoogleCloudContactcenterinsightsV1PhraseMatchData = z.infer<
  typeof GoogleCloudContactcenterinsightsV1PhraseMatchDataSchema
>

export const GoogleCloudContactcenterinsightsV1SilenceDataSchema = z
  .object({})
  .meta({ description: 'The data for a silence annotation.' })

export type GoogleCloudContactcenterinsightsV1SilenceData = z.infer<
  typeof GoogleCloudContactcenterinsightsV1SilenceDataSchema
>

export const GoogleCloudContactcenterinsightsV1CallAnnotationSchema = z
  .object({
    annotationEndBoundary: GoogleCloudContactcenterinsightsV1AnnotationBoundarySchema.meta({
      description: 'The boundary in the conversation where the annotation ends, inclusive.',
    }).exactOptional(),
    annotationStartBoundary: GoogleCloudContactcenterinsightsV1AnnotationBoundarySchema.meta({
      description: 'The boundary in the conversation where the annotation starts, inclusive.',
    }).exactOptional(),
    channelTag: z
      .int32()
      .meta({
        description:
          'The channel of the audio where the annotation occurs. For single-channel audio, this field is not populated.',
      })
      .exactOptional(),
    entityMentionData: GoogleCloudContactcenterinsightsV1EntityMentionDataSchema.meta({
      description: 'Data specifying an entity mention.',
    }).exactOptional(),
    holdData: GoogleCloudContactcenterinsightsV1HoldDataSchema.meta({
      description: 'Data specifying a hold.',
    }).exactOptional(),
    intentMatchData: GoogleCloudContactcenterinsightsV1IntentMatchDataSchema.meta({
      description: 'Data specifying an intent match.',
    }).exactOptional(),
    interruptionData: GoogleCloudContactcenterinsightsV1InterruptionDataSchema.meta({
      description: 'Data specifying an interruption.',
    }).exactOptional(),
    issueMatchData: GoogleCloudContactcenterinsightsV1IssueMatchDataSchema.meta({
      description: 'Data specifying an issue match.',
    }).exactOptional(),
    phraseMatchData: GoogleCloudContactcenterinsightsV1PhraseMatchDataSchema.meta({
      description: 'Data specifying a phrase match.',
    }).exactOptional(),
    sentimentData: GoogleCloudContactcenterinsightsV1SentimentDataSchema.meta({
      description: 'Data specifying sentiment.',
    }).exactOptional(),
    silenceData: GoogleCloudContactcenterinsightsV1SilenceDataSchema.meta({
      description: 'Data specifying silence.',
    }).exactOptional(),
  })
  .meta({ description: 'A piece of metadata that applies to a window of a call.' })

export type GoogleCloudContactcenterinsightsV1CallAnnotation = z.infer<
  typeof GoogleCloudContactcenterinsightsV1CallAnnotationSchema
>

export const GoogleCloudContactcenterinsightsV1EntitySchema = z
  .object({
    displayName: z
      .string()
      .meta({ description: 'The representative name for the entity.' })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Metadata associated with the entity. For most entity types, the metadata is a Wikipedia URL (`wikipedia_url`) and Knowledge Graph MID (`mid`), if they are available. For the metadata associated with other entity types, see the Type table below.',
      })
      .exactOptional(),
    salience: z
      .float32()
      .meta({
        description:
          'The salience score associated with the entity in the [0, 1.0] range. The salience score for an entity provides information about the importance or centrality of that entity to the entire document text. Scores closer to 0 are less salient, while scores closer to 1.0 are highly salient.',
      })
      .exactOptional(),
    sentiment: GoogleCloudContactcenterinsightsV1SentimentDataSchema.meta({
      description: 'The aggregate sentiment expressed for this entity in the conversation.',
    }).exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({ description: 'The entity type.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The data for an entity annotation. Represents a phrase in the conversation that is a known entity, such as a person, an organization, or location.',
  })

export type GoogleCloudContactcenterinsightsV1Entity = z.infer<
  typeof GoogleCloudContactcenterinsightsV1EntitySchema
>

export const GoogleCloudContactcenterinsightsV1IntentSchema = z
  .object({
    displayName: z
      .string()
      .meta({ description: 'The human-readable name of the intent.' })
      .exactOptional(),
    id: z.string().meta({ description: 'The unique identifier of the intent.' }).exactOptional(),
  })
  .meta({
    description:
      'The data for an intent. Represents a detected intent in the conversation, for example MAKES_PROMISE.',
  })

export type GoogleCloudContactcenterinsightsV1Intent = z.infer<
  typeof GoogleCloudContactcenterinsightsV1IntentSchema
>

export const GoogleCloudContactcenterinsightsV1IssueModelResultSchema = z
  .object({
    issueModel: z
      .string()
      .meta({
        description:
          'Issue model that generates the result. Format: projects/{project}/locations/{location}/issueModels/{issue_model}',
      })
      .exactOptional(),
    issues: z
      .array(GoogleCloudContactcenterinsightsV1IssueAssignmentSchema)
      .meta({ description: 'All the matched issues.' })
      .exactOptional(),
  })
  .meta({ description: 'Issue Modeling result on a conversation.' })

export type GoogleCloudContactcenterinsightsV1IssueModelResult = z.infer<
  typeof GoogleCloudContactcenterinsightsV1IssueModelResultSchema
>

export const GoogleCloudContactcenterinsightsV1ConversationLevelSentimentSchema = z
  .object({
    channelTag: z
      .int32()
      .meta({ description: 'The channel of the audio that the data applies to.' })
      .exactOptional(),
    sentimentData: GoogleCloudContactcenterinsightsV1SentimentDataSchema.meta({
      description: 'Data specifying sentiment.',
    }).exactOptional(),
  })
  .meta({ description: 'One channel of conversation-level sentiment data.' })

export type GoogleCloudContactcenterinsightsV1ConversationLevelSentiment = z.infer<
  typeof GoogleCloudContactcenterinsightsV1ConversationLevelSentimentSchema
>

export const GoogleCloudContactcenterinsightsV1AnalysisResultCallAnalysisMetadataSchema = z
  .object({
    annotations: z
      .array(GoogleCloudContactcenterinsightsV1CallAnnotationSchema)
      .meta({ description: 'A list of call annotations that apply to this call.' })
      .exactOptional(),
    entities: z
      .record(z.string(), GoogleCloudContactcenterinsightsV1EntitySchema)
      .meta({ description: 'All the entities in the call.' })
      .exactOptional(),
    intents: z
      .record(z.string(), GoogleCloudContactcenterinsightsV1IntentSchema)
      .meta({ description: 'All the matched intents in the call.' })
      .exactOptional(),
    issueModelResult: GoogleCloudContactcenterinsightsV1IssueModelResultSchema.meta({
      description: 'Overall conversation-level issue modeling result.',
    }).exactOptional(),
    phraseMatchers: z
      .record(z.string(), GoogleCloudContactcenterinsightsV1PhraseMatchDataSchema)
      .meta({ description: 'All the matched phrase matchers in the call.' })
      .exactOptional(),
    sentiments: z
      .array(GoogleCloudContactcenterinsightsV1ConversationLevelSentimentSchema)
      .meta({ description: 'Overall conversation-level sentiment for each channel of the call.' })
      .exactOptional(),
  })
  .meta({ description: 'Call-specific metadata created during analysis.' })

export type GoogleCloudContactcenterinsightsV1AnalysisResultCallAnalysisMetadata = z.infer<
  typeof GoogleCloudContactcenterinsightsV1AnalysisResultCallAnalysisMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1AnalysisResultSchema = z
  .object({
    callAnalysisMetadata:
      GoogleCloudContactcenterinsightsV1AnalysisResultCallAnalysisMetadataSchema.meta({
        description: 'Call-specific metadata created by the analysis.',
      }).exactOptional(),
    endTime: z
      .string()
      .meta({ description: 'The time at which the analysis ended.' })
      .exactOptional(),
  })
  .meta({ description: 'The result of an analysis.' })

export type GoogleCloudContactcenterinsightsV1AnalysisResult = z.infer<
  typeof GoogleCloudContactcenterinsightsV1AnalysisResultSchema
>

export const GoogleCloudContactcenterinsightsV1AnnotatorSelectorSchema = z
  .object({
    issueModels: z
      .array(z.string())
      .meta({
        description:
          'The issue model to run. If not provided, the most recently deployed topic model will be used. The provided issue model will only be used for inference if the issue model is deployed and if run_issue_model_annotator is set to true. If more than one issue model is provided, only the first provided issue model will be used for inference.',
      })
      .exactOptional(),
    phraseMatchers: z
      .array(z.string())
      .meta({
        description:
          'The list of phrase matchers to run. If not provided, all active phrase matchers will be used. If inactive phrase matchers are provided, they will not be used. Phrase matchers will be run only if run_phrase_matcher_annotator is set to true. Format: projects/{project}/locations/{location}/phraseMatchers/{phrase_matcher}',
      })
      .exactOptional(),
    runEntityAnnotator: z
      .boolean()
      .meta({ description: 'Whether to run the entity annotator.' })
      .exactOptional(),
    runIntentAnnotator: z
      .boolean()
      .meta({ description: 'Whether to run the intent annotator.' })
      .exactOptional(),
    runInterruptionAnnotator: z
      .boolean()
      .meta({ description: 'Whether to run the interruption annotator.' })
      .exactOptional(),
    runIssueModelAnnotator: z
      .boolean()
      .meta({
        description:
          'Whether to run the issue model annotator. A model should have already been deployed for this to take effect.',
      })
      .exactOptional(),
    runPhraseMatcherAnnotator: z
      .boolean()
      .meta({ description: 'Whether to run the active phrase matcher annotator(s).' })
      .exactOptional(),
    runSentimentAnnotator: z
      .boolean()
      .meta({ description: 'Whether to run the sentiment annotator.' })
      .exactOptional(),
    runSilenceAnnotator: z
      .boolean()
      .meta({ description: 'Whether to run the silence annotator.' })
      .exactOptional(),
  })
  .meta({ description: 'Selector of all available annotators and phrase matchers to run.' })

export type GoogleCloudContactcenterinsightsV1AnnotatorSelector = z.infer<
  typeof GoogleCloudContactcenterinsightsV1AnnotatorSelectorSchema
>

export const GoogleCloudContactcenterinsightsV1AnalysisSchema = z
  .object({
    analysisResult: GoogleCloudContactcenterinsightsV1AnalysisResultSchema.meta({
      description:
        'Output only. The result of the analysis, which is populated when the analysis finishes.',
      readOnly: true,
    }).exactOptional(),
    annotatorSelector: GoogleCloudContactcenterinsightsV1AnnotatorSelectorSchema.meta({
      description:
        'To select the annotators to run and the phrase matchers to use (if any). If not specified, all annotators will be run.',
    }).exactOptional(),
    createTime: z
      .string()
      .meta({
        description:
          'Output only. The time at which the analysis was created, which occurs when the long-running operation completes.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Immutable. The resource name of the analysis. Format: projects/{project}/locations/{location}/conversations/{conversation}/analyses/{analysis}',
      })
      .exactOptional(),
    requestTime: z
      .string()
      .meta({
        description: 'Output only. The time at which the analysis was requested.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'The analysis resource.' })

export type GoogleCloudContactcenterinsightsV1Analysis = z.infer<
  typeof GoogleCloudContactcenterinsightsV1AnalysisSchema
>

export const GoogleCloudContactcenterinsightsV1AnswerFeedbackSchema = z
  .object({
    clicked: z
      .boolean()
      .meta({ description: 'Indicates whether an answer or item was clicked by the human agent.' })
      .exactOptional(),
    correctnessLevel: z
      .enum(['CORRECTNESS_LEVEL_UNSPECIFIED', 'NOT_CORRECT', 'PARTIALLY_CORRECT', 'FULLY_CORRECT'])
      .meta({ description: 'The correctness level of an answer.' })
      .exactOptional(),
    displayed: z
      .boolean()
      .meta({
        description:
          'Indicates whether an answer or item was displayed to the human agent in the agent desktop UI.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'The feedback that the customer has about a certain answer in the conversation.',
  })

export type GoogleCloudContactcenterinsightsV1AnswerFeedback = z.infer<
  typeof GoogleCloudContactcenterinsightsV1AnswerFeedbackSchema
>

export const GoogleCloudContactcenterinsightsV1ArticleSuggestionDataSchema = z
  .object({
    confidenceScore: z
      .float32()
      .meta({
        description:
          "The system's confidence score that this article is a good match for this conversation, ranging from 0.0 (completely uncertain) to 1.0 (completely certain).",
      })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Map that contains metadata about the Article Suggestion and the document that it originates from.',
      })
      .exactOptional(),
    queryRecord: z
      .string()
      .meta({
        description:
          'The name of the answer record. Format: projects/{project}/locations/{location}/answerRecords/{answer_record}',
      })
      .exactOptional(),
    source: z
      .string()
      .meta({
        description:
          'The knowledge document that this answer was extracted from. Format: projects/{project}/knowledgeBases/{knowledge_base}/documents/{document}',
      })
      .exactOptional(),
    title: z.string().meta({ description: 'Article title.' }).exactOptional(),
    uri: z.string().meta({ description: 'Article URI.' }).exactOptional(),
  })
  .meta({ description: 'Agent Assist Article Suggestion data.' })

export type GoogleCloudContactcenterinsightsV1ArticleSuggestionData = z.infer<
  typeof GoogleCloudContactcenterinsightsV1ArticleSuggestionDataSchema
>

export const GoogleCloudContactcenterinsightsV1BulkAnalyzeConversationsRequestSchema = z
  .object({
    analysisPercentage: z
      .float32()
      .meta({
        description: 'Required. Percentage of selected conversation to analyze, between [0, 100].',
      })
      .exactOptional(),
    annotatorSelector: GoogleCloudContactcenterinsightsV1AnnotatorSelectorSchema.meta({
      description:
        'To select the annotators to run and the phrase matchers to use (if any). If not specified, all annotators will be run.',
    }).exactOptional(),
    filter: z
      .string()
      .meta({
        description: 'Required. Filter used to select the subset of conversations to analyze.',
      })
      .exactOptional(),
    parent: z
      .string()
      .meta({ description: 'Required. The parent resource to create analyses in.' })
      .exactOptional(),
  })
  .meta({ description: 'The request to analyze conversations in bulk.' })

export type GoogleCloudContactcenterinsightsV1BulkAnalyzeConversationsRequest = z.infer<
  typeof GoogleCloudContactcenterinsightsV1BulkAnalyzeConversationsRequestSchema
>

export const GoogleCloudContactcenterinsightsV1BulkAnalyzeConversationsMetadataSchema = z
  .object({
    completedAnalysesCount: z
      .int32()
      .meta({
        description: 'The number of requested analyses that have completed successfully so far.',
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'The time the operation was created.' })
      .exactOptional(),
    endTime: z
      .string()
      .meta({ description: 'The time the operation finished running.' })
      .exactOptional(),
    failedAnalysesCount: z
      .int32()
      .meta({ description: 'The number of requested analyses that have failed so far.' })
      .exactOptional(),
    request: GoogleCloudContactcenterinsightsV1BulkAnalyzeConversationsRequestSchema.meta({
      description: 'The original request for bulk analyze.',
    }).exactOptional(),
    totalRequestedAnalysesCount: z
      .int32()
      .meta({
        description:
          'Total number of analyses requested. Computed by the number of conversations returned by `filter` multiplied by `analysis_percentage` in the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The metadata for a bulk analyze conversations operation.' })

export type GoogleCloudContactcenterinsightsV1BulkAnalyzeConversationsMetadata = z.infer<
  typeof GoogleCloudContactcenterinsightsV1BulkAnalyzeConversationsMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1BulkAnalyzeConversationsResponseSchema = z
  .object({
    failedAnalysisCount: z
      .int32()
      .meta({ description: 'Count of failed analyses.' })
      .exactOptional(),
    successfulAnalysisCount: z
      .int32()
      .meta({ description: 'Count of successful analyses.' })
      .exactOptional(),
  })
  .meta({ description: 'The response for a bulk analyze conversations operation.' })

export type GoogleCloudContactcenterinsightsV1BulkAnalyzeConversationsResponse = z.infer<
  typeof GoogleCloudContactcenterinsightsV1BulkAnalyzeConversationsResponseSchema
>

export const GoogleCloudContactcenterinsightsV1IssueModelLabelStatsIssueStatsSchema = z
  .object({
    displayName: z.string().meta({ description: 'Display name of the issue.' }).exactOptional(),
    issue: z
      .string()
      .meta({
        description:
          'Issue resource. Format: projects/{project}/locations/{location}/issueModels/{issue_model}/issues/{issue}',
      })
      .exactOptional(),
    labeledConversationsCount: z
      .string()
      .meta({ description: 'Number of conversations attached to the issue at this point in time.' })
      .exactOptional(),
  })
  .meta({ description: 'Aggregated statistics about an issue.' })

export type GoogleCloudContactcenterinsightsV1IssueModelLabelStatsIssueStats = z.infer<
  typeof GoogleCloudContactcenterinsightsV1IssueModelLabelStatsIssueStatsSchema
>

export const GoogleCloudContactcenterinsightsV1IssueModelLabelStatsSchema = z
  .object({
    analyzedConversationsCount: z
      .string()
      .meta({
        description: 'Number of conversations the issue model has analyzed at this point in time.',
      })
      .exactOptional(),
    issueStats: z
      .record(z.string(), GoogleCloudContactcenterinsightsV1IssueModelLabelStatsIssueStatsSchema)
      .meta({ description: "Statistics on each issue. Key is the issue's resource name." })
      .exactOptional(),
    unclassifiedConversationsCount: z
      .string()
      .meta({
        description:
          'Number of analyzed conversations for which no issue was applicable at this point in time.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Aggregated statistics about an issue model.' })

export type GoogleCloudContactcenterinsightsV1IssueModelLabelStats = z.infer<
  typeof GoogleCloudContactcenterinsightsV1IssueModelLabelStatsSchema
>

export const GoogleCloudContactcenterinsightsV1CalculateIssueModelStatsResponseSchema = z
  .object({
    currentStats: GoogleCloudContactcenterinsightsV1IssueModelLabelStatsSchema.meta({
      description:
        'The latest label statistics for the queried issue model. Includes results on both training data and data labeled after deployment.',
    }).exactOptional(),
  })
  .meta({ description: "Response of querying an issue model's statistics." })

export type GoogleCloudContactcenterinsightsV1CalculateIssueModelStatsResponse = z.infer<
  typeof GoogleCloudContactcenterinsightsV1CalculateIssueModelStatsResponseSchema
>

export const GoogleCloudContactcenterinsightsV1CalculateStatsResponseTimeSeriesIntervalSchema = z
  .object({
    conversationCount: z
      .int32()
      .meta({ description: 'The number of conversations created in this interval.' })
      .exactOptional(),
    startTime: z.string().meta({ description: 'The start time of this interval.' }).exactOptional(),
  })
  .meta({ description: 'A single interval in a time series.' })

export type GoogleCloudContactcenterinsightsV1CalculateStatsResponseTimeSeriesInterval = z.infer<
  typeof GoogleCloudContactcenterinsightsV1CalculateStatsResponseTimeSeriesIntervalSchema
>

export const GoogleCloudContactcenterinsightsV1CalculateStatsResponseTimeSeriesSchema = z
  .object({
    intervalDuration: z
      .string()
      .meta({ description: 'The duration of each interval.' })
      .exactOptional(),
    points: z
      .array(GoogleCloudContactcenterinsightsV1CalculateStatsResponseTimeSeriesIntervalSchema)
      .meta({
        description:
          'An ordered list of intervals from earliest to latest, where each interval represents the number of conversations that transpired during the time window.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A time series representing conversations over time.' })

export type GoogleCloudContactcenterinsightsV1CalculateStatsResponseTimeSeries = z.infer<
  typeof GoogleCloudContactcenterinsightsV1CalculateStatsResponseTimeSeriesSchema
>

export const GoogleCloudContactcenterinsightsV1CalculateStatsResponseSchema = z
  .object({
    averageDuration: z
      .string()
      .meta({
        description:
          'The average duration of all conversations. The average is calculated using only conversations that have a time duration.',
      })
      .exactOptional(),
    averageTurnCount: z
      .int32()
      .meta({ description: 'The average number of turns per conversation.' })
      .exactOptional(),
    conversationCount: z
      .int32()
      .meta({ description: 'The total number of conversations.' })
      .exactOptional(),
    conversationCountTimeSeries:
      GoogleCloudContactcenterinsightsV1CalculateStatsResponseTimeSeriesSchema.meta({
        description:
          'A time series representing the count of conversations created over time that match that requested filter criteria.',
      }).exactOptional(),
    customHighlighterMatches: z
      .record(z.string(), z.int32())
      .meta({
        description:
          'A map associating each custom highlighter resource name with its respective number of matches in the set of conversations.',
      })
      .exactOptional(),
    issueMatches: z
      .record(z.string(), z.int32())
      .meta({
        description:
          'A map associating each issue resource name with its respective number of matches in the set of conversations. Key has the format: `projects//locations//issueModels//issues/` Deprecated, use `issue_matches_stats` field instead.',
      })
      .exactOptional(),
    issueMatchesStats: z
      .record(z.string(), GoogleCloudContactcenterinsightsV1IssueModelLabelStatsIssueStatsSchema)
      .meta({
        description:
          'A map associating each issue resource name with its respective number of matches in the set of conversations. Key has the format: `projects//locations//issueModels//issues/`',
      })
      .exactOptional(),
    smartHighlighterMatches: z
      .record(z.string(), z.int32())
      .meta({
        description:
          'A map associating each smart highlighter display name with its respective number of matches in the set of conversations.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response for calculating conversation statistics.' })

export type GoogleCloudContactcenterinsightsV1CalculateStatsResponse = z.infer<
  typeof GoogleCloudContactcenterinsightsV1CalculateStatsResponseSchema
>

export const GoogleCloudContactcenterinsightsV1ConversationCallMetadataSchema = z
  .object({
    agentChannel: z
      .int32()
      .meta({ description: 'The audio channel that contains the agent.' })
      .exactOptional(),
    customerChannel: z
      .int32()
      .meta({ description: 'The audio channel that contains the customer.' })
      .exactOptional(),
  })
  .meta({ description: 'Call-specific metadata.' })

export type GoogleCloudContactcenterinsightsV1ConversationCallMetadata = z.infer<
  typeof GoogleCloudContactcenterinsightsV1ConversationCallMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1DialogflowSourceSchema = z
  .object({
    audioUri: z
      .string()
      .meta({
        description:
          'Cloud Storage URI that points to a file that contains the conversation audio.',
      })
      .exactOptional(),
    dialogflowConversation: z
      .string()
      .meta({
        description:
          'Output only. The name of the Dialogflow conversation that this conversation resource is derived from. Format: projects/{project}/locations/{location}/conversations/{conversation}',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A Dialogflow source of conversation data.' })

export type GoogleCloudContactcenterinsightsV1DialogflowSource = z.infer<
  typeof GoogleCloudContactcenterinsightsV1DialogflowSourceSchema
>

export const GoogleCloudContactcenterinsightsV1GcsSourceSchema = z
  .object({
    audioUri: z
      .string()
      .meta({
        description:
          'Cloud Storage URI that points to a file that contains the conversation audio.',
      })
      .exactOptional(),
    transcriptUri: z
      .string()
      .meta({
        description:
          'Immutable. Cloud Storage URI that points to a file that contains the conversation transcript.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A Cloud Storage source of conversation data.' })

export type GoogleCloudContactcenterinsightsV1GcsSource = z.infer<
  typeof GoogleCloudContactcenterinsightsV1GcsSourceSchema
>

export const GoogleCloudContactcenterinsightsV1ConversationDataSourceSchema = z
  .object({
    dialogflowSource: GoogleCloudContactcenterinsightsV1DialogflowSourceSchema.meta({
      description: 'The source when the conversation comes from Dialogflow.',
    }).exactOptional(),
    gcsSource: GoogleCloudContactcenterinsightsV1GcsSourceSchema.meta({
      description: 'A Cloud Storage location specification for the audio and transcript.',
    }).exactOptional(),
  })
  .meta({ description: 'The conversation source, which is a combination of transcript and audio.' })

export type GoogleCloudContactcenterinsightsV1ConversationDataSource = z.infer<
  typeof GoogleCloudContactcenterinsightsV1ConversationDataSourceSchema
>

export const GoogleCloudContactcenterinsightsV1DialogflowIntentSchema = z
  .object({
    displayName: z
      .string()
      .meta({ description: 'The human-readable name of the intent.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The data for a Dialogflow intent. Represents a detected intent in the conversation, e.g. MAKES_PROMISE.',
  })

export type GoogleCloudContactcenterinsightsV1DialogflowIntent = z.infer<
  typeof GoogleCloudContactcenterinsightsV1DialogflowIntentSchema
>

export const GoogleCloudContactcenterinsightsV1DialogflowInteractionDataSchema = z
  .object({
    confidence: z
      .float32()
      .meta({
        description:
          'The confidence of the match ranging from 0.0 (completely uncertain) to 1.0 (completely certain).',
      })
      .exactOptional(),
    dialogflowIntentId: z
      .string()
      .meta({
        description:
          'The Dialogflow intent resource path. Format: projects/{project}/agent/{agent}/intents/{intent}',
      })
      .exactOptional(),
  })
  .meta({ description: 'Dialogflow interaction data.' })

export type GoogleCloudContactcenterinsightsV1DialogflowInteractionData = z.infer<
  typeof GoogleCloudContactcenterinsightsV1DialogflowInteractionDataSchema
>

export const GoogleCloudContactcenterinsightsV1FaqAnswerDataSchema = z
  .object({
    answer: z
      .string()
      .meta({ description: 'The piece of text from the `source` knowledge base document.' })
      .exactOptional(),
    confidenceScore: z
      .float32()
      .meta({
        description:
          "The system's confidence score that this answer is a good match for this conversation, ranging from 0.0 (completely uncertain) to 1.0 (completely certain).",
      })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Map that contains metadata about the FAQ answer and the document that it originates from.',
      })
      .exactOptional(),
    queryRecord: z
      .string()
      .meta({
        description:
          'The name of the answer record. Format: projects/{project}/locations/{location}/answerRecords/{answer_record}',
      })
      .exactOptional(),
    question: z.string().meta({ description: 'The corresponding FAQ question.' }).exactOptional(),
    source: z
      .string()
      .meta({
        description:
          'The knowledge document that this answer was extracted from. Format: projects/{project}/knowledgeBases/{knowledge_base}/documents/{document}.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Agent Assist frequently-asked-question answer data.' })

export type GoogleCloudContactcenterinsightsV1FaqAnswerData = z.infer<
  typeof GoogleCloudContactcenterinsightsV1FaqAnswerDataSchema
>

export const GoogleCloudContactcenterinsightsV1SmartComposeSuggestionDataSchema = z
  .object({
    confidenceScore: z
      .number()
      .meta({
        description:
          "The system's confidence score that this suggestion is a good match for this conversation, ranging from 0.0 (completely uncertain) to 1.0 (completely certain).",
      })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Map that contains metadata about the Smart Compose suggestion and the document from which it originates.',
      })
      .exactOptional(),
    queryRecord: z
      .string()
      .meta({
        description:
          'The name of the answer record. Format: projects/{project}/locations/{location}/answerRecords/{answer_record}',
      })
      .exactOptional(),
    suggestion: z.string().meta({ description: 'The content of the suggestion.' }).exactOptional(),
  })
  .meta({ description: 'Agent Assist Smart Compose suggestion data.' })

export type GoogleCloudContactcenterinsightsV1SmartComposeSuggestionData = z.infer<
  typeof GoogleCloudContactcenterinsightsV1SmartComposeSuggestionDataSchema
>

export const GoogleCloudContactcenterinsightsV1SmartReplyDataSchema = z
  .object({
    confidenceScore: z
      .number()
      .meta({
        description:
          "The system's confidence score that this reply is a good match for this conversation, ranging from 0.0 (completely uncertain) to 1.0 (completely certain).",
      })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Map that contains metadata about the Smart Reply and the document from which it originates.',
      })
      .exactOptional(),
    queryRecord: z
      .string()
      .meta({
        description:
          'The name of the answer record. Format: projects/{project}/locations/{location}/answerRecords/{answer_record}',
      })
      .exactOptional(),
    reply: z.string().meta({ description: 'The content of the reply.' }).exactOptional(),
  })
  .meta({ description: 'Agent Assist Smart Reply data.' })

export type GoogleCloudContactcenterinsightsV1SmartReplyData = z.infer<
  typeof GoogleCloudContactcenterinsightsV1SmartReplyDataSchema
>

export const GoogleCloudContactcenterinsightsV1RuntimeAnnotationSchema = z
  .object({
    annotationId: z
      .string()
      .meta({
        description:
          'The unique identifier of the annotation. Format: projects/{project}/locations/{location}/conversationDatasets/{dataset}/conversationDataItems/{data_item}/conversationAnnotations/{annotation}',
      })
      .exactOptional(),
    answerFeedback: GoogleCloudContactcenterinsightsV1AnswerFeedbackSchema.meta({
      description: 'The feedback that the customer has about the answer in `data`.',
    }).exactOptional(),
    articleSuggestion: GoogleCloudContactcenterinsightsV1ArticleSuggestionDataSchema.meta({
      description: 'Agent Assist Article Suggestion data.',
    }).exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'The time at which this annotation was created.' })
      .exactOptional(),
    dialogflowInteraction: GoogleCloudContactcenterinsightsV1DialogflowInteractionDataSchema.meta({
      description: 'Dialogflow interaction data.',
    }).exactOptional(),
    endBoundary: GoogleCloudContactcenterinsightsV1AnnotationBoundarySchema.meta({
      description: 'The boundary in the conversation where the annotation ends, inclusive.',
    }).exactOptional(),
    faqAnswer: GoogleCloudContactcenterinsightsV1FaqAnswerDataSchema.meta({
      description: 'Agent Assist FAQ answer data.',
    }).exactOptional(),
    smartComposeSuggestion: GoogleCloudContactcenterinsightsV1SmartComposeSuggestionDataSchema.meta(
      { description: 'Agent Assist Smart Compose suggestion data.' },
    ).exactOptional(),
    smartReply: GoogleCloudContactcenterinsightsV1SmartReplyDataSchema.meta({
      description: 'Agent Assist Smart Reply data.',
    }).exactOptional(),
    startBoundary: GoogleCloudContactcenterinsightsV1AnnotationBoundarySchema.meta({
      description: 'The boundary in the conversation where the annotation starts, inclusive.',
    }).exactOptional(),
  })
  .meta({
    description: 'An annotation that was generated during the customer and agent interaction.',
  })

export type GoogleCloudContactcenterinsightsV1RuntimeAnnotation = z.infer<
  typeof GoogleCloudContactcenterinsightsV1RuntimeAnnotationSchema
>

export const GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentDialogflowSegmentMetadataSchema =
  z
    .object({
      smartReplyAllowlistCovered: z
        .boolean()
        .meta({
          description:
            'Whether the transcript segment was covered under the configured smart reply allowlist in Agent Assist.',
        })
        .exactOptional(),
    })
    .meta({ description: 'Metadata from Dialogflow relating to the current transcript segment.' })

export type GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentDialogflowSegmentMetadata =
  z.infer<
    typeof GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentDialogflowSegmentMetadataSchema
  >

export const GoogleCloudContactcenterinsightsV1ConversationParticipantSchema = z
  .object({
    dialogflowParticipant: z
      .string()
      .meta({
        description:
          'Deprecated. Use `dialogflow_participant_name` instead. The name of the Dialogflow participant. Format: projects/{project}/locations/{location}/conversations/{conversation}/participants/{participant}',
      })
      .exactOptional(),
    dialogflowParticipantName: z
      .string()
      .meta({
        description:
          'The name of the participant provided by Dialogflow. Format: projects/{project}/locations/{location}/conversations/{conversation}/participants/{participant}',
      })
      .exactOptional(),
    obfuscatedExternalUserId: z
      .string()
      .meta({ description: 'Obfuscated user ID from Dialogflow.' })
      .exactOptional(),
    role: z
      .enum(['ROLE_UNSPECIFIED', 'HUMAN_AGENT', 'AUTOMATED_AGENT', 'END_USER', 'ANY_AGENT'])
      .meta({ description: 'The role of the participant.' })
      .exactOptional(),
    userId: z
      .string()
      .meta({ description: 'A user-specified ID representing the participant.' })
      .exactOptional(),
  })
  .meta({ description: 'The call participant speaking for a given utterance.' })

export type GoogleCloudContactcenterinsightsV1ConversationParticipant = z.infer<
  typeof GoogleCloudContactcenterinsightsV1ConversationParticipantSchema
>

export const GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentWordInfoSchema =
  z
    .object({
      confidence: z
        .float32()
        .meta({
          description:
            'A confidence estimate between 0.0 and 1.0 of the fidelity of this word. A default value of 0.0 indicates that the value is unset.',
        })
        .exactOptional(),
      endOffset: z
        .string()
        .meta({
          description:
            'Time offset of the end of this word relative to the beginning of the total conversation.',
        })
        .exactOptional(),
      startOffset: z
        .string()
        .meta({
          description:
            'Time offset of the start of this word relative to the beginning of the total conversation.',
        })
        .exactOptional(),
      word: z
        .string()
        .meta({
          description: 'The word itself. Includes punctuation marks that surround the word.',
        })
        .exactOptional(),
    })
    .meta({ description: 'Word-level info for words in a transcript.' })

export type GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentWordInfo =
  z.infer<
    typeof GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentWordInfoSchema
  >

export const GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentSchema = z
  .object({
    channelTag: z
      .int32()
      .meta({
        description:
          "For conversations derived from multi-channel audio, this is the channel number corresponding to the audio from that channel. For audioChannelCount = N, its output values can range from '1' to 'N'. A channel tag of 0 indicates that the audio is mono.",
      })
      .exactOptional(),
    confidence: z
      .float32()
      .meta({
        description:
          'A confidence estimate between 0.0 and 1.0 of the fidelity of this segment. A default value of 0.0 indicates that the value is unset.',
      })
      .exactOptional(),
    dialogflowSegmentMetadata:
      GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentDialogflowSegmentMetadataSchema.meta(
        { description: 'CCAI metadata relating to the current transcript segment.' },
      ).exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'The language code of this segment as a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag. Example: "en-US".',
      })
      .exactOptional(),
    messageTime: z
      .string()
      .meta({ description: 'The time that the message occurred, if provided.' })
      .exactOptional(),
    segmentParticipant: GoogleCloudContactcenterinsightsV1ConversationParticipantSchema.meta({
      description: 'The participant of this segment.',
    }).exactOptional(),
    sentiment: GoogleCloudContactcenterinsightsV1SentimentDataSchema.meta({
      description: 'The sentiment for this transcript segment.',
    }).exactOptional(),
    text: z.string().meta({ description: 'The text of this segment.' }).exactOptional(),
    words: z
      .array(
        GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentWordInfoSchema,
      )
      .meta({
        description: 'A list of the word-specific information for each word in the segment.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A segment of a full transcript.' })

export type GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegment = z.infer<
  typeof GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentSchema
>

export const GoogleCloudContactcenterinsightsV1ConversationTranscriptSchema = z
  .object({
    transcriptSegments: z
      .array(GoogleCloudContactcenterinsightsV1ConversationTranscriptTranscriptSegmentSchema)
      .meta({
        description: 'A list of sequential transcript segments that comprise the conversation.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A message representing the transcript of a conversation.' })

export type GoogleCloudContactcenterinsightsV1ConversationTranscript = z.infer<
  typeof GoogleCloudContactcenterinsightsV1ConversationTranscriptSchema
>

export const GoogleCloudContactcenterinsightsV1ConversationSchema = z
  .object({
    agentId: z
      .string()
      .meta({
        description:
          'An opaque, user-specified string representing the human agent who handled the conversation.',
      })
      .exactOptional(),
    callMetadata: GoogleCloudContactcenterinsightsV1ConversationCallMetadataSchema.meta({
      description: 'Call-specific metadata.',
    }).exactOptional(),
    createTime: z
      .string()
      .meta({
        description: 'Output only. The time at which the conversation was created.',
        readOnly: true,
      })
      .exactOptional(),
    dataSource: GoogleCloudContactcenterinsightsV1ConversationDataSourceSchema.meta({
      description: 'The source of the audio and transcription for the conversation.',
    }).exactOptional(),
    dialogflowIntents: z
      .record(z.string(), GoogleCloudContactcenterinsightsV1DialogflowIntentSchema)
      .meta({
        description:
          'Output only. All the matched Dialogflow intents in the call. The key corresponds to a Dialogflow intent, format: projects/{project}/agent/{agent}/intents/{intent}',
        readOnly: true,
      })
      .exactOptional(),
    duration: z
      .string()
      .meta({ description: 'Output only. The duration of the conversation.', readOnly: true })
      .exactOptional(),
    expireTime: z
      .string()
      .meta({
        description:
          'The time at which this conversation should expire. After this time, the conversation data and any associated analyses will be deleted.',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'A map for the user to specify any custom fields. A maximum of 20 labels per conversation is allowed, with a maximum of 256 characters per entry.',
      })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({ description: 'A user-specified language code for the conversation.' })
      .exactOptional(),
    latestAnalysis: GoogleCloudContactcenterinsightsV1AnalysisSchema.meta({
      description: "Output only. The conversation's latest analysis, if one exists.",
      readOnly: true,
    }).exactOptional(),
    medium: z
      .enum(['MEDIUM_UNSPECIFIED', 'PHONE_CALL', 'CHAT'])
      .meta({
        description:
          'Immutable. The conversation medium, if unspecified will default to PHONE_CALL.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Immutable. The resource name of the conversation. Format: projects/{project}/locations/{location}/conversations/{conversation}',
      })
      .exactOptional(),
    obfuscatedUserId: z
      .string()
      .meta({ description: 'Obfuscated user ID which the customer sent to us.' })
      .exactOptional(),
    runtimeAnnotations: z
      .array(GoogleCloudContactcenterinsightsV1RuntimeAnnotationSchema)
      .meta({
        description:
          'Output only. The annotations that were generated during the customer and agent interaction.',
        readOnly: true,
      })
      .exactOptional(),
    startTime: z
      .string()
      .meta({ description: 'The time at which the conversation started.' })
      .exactOptional(),
    transcript: GoogleCloudContactcenterinsightsV1ConversationTranscriptSchema.meta({
      description: 'Output only. The conversation transcript.',
      readOnly: true,
    }).exactOptional(),
    ttl: z
      .string()
      .meta({
        description:
          'Input only. The TTL for this resource. If specified, then this TTL will be used to calculate the expire time.',
      })
      .exactOptional(),
    turnCount: z
      .int32()
      .meta({
        description: 'Output only. The number of turns in the conversation.',
        readOnly: true,
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The most recent time at which the conversation was updated.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'The conversation resource.' })

export type GoogleCloudContactcenterinsightsV1Conversation = z.infer<
  typeof GoogleCloudContactcenterinsightsV1ConversationSchema
>

export const GoogleCloudContactcenterinsightsV1CreateAnalysisOperationMetadataSchema = z
  .object({
    annotatorSelector: GoogleCloudContactcenterinsightsV1AnnotatorSelectorSchema.meta({
      description: 'Output only. The annotator selector used for the analysis (if any).',
      readOnly: true,
    }).exactOptional(),
    conversation: z
      .string()
      .meta({
        description: 'Output only. The Conversation that this Analysis Operation belongs to.',
        readOnly: true,
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. The time the operation was created.', readOnly: true })
      .exactOptional(),
    endTime: z
      .string()
      .meta({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata for a create analysis operation.' })

export type GoogleCloudContactcenterinsightsV1CreateAnalysisOperationMetadata = z.infer<
  typeof GoogleCloudContactcenterinsightsV1CreateAnalysisOperationMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1IssueModelInputDataConfigSchema = z
  .object({
    filter: z
      .string()
      .meta({
        description:
          'A filter to reduce the conversations used for training the model to a specific subset.',
      })
      .exactOptional(),
    medium: z
      .enum(['MEDIUM_UNSPECIFIED', 'PHONE_CALL', 'CHAT'])
      .meta({
        description:
          'Medium of conversations used in training data. This field is being deprecated. To specify the medium to be used in training a new issue model, set the `medium` field on `filter`.',
      })
      .exactOptional(),
    trainingConversationsCount: z
      .string()
      .meta({
        description: 'Output only. Number of conversations used in training. Output only.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Configs for the input data used to create the issue model.' })

export type GoogleCloudContactcenterinsightsV1IssueModelInputDataConfig = z.infer<
  typeof GoogleCloudContactcenterinsightsV1IssueModelInputDataConfigSchema
>

export const GoogleCloudContactcenterinsightsV1IssueModelSchema = z
  .object({
    createTime: z
      .string()
      .meta({
        description: 'Output only. The time at which this issue model was created.',
        readOnly: true,
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'The representative name for the issue model.' })
      .exactOptional(),
    inputDataConfig: GoogleCloudContactcenterinsightsV1IssueModelInputDataConfigSchema.meta({
      description: 'Configs for the input data that used to create the issue model.',
    }).exactOptional(),
    issueCount: z
      .string()
      .meta({ description: 'Output only. Number of issues in this issue model.', readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Immutable. The resource name of the issue model. Format: projects/{project}/locations/{location}/issueModels/{issue_model}',
      })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'UNDEPLOYED', 'DEPLOYING', 'DEPLOYED', 'UNDEPLOYING', 'DELETING'])
      .meta({ description: 'Output only. State of the model.', readOnly: true })
      .exactOptional(),
    trainingStats: GoogleCloudContactcenterinsightsV1IssueModelLabelStatsSchema.meta({
      description:
        "Output only. Immutable. The issue model's label statistics on its training data.",
      readOnly: true,
    }).exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The most recent time at which the issue model was updated.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'The issue model resource.' })

export type GoogleCloudContactcenterinsightsV1IssueModel = z.infer<
  typeof GoogleCloudContactcenterinsightsV1IssueModelSchema
>

export const GoogleCloudContactcenterinsightsV1CreateIssueModelRequestSchema = z
  .object({
    issueModel: GoogleCloudContactcenterinsightsV1IssueModelSchema.meta({
      description: 'Required. The issue model to create.',
    }).exactOptional(),
    parent: z
      .string()
      .meta({ description: 'Required. The parent resource of the issue model.' })
      .exactOptional(),
  })
  .meta({ description: 'The request to create an issue model.' })

export type GoogleCloudContactcenterinsightsV1CreateIssueModelRequest = z.infer<
  typeof GoogleCloudContactcenterinsightsV1CreateIssueModelRequestSchema
>

export const GoogleCloudContactcenterinsightsV1CreateIssueModelMetadataSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Output only. The time the operation was created.', readOnly: true })
      .exactOptional(),
    endTime: z
      .string()
      .meta({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      })
      .exactOptional(),
    request: GoogleCloudContactcenterinsightsV1CreateIssueModelRequestSchema.meta({
      description: 'The original request for creation.',
    }).exactOptional(),
  })
  .meta({ description: 'Metadata for creating an issue model.' })

export type GoogleCloudContactcenterinsightsV1CreateIssueModelMetadata = z.infer<
  typeof GoogleCloudContactcenterinsightsV1CreateIssueModelMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1DeleteIssueModelRequestSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Required. The name of the issue model to delete.' })
      .exactOptional(),
  })
  .meta({ description: 'The request to delete an issue model.' })

export type GoogleCloudContactcenterinsightsV1DeleteIssueModelRequest = z.infer<
  typeof GoogleCloudContactcenterinsightsV1DeleteIssueModelRequestSchema
>

export const GoogleCloudContactcenterinsightsV1DeleteIssueModelMetadataSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Output only. The time the operation was created.', readOnly: true })
      .exactOptional(),
    endTime: z
      .string()
      .meta({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      })
      .exactOptional(),
    request: GoogleCloudContactcenterinsightsV1DeleteIssueModelRequestSchema.meta({
      description: 'The original request for deletion.',
    }).exactOptional(),
  })
  .meta({ description: 'Metadata for deleting an issue model.' })

export type GoogleCloudContactcenterinsightsV1DeleteIssueModelMetadata = z.infer<
  typeof GoogleCloudContactcenterinsightsV1DeleteIssueModelMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1DeployIssueModelRequestSchema = z
  .object({
    name: z.string().meta({ description: 'Required. The issue model to deploy.' }).exactOptional(),
  })
  .meta({ description: 'The request to deploy an issue model.' })

export type GoogleCloudContactcenterinsightsV1DeployIssueModelRequest = z.infer<
  typeof GoogleCloudContactcenterinsightsV1DeployIssueModelRequestSchema
>

export const GoogleCloudContactcenterinsightsV1DeployIssueModelMetadataSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Output only. The time the operation was created.', readOnly: true })
      .exactOptional(),
    endTime: z
      .string()
      .meta({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      })
      .exactOptional(),
    request: GoogleCloudContactcenterinsightsV1DeployIssueModelRequestSchema.meta({
      description: 'The original request for deployment.',
    }).exactOptional(),
  })
  .meta({ description: 'Metadata for deploying an issue model.' })

export type GoogleCloudContactcenterinsightsV1DeployIssueModelMetadata = z.infer<
  typeof GoogleCloudContactcenterinsightsV1DeployIssueModelMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1DeployIssueModelResponseSchema = z
  .object({})
  .meta({ description: 'The response to deploy an issue model.' })

export type GoogleCloudContactcenterinsightsV1DeployIssueModelResponse = z.infer<
  typeof GoogleCloudContactcenterinsightsV1DeployIssueModelResponseSchema
>

export const GoogleCloudContactcenterinsightsV1ExactMatchConfigSchema = z
  .object({
    caseSensitive: z
      .boolean()
      .meta({ description: 'Whether to consider case sensitivity when performing an exact match.' })
      .exactOptional(),
  })
  .meta({ description: 'Exact match configuration.' })

export type GoogleCloudContactcenterinsightsV1ExactMatchConfig = z.infer<
  typeof GoogleCloudContactcenterinsightsV1ExactMatchConfigSchema
>

export const GoogleRpcStatusSchema = z
  .object({
    code: z
      .int32()
      .meta({ description: 'The status code, which should be an enum value of google.rpc.Code.' })
      .exactOptional(),
    details: z
      .array(
        z.record(
          z.string(),
          z
            .any()
            .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
        ),
      )
      .meta({
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  })

export type GoogleRpcStatus = z.infer<typeof GoogleRpcStatusSchema>

export const GoogleCloudContactcenterinsightsV1ExportInsightsDataRequestBigQueryDestinationSchema =
  z
    .object({
      dataset: z
        .string()
        .meta({
          description:
            'Required. The name of the BigQuery dataset that the snapshot result should be exported to. If this dataset does not exist, the export call returns an INVALID_ARGUMENT error.',
        })
        .exactOptional(),
      projectId: z
        .string()
        .meta({
          description:
            'A project ID or number. If specified, then export will attempt to write data to this project instead of the resource project. Otherwise, the resource project will be used.',
        })
        .exactOptional(),
      table: z
        .string()
        .meta({
          description:
            'The BigQuery table name to which the insights data should be written. If this table does not exist, the export call returns an INVALID_ARGUMENT error.',
        })
        .exactOptional(),
    })
    .meta({ description: 'A BigQuery Table Reference.' })

export type GoogleCloudContactcenterinsightsV1ExportInsightsDataRequestBigQueryDestination =
  z.infer<
    typeof GoogleCloudContactcenterinsightsV1ExportInsightsDataRequestBigQueryDestinationSchema
  >

export const GoogleCloudContactcenterinsightsV1ExportInsightsDataRequestSchema = z
  .object({
    bigQueryDestination:
      GoogleCloudContactcenterinsightsV1ExportInsightsDataRequestBigQueryDestinationSchema.meta({
        description: 'Specified if sink is a BigQuery table.',
      }).exactOptional(),
    filter: z
      .string()
      .meta({
        description:
          'A filter to reduce results to a specific subset. Useful for exporting conversations with specific properties.',
      })
      .exactOptional(),
    kmsKey: z
      .string()
      .meta({
        description:
          'A fully qualified KMS key name for BigQuery tables protected by CMEK. Format: projects/{project}/locations/{location}/keyRings/{keyring}/cryptoKeys/{key}/cryptoKeyVersions/{version}',
      })
      .exactOptional(),
    parent: z
      .string()
      .meta({ description: 'Required. The parent resource to export data from.' })
      .exactOptional(),
    writeDisposition: z
      .enum(['WRITE_DISPOSITION_UNSPECIFIED', 'WRITE_TRUNCATE', 'WRITE_APPEND'])
      .meta({ description: 'Options for what to do if the destination table already exists.' })
      .exactOptional(),
  })
  .meta({ description: 'The request to export insights.' })

export type GoogleCloudContactcenterinsightsV1ExportInsightsDataRequest = z.infer<
  typeof GoogleCloudContactcenterinsightsV1ExportInsightsDataRequestSchema
>

export const GoogleCloudContactcenterinsightsV1ExportInsightsDataMetadataSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Output only. The time the operation was created.', readOnly: true })
      .exactOptional(),
    endTime: z
      .string()
      .meta({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      })
      .exactOptional(),
    partialErrors: z
      .array(GoogleRpcStatusSchema)
      .meta({
        description:
          'Partial errors during export operation that might cause the operation output to be incomplete.',
      })
      .exactOptional(),
    request: GoogleCloudContactcenterinsightsV1ExportInsightsDataRequestSchema.meta({
      description: 'The original request for export.',
    }).exactOptional(),
  })
  .meta({ description: 'Metadata for an export insights operation.' })

export type GoogleCloudContactcenterinsightsV1ExportInsightsDataMetadata = z.infer<
  typeof GoogleCloudContactcenterinsightsV1ExportInsightsDataMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1ExportInsightsDataResponseSchema = z
  .object({})
  .meta({ description: 'Response for an export insights operation.' })

export type GoogleCloudContactcenterinsightsV1ExportInsightsDataResponse = z.infer<
  typeof GoogleCloudContactcenterinsightsV1ExportInsightsDataResponseSchema
>

export const GoogleCloudContactcenterinsightsV1IngestConversationsMetadataIngestConversationsStatsSchema =
  z
    .object({
      duplicatesSkippedCount: z
        .int32()
        .meta({
          description:
            'Output only. The number of objects skipped because another conversation with the same transcript uri had already been ingested.',
          readOnly: true,
        })
        .exactOptional(),
      failedIngestCount: z
        .int32()
        .meta({
          description:
            'Output only. The number of objects which were unable to be ingested due to errors. The errors are populated in the partial_errors field.',
          readOnly: true,
        })
        .exactOptional(),
      processedObjectCount: z
        .int32()
        .meta({
          description: 'Output only. The number of objects processed during the ingest operation.',
          readOnly: true,
        })
        .exactOptional(),
      successfulIngestCount: z
        .int32()
        .meta({
          description:
            'Output only. The number of new conversations added during this ingest operation.',
          readOnly: true,
        })
        .exactOptional(),
    })
    .meta({ description: 'Statistics for IngestConversations operation.' })

export type GoogleCloudContactcenterinsightsV1IngestConversationsMetadataIngestConversationsStats =
  z.infer<
    typeof GoogleCloudContactcenterinsightsV1IngestConversationsMetadataIngestConversationsStatsSchema
  >

export const GoogleCloudContactcenterinsightsV1IngestConversationsRequestConversationConfigSchema =
  z
    .object({
      agentId: z
        .string()
        .meta({
          description:
            'An opaque, user-specified string representing the human agent who handled the conversations.',
        })
        .exactOptional(),
    })
    .meta({ description: 'Configuration that applies to all conversations.' })

export type GoogleCloudContactcenterinsightsV1IngestConversationsRequestConversationConfig =
  z.infer<
    typeof GoogleCloudContactcenterinsightsV1IngestConversationsRequestConversationConfigSchema
  >

export const GoogleCloudContactcenterinsightsV1IngestConversationsRequestGcsSourceSchema = z
  .object({
    bucketUri: z
      .string()
      .meta({ description: 'Required. The Cloud Storage bucket containing source objects.' })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for Cloud Storage bucket sources.' })

export type GoogleCloudContactcenterinsightsV1IngestConversationsRequestGcsSource = z.infer<
  typeof GoogleCloudContactcenterinsightsV1IngestConversationsRequestGcsSourceSchema
>

export const GoogleCloudContactcenterinsightsV1IngestConversationsRequestTranscriptObjectConfigSchema =
  z
    .object({
      medium: z
        .enum(['MEDIUM_UNSPECIFIED', 'PHONE_CALL', 'CHAT'])
        .meta({ description: 'Required. The medium transcript objects represent.' })
        .exactOptional(),
    })
    .meta({ description: 'Configuration for processing transcript objects.' })

export type GoogleCloudContactcenterinsightsV1IngestConversationsRequestTranscriptObjectConfig =
  z.infer<
    typeof GoogleCloudContactcenterinsightsV1IngestConversationsRequestTranscriptObjectConfigSchema
  >

export const GoogleCloudContactcenterinsightsV1IngestConversationsRequestSchema = z
  .object({
    conversationConfig:
      GoogleCloudContactcenterinsightsV1IngestConversationsRequestConversationConfigSchema.meta({
        description: 'Configuration that applies to all conversations.',
      }).exactOptional(),
    gcsSource: GoogleCloudContactcenterinsightsV1IngestConversationsRequestGcsSourceSchema.meta({
      description: 'A cloud storage bucket source.',
    }).exactOptional(),
    parent: z
      .string()
      .meta({ description: 'Required. The parent resource for new conversations.' })
      .exactOptional(),
    transcriptObjectConfig:
      GoogleCloudContactcenterinsightsV1IngestConversationsRequestTranscriptObjectConfigSchema.meta(
        { description: 'Configuration for when `source` contains conversation transcripts.' },
      ).exactOptional(),
  })
  .meta({ description: 'The request to ingest conversations.' })

export type GoogleCloudContactcenterinsightsV1IngestConversationsRequest = z.infer<
  typeof GoogleCloudContactcenterinsightsV1IngestConversationsRequestSchema
>

export const GoogleCloudContactcenterinsightsV1IngestConversationsMetadataSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Output only. The time the operation was created.', readOnly: true })
      .exactOptional(),
    endTime: z
      .string()
      .meta({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      })
      .exactOptional(),
    ingestConversationsStats:
      GoogleCloudContactcenterinsightsV1IngestConversationsMetadataIngestConversationsStatsSchema.meta(
        {
          description: 'Output only. Statistics for IngestConversations operation.',
          readOnly: true,
        },
      ).exactOptional(),
    partialErrors: z
      .array(GoogleRpcStatusSchema)
      .meta({
        description:
          'Output only. Partial errors during ingest operation that might cause the operation output to be incomplete.',
        readOnly: true,
      })
      .exactOptional(),
    request: GoogleCloudContactcenterinsightsV1IngestConversationsRequestSchema.meta({
      description: 'Output only. The original request for ingest.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({ description: 'The metadata for an IngestConversations operation.' })

export type GoogleCloudContactcenterinsightsV1IngestConversationsMetadata = z.infer<
  typeof GoogleCloudContactcenterinsightsV1IngestConversationsMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1IngestConversationsResponseSchema = z
  .object({})
  .meta({ description: 'The response to an IngestConversations operation.' })

export type GoogleCloudContactcenterinsightsV1IngestConversationsResponse = z.infer<
  typeof GoogleCloudContactcenterinsightsV1IngestConversationsResponseSchema
>

export const GoogleCloudContactcenterinsightsV1IssueSchema = z
  .object({
    createTime: z
      .string()
      .meta({
        description: 'Output only. The time at which this issue was created.',
        readOnly: true,
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'The representative name for the issue.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Immutable. The resource name of the issue. Format: projects/{project}/locations/{location}/issueModels/{issue_model}/issues/{issue}',
      })
      .exactOptional(),
    sampleUtterances: z
      .array(z.string())
      .meta({
        description:
          'Output only. Resource names of the sample representative utterances that match to this issue.',
        readOnly: true,
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The most recent time that this issue was updated.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'The issue resource.' })

export type GoogleCloudContactcenterinsightsV1Issue = z.infer<
  typeof GoogleCloudContactcenterinsightsV1IssueSchema
>

export const GoogleCloudContactcenterinsightsV1ListAnalysesResponseSchema = z
  .object({
    analyses: z
      .array(GoogleCloudContactcenterinsightsV1AnalysisSchema)
      .meta({ description: 'The analyses that match the request.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response to list analyses.' })

export type GoogleCloudContactcenterinsightsV1ListAnalysesResponse = z.infer<
  typeof GoogleCloudContactcenterinsightsV1ListAnalysesResponseSchema
>

export const GoogleCloudContactcenterinsightsV1ListConversationsResponseSchema = z
  .object({
    conversations: z
      .array(GoogleCloudContactcenterinsightsV1ConversationSchema)
      .meta({ description: 'The conversations that match the request.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token which can be sent as `page_token` to retrieve the next page. If this field is set, it means there is another page available. If it is not set, it means no other pages are available.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response of listing conversations.' })

export type GoogleCloudContactcenterinsightsV1ListConversationsResponse = z.infer<
  typeof GoogleCloudContactcenterinsightsV1ListConversationsResponseSchema
>

export const GoogleCloudContactcenterinsightsV1ListIssueModelsResponseSchema = z
  .object({
    issueModels: z
      .array(GoogleCloudContactcenterinsightsV1IssueModelSchema)
      .meta({ description: 'The issue models that match the request.' })
      .exactOptional(),
  })
  .meta({ description: 'The response of listing issue models.' })

export type GoogleCloudContactcenterinsightsV1ListIssueModelsResponse = z.infer<
  typeof GoogleCloudContactcenterinsightsV1ListIssueModelsResponseSchema
>

export const GoogleCloudContactcenterinsightsV1ListIssuesResponseSchema = z
  .object({
    issues: z
      .array(GoogleCloudContactcenterinsightsV1IssueSchema)
      .meta({ description: 'The issues that match the request.' })
      .exactOptional(),
  })
  .meta({ description: 'The response of listing issues.' })

export type GoogleCloudContactcenterinsightsV1ListIssuesResponse = z.infer<
  typeof GoogleCloudContactcenterinsightsV1ListIssuesResponseSchema
>

export const GoogleCloudContactcenterinsightsV1PhraseMatchRuleConfigSchema = z
  .object({
    exactMatchConfig: GoogleCloudContactcenterinsightsV1ExactMatchConfigSchema.meta({
      description: 'The configuration for the exact match rule.',
    }).exactOptional(),
  })
  .meta({ description: 'Configuration information of a phrase match rule.' })

export type GoogleCloudContactcenterinsightsV1PhraseMatchRuleConfig = z.infer<
  typeof GoogleCloudContactcenterinsightsV1PhraseMatchRuleConfigSchema
>

export const GoogleCloudContactcenterinsightsV1PhraseMatchRuleSchema = z
  .object({
    config: GoogleCloudContactcenterinsightsV1PhraseMatchRuleConfigSchema.meta({
      description:
        'Provides additional information about the rule that specifies how to apply the rule.',
    }).exactOptional(),
    negated: z
      .boolean()
      .meta({
        description:
          'Specifies whether the phrase must be missing from the transcript segment or present in the transcript segment.',
      })
      .exactOptional(),
    query: z.string().meta({ description: 'Required. The phrase to be matched.' }).exactOptional(),
  })
  .meta({ description: 'The data for a phrase match rule.' })

export type GoogleCloudContactcenterinsightsV1PhraseMatchRule = z.infer<
  typeof GoogleCloudContactcenterinsightsV1PhraseMatchRuleSchema
>

export const GoogleCloudContactcenterinsightsV1PhraseMatchRuleGroupSchema = z
  .object({
    phraseMatchRules: z
      .array(GoogleCloudContactcenterinsightsV1PhraseMatchRuleSchema)
      .meta({ description: 'A list of phrase match rules that are included in this group.' })
      .exactOptional(),
    type: z
      .enum(['PHRASE_MATCH_RULE_GROUP_TYPE_UNSPECIFIED', 'ALL_OF', 'ANY_OF'])
      .meta({ description: 'Required. The type of this phrase match rule group.' })
      .exactOptional(),
  })
  .meta({ description: 'A message representing a rule in the phrase matcher.' })

export type GoogleCloudContactcenterinsightsV1PhraseMatchRuleGroup = z.infer<
  typeof GoogleCloudContactcenterinsightsV1PhraseMatchRuleGroupSchema
>

export const GoogleCloudContactcenterinsightsV1PhraseMatcherSchema = z
  .object({
    activationUpdateTime: z
      .string()
      .meta({
        description:
          'Output only. The most recent time at which the activation status was updated.',
        readOnly: true,
      })
      .exactOptional(),
    active: z
      .boolean()
      .meta({ description: 'Applies the phrase matcher only when it is active.' })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'The human-readable name of the phrase matcher.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The resource name of the phrase matcher. Format: projects/{project}/locations/{location}/phraseMatchers/{phrase_matcher}',
      })
      .exactOptional(),
    phraseMatchRuleGroups: z
      .array(GoogleCloudContactcenterinsightsV1PhraseMatchRuleGroupSchema)
      .meta({ description: 'A list of phase match rule groups that are included in this matcher.' })
      .exactOptional(),
    revisionCreateTime: z
      .string()
      .meta({
        description:
          'Output only. The timestamp of when the revision was created. It is also the create time when a new matcher is added.',
        readOnly: true,
      })
      .exactOptional(),
    revisionId: z
      .string()
      .meta({
        description:
          'Output only. Immutable. The revision ID of the phrase matcher. A new revision is committed whenever the matcher is changed, except when it is activated or deactivated. A server generated random ID will be used. Example: locations/global/phraseMatchers/my-first-matcher@1234567',
        readOnly: true,
      })
      .exactOptional(),
    roleMatch: z
      .enum(['ROLE_UNSPECIFIED', 'HUMAN_AGENT', 'AUTOMATED_AGENT', 'END_USER', 'ANY_AGENT'])
      .meta({
        description:
          'The role whose utterances the phrase matcher should be matched against. If the role is ROLE_UNSPECIFIED it will be matched against any utterances in the transcript.',
      })
      .exactOptional(),
    type: z
      .enum(['PHRASE_MATCHER_TYPE_UNSPECIFIED', 'ALL_OF', 'ANY_OF'])
      .meta({ description: 'Required. The type of this phrase matcher.' })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The most recent time at which the phrase matcher was updated.',
        readOnly: true,
      })
      .exactOptional(),
    versionTag: z
      .string()
      .meta({
        description:
          'The customized version tag to use for the phrase matcher. If not specified, it will default to `revision_id`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The phrase matcher resource.' })

export type GoogleCloudContactcenterinsightsV1PhraseMatcher = z.infer<
  typeof GoogleCloudContactcenterinsightsV1PhraseMatcherSchema
>

export const GoogleCloudContactcenterinsightsV1ListPhraseMatchersResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
    phraseMatchers: z
      .array(GoogleCloudContactcenterinsightsV1PhraseMatcherSchema)
      .meta({ description: 'The phrase matchers that match the request.' })
      .exactOptional(),
  })
  .meta({ description: 'The response of listing phrase matchers.' })

export type GoogleCloudContactcenterinsightsV1ListPhraseMatchersResponse = z.infer<
  typeof GoogleCloudContactcenterinsightsV1ListPhraseMatchersResponseSchema
>

export const GoogleCloudContactcenterinsightsV1ViewSchema = z
  .object({
    createTime: z
      .string()
      .meta({
        description: 'Output only. The time at which this view was created.',
        readOnly: true,
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'The human-readable display name of the view.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Immutable. The resource name of the view. Format: projects/{project}/locations/{location}/views/{view}',
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The most recent time at which the view was updated.',
        readOnly: true,
      })
      .exactOptional(),
    value: z
      .string()
      .meta({ description: 'String with specific view properties, must be non-empty.' })
      .exactOptional(),
  })
  .meta({ description: 'The View resource.' })

export type GoogleCloudContactcenterinsightsV1View = z.infer<
  typeof GoogleCloudContactcenterinsightsV1ViewSchema
>

export const GoogleCloudContactcenterinsightsV1ListViewsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
    views: z
      .array(GoogleCloudContactcenterinsightsV1ViewSchema)
      .meta({ description: 'The views that match the request.' })
      .exactOptional(),
  })
  .meta({ description: 'The response of listing views.' })

export type GoogleCloudContactcenterinsightsV1ListViewsResponse = z.infer<
  typeof GoogleCloudContactcenterinsightsV1ListViewsResponseSchema
>

export const GoogleCloudContactcenterinsightsV1RedactionConfigSchema = z
  .object({
    deidentifyTemplate: z
      .string()
      .meta({
        description:
          'The fully-qualified DLP deidentify template resource name. Format: `projects/{project}/deidentifyTemplates/{template}`',
      })
      .exactOptional(),
    inspectTemplate: z
      .string()
      .meta({
        description:
          'The fully-qualified DLP inspect template resource name. Format: `projects/{project}/inspectTemplates/{template}`',
      })
      .exactOptional(),
  })
  .meta({ description: 'DLP resources used for redaction while ingesting conversations.' })

export type GoogleCloudContactcenterinsightsV1RedactionConfig = z.infer<
  typeof GoogleCloudContactcenterinsightsV1RedactionConfigSchema
>

export const GoogleCloudContactcenterinsightsV1SettingsAnalysisConfigSchema = z
  .object({
    annotatorSelector: GoogleCloudContactcenterinsightsV1AnnotatorSelectorSchema.meta({
      description:
        'To select the annotators to run and the phrase matchers to use (if any). If not specified, all annotators will be run.',
    }).exactOptional(),
    runtimeIntegrationAnalysisPercentage: z
      .number()
      .meta({
        description:
          'Percentage of conversations created using Dialogflow runtime integration to analyze automatically, between [0, 100].',
      })
      .exactOptional(),
    uploadConversationAnalysisPercentage: z
      .number()
      .meta({
        description:
          'Percentage of conversations created using the UploadConversation endpoint to analyze automatically, between [0, 100].',
      })
      .exactOptional(),
  })
  .meta({ description: 'Default configuration when creating Analyses in Insights.' })

export type GoogleCloudContactcenterinsightsV1SettingsAnalysisConfig = z.infer<
  typeof GoogleCloudContactcenterinsightsV1SettingsAnalysisConfigSchema
>

export const GoogleCloudContactcenterinsightsV1SettingsSchema = z
  .object({
    analysisConfig: GoogleCloudContactcenterinsightsV1SettingsAnalysisConfigSchema.meta({
      description: 'Default analysis settings.',
    }).exactOptional(),
    conversationTtl: z
      .string()
      .meta({
        description:
          'The default TTL for newly-created conversations. If a conversation has a specified expiration, that value will be used instead. Changing this value will not change the expiration of existing conversations. Conversations with no expire time persist until they are deleted.',
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({
        description: 'Output only. The time at which the settings was created.',
        readOnly: true,
      })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'A language code to be applied to each transcript segment unless the segment already specifies a language code. Language code defaults to "en-US" if it is neither specified on the segment nor here.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Immutable. The resource name of the settings resource. Format: projects/{project}/locations/{location}/settings',
      })
      .exactOptional(),
    pubsubNotificationSettings: z
      .record(z.string(), z.string())
      .meta({
        description:
          'A map that maps a notification trigger to a Pub/Sub topic. Each time a specified trigger occurs, Insights will notify the corresponding Pub/Sub topic. Keys are notification triggers. Supported keys are: * "all-triggers": Notify each time any of the supported triggers occurs. * "create-analysis": Notify each time an analysis is created. * "create-conversation": Notify each time a conversation is created. * "export-insights-data": Notify each time an export is complete. * "update-conversation": Notify each time a conversation is updated via UpdateConversation. Values are Pub/Sub topics. The format of each Pub/Sub topic is: projects/{project}/topics/{topic}',
      })
      .exactOptional(),
    redactionConfig: GoogleCloudContactcenterinsightsV1RedactionConfigSchema.meta({
      description: 'Default DLP redaction resources to be applied while ingesting conversations.',
    }).exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The time at which the settings were last updated.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'The settings resource.' })

export type GoogleCloudContactcenterinsightsV1Settings = z.infer<
  typeof GoogleCloudContactcenterinsightsV1SettingsSchema
>

export const GoogleCloudContactcenterinsightsV1UndeployIssueModelRequestSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Required. The issue model to undeploy.' })
      .exactOptional(),
  })
  .meta({ description: 'The request to undeploy an issue model.' })

export type GoogleCloudContactcenterinsightsV1UndeployIssueModelRequest = z.infer<
  typeof GoogleCloudContactcenterinsightsV1UndeployIssueModelRequestSchema
>

export const GoogleCloudContactcenterinsightsV1UndeployIssueModelMetadataSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Output only. The time the operation was created.', readOnly: true })
      .exactOptional(),
    endTime: z
      .string()
      .meta({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      })
      .exactOptional(),
    request: GoogleCloudContactcenterinsightsV1UndeployIssueModelRequestSchema.meta({
      description: 'The original request for undeployment.',
    }).exactOptional(),
  })
  .meta({ description: 'Metadata for undeploying an issue model.' })

export type GoogleCloudContactcenterinsightsV1UndeployIssueModelMetadata = z.infer<
  typeof GoogleCloudContactcenterinsightsV1UndeployIssueModelMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1UndeployIssueModelResponseSchema = z
  .object({})
  .meta({ description: 'The response to undeploy an issue model.' })

export type GoogleCloudContactcenterinsightsV1UndeployIssueModelResponse = z.infer<
  typeof GoogleCloudContactcenterinsightsV1UndeployIssueModelResponseSchema
>

export const GoogleCloudContactcenterinsightsV1UploadConversationRequestSchema = z
  .object({
    conversation: GoogleCloudContactcenterinsightsV1ConversationSchema.meta({
      description: 'Required. The conversation resource to create.',
    }).exactOptional(),
    conversationId: z
      .string()
      .meta({
        description:
          "Optional. A unique ID for the new conversation. This ID will become the final component of the conversation's resource name. If no ID is specified, a server-generated ID will be used. This value should be 4-64 characters and must match the regular expression `^[a-z0-9-]{4,64}$`. Valid characters are `a-z-`",
      })
      .exactOptional(),
    parent: z
      .string()
      .meta({ description: 'Required. The parent resource of the conversation.' })
      .exactOptional(),
    redactionConfig: GoogleCloudContactcenterinsightsV1RedactionConfigSchema.meta({
      description:
        'Optional. DLP settings for transcript redaction. Optional, will default to the config specified in Settings.',
    }).exactOptional(),
  })
  .meta({ description: 'Request to upload a conversation.' })

export type GoogleCloudContactcenterinsightsV1UploadConversationRequest = z.infer<
  typeof GoogleCloudContactcenterinsightsV1UploadConversationRequestSchema
>

export const GoogleCloudContactcenterinsightsV1UploadConversationMetadataSchema = z
  .object({
    analysisOperation: z
      .string()
      .meta({
        description:
          'Output only. The operation name for a successfully created analysis operation, if any.',
        readOnly: true,
      })
      .exactOptional(),
    appliedRedactionConfig: GoogleCloudContactcenterinsightsV1RedactionConfigSchema.meta({
      description: 'Output only. The redaction config applied to the uploaded conversation.',
      readOnly: true,
    }).exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. The time the operation was created.', readOnly: true })
      .exactOptional(),
    endTime: z
      .string()
      .meta({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      })
      .exactOptional(),
    request: GoogleCloudContactcenterinsightsV1UploadConversationRequestSchema.meta({
      description: 'Output only. The original request.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({ description: 'The metadata for an UploadConversation operation.' })

export type GoogleCloudContactcenterinsightsV1UploadConversationMetadata = z.infer<
  typeof GoogleCloudContactcenterinsightsV1UploadConversationMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1AnnotationBoundarySchema = z
  .object({
    transcriptIndex: z
      .int32()
      .meta({
        description:
          'The index in the sequence of transcribed pieces of the conversation where the boundary is located. This index starts at zero.',
      })
      .exactOptional(),
    wordIndex: z
      .int32()
      .meta({
        description:
          'The word index of this boundary with respect to the first word in the transcript piece. This index starts at zero.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'A point in a conversation that marks the start or the end of an annotation.',
  })

export type GoogleCloudContactcenterinsightsV1alpha1AnnotationBoundary = z.infer<
  typeof GoogleCloudContactcenterinsightsV1alpha1AnnotationBoundarySchema
>

export const GoogleCloudContactcenterinsightsV1alpha1SentimentDataSchema = z
  .object({
    magnitude: z
      .float32()
      .meta({
        description:
          'A non-negative number from 0 to infinity which represents the abolute magnitude of sentiment regardless of score.',
      })
      .exactOptional(),
    score: z
      .float32()
      .meta({ description: 'The sentiment score between -1.0 (negative) and 1.0 (positive).' })
      .exactOptional(),
  })
  .meta({ description: 'The data for a sentiment annotation.' })

export type GoogleCloudContactcenterinsightsV1alpha1SentimentData = z.infer<
  typeof GoogleCloudContactcenterinsightsV1alpha1SentimentDataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1EntityMentionDataSchema = z
  .object({
    entityUniqueId: z
      .string()
      .meta({
        description:
          'The key of this entity in conversation entities. Can be used to retrieve the exact `Entity` this mention is attached to.',
      })
      .exactOptional(),
    sentiment: GoogleCloudContactcenterinsightsV1alpha1SentimentDataSchema.meta({
      description: 'Sentiment expressed for this mention of the entity.',
    }).exactOptional(),
    type: z
      .enum(['MENTION_TYPE_UNSPECIFIED', 'PROPER', 'COMMON'])
      .meta({ description: 'The type of the entity mention.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The data for an entity mention annotation. This represents a mention of an `Entity` in the conversation.',
  })

export type GoogleCloudContactcenterinsightsV1alpha1EntityMentionData = z.infer<
  typeof GoogleCloudContactcenterinsightsV1alpha1EntityMentionDataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1HoldDataSchema = z
  .object({})
  .meta({ description: 'The data for a hold annotation.' })

export type GoogleCloudContactcenterinsightsV1alpha1HoldData = z.infer<
  typeof GoogleCloudContactcenterinsightsV1alpha1HoldDataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1IntentMatchDataSchema = z
  .object({
    intentUniqueId: z
      .string()
      .meta({
        description:
          'The id of the matched intent. Can be used to retrieve the corresponding intent information.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The data for an intent match. Represents an intent match for a text segment in the conversation. A text segment can be part of a sentence, a complete sentence, or an utterance with multiple sentences.',
  })

export type GoogleCloudContactcenterinsightsV1alpha1IntentMatchData = z.infer<
  typeof GoogleCloudContactcenterinsightsV1alpha1IntentMatchDataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1InterruptionDataSchema = z
  .object({})
  .meta({ description: 'The data for an interruption annotation.' })

export type GoogleCloudContactcenterinsightsV1alpha1InterruptionData = z.infer<
  typeof GoogleCloudContactcenterinsightsV1alpha1InterruptionDataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1IssueAssignmentSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description:
          'Immutable. Display name of the assigned issue. This field is set at time of analyis and immutable since then.',
      })
      .exactOptional(),
    issue: z.string().meta({ description: 'Resource name of the assigned issue.' }).exactOptional(),
    score: z
      .number()
      .meta({
        description:
          'Score indicating the likelihood of the issue assignment. currently bounded on [0,1].',
      })
      .exactOptional(),
  })
  .meta({ description: 'Information about the issue.' })

export type GoogleCloudContactcenterinsightsV1alpha1IssueAssignment = z.infer<
  typeof GoogleCloudContactcenterinsightsV1alpha1IssueAssignmentSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1IssueMatchDataSchema = z
  .object({
    issueAssignment: GoogleCloudContactcenterinsightsV1alpha1IssueAssignmentSchema.meta({
      description: "Information about the issue's assignment.",
    }).exactOptional(),
  })
  .meta({ description: 'The data for an issue match annotation.' })

export type GoogleCloudContactcenterinsightsV1alpha1IssueMatchData = z.infer<
  typeof GoogleCloudContactcenterinsightsV1alpha1IssueMatchDataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1PhraseMatchDataSchema = z
  .object({
    displayName: z
      .string()
      .meta({ description: 'The human-readable name of the phrase matcher.' })
      .exactOptional(),
    phraseMatcher: z
      .string()
      .meta({ description: 'The unique identifier (the resource name) of the phrase matcher.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The data for a matched phrase matcher. Represents information identifying a phrase matcher for a given match.',
  })

export type GoogleCloudContactcenterinsightsV1alpha1PhraseMatchData = z.infer<
  typeof GoogleCloudContactcenterinsightsV1alpha1PhraseMatchDataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1SilenceDataSchema = z
  .object({})
  .meta({ description: 'The data for a silence annotation.' })

export type GoogleCloudContactcenterinsightsV1alpha1SilenceData = z.infer<
  typeof GoogleCloudContactcenterinsightsV1alpha1SilenceDataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1CallAnnotationSchema = z
  .object({
    annotationEndBoundary: GoogleCloudContactcenterinsightsV1alpha1AnnotationBoundarySchema.meta({
      description: 'The boundary in the conversation where the annotation ends, inclusive.',
    }).exactOptional(),
    annotationStartBoundary: GoogleCloudContactcenterinsightsV1alpha1AnnotationBoundarySchema.meta({
      description: 'The boundary in the conversation where the annotation starts, inclusive.',
    }).exactOptional(),
    channelTag: z
      .int32()
      .meta({
        description:
          'The channel of the audio where the annotation occurs. For single-channel audio, this field is not populated.',
      })
      .exactOptional(),
    entityMentionData: GoogleCloudContactcenterinsightsV1alpha1EntityMentionDataSchema.meta({
      description: 'Data specifying an entity mention.',
    }).exactOptional(),
    holdData: GoogleCloudContactcenterinsightsV1alpha1HoldDataSchema.meta({
      description: 'Data specifying a hold.',
    }).exactOptional(),
    intentMatchData: GoogleCloudContactcenterinsightsV1alpha1IntentMatchDataSchema.meta({
      description: 'Data specifying an intent match.',
    }).exactOptional(),
    interruptionData: GoogleCloudContactcenterinsightsV1alpha1InterruptionDataSchema.meta({
      description: 'Data specifying an interruption.',
    }).exactOptional(),
    issueMatchData: GoogleCloudContactcenterinsightsV1alpha1IssueMatchDataSchema.meta({
      description: 'Data specifying an issue match.',
    }).exactOptional(),
    phraseMatchData: GoogleCloudContactcenterinsightsV1alpha1PhraseMatchDataSchema.meta({
      description: 'Data specifying a phrase match.',
    }).exactOptional(),
    sentimentData: GoogleCloudContactcenterinsightsV1alpha1SentimentDataSchema.meta({
      description: 'Data specifying sentiment.',
    }).exactOptional(),
    silenceData: GoogleCloudContactcenterinsightsV1alpha1SilenceDataSchema.meta({
      description: 'Data specifying silence.',
    }).exactOptional(),
  })
  .meta({ description: 'A piece of metadata that applies to a window of a call.' })

export type GoogleCloudContactcenterinsightsV1alpha1CallAnnotation = z.infer<
  typeof GoogleCloudContactcenterinsightsV1alpha1CallAnnotationSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1EntitySchema = z
  .object({
    displayName: z
      .string()
      .meta({ description: 'The representative name for the entity.' })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Metadata associated with the entity. For most entity types, the metadata is a Wikipedia URL (`wikipedia_url`) and Knowledge Graph MID (`mid`), if they are available. For the metadata associated with other entity types, see the Type table below.',
      })
      .exactOptional(),
    salience: z
      .float32()
      .meta({
        description:
          'The salience score associated with the entity in the [0, 1.0] range. The salience score for an entity provides information about the importance or centrality of that entity to the entire document text. Scores closer to 0 are less salient, while scores closer to 1.0 are highly salient.',
      })
      .exactOptional(),
    sentiment: GoogleCloudContactcenterinsightsV1alpha1SentimentDataSchema.meta({
      description: 'The aggregate sentiment expressed for this entity in the conversation.',
    }).exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({ description: 'The entity type.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The data for an entity annotation. Represents a phrase in the conversation that is a known entity, such as a person, an organization, or location.',
  })

export type GoogleCloudContactcenterinsightsV1alpha1Entity = z.infer<
  typeof GoogleCloudContactcenterinsightsV1alpha1EntitySchema
>

export const GoogleCloudContactcenterinsightsV1alpha1IntentSchema = z
  .object({
    displayName: z
      .string()
      .meta({ description: 'The human-readable name of the intent.' })
      .exactOptional(),
    id: z.string().meta({ description: 'The unique identifier of the intent.' }).exactOptional(),
  })
  .meta({
    description:
      'The data for an intent. Represents a detected intent in the conversation, for example MAKES_PROMISE.',
  })

export type GoogleCloudContactcenterinsightsV1alpha1Intent = z.infer<
  typeof GoogleCloudContactcenterinsightsV1alpha1IntentSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1IssueModelResultSchema = z
  .object({
    issueModel: z
      .string()
      .meta({
        description:
          'Issue model that generates the result. Format: projects/{project}/locations/{location}/issueModels/{issue_model}',
      })
      .exactOptional(),
    issues: z
      .array(GoogleCloudContactcenterinsightsV1alpha1IssueAssignmentSchema)
      .meta({ description: 'All the matched issues.' })
      .exactOptional(),
  })
  .meta({ description: 'Issue Modeling result on a conversation.' })

export type GoogleCloudContactcenterinsightsV1alpha1IssueModelResult = z.infer<
  typeof GoogleCloudContactcenterinsightsV1alpha1IssueModelResultSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1ConversationLevelSentimentSchema = z
  .object({
    channelTag: z
      .int32()
      .meta({ description: 'The channel of the audio that the data applies to.' })
      .exactOptional(),
    sentimentData: GoogleCloudContactcenterinsightsV1alpha1SentimentDataSchema.meta({
      description: 'Data specifying sentiment.',
    }).exactOptional(),
  })
  .meta({ description: 'One channel of conversation-level sentiment data.' })

export type GoogleCloudContactcenterinsightsV1alpha1ConversationLevelSentiment = z.infer<
  typeof GoogleCloudContactcenterinsightsV1alpha1ConversationLevelSentimentSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1AnalysisResultCallAnalysisMetadataSchema = z
  .object({
    annotations: z
      .array(GoogleCloudContactcenterinsightsV1alpha1CallAnnotationSchema)
      .meta({ description: 'A list of call annotations that apply to this call.' })
      .exactOptional(),
    entities: z
      .record(z.string(), GoogleCloudContactcenterinsightsV1alpha1EntitySchema)
      .meta({ description: 'All the entities in the call.' })
      .exactOptional(),
    intents: z
      .record(z.string(), GoogleCloudContactcenterinsightsV1alpha1IntentSchema)
      .meta({ description: 'All the matched intents in the call.' })
      .exactOptional(),
    issueModelResult: GoogleCloudContactcenterinsightsV1alpha1IssueModelResultSchema.meta({
      description: 'Overall conversation-level issue modeling result.',
    }).exactOptional(),
    phraseMatchers: z
      .record(z.string(), GoogleCloudContactcenterinsightsV1alpha1PhraseMatchDataSchema)
      .meta({ description: 'All the matched phrase matchers in the call.' })
      .exactOptional(),
    sentiments: z
      .array(GoogleCloudContactcenterinsightsV1alpha1ConversationLevelSentimentSchema)
      .meta({ description: 'Overall conversation-level sentiment for each channel of the call.' })
      .exactOptional(),
  })
  .meta({ description: 'Call-specific metadata created during analysis.' })

export type GoogleCloudContactcenterinsightsV1alpha1AnalysisResultCallAnalysisMetadata = z.infer<
  typeof GoogleCloudContactcenterinsightsV1alpha1AnalysisResultCallAnalysisMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1AnalysisResultSchema = z
  .object({
    callAnalysisMetadata:
      GoogleCloudContactcenterinsightsV1alpha1AnalysisResultCallAnalysisMetadataSchema.meta({
        description: 'Call-specific metadata created by the analysis.',
      }).exactOptional(),
    endTime: z
      .string()
      .meta({ description: 'The time at which the analysis ended.' })
      .exactOptional(),
  })
  .meta({ description: 'The result of an analysis.' })

export type GoogleCloudContactcenterinsightsV1alpha1AnalysisResult = z.infer<
  typeof GoogleCloudContactcenterinsightsV1alpha1AnalysisResultSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1AnnotatorSelectorSchema = z
  .object({
    issueModels: z
      .array(z.string())
      .meta({
        description:
          'The issue model to run. If not provided, the most recently deployed topic model will be used. The provided issue model will only be used for inference if the issue model is deployed and if run_issue_model_annotator is set to true. If more than one issue model is provided, only the first provided issue model will be used for inference.',
      })
      .exactOptional(),
    phraseMatchers: z
      .array(z.string())
      .meta({
        description:
          'The list of phrase matchers to run. If not provided, all active phrase matchers will be used. If inactive phrase matchers are provided, they will not be used. Phrase matchers will be run only if run_phrase_matcher_annotator is set to true. Format: projects/{project}/locations/{location}/phraseMatchers/{phrase_matcher}',
      })
      .exactOptional(),
    runEntityAnnotator: z
      .boolean()
      .meta({ description: 'Whether to run the entity annotator.' })
      .exactOptional(),
    runIntentAnnotator: z
      .boolean()
      .meta({ description: 'Whether to run the intent annotator.' })
      .exactOptional(),
    runInterruptionAnnotator: z
      .boolean()
      .meta({ description: 'Whether to run the interruption annotator.' })
      .exactOptional(),
    runIssueModelAnnotator: z
      .boolean()
      .meta({
        description:
          'Whether to run the issue model annotator. A model should have already been deployed for this to take effect.',
      })
      .exactOptional(),
    runPhraseMatcherAnnotator: z
      .boolean()
      .meta({ description: 'Whether to run the active phrase matcher annotator(s).' })
      .exactOptional(),
    runSentimentAnnotator: z
      .boolean()
      .meta({ description: 'Whether to run the sentiment annotator.' })
      .exactOptional(),
    runSilenceAnnotator: z
      .boolean()
      .meta({ description: 'Whether to run the silence annotator.' })
      .exactOptional(),
  })
  .meta({ description: 'Selector of all available annotators and phrase matchers to run.' })

export type GoogleCloudContactcenterinsightsV1alpha1AnnotatorSelector = z.infer<
  typeof GoogleCloudContactcenterinsightsV1alpha1AnnotatorSelectorSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1AnalysisSchema = z
  .object({
    analysisResult: GoogleCloudContactcenterinsightsV1alpha1AnalysisResultSchema.meta({
      description:
        'Output only. The result of the analysis, which is populated when the analysis finishes.',
      readOnly: true,
    }).exactOptional(),
    annotatorSelector: GoogleCloudContactcenterinsightsV1alpha1AnnotatorSelectorSchema.meta({
      description:
        'To select the annotators to run and the phrase matchers to use (if any). If not specified, all annotators will be run.',
    }).exactOptional(),
    createTime: z
      .string()
      .meta({
        description:
          'Output only. The time at which the analysis was created, which occurs when the long-running operation completes.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Immutable. The resource name of the analysis. Format: projects/{project}/locations/{location}/conversations/{conversation}/analyses/{analysis}',
      })
      .exactOptional(),
    requestTime: z
      .string()
      .meta({
        description: 'Output only. The time at which the analysis was requested.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'The analysis resource.' })

export type GoogleCloudContactcenterinsightsV1alpha1Analysis = z.infer<
  typeof GoogleCloudContactcenterinsightsV1alpha1AnalysisSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1AnswerFeedbackSchema = z
  .object({
    clicked: z
      .boolean()
      .meta({ description: 'Indicates whether an answer or item was clicked by the human agent.' })
      .exactOptional(),
    correctnessLevel: z
      .enum(['CORRECTNESS_LEVEL_UNSPECIFIED', 'NOT_CORRECT', 'PARTIALLY_CORRECT', 'FULLY_CORRECT'])
      .meta({ description: 'The correctness level of an answer.' })
      .exactOptional(),
    displayed: z
      .boolean()
      .meta({
        description:
          'Indicates whether an answer or item was displayed to the human agent in the agent desktop UI.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'The feedback that the customer has about a certain answer in the conversation.',
  })

export type GoogleCloudContactcenterinsightsV1alpha1AnswerFeedback = z.infer<
  typeof GoogleCloudContactcenterinsightsV1alpha1AnswerFeedbackSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1ArticleSuggestionDataSchema = z
  .object({
    confidenceScore: z
      .float32()
      .meta({
        description:
          "The system's confidence score that this article is a good match for this conversation, ranging from 0.0 (completely uncertain) to 1.0 (completely certain).",
      })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Map that contains metadata about the Article Suggestion and the document that it originates from.',
      })
      .exactOptional(),
    queryRecord: z
      .string()
      .meta({
        description:
          'The name of the answer record. Format: projects/{project}/locations/{location}/answerRecords/{answer_record}',
      })
      .exactOptional(),
    source: z
      .string()
      .meta({
        description:
          'The knowledge document that this answer was extracted from. Format: projects/{project}/knowledgeBases/{knowledge_base}/documents/{document}',
      })
      .exactOptional(),
    title: z.string().meta({ description: 'Article title.' }).exactOptional(),
    uri: z.string().meta({ description: 'Article URI.' }).exactOptional(),
  })
  .meta({ description: 'Agent Assist Article Suggestion data.' })

export type GoogleCloudContactcenterinsightsV1alpha1ArticleSuggestionData = z.infer<
  typeof GoogleCloudContactcenterinsightsV1alpha1ArticleSuggestionDataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1BulkAnalyzeConversationsRequestSchema = z
  .object({
    analysisPercentage: z
      .float32()
      .meta({
        description: 'Required. Percentage of selected conversation to analyze, between [0, 100].',
      })
      .exactOptional(),
    annotatorSelector: GoogleCloudContactcenterinsightsV1alpha1AnnotatorSelectorSchema.meta({
      description:
        'To select the annotators to run and the phrase matchers to use (if any). If not specified, all annotators will be run.',
    }).exactOptional(),
    filter: z
      .string()
      .meta({
        description: 'Required. Filter used to select the subset of conversations to analyze.',
      })
      .exactOptional(),
    parent: z
      .string()
      .meta({ description: 'Required. The parent resource to create analyses in.' })
      .exactOptional(),
  })
  .meta({ description: 'The request to analyze conversations in bulk.' })

export type GoogleCloudContactcenterinsightsV1alpha1BulkAnalyzeConversationsRequest = z.infer<
  typeof GoogleCloudContactcenterinsightsV1alpha1BulkAnalyzeConversationsRequestSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1BulkAnalyzeConversationsMetadataSchema = z
  .object({
    completedAnalysesCount: z
      .int32()
      .meta({
        description: 'The number of requested analyses that have completed successfully so far.',
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'The time the operation was created.' })
      .exactOptional(),
    endTime: z
      .string()
      .meta({ description: 'The time the operation finished running.' })
      .exactOptional(),
    failedAnalysesCount: z
      .int32()
      .meta({ description: 'The number of requested analyses that have failed so far.' })
      .exactOptional(),
    request: GoogleCloudContactcenterinsightsV1alpha1BulkAnalyzeConversationsRequestSchema.meta({
      description: 'The original request for bulk analyze.',
    }).exactOptional(),
    totalRequestedAnalysesCount: z
      .int32()
      .meta({
        description:
          'Total number of analyses requested. Computed by the number of conversations returned by `filter` multiplied by `analysis_percentage` in the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The metadata for a bulk analyze conversations operation.' })

export type GoogleCloudContactcenterinsightsV1alpha1BulkAnalyzeConversationsMetadata = z.infer<
  typeof GoogleCloudContactcenterinsightsV1alpha1BulkAnalyzeConversationsMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1BulkAnalyzeConversationsResponseSchema = z
  .object({
    failedAnalysisCount: z
      .int32()
      .meta({ description: 'Count of failed analyses.' })
      .exactOptional(),
    successfulAnalysisCount: z
      .int32()
      .meta({ description: 'Count of successful analyses.' })
      .exactOptional(),
  })
  .meta({ description: 'The response for a bulk analyze conversations operation.' })

export type GoogleCloudContactcenterinsightsV1alpha1BulkAnalyzeConversationsResponse = z.infer<
  typeof GoogleCloudContactcenterinsightsV1alpha1BulkAnalyzeConversationsResponseSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1ConversationCallMetadataSchema = z
  .object({
    agentChannel: z
      .int32()
      .meta({ description: 'The audio channel that contains the agent.' })
      .exactOptional(),
    customerChannel: z
      .int32()
      .meta({ description: 'The audio channel that contains the customer.' })
      .exactOptional(),
  })
  .meta({ description: 'Call-specific metadata.' })

export type GoogleCloudContactcenterinsightsV1alpha1ConversationCallMetadata = z.infer<
  typeof GoogleCloudContactcenterinsightsV1alpha1ConversationCallMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1DialogflowSourceSchema = z
  .object({
    audioUri: z
      .string()
      .meta({
        description:
          'Cloud Storage URI that points to a file that contains the conversation audio.',
      })
      .exactOptional(),
    dialogflowConversation: z
      .string()
      .meta({
        description:
          'Output only. The name of the Dialogflow conversation that this conversation resource is derived from. Format: projects/{project}/locations/{location}/conversations/{conversation}',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A Dialogflow source of conversation data.' })

export type GoogleCloudContactcenterinsightsV1alpha1DialogflowSource = z.infer<
  typeof GoogleCloudContactcenterinsightsV1alpha1DialogflowSourceSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1GcsSourceSchema = z
  .object({
    audioUri: z
      .string()
      .meta({
        description:
          'Cloud Storage URI that points to a file that contains the conversation audio.',
      })
      .exactOptional(),
    transcriptUri: z
      .string()
      .meta({
        description:
          'Immutable. Cloud Storage URI that points to a file that contains the conversation transcript.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A Cloud Storage source of conversation data.' })

export type GoogleCloudContactcenterinsightsV1alpha1GcsSource = z.infer<
  typeof GoogleCloudContactcenterinsightsV1alpha1GcsSourceSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1ConversationDataSourceSchema = z
  .object({
    dialogflowSource: GoogleCloudContactcenterinsightsV1alpha1DialogflowSourceSchema.meta({
      description: 'The source when the conversation comes from Dialogflow.',
    }).exactOptional(),
    gcsSource: GoogleCloudContactcenterinsightsV1alpha1GcsSourceSchema.meta({
      description: 'A Cloud Storage location specification for the audio and transcript.',
    }).exactOptional(),
  })
  .meta({ description: 'The conversation source, which is a combination of transcript and audio.' })

export type GoogleCloudContactcenterinsightsV1alpha1ConversationDataSource = z.infer<
  typeof GoogleCloudContactcenterinsightsV1alpha1ConversationDataSourceSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1DialogflowIntentSchema = z
  .object({
    displayName: z
      .string()
      .meta({ description: 'The human-readable name of the intent.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The data for a Dialogflow intent. Represents a detected intent in the conversation, e.g. MAKES_PROMISE.',
  })

export type GoogleCloudContactcenterinsightsV1alpha1DialogflowIntent = z.infer<
  typeof GoogleCloudContactcenterinsightsV1alpha1DialogflowIntentSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1DialogflowInteractionDataSchema = z
  .object({
    confidence: z
      .float32()
      .meta({
        description:
          'The confidence of the match ranging from 0.0 (completely uncertain) to 1.0 (completely certain).',
      })
      .exactOptional(),
    dialogflowIntentId: z
      .string()
      .meta({
        description:
          'The Dialogflow intent resource path. Format: projects/{project}/agent/{agent}/intents/{intent}',
      })
      .exactOptional(),
  })
  .meta({ description: 'Dialogflow interaction data.' })

export type GoogleCloudContactcenterinsightsV1alpha1DialogflowInteractionData = z.infer<
  typeof GoogleCloudContactcenterinsightsV1alpha1DialogflowInteractionDataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1FaqAnswerDataSchema = z
  .object({
    answer: z
      .string()
      .meta({ description: 'The piece of text from the `source` knowledge base document.' })
      .exactOptional(),
    confidenceScore: z
      .float32()
      .meta({
        description:
          "The system's confidence score that this answer is a good match for this conversation, ranging from 0.0 (completely uncertain) to 1.0 (completely certain).",
      })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Map that contains metadata about the FAQ answer and the document that it originates from.',
      })
      .exactOptional(),
    queryRecord: z
      .string()
      .meta({
        description:
          'The name of the answer record. Format: projects/{project}/locations/{location}/answerRecords/{answer_record}',
      })
      .exactOptional(),
    question: z.string().meta({ description: 'The corresponding FAQ question.' }).exactOptional(),
    source: z
      .string()
      .meta({
        description:
          'The knowledge document that this answer was extracted from. Format: projects/{project}/knowledgeBases/{knowledge_base}/documents/{document}.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Agent Assist frequently-asked-question answer data.' })

export type GoogleCloudContactcenterinsightsV1alpha1FaqAnswerData = z.infer<
  typeof GoogleCloudContactcenterinsightsV1alpha1FaqAnswerDataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1SmartComposeSuggestionDataSchema = z
  .object({
    confidenceScore: z
      .number()
      .meta({
        description:
          "The system's confidence score that this suggestion is a good match for this conversation, ranging from 0.0 (completely uncertain) to 1.0 (completely certain).",
      })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Map that contains metadata about the Smart Compose suggestion and the document from which it originates.',
      })
      .exactOptional(),
    queryRecord: z
      .string()
      .meta({
        description:
          'The name of the answer record. Format: projects/{project}/locations/{location}/answerRecords/{answer_record}',
      })
      .exactOptional(),
    suggestion: z.string().meta({ description: 'The content of the suggestion.' }).exactOptional(),
  })
  .meta({ description: 'Agent Assist Smart Compose suggestion data.' })

export type GoogleCloudContactcenterinsightsV1alpha1SmartComposeSuggestionData = z.infer<
  typeof GoogleCloudContactcenterinsightsV1alpha1SmartComposeSuggestionDataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1SmartReplyDataSchema = z
  .object({
    confidenceScore: z
      .number()
      .meta({
        description:
          "The system's confidence score that this reply is a good match for this conversation, ranging from 0.0 (completely uncertain) to 1.0 (completely certain).",
      })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Map that contains metadata about the Smart Reply and the document from which it originates.',
      })
      .exactOptional(),
    queryRecord: z
      .string()
      .meta({
        description:
          'The name of the answer record. Format: projects/{project}/locations/{location}/answerRecords/{answer_record}',
      })
      .exactOptional(),
    reply: z.string().meta({ description: 'The content of the reply.' }).exactOptional(),
  })
  .meta({ description: 'Agent Assist Smart Reply data.' })

export type GoogleCloudContactcenterinsightsV1alpha1SmartReplyData = z.infer<
  typeof GoogleCloudContactcenterinsightsV1alpha1SmartReplyDataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1RuntimeAnnotationSchema = z
  .object({
    annotationId: z
      .string()
      .meta({
        description:
          'The unique identifier of the annotation. Format: projects/{project}/locations/{location}/conversationDatasets/{dataset}/conversationDataItems/{data_item}/conversationAnnotations/{annotation}',
      })
      .exactOptional(),
    answerFeedback: GoogleCloudContactcenterinsightsV1alpha1AnswerFeedbackSchema.meta({
      description: 'The feedback that the customer has about the answer in `data`.',
    }).exactOptional(),
    articleSuggestion: GoogleCloudContactcenterinsightsV1alpha1ArticleSuggestionDataSchema.meta({
      description: 'Agent Assist Article Suggestion data.',
    }).exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'The time at which this annotation was created.' })
      .exactOptional(),
    dialogflowInteraction:
      GoogleCloudContactcenterinsightsV1alpha1DialogflowInteractionDataSchema.meta({
        description: 'Dialogflow interaction data.',
      }).exactOptional(),
    endBoundary: GoogleCloudContactcenterinsightsV1alpha1AnnotationBoundarySchema.meta({
      description: 'The boundary in the conversation where the annotation ends, inclusive.',
    }).exactOptional(),
    faqAnswer: GoogleCloudContactcenterinsightsV1alpha1FaqAnswerDataSchema.meta({
      description: 'Agent Assist FAQ answer data.',
    }).exactOptional(),
    smartComposeSuggestion:
      GoogleCloudContactcenterinsightsV1alpha1SmartComposeSuggestionDataSchema.meta({
        description: 'Agent Assist Smart Compose suggestion data.',
      }).exactOptional(),
    smartReply: GoogleCloudContactcenterinsightsV1alpha1SmartReplyDataSchema.meta({
      description: 'Agent Assist Smart Reply data.',
    }).exactOptional(),
    startBoundary: GoogleCloudContactcenterinsightsV1alpha1AnnotationBoundarySchema.meta({
      description: 'The boundary in the conversation where the annotation starts, inclusive.',
    }).exactOptional(),
  })
  .meta({
    description: 'An annotation that was generated during the customer and agent interaction.',
  })

export type GoogleCloudContactcenterinsightsV1alpha1RuntimeAnnotation = z.infer<
  typeof GoogleCloudContactcenterinsightsV1alpha1RuntimeAnnotationSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegmentDialogflowSegmentMetadataSchema =
  z
    .object({
      smartReplyAllowlistCovered: z
        .boolean()
        .meta({
          description:
            'Whether the transcript segment was covered under the configured smart reply allowlist in Agent Assist.',
        })
        .exactOptional(),
    })
    .meta({ description: 'Metadata from Dialogflow relating to the current transcript segment.' })

export type GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegmentDialogflowSegmentMetadata =
  z.infer<
    typeof GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegmentDialogflowSegmentMetadataSchema
  >

export const GoogleCloudContactcenterinsightsV1alpha1ConversationParticipantSchema = z
  .object({
    dialogflowParticipant: z
      .string()
      .meta({
        description:
          'Deprecated. Use `dialogflow_participant_name` instead. The name of the Dialogflow participant. Format: projects/{project}/locations/{location}/conversations/{conversation}/participants/{participant}',
      })
      .exactOptional(),
    dialogflowParticipantName: z
      .string()
      .meta({
        description:
          'The name of the participant provided by Dialogflow. Format: projects/{project}/locations/{location}/conversations/{conversation}/participants/{participant}',
      })
      .exactOptional(),
    obfuscatedExternalUserId: z
      .string()
      .meta({ description: 'Obfuscated user ID from Dialogflow.' })
      .exactOptional(),
    role: z
      .enum(['ROLE_UNSPECIFIED', 'HUMAN_AGENT', 'AUTOMATED_AGENT', 'END_USER', 'ANY_AGENT'])
      .meta({ description: 'The role of the participant.' })
      .exactOptional(),
    userId: z
      .string()
      .meta({ description: 'A user-specified ID representing the participant.' })
      .exactOptional(),
  })
  .meta({ description: 'The call participant speaking for a given utterance.' })

export type GoogleCloudContactcenterinsightsV1alpha1ConversationParticipant = z.infer<
  typeof GoogleCloudContactcenterinsightsV1alpha1ConversationParticipantSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegmentWordInfoSchema =
  z
    .object({
      confidence: z
        .float32()
        .meta({
          description:
            'A confidence estimate between 0.0 and 1.0 of the fidelity of this word. A default value of 0.0 indicates that the value is unset.',
        })
        .exactOptional(),
      endOffset: z
        .string()
        .meta({
          description:
            'Time offset of the end of this word relative to the beginning of the total conversation.',
        })
        .exactOptional(),
      startOffset: z
        .string()
        .meta({
          description:
            'Time offset of the start of this word relative to the beginning of the total conversation.',
        })
        .exactOptional(),
      word: z
        .string()
        .meta({
          description: 'The word itself. Includes punctuation marks that surround the word.',
        })
        .exactOptional(),
    })
    .meta({ description: 'Word-level info for words in a transcript.' })

export type GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegmentWordInfo =
  z.infer<
    typeof GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegmentWordInfoSchema
  >

export const GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegmentSchema =
  z
    .object({
      channelTag: z
        .int32()
        .meta({
          description:
            "For conversations derived from multi-channel audio, this is the channel number corresponding to the audio from that channel. For audioChannelCount = N, its output values can range from '1' to 'N'. A channel tag of 0 indicates that the audio is mono.",
        })
        .exactOptional(),
      confidence: z
        .float32()
        .meta({
          description:
            'A confidence estimate between 0.0 and 1.0 of the fidelity of this segment. A default value of 0.0 indicates that the value is unset.',
        })
        .exactOptional(),
      dialogflowSegmentMetadata:
        GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegmentDialogflowSegmentMetadataSchema.meta(
          { description: 'CCAI metadata relating to the current transcript segment.' },
        ).exactOptional(),
      languageCode: z
        .string()
        .meta({
          description:
            'The language code of this segment as a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag. Example: "en-US".',
        })
        .exactOptional(),
      messageTime: z
        .string()
        .meta({ description: 'The time that the message occurred, if provided.' })
        .exactOptional(),
      segmentParticipant:
        GoogleCloudContactcenterinsightsV1alpha1ConversationParticipantSchema.meta({
          description: 'The participant of this segment.',
        }).exactOptional(),
      sentiment: GoogleCloudContactcenterinsightsV1alpha1SentimentDataSchema.meta({
        description: 'The sentiment for this transcript segment.',
      }).exactOptional(),
      text: z.string().meta({ description: 'The text of this segment.' }).exactOptional(),
      words: z
        .array(
          GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegmentWordInfoSchema,
        )
        .meta({
          description: 'A list of the word-specific information for each word in the segment.',
        })
        .exactOptional(),
    })
    .meta({ description: 'A segment of a full transcript.' })

export type GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegment =
  z.infer<
    typeof GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegmentSchema
  >

export const GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptSchema = z
  .object({
    transcriptSegments: z
      .array(GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptTranscriptSegmentSchema)
      .meta({
        description: 'A list of sequential transcript segments that comprise the conversation.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A message representing the transcript of a conversation.' })

export type GoogleCloudContactcenterinsightsV1alpha1ConversationTranscript = z.infer<
  typeof GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1ConversationSchema = z
  .object({
    agentId: z
      .string()
      .meta({
        description:
          'An opaque, user-specified string representing the human agent who handled the conversation.',
      })
      .exactOptional(),
    callMetadata: GoogleCloudContactcenterinsightsV1alpha1ConversationCallMetadataSchema.meta({
      description: 'Call-specific metadata.',
    }).exactOptional(),
    createTime: z
      .string()
      .meta({
        description: 'Output only. The time at which the conversation was created.',
        readOnly: true,
      })
      .exactOptional(),
    dataSource: GoogleCloudContactcenterinsightsV1alpha1ConversationDataSourceSchema.meta({
      description: 'The source of the audio and transcription for the conversation.',
    }).exactOptional(),
    dialogflowIntents: z
      .record(z.string(), GoogleCloudContactcenterinsightsV1alpha1DialogflowIntentSchema)
      .meta({
        description:
          'Output only. All the matched Dialogflow intents in the call. The key corresponds to a Dialogflow intent, format: projects/{project}/agent/{agent}/intents/{intent}',
        readOnly: true,
      })
      .exactOptional(),
    duration: z
      .string()
      .meta({ description: 'Output only. The duration of the conversation.', readOnly: true })
      .exactOptional(),
    expireTime: z
      .string()
      .meta({
        description:
          'The time at which this conversation should expire. After this time, the conversation data and any associated analyses will be deleted.',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'A map for the user to specify any custom fields. A maximum of 20 labels per conversation is allowed, with a maximum of 256 characters per entry.',
      })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({ description: 'A user-specified language code for the conversation.' })
      .exactOptional(),
    latestAnalysis: GoogleCloudContactcenterinsightsV1alpha1AnalysisSchema.meta({
      description: "Output only. The conversation's latest analysis, if one exists.",
      readOnly: true,
    }).exactOptional(),
    medium: z
      .enum(['MEDIUM_UNSPECIFIED', 'PHONE_CALL', 'CHAT'])
      .meta({
        description:
          'Immutable. The conversation medium, if unspecified will default to PHONE_CALL.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Immutable. The resource name of the conversation. Format: projects/{project}/locations/{location}/conversations/{conversation}',
      })
      .exactOptional(),
    obfuscatedUserId: z
      .string()
      .meta({ description: 'Obfuscated user ID which the customer sent to us.' })
      .exactOptional(),
    runtimeAnnotations: z
      .array(GoogleCloudContactcenterinsightsV1alpha1RuntimeAnnotationSchema)
      .meta({
        description:
          'Output only. The annotations that were generated during the customer and agent interaction.',
        readOnly: true,
      })
      .exactOptional(),
    startTime: z
      .string()
      .meta({ description: 'The time at which the conversation started.' })
      .exactOptional(),
    transcript: GoogleCloudContactcenterinsightsV1alpha1ConversationTranscriptSchema.meta({
      description: 'Output only. The conversation transcript.',
      readOnly: true,
    }).exactOptional(),
    ttl: z
      .string()
      .meta({
        description:
          'Input only. The TTL for this resource. If specified, then this TTL will be used to calculate the expire time.',
      })
      .exactOptional(),
    turnCount: z
      .int32()
      .meta({
        description: 'Output only. The number of turns in the conversation.',
        readOnly: true,
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The most recent time at which the conversation was updated.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'The conversation resource.' })

export type GoogleCloudContactcenterinsightsV1alpha1Conversation = z.infer<
  typeof GoogleCloudContactcenterinsightsV1alpha1ConversationSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1CreateAnalysisOperationMetadataSchema = z
  .object({
    annotatorSelector: GoogleCloudContactcenterinsightsV1alpha1AnnotatorSelectorSchema.meta({
      description: 'Output only. The annotator selector used for the analysis (if any).',
      readOnly: true,
    }).exactOptional(),
    conversation: z
      .string()
      .meta({
        description: 'Output only. The Conversation that this Analysis Operation belongs to.',
        readOnly: true,
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. The time the operation was created.', readOnly: true })
      .exactOptional(),
    endTime: z
      .string()
      .meta({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata for a create analysis operation.' })

export type GoogleCloudContactcenterinsightsV1alpha1CreateAnalysisOperationMetadata = z.infer<
  typeof GoogleCloudContactcenterinsightsV1alpha1CreateAnalysisOperationMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1IssueModelInputDataConfigSchema = z
  .object({
    filter: z
      .string()
      .meta({
        description:
          'A filter to reduce the conversations used for training the model to a specific subset.',
      })
      .exactOptional(),
    medium: z
      .enum(['MEDIUM_UNSPECIFIED', 'PHONE_CALL', 'CHAT'])
      .meta({
        description:
          'Medium of conversations used in training data. This field is being deprecated. To specify the medium to be used in training a new issue model, set the `medium` field on `filter`.',
      })
      .exactOptional(),
    trainingConversationsCount: z
      .string()
      .meta({
        description: 'Output only. Number of conversations used in training. Output only.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Configs for the input data used to create the issue model.' })

export type GoogleCloudContactcenterinsightsV1alpha1IssueModelInputDataConfig = z.infer<
  typeof GoogleCloudContactcenterinsightsV1alpha1IssueModelInputDataConfigSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1IssueModelLabelStatsIssueStatsSchema = z
  .object({
    displayName: z.string().meta({ description: 'Display name of the issue.' }).exactOptional(),
    issue: z
      .string()
      .meta({
        description:
          'Issue resource. Format: projects/{project}/locations/{location}/issueModels/{issue_model}/issues/{issue}',
      })
      .exactOptional(),
    labeledConversationsCount: z
      .string()
      .meta({ description: 'Number of conversations attached to the issue at this point in time.' })
      .exactOptional(),
  })
  .meta({ description: 'Aggregated statistics about an issue.' })

export type GoogleCloudContactcenterinsightsV1alpha1IssueModelLabelStatsIssueStats = z.infer<
  typeof GoogleCloudContactcenterinsightsV1alpha1IssueModelLabelStatsIssueStatsSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1IssueModelLabelStatsSchema = z
  .object({
    analyzedConversationsCount: z
      .string()
      .meta({
        description: 'Number of conversations the issue model has analyzed at this point in time.',
      })
      .exactOptional(),
    issueStats: z
      .record(
        z.string(),
        GoogleCloudContactcenterinsightsV1alpha1IssueModelLabelStatsIssueStatsSchema,
      )
      .meta({ description: "Statistics on each issue. Key is the issue's resource name." })
      .exactOptional(),
    unclassifiedConversationsCount: z
      .string()
      .meta({
        description:
          'Number of analyzed conversations for which no issue was applicable at this point in time.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Aggregated statistics about an issue model.' })

export type GoogleCloudContactcenterinsightsV1alpha1IssueModelLabelStats = z.infer<
  typeof GoogleCloudContactcenterinsightsV1alpha1IssueModelLabelStatsSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1IssueModelSchema = z
  .object({
    createTime: z
      .string()
      .meta({
        description: 'Output only. The time at which this issue model was created.',
        readOnly: true,
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'The representative name for the issue model.' })
      .exactOptional(),
    inputDataConfig: GoogleCloudContactcenterinsightsV1alpha1IssueModelInputDataConfigSchema.meta({
      description: 'Configs for the input data that used to create the issue model.',
    }).exactOptional(),
    issueCount: z
      .string()
      .meta({ description: 'Output only. Number of issues in this issue model.', readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Immutable. The resource name of the issue model. Format: projects/{project}/locations/{location}/issueModels/{issue_model}',
      })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'UNDEPLOYED', 'DEPLOYING', 'DEPLOYED', 'UNDEPLOYING', 'DELETING'])
      .meta({ description: 'Output only. State of the model.', readOnly: true })
      .exactOptional(),
    trainingStats: GoogleCloudContactcenterinsightsV1alpha1IssueModelLabelStatsSchema.meta({
      description:
        "Output only. Immutable. The issue model's label statistics on its training data.",
      readOnly: true,
    }).exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The most recent time at which the issue model was updated.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'The issue model resource.' })

export type GoogleCloudContactcenterinsightsV1alpha1IssueModel = z.infer<
  typeof GoogleCloudContactcenterinsightsV1alpha1IssueModelSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1CreateIssueModelRequestSchema = z
  .object({
    issueModel: GoogleCloudContactcenterinsightsV1alpha1IssueModelSchema.meta({
      description: 'Required. The issue model to create.',
    }).exactOptional(),
    parent: z
      .string()
      .meta({ description: 'Required. The parent resource of the issue model.' })
      .exactOptional(),
  })
  .meta({ description: 'The request to create an issue model.' })

export type GoogleCloudContactcenterinsightsV1alpha1CreateIssueModelRequest = z.infer<
  typeof GoogleCloudContactcenterinsightsV1alpha1CreateIssueModelRequestSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1CreateIssueModelMetadataSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Output only. The time the operation was created.', readOnly: true })
      .exactOptional(),
    endTime: z
      .string()
      .meta({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      })
      .exactOptional(),
    request: GoogleCloudContactcenterinsightsV1alpha1CreateIssueModelRequestSchema.meta({
      description: 'The original request for creation.',
    }).exactOptional(),
  })
  .meta({ description: 'Metadata for creating an issue model.' })

export type GoogleCloudContactcenterinsightsV1alpha1CreateIssueModelMetadata = z.infer<
  typeof GoogleCloudContactcenterinsightsV1alpha1CreateIssueModelMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1DeleteIssueModelRequestSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Required. The name of the issue model to delete.' })
      .exactOptional(),
  })
  .meta({ description: 'The request to delete an issue model.' })

export type GoogleCloudContactcenterinsightsV1alpha1DeleteIssueModelRequest = z.infer<
  typeof GoogleCloudContactcenterinsightsV1alpha1DeleteIssueModelRequestSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1DeleteIssueModelMetadataSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Output only. The time the operation was created.', readOnly: true })
      .exactOptional(),
    endTime: z
      .string()
      .meta({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      })
      .exactOptional(),
    request: GoogleCloudContactcenterinsightsV1alpha1DeleteIssueModelRequestSchema.meta({
      description: 'The original request for deletion.',
    }).exactOptional(),
  })
  .meta({ description: 'Metadata for deleting an issue model.' })

export type GoogleCloudContactcenterinsightsV1alpha1DeleteIssueModelMetadata = z.infer<
  typeof GoogleCloudContactcenterinsightsV1alpha1DeleteIssueModelMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1DeployIssueModelRequestSchema = z
  .object({
    name: z.string().meta({ description: 'Required. The issue model to deploy.' }).exactOptional(),
  })
  .meta({ description: 'The request to deploy an issue model.' })

export type GoogleCloudContactcenterinsightsV1alpha1DeployIssueModelRequest = z.infer<
  typeof GoogleCloudContactcenterinsightsV1alpha1DeployIssueModelRequestSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1DeployIssueModelMetadataSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Output only. The time the operation was created.', readOnly: true })
      .exactOptional(),
    endTime: z
      .string()
      .meta({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      })
      .exactOptional(),
    request: GoogleCloudContactcenterinsightsV1alpha1DeployIssueModelRequestSchema.meta({
      description: 'The original request for deployment.',
    }).exactOptional(),
  })
  .meta({ description: 'Metadata for deploying an issue model.' })

export type GoogleCloudContactcenterinsightsV1alpha1DeployIssueModelMetadata = z.infer<
  typeof GoogleCloudContactcenterinsightsV1alpha1DeployIssueModelMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1DeployIssueModelResponseSchema = z
  .object({})
  .meta({ description: 'The response to deploy an issue model.' })

export type GoogleCloudContactcenterinsightsV1alpha1DeployIssueModelResponse = z.infer<
  typeof GoogleCloudContactcenterinsightsV1alpha1DeployIssueModelResponseSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataRequestBigQueryDestinationSchema =
  z
    .object({
      dataset: z
        .string()
        .meta({
          description:
            'Required. The name of the BigQuery dataset that the snapshot result should be exported to. If this dataset does not exist, the export call returns an INVALID_ARGUMENT error.',
        })
        .exactOptional(),
      projectId: z
        .string()
        .meta({
          description:
            'A project ID or number. If specified, then export will attempt to write data to this project instead of the resource project. Otherwise, the resource project will be used.',
        })
        .exactOptional(),
      table: z
        .string()
        .meta({
          description:
            'The BigQuery table name to which the insights data should be written. If this table does not exist, the export call returns an INVALID_ARGUMENT error.',
        })
        .exactOptional(),
    })
    .meta({ description: 'A BigQuery Table Reference.' })

export type GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataRequestBigQueryDestination =
  z.infer<
    typeof GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataRequestBigQueryDestinationSchema
  >

export const GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataRequestSchema = z
  .object({
    bigQueryDestination:
      GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataRequestBigQueryDestinationSchema.meta(
        { description: 'Specified if sink is a BigQuery table.' },
      ).exactOptional(),
    filter: z
      .string()
      .meta({
        description:
          'A filter to reduce results to a specific subset. Useful for exporting conversations with specific properties.',
      })
      .exactOptional(),
    kmsKey: z
      .string()
      .meta({
        description:
          'A fully qualified KMS key name for BigQuery tables protected by CMEK. Format: projects/{project}/locations/{location}/keyRings/{keyring}/cryptoKeys/{key}/cryptoKeyVersions/{version}',
      })
      .exactOptional(),
    parent: z
      .string()
      .meta({ description: 'Required. The parent resource to export data from.' })
      .exactOptional(),
    writeDisposition: z
      .enum(['WRITE_DISPOSITION_UNSPECIFIED', 'WRITE_TRUNCATE', 'WRITE_APPEND'])
      .meta({ description: 'Options for what to do if the destination table already exists.' })
      .exactOptional(),
  })
  .meta({ description: 'The request to export insights.' })

export type GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataRequest = z.infer<
  typeof GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataRequestSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataMetadataSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Output only. The time the operation was created.', readOnly: true })
      .exactOptional(),
    endTime: z
      .string()
      .meta({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      })
      .exactOptional(),
    partialErrors: z
      .array(GoogleRpcStatusSchema)
      .meta({
        description:
          'Partial errors during export operation that might cause the operation output to be incomplete.',
      })
      .exactOptional(),
    request: GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataRequestSchema.meta({
      description: 'The original request for export.',
    }).exactOptional(),
  })
  .meta({ description: 'Metadata for an export insights operation.' })

export type GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataMetadata = z.infer<
  typeof GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataResponseSchema = z
  .object({})
  .meta({ description: 'Response for an export insights operation.' })

export type GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataResponse = z.infer<
  typeof GoogleCloudContactcenterinsightsV1alpha1ExportInsightsDataResponseSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1IngestConversationsMetadataIngestConversationsStatsSchema =
  z
    .object({
      duplicatesSkippedCount: z
        .int32()
        .meta({
          description:
            'Output only. The number of objects skipped because another conversation with the same transcript uri had already been ingested.',
          readOnly: true,
        })
        .exactOptional(),
      failedIngestCount: z
        .int32()
        .meta({
          description:
            'Output only. The number of objects which were unable to be ingested due to errors. The errors are populated in the partial_errors field.',
          readOnly: true,
        })
        .exactOptional(),
      processedObjectCount: z
        .int32()
        .meta({
          description: 'Output only. The number of objects processed during the ingest operation.',
          readOnly: true,
        })
        .exactOptional(),
      successfulIngestCount: z
        .int32()
        .meta({
          description:
            'Output only. The number of new conversations added during this ingest operation.',
          readOnly: true,
        })
        .exactOptional(),
    })
    .meta({ description: 'Statistics for IngestConversations operation.' })

export type GoogleCloudContactcenterinsightsV1alpha1IngestConversationsMetadataIngestConversationsStats =
  z.infer<
    typeof GoogleCloudContactcenterinsightsV1alpha1IngestConversationsMetadataIngestConversationsStatsSchema
  >

export const GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestConversationConfigSchema =
  z
    .object({
      agentId: z
        .string()
        .meta({
          description:
            'An opaque, user-specified string representing the human agent who handled the conversations.',
        })
        .exactOptional(),
    })
    .meta({ description: 'Configuration that applies to all conversations.' })

export type GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestConversationConfig =
  z.infer<
    typeof GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestConversationConfigSchema
  >

export const GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestGcsSourceSchema = z
  .object({
    bucketUri: z
      .string()
      .meta({ description: 'Required. The Cloud Storage bucket containing source objects.' })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for Cloud Storage bucket sources.' })

export type GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestGcsSource = z.infer<
  typeof GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestGcsSourceSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestTranscriptObjectConfigSchema =
  z
    .object({
      medium: z
        .enum(['MEDIUM_UNSPECIFIED', 'PHONE_CALL', 'CHAT'])
        .meta({ description: 'Required. The medium transcript objects represent.' })
        .exactOptional(),
    })
    .meta({ description: 'Configuration for processing transcript objects.' })

export type GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestTranscriptObjectConfig =
  z.infer<
    typeof GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestTranscriptObjectConfigSchema
  >

export const GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestSchema = z
  .object({
    conversationConfig:
      GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestConversationConfigSchema.meta(
        { description: 'Configuration that applies to all conversations.' },
      ).exactOptional(),
    gcsSource:
      GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestGcsSourceSchema.meta({
        description: 'A cloud storage bucket source.',
      }).exactOptional(),
    parent: z
      .string()
      .meta({ description: 'Required. The parent resource for new conversations.' })
      .exactOptional(),
    transcriptObjectConfig:
      GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestTranscriptObjectConfigSchema.meta(
        { description: 'Configuration for when `source` contains conversation transcripts.' },
      ).exactOptional(),
  })
  .meta({ description: 'The request to ingest conversations.' })

export type GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequest = z.infer<
  typeof GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1IngestConversationsMetadataSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Output only. The time the operation was created.', readOnly: true })
      .exactOptional(),
    endTime: z
      .string()
      .meta({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      })
      .exactOptional(),
    ingestConversationsStats:
      GoogleCloudContactcenterinsightsV1alpha1IngestConversationsMetadataIngestConversationsStatsSchema.meta(
        {
          description: 'Output only. Statistics for IngestConversations operation.',
          readOnly: true,
        },
      ).exactOptional(),
    partialErrors: z
      .array(GoogleRpcStatusSchema)
      .meta({
        description:
          'Output only. Partial errors during ingest operation that might cause the operation output to be incomplete.',
        readOnly: true,
      })
      .exactOptional(),
    request: GoogleCloudContactcenterinsightsV1alpha1IngestConversationsRequestSchema.meta({
      description: 'Output only. The original request for ingest.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({ description: 'The metadata for an IngestConversations operation.' })

export type GoogleCloudContactcenterinsightsV1alpha1IngestConversationsMetadata = z.infer<
  typeof GoogleCloudContactcenterinsightsV1alpha1IngestConversationsMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1IngestConversationsResponseSchema = z
  .object({})
  .meta({ description: 'The response to an IngestConversations operation.' })

export type GoogleCloudContactcenterinsightsV1alpha1IngestConversationsResponse = z.infer<
  typeof GoogleCloudContactcenterinsightsV1alpha1IngestConversationsResponseSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1RedactionConfigSchema = z
  .object({
    deidentifyTemplate: z
      .string()
      .meta({
        description:
          'The fully-qualified DLP deidentify template resource name. Format: `projects/{project}/deidentifyTemplates/{template}`',
      })
      .exactOptional(),
    inspectTemplate: z
      .string()
      .meta({
        description:
          'The fully-qualified DLP inspect template resource name. Format: `projects/{project}/inspectTemplates/{template}`',
      })
      .exactOptional(),
  })
  .meta({ description: 'DLP resources used for redaction while ingesting conversations.' })

export type GoogleCloudContactcenterinsightsV1alpha1RedactionConfig = z.infer<
  typeof GoogleCloudContactcenterinsightsV1alpha1RedactionConfigSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1UndeployIssueModelRequestSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Required. The issue model to undeploy.' })
      .exactOptional(),
  })
  .meta({ description: 'The request to undeploy an issue model.' })

export type GoogleCloudContactcenterinsightsV1alpha1UndeployIssueModelRequest = z.infer<
  typeof GoogleCloudContactcenterinsightsV1alpha1UndeployIssueModelRequestSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1UndeployIssueModelMetadataSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Output only. The time the operation was created.', readOnly: true })
      .exactOptional(),
    endTime: z
      .string()
      .meta({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      })
      .exactOptional(),
    request: GoogleCloudContactcenterinsightsV1alpha1UndeployIssueModelRequestSchema.meta({
      description: 'The original request for undeployment.',
    }).exactOptional(),
  })
  .meta({ description: 'Metadata for undeploying an issue model.' })

export type GoogleCloudContactcenterinsightsV1alpha1UndeployIssueModelMetadata = z.infer<
  typeof GoogleCloudContactcenterinsightsV1alpha1UndeployIssueModelMetadataSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1UndeployIssueModelResponseSchema = z
  .object({})
  .meta({ description: 'The response to undeploy an issue model.' })

export type GoogleCloudContactcenterinsightsV1alpha1UndeployIssueModelResponse = z.infer<
  typeof GoogleCloudContactcenterinsightsV1alpha1UndeployIssueModelResponseSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1UploadConversationRequestSchema = z
  .object({
    conversation: GoogleCloudContactcenterinsightsV1alpha1ConversationSchema.meta({
      description: 'Required. The conversation resource to create.',
    }).exactOptional(),
    conversationId: z
      .string()
      .meta({
        description:
          "Optional. A unique ID for the new conversation. This ID will become the final component of the conversation's resource name. If no ID is specified, a server-generated ID will be used. This value should be 4-64 characters and must match the regular expression `^[a-z0-9-]{4,64}$`. Valid characters are `a-z-`",
      })
      .exactOptional(),
    parent: z
      .string()
      .meta({ description: 'Required. The parent resource of the conversation.' })
      .exactOptional(),
    redactionConfig: GoogleCloudContactcenterinsightsV1alpha1RedactionConfigSchema.meta({
      description:
        'Optional. DLP settings for transcript redaction. Optional, will default to the config specified in Settings.',
    }).exactOptional(),
  })
  .meta({ description: 'Request to upload a conversation.' })

export type GoogleCloudContactcenterinsightsV1alpha1UploadConversationRequest = z.infer<
  typeof GoogleCloudContactcenterinsightsV1alpha1UploadConversationRequestSchema
>

export const GoogleCloudContactcenterinsightsV1alpha1UploadConversationMetadataSchema = z
  .object({
    analysisOperation: z
      .string()
      .meta({
        description:
          'Output only. The operation name for a successfully created analysis operation, if any.',
        readOnly: true,
      })
      .exactOptional(),
    appliedRedactionConfig: GoogleCloudContactcenterinsightsV1alpha1RedactionConfigSchema.meta({
      description: 'Output only. The redaction config applied to the uploaded conversation.',
      readOnly: true,
    }).exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. The time the operation was created.', readOnly: true })
      .exactOptional(),
    endTime: z
      .string()
      .meta({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      })
      .exactOptional(),
    request: GoogleCloudContactcenterinsightsV1alpha1UploadConversationRequestSchema.meta({
      description: 'Output only. The original request.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({ description: 'The metadata for an UploadConversation operation.' })

export type GoogleCloudContactcenterinsightsV1alpha1UploadConversationMetadata = z.infer<
  typeof GoogleCloudContactcenterinsightsV1alpha1UploadConversationMetadataSchema
>

export const GoogleLongrunningOperationSchema = z
  .object({
    done: z
      .boolean()
      .meta({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      })
      .exactOptional(),
    error: GoogleRpcStatusSchema.meta({
      description: 'The error result of the operation in case of failure or cancellation.',
    }).exactOptional(),
    metadata: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      })
      .exactOptional(),
    response: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  })

export type GoogleLongrunningOperation = z.infer<typeof GoogleLongrunningOperationSchema>

export const GoogleLongrunningListOperationsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'The standard List next-page token.' })
      .exactOptional(),
    operations: z
      .array(GoogleLongrunningOperationSchema)
      .meta({
        description: 'A list of operations that matches the specified filter in the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Operations.ListOperations.' })

export type GoogleLongrunningListOperationsResponse = z.infer<
  typeof GoogleLongrunningListOperationsResponseSchema
>

export const GoogleProtobufEmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type GoogleProtobufEmpty = z.infer<typeof GoogleProtobufEmptySchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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
  param: z.object({ issueModel: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: GoogleCloudContactcenterinsightsV1CalculateIssueModelStatsResponseSchema,
})

export const getV1LocationConversationsCalculateStatsHandler = defineHandler({
  param: z.object({ location: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
  }),
  response: GoogleCloudContactcenterinsightsV1CalculateStatsResponseSchema,
})

export const getV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    view: z.enum(['CONVERSATION_VIEW_UNSPECIFIED', 'FULL', 'BASIC']).exactOptional(),
  }),
  response: GoogleCloudContactcenterinsightsV1ViewSchema,
})

export const deleteV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    force: z.stringbool().exactOptional(),
  }),
  response: GoogleProtobufEmptySchema,
})

export const patchV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    updateMask: z.string().exactOptional(),
  }),
  json: GoogleCloudContactcenterinsightsV1ViewSchema,
  response: GoogleCloudContactcenterinsightsV1ViewSchema,
})

export const getV1NameOperationsHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleLongrunningListOperationsResponseSchema,
})

export const postV1NameCancelHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: GoogleProtobufEmptySchema,
})

export const postV1NameDeployHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudContactcenterinsightsV1DeployIssueModelRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV1NameUndeployHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudContactcenterinsightsV1UndeployIssueModelRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV1ParentAnalysesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudContactcenterinsightsV1ListAnalysesResponseSchema,
})

export const postV1ParentAnalysesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudContactcenterinsightsV1AnalysisSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV1ParentConversationsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    view: z.enum(['CONVERSATION_VIEW_UNSPECIFIED', 'FULL', 'BASIC']).exactOptional(),
  }),
  response: GoogleCloudContactcenterinsightsV1ListConversationsResponseSchema,
})

export const postV1ParentConversationsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    conversationId: z.string().exactOptional(),
  }),
  json: GoogleCloudContactcenterinsightsV1ConversationSchema,
  response: GoogleCloudContactcenterinsightsV1ConversationSchema,
})

export const postV1ParentConversationsBulkAnalyzeHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudContactcenterinsightsV1BulkAnalyzeConversationsRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV1ParentConversationsIngestHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudContactcenterinsightsV1IngestConversationsRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV1ParentConversationsUploadHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudContactcenterinsightsV1UploadConversationRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV1ParentInsightsdataExportHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudContactcenterinsightsV1ExportInsightsDataRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV1ParentIssueModelsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: GoogleCloudContactcenterinsightsV1ListIssueModelsResponseSchema,
})

export const postV1ParentIssueModelsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudContactcenterinsightsV1IssueModelSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV1ParentIssuesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: GoogleCloudContactcenterinsightsV1ListIssuesResponseSchema,
})

export const getV1ParentPhraseMatchersHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudContactcenterinsightsV1ListPhraseMatchersResponseSchema,
})

export const postV1ParentPhraseMatchersHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudContactcenterinsightsV1PhraseMatcherSchema,
  response: GoogleCloudContactcenterinsightsV1PhraseMatcherSchema,
})

export const getV1ParentViewsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudContactcenterinsightsV1ListViewsResponseSchema,
})

export const postV1ParentViewsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudContactcenterinsightsV1ViewSchema,
  response: GoogleCloudContactcenterinsightsV1ViewSchema,
})
