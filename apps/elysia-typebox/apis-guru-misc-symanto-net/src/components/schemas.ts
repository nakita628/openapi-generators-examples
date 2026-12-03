import { t } from 'elysia'

export const LanguageDetectionSchema = t.Object({
  id: t.Optional(t.String({ description: 'id of the text.' })),
  text: t.String({ description: 'the text itself.' }),
})

export const LanguageDetectionRequestSchema = t.Array(LanguageDetectionSchema, {
  minItems: 1,
  maxItems: 64,
})

export const LanguagePredictedSchema = t.Object(
  {
    detected_language: t.String({
      description: 'the detected language_code corresponding to the input text.',
    }),
    id: t.Optional(t.String({ description: 'id of the post.' })),
  },
  { title: 'LanguagePredicted' },
)

export const LanguageDetectionResponseSchema = t.Array(LanguagePredictedSchema)

export const PostSchema = t.Object(
  {
    id: t.Optional(t.String({ example: '1', description: 'id of the post.' })),
    language: t.String({ example: 'en', description: 'language_code of the text.' }),
    text: t.String({ example: 'I love the service', description: 'the text to be analysed.' }),
  },
  { title: 'Post' },
)

export const PredictionSchema = t.Object(
  {
    prediction: t.String({ title: 'Prediction', description: 'the predicted label.' }),
    probability: t.Number({
      title: 'Probability',
      description: 'the probability of the predicted label.',
    }),
  },
  { title: 'Prediction' },
)

export const PostPredictedSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'id of the post.' })),
    predictions: t.Array(PredictionSchema, { description: 'the list of predictions.' }),
  },
  { title: 'PostPredicted' },
)

export const PostRequestSchema = t.Array(PostSchema, { minItems: 1, maxItems: 32, title: 'Posts' })

export const PredictionResultsSchema = t.Array(PostPredictedSchema, { title: 'Prediction Results' })

export const SentimentSchema = t.Object({
  category: t.Optional(t.String()),
  end: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  negationTerm: t.Optional(t.String()),
  parentCategory: t.Optional(t.String()),
  positive: t.Optional(t.Boolean()),
  scale: t.Optional(t.Number({ format: 'double' })),
  start: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  text: t.Optional(t.String()),
})

export const TopicSchema = t.Object({
  category: t.Optional(t.String()),
  end: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  polarity: t.Optional(t.Number({ format: 'double' })),
  start: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  text: t.Optional(t.String()),
  topic: t.Optional(t.String()),
})

export const TopicSentimentSchema = t.Object({
  sentence: t.Optional(t.String()),
  sentiment: t.Optional(SentimentSchema),
  topic: t.Optional(TopicSchema),
})

export const TopicSentimentOutputSchema = t.Object({
  id: t.Optional(t.String()),
  language: t.Optional(t.String()),
  sentiments: t.Optional(t.Array(SentimentSchema)),
  text: t.Optional(t.String()),
  topicSentiments: t.Optional(t.Array(TopicSentimentSchema)),
  topics: t.Optional(t.Array(TopicSchema)),
})

export const TopicSentimentResponseSchema = t.Array(TopicSentimentOutputSchema)

export const ValidationErrorSchema = t.Object(
  {
    loc: t.Array(t.String(), { title: 'Location' }),
    msg: t.String({ title: 'Message' }),
    type: t.String({ title: 'Error Type' }),
  },
  { title: 'ValidationError' },
)

export const ValidationErrorsSchema = t.Object(
  { detail: t.Optional(t.Array(ValidationErrorSchema, { title: 'Detail' })) },
  { title: 'ValidationErrors' },
)
