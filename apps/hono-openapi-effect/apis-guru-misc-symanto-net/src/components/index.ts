import { Schema } from 'effect'

export const LanguageDetectionSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'id of the text.' })),
  text: Schema.String.annotate({ description: 'the text itself.' }),
}).annotate({ identifier: 'LanguageDetection' })

export type LanguageDetection = Schema.Schema.Type<typeof LanguageDetectionSchema>

export const LanguageDetectionRequestSchema = Schema.Array(LanguageDetectionSchema)
  .check(Schema.isMinLength(1), Schema.isMaxLength(64))
  .annotate({ identifier: 'LanguageDetectionRequest' })

export type LanguageDetectionRequest = Schema.Schema.Type<typeof LanguageDetectionRequestSchema>

export const LanguagePredictedSchema = Schema.Struct({
  detected_language: Schema.String.annotate({
    description: 'the detected language_code corresponding to the input text.',
  }),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'id of the post.' })),
}).annotate({ identifier: 'LanguagePredicted' })

export type LanguagePredicted = Schema.Schema.Type<typeof LanguagePredictedSchema>

export const LanguageDetectionResponseSchema = Schema.Array(LanguagePredictedSchema).annotate({
  identifier: 'LanguageDetectionResponse',
})

export type LanguageDetectionResponse = Schema.Schema.Type<typeof LanguageDetectionResponseSchema>

export const PostSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'id of the post.', jsonSchemaExamples: ['1'] }),
  ),
  language: Schema.String.annotate({
    description: 'language_code of the text.',
    jsonSchemaExamples: ['en'],
  }),
  text: Schema.String.annotate({
    description: 'the text to be analysed.',
    jsonSchemaExamples: ['I love the service'],
  }),
}).annotate({ identifier: 'Post' })

export type Post = Schema.Schema.Type<typeof PostSchema>

export const PredictionSchema = Schema.Struct({
  prediction: Schema.String.annotate({ description: 'the predicted label.' }),
  probability: Schema.Number.annotate({ description: 'the probability of the predicted label.' }),
}).annotate({ identifier: 'Prediction' })

export type Prediction = Schema.Schema.Type<typeof PredictionSchema>

export const PostPredictedSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'id of the post.' })),
  predictions: Schema.Array(PredictionSchema).annotate({ description: 'the list of predictions.' }),
}).annotate({ identifier: 'PostPredicted' })

export type PostPredicted = Schema.Schema.Type<typeof PostPredictedSchema>

export const PostRequestSchema = Schema.Array(PostSchema)
  .check(Schema.isMinLength(1), Schema.isMaxLength(32))
  .annotate({ identifier: 'PostRequest' })

export type PostRequest = Schema.Schema.Type<typeof PostRequestSchema>

export const PredictionResultsSchema = Schema.Array(PostPredictedSchema).annotate({
  identifier: 'PredictionResults',
})

export type PredictionResults = Schema.Schema.Type<typeof PredictionResultsSchema>

export const SentimentSchema = Schema.Struct({
  category: Schema.optionalKey(Schema.String),
  end: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  negationTerm: Schema.optionalKey(Schema.String),
  parentCategory: Schema.optionalKey(Schema.String),
  positive: Schema.optionalKey(Schema.Boolean),
  scale: Schema.optionalKey(Schema.Number),
  start: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  text: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Sentiment' })

export type Sentiment = Schema.Schema.Type<typeof SentimentSchema>

export const TopicSchema = Schema.Struct({
  category: Schema.optionalKey(Schema.String),
  end: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  polarity: Schema.optionalKey(Schema.Number),
  start: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  text: Schema.optionalKey(Schema.String),
  topic: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Topic' })

export type Topic = Schema.Schema.Type<typeof TopicSchema>

export const TopicSentimentSchema = Schema.Struct({
  sentence: Schema.optionalKey(Schema.String),
  sentiment: Schema.optionalKey(SentimentSchema),
  topic: Schema.optionalKey(TopicSchema),
}).annotate({ identifier: 'TopicSentiment' })

export type TopicSentiment = Schema.Schema.Type<typeof TopicSentimentSchema>

export const TopicSentimentOutputSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  language: Schema.optionalKey(Schema.String),
  sentiments: Schema.optionalKey(Schema.Array(SentimentSchema)),
  text: Schema.optionalKey(Schema.String),
  topicSentiments: Schema.optionalKey(Schema.Array(TopicSentimentSchema)),
  topics: Schema.optionalKey(Schema.Array(TopicSchema)),
}).annotate({ identifier: 'TopicSentimentOutput' })

export type TopicSentimentOutput = Schema.Schema.Type<typeof TopicSentimentOutputSchema>

export const TopicSentimentResponseSchema = Schema.Array(TopicSentimentOutputSchema).annotate({
  identifier: 'TopicSentimentResponse',
})

export type TopicSentimentResponse = Schema.Schema.Type<typeof TopicSentimentResponseSchema>

export const ValidationErrorSchema = Schema.Struct({
  loc: Schema.Array(Schema.String),
  msg: Schema.String,
  type: Schema.String,
}).annotate({ identifier: 'ValidationError' })

export type ValidationError = Schema.Schema.Type<typeof ValidationErrorSchema>

export const ValidationErrorsSchema = Schema.Struct({
  detail: Schema.optionalKey(Schema.Array(ValidationErrorSchema)),
}).annotate({ identifier: 'ValidationErrors' })

export type ValidationErrors = Schema.Schema.Type<typeof ValidationErrorsSchema>

export const ApiKeyHeaderSecurityScheme = { in: 'header', name: 'x-api-key', type: 'apiKey' }
