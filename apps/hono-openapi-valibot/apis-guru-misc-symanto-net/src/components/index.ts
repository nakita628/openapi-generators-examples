import * as v from 'valibot'

export const LanguageDetectionSchema = v.pipe(
  v.object({
    id: v.optional(v.pipe(v.string(), v.description('id of the text.'))),
    text: v.pipe(v.string(), v.description('the text itself.')),
  }),
  v.metadata({ ref: 'LanguageDetection' }),
)

export type LanguageDetection = v.InferOutput<typeof LanguageDetectionSchema>

export const LanguageDetectionRequestSchema = v.pipe(
  v.pipe(v.array(LanguageDetectionSchema), v.minLength(1), v.maxLength(64)),
  v.metadata({ ref: 'LanguageDetectionRequest' }),
)

export type LanguageDetectionRequest = v.InferOutput<typeof LanguageDetectionRequestSchema>

export const LanguagePredictedSchema = v.pipe(
  v.object({
    detected_language: v.pipe(
      v.string(),
      v.description('the detected language_code corresponding to the input text.'),
    ),
    id: v.optional(v.pipe(v.string(), v.description('id of the post.'))),
  }),
  v.metadata({ ref: 'LanguagePredicted' }),
)

export type LanguagePredicted = v.InferOutput<typeof LanguagePredictedSchema>

export const LanguageDetectionResponseSchema = v.pipe(
  v.array(LanguagePredictedSchema),
  v.metadata({ ref: 'LanguageDetectionResponse' }),
)

export type LanguageDetectionResponse = v.InferOutput<typeof LanguageDetectionResponseSchema>

export const PostSchema = v.pipe(
  v.object({
    id: v.optional(
      v.pipe(v.string(), v.description('id of the post.'), v.metadata({ examples: ['1'] })),
    ),
    language: v.pipe(
      v.string(),
      v.description('language_code of the text.'),
      v.metadata({ examples: ['en'] }),
    ),
    text: v.pipe(
      v.string(),
      v.description('the text to be analysed.'),
      v.metadata({ examples: ['I love the service'] }),
    ),
  }),
  v.metadata({ ref: 'Post' }),
)

export type Post = v.InferOutput<typeof PostSchema>

export const PredictionSchema = v.pipe(
  v.object({
    prediction: v.pipe(v.string(), v.description('the predicted label.')),
    probability: v.pipe(v.number(), v.description('the probability of the predicted label.')),
  }),
  v.metadata({ ref: 'Prediction' }),
)

export type Prediction = v.InferOutput<typeof PredictionSchema>

export const PostPredictedSchema = v.pipe(
  v.object({
    id: v.optional(v.pipe(v.string(), v.description('id of the post.'))),
    predictions: v.pipe(v.array(PredictionSchema), v.description('the list of predictions.')),
  }),
  v.metadata({ ref: 'PostPredicted' }),
)

export type PostPredicted = v.InferOutput<typeof PostPredictedSchema>

export const PostRequestSchema = v.pipe(
  v.pipe(v.array(PostSchema), v.minLength(1), v.maxLength(32)),
  v.metadata({ ref: 'PostRequest' }),
)

export type PostRequest = v.InferOutput<typeof PostRequestSchema>

export const PredictionResultsSchema = v.pipe(
  v.array(PostPredictedSchema),
  v.metadata({ ref: 'PredictionResults' }),
)

export type PredictionResults = v.InferOutput<typeof PredictionResultsSchema>

export const SentimentSchema = v.pipe(
  v.partial(
    v.object({
      category: v.string(),
      end: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      negationTerm: v.string(),
      parentCategory: v.string(),
      positive: v.boolean(),
      scale: v.number(),
      start: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      text: v.string(),
    }),
  ),
  v.metadata({ ref: 'Sentiment' }),
)

export type Sentiment = v.InferOutput<typeof SentimentSchema>

export const TopicSchema = v.pipe(
  v.partial(
    v.object({
      category: v.string(),
      end: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      polarity: v.number(),
      start: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      text: v.string(),
      topic: v.string(),
    }),
  ),
  v.metadata({ ref: 'Topic' }),
)

export type Topic = v.InferOutput<typeof TopicSchema>

export const TopicSentimentSchema = v.pipe(
  v.partial(v.object({ sentence: v.string(), sentiment: SentimentSchema, topic: TopicSchema })),
  v.metadata({ ref: 'TopicSentiment' }),
)

export type TopicSentiment = v.InferOutput<typeof TopicSentimentSchema>

export const TopicSentimentOutputSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      language: v.string(),
      sentiments: v.array(SentimentSchema),
      text: v.string(),
      topicSentiments: v.array(TopicSentimentSchema),
      topics: v.array(TopicSchema),
    }),
  ),
  v.metadata({ ref: 'TopicSentimentOutput' }),
)

export type TopicSentimentOutput = v.InferOutput<typeof TopicSentimentOutputSchema>

export const TopicSentimentResponseSchema = v.pipe(
  v.array(TopicSentimentOutputSchema),
  v.metadata({ ref: 'TopicSentimentResponse' }),
)

export type TopicSentimentResponse = v.InferOutput<typeof TopicSentimentResponseSchema>

export const ValidationErrorSchema = v.pipe(
  v.object({ loc: v.array(v.string()), msg: v.string(), type: v.string() }),
  v.metadata({ ref: 'ValidationError' }),
)

export type ValidationError = v.InferOutput<typeof ValidationErrorSchema>

export const ValidationErrorsSchema = v.pipe(
  v.partial(v.object({ detail: v.array(ValidationErrorSchema) })),
  v.metadata({ ref: 'ValidationErrors' }),
)

export type ValidationErrors = v.InferOutput<typeof ValidationErrorsSchema>

export const ApiKeyHeaderSecurityScheme = { in: 'header', name: 'x-api-key', type: 'apiKey' }
