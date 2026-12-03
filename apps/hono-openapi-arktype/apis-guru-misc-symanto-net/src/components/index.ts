import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const LanguageDetectionSchema = type({
  'id?': type('string').describe('id of the text.'),
  text: type('string').describe('the text itself.'),
}).configure({ ref: 'LanguageDetection' })

export type LanguageDetection = typeof LanguageDetectionSchema.infer

export const LanguageDetectionRequestSchema = type(type(LanguageDetectionSchema).array())
  .and(type('1 <= unknown[] <= 64'))
  .configure({ ref: 'LanguageDetectionRequest' })

export type LanguageDetectionRequest = typeof LanguageDetectionRequestSchema.infer

export const LanguagePredictedSchema = type({
  detected_language: type('string').describe(
    'the detected language_code corresponding to the input text.',
  ),
  'id?': type('string').describe('id of the post.'),
}).configure({ ref: 'LanguagePredicted' })

export type LanguagePredicted = typeof LanguagePredictedSchema.infer

export const LanguageDetectionResponseSchema = type(LanguagePredictedSchema)
  .array()
  .configure({ ref: 'LanguageDetectionResponse' })

export type LanguageDetectionResponse = typeof LanguageDetectionResponseSchema.infer

export const PostSchema = type({
  'id?': type('string').describe('id of the post.'),
  language: type('string').describe('language_code of the text.'),
  text: type('string').describe('the text to be analysed.'),
}).configure({ ref: 'Post' })

export type Post = typeof PostSchema.infer

export const PredictionSchema = type({
  prediction: type('string').describe('the predicted label.'),
  probability: type('number').describe('the probability of the predicted label.'),
}).configure({ ref: 'Prediction' })

export type Prediction = typeof PredictionSchema.infer

export const PostPredictedSchema = type({
  'id?': type('string').describe('id of the post.'),
  predictions: type(PredictionSchema).array().describe('the list of predictions.'),
}).configure({ ref: 'PostPredicted' })

export type PostPredicted = typeof PostPredictedSchema.infer

export const PostRequestSchema = type(type(PostSchema).array())
  .and(type('1 <= unknown[] <= 32'))
  .configure({ ref: 'PostRequest' })

export type PostRequest = typeof PostRequestSchema.infer

export const PredictionResultsSchema = type(PostPredictedSchema)
  .array()
  .configure({ ref: 'PredictionResults' })

export type PredictionResults = typeof PredictionResultsSchema.infer

export const SentimentSchema = type({
  'category?': 'string',
  'end?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'negationTerm?': 'string',
  'parentCategory?': 'string',
  'positive?': 'boolean',
  'scale?': 'number',
  'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'text?': 'string',
}).configure({ ref: 'Sentiment' })

export type Sentiment = typeof SentimentSchema.infer

export const TopicSchema = type({
  'category?': 'string',
  'end?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'polarity?': 'number',
  'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'text?': 'string',
  'topic?': 'string',
}).configure({ ref: 'Topic' })

export type Topic = typeof TopicSchema.infer

export const TopicSentimentSchema = type({
  'sentence?': 'string',
  'sentiment?': SentimentSchema,
  'topic?': TopicSchema,
}).configure({ ref: 'TopicSentiment' })

export type TopicSentiment = typeof TopicSentimentSchema.infer

export const TopicSentimentOutputSchema = type({
  'id?': 'string',
  'language?': 'string',
  'sentiments?': type(SentimentSchema).array(),
  'text?': 'string',
  'topicSentiments?': type(TopicSentimentSchema).array(),
  'topics?': type(TopicSchema).array(),
}).configure({ ref: 'TopicSentimentOutput' })

export type TopicSentimentOutput = typeof TopicSentimentOutputSchema.infer

export const TopicSentimentResponseSchema = type(TopicSentimentOutputSchema)
  .array()
  .configure({ ref: 'TopicSentimentResponse' })

export type TopicSentimentResponse = typeof TopicSentimentResponseSchema.infer

export const ValidationErrorSchema = type({
  loc: 'string[]',
  msg: 'string',
  type: 'string',
}).configure({ ref: 'ValidationError' })

export type ValidationError = typeof ValidationErrorSchema.infer

export const ValidationErrorsSchema = type({
  'detail?': type(ValidationErrorSchema).array(),
}).configure({ ref: 'ValidationErrors' })

export type ValidationErrors = typeof ValidationErrorsSchema.infer

export const ApiKeyHeaderSecurityScheme = { in: 'header', name: 'x-api-key', type: 'apiKey' }
