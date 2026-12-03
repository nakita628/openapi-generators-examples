import { Type, type Static } from 'typebox'

export const LanguageDetectionSchema = Type.Object({
  id: Type.Optional(Type.String({ description: 'id of the text.' })),
  text: Type.String({ description: 'the text itself.' }),
})

export type LanguageDetection = Static<typeof LanguageDetectionSchema>

export const LanguageDetectionRequestSchema = Type.Array(LanguageDetectionSchema, {
  minItems: 1,
  maxItems: 64,
})

export type LanguageDetectionRequest = Static<typeof LanguageDetectionRequestSchema>

export const LanguagePredictedSchema = Type.Object({
  detected_language: Type.String({
    description: 'the detected language_code corresponding to the input text.',
  }),
  id: Type.Optional(Type.String({ description: 'id of the post.' })),
})

export type LanguagePredicted = Static<typeof LanguagePredictedSchema>

export const LanguageDetectionResponseSchema = Type.Array(LanguagePredictedSchema)

export type LanguageDetectionResponse = Static<typeof LanguageDetectionResponseSchema>

export const PostSchema = Type.Object({
  id: Type.Optional(Type.String({ description: 'id of the post.', examples: ['1'] })),
  language: Type.String({ description: 'language_code of the text.', examples: ['en'] }),
  text: Type.String({ description: 'the text to be analysed.', examples: ['I love the service'] }),
})

export type Post = Static<typeof PostSchema>

export const PredictionSchema = Type.Object({
  prediction: Type.String({ description: 'the predicted label.' }),
  probability: Type.Number({ description: 'the probability of the predicted label.' }),
})

export type Prediction = Static<typeof PredictionSchema>

export const PostPredictedSchema = Type.Object({
  id: Type.Optional(Type.String({ description: 'id of the post.' })),
  predictions: Type.Array(PredictionSchema, { description: 'the list of predictions.' }),
})

export type PostPredicted = Static<typeof PostPredictedSchema>

export const PostRequestSchema = Type.Array(PostSchema, { minItems: 1, maxItems: 32 })

export type PostRequest = Static<typeof PostRequestSchema>

export const PredictionResultsSchema = Type.Array(PostPredictedSchema)

export type PredictionResults = Static<typeof PredictionResultsSchema>

export const SentimentSchema = Type.Object({
  category: Type.Optional(Type.String()),
  end: Type.Optional(Type.Integer()),
  negationTerm: Type.Optional(Type.String()),
  parentCategory: Type.Optional(Type.String()),
  positive: Type.Optional(Type.Boolean()),
  scale: Type.Optional(Type.Number()),
  start: Type.Optional(Type.Integer()),
  text: Type.Optional(Type.String()),
})

export type Sentiment = Static<typeof SentimentSchema>

export const TopicSchema = Type.Object({
  category: Type.Optional(Type.String()),
  end: Type.Optional(Type.Integer()),
  polarity: Type.Optional(Type.Number()),
  start: Type.Optional(Type.Integer()),
  text: Type.Optional(Type.String()),
  topic: Type.Optional(Type.String()),
})

export type Topic = Static<typeof TopicSchema>

export const TopicSentimentSchema = Type.Object({
  sentence: Type.Optional(Type.String()),
  sentiment: Type.Optional(SentimentSchema),
  topic: Type.Optional(TopicSchema),
})

export type TopicSentiment = Static<typeof TopicSentimentSchema>

export const TopicSentimentOutputSchema = Type.Object({
  id: Type.Optional(Type.String()),
  language: Type.Optional(Type.String()),
  sentiments: Type.Optional(Type.Array(SentimentSchema)),
  text: Type.Optional(Type.String()),
  topicSentiments: Type.Optional(Type.Array(TopicSentimentSchema)),
  topics: Type.Optional(Type.Array(TopicSchema)),
})

export type TopicSentimentOutput = Static<typeof TopicSentimentOutputSchema>

export const TopicSentimentResponseSchema = Type.Array(TopicSentimentOutputSchema)

export type TopicSentimentResponse = Static<typeof TopicSentimentResponseSchema>

export const ValidationErrorSchema = Type.Object({
  loc: Type.Array(Type.String()),
  msg: Type.String(),
  type: Type.String(),
})

export type ValidationError = Static<typeof ValidationErrorSchema>

export const ValidationErrorsSchema = Type.Object({
  detail: Type.Optional(Type.Array(ValidationErrorSchema)),
})

export type ValidationErrors = Static<typeof ValidationErrorsSchema>

export const ApiKeyHeaderSecurityScheme = { in: 'header', name: 'x-api-key', type: 'apiKey' }
