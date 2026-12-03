import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const LanguageDetectionSchema = type({
  'id?': type('string').describe('id of the text.'),
  text: type('string').describe('the text itself.'),
})

export type LanguageDetection = typeof LanguageDetectionSchema.infer

export const LanguageDetectionRequestSchema = type(type(LanguageDetectionSchema).array()).and(
  type('1 <= unknown[] <= 64'),
)

export type LanguageDetectionRequest = typeof LanguageDetectionRequestSchema.infer

export const LanguagePredictedSchema = type({
  detected_language: type('string').describe(
    'the detected language_code corresponding to the input text.',
  ),
  'id?': type('string').describe('id of the post.'),
})

export type LanguagePredicted = typeof LanguagePredictedSchema.infer

export const LanguageDetectionResponseSchema = type(LanguagePredictedSchema).array()

export type LanguageDetectionResponse = typeof LanguageDetectionResponseSchema.infer

export const PostSchema = type({
  'id?': type('string').describe('id of the post.'),
  language: type('string').describe('language_code of the text.'),
  text: type('string').describe('the text to be analysed.'),
})

export type Post = typeof PostSchema.infer

export const PredictionSchema = type({
  prediction: type('string').describe('the predicted label.'),
  probability: type('number').describe('the probability of the predicted label.'),
})

export type Prediction = typeof PredictionSchema.infer

export const PostPredictedSchema = type({
  'id?': type('string').describe('id of the post.'),
  predictions: type(PredictionSchema).array().describe('the list of predictions.'),
})

export type PostPredicted = typeof PostPredictedSchema.infer

export const PostRequestSchema = type(type(PostSchema).array()).and(type('1 <= unknown[] <= 32'))

export type PostRequest = typeof PostRequestSchema.infer

export const PredictionResultsSchema = type(PostPredictedSchema).array()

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
})

export type Sentiment = typeof SentimentSchema.infer

export const TopicSchema = type({
  'category?': 'string',
  'end?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'polarity?': 'number',
  'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'text?': 'string',
  'topic?': 'string',
})

export type Topic = typeof TopicSchema.infer

export const TopicSentimentSchema = type({
  'sentence?': 'string',
  'sentiment?': SentimentSchema,
  'topic?': TopicSchema,
})

export type TopicSentiment = typeof TopicSentimentSchema.infer

export const TopicSentimentOutputSchema = type({
  'id?': 'string',
  'language?': 'string',
  'sentiments?': type(SentimentSchema).array(),
  'text?': 'string',
  'topicSentiments?': type(TopicSentimentSchema).array(),
  'topics?': type(TopicSchema).array(),
})

export type TopicSentimentOutput = typeof TopicSentimentOutputSchema.infer

export const TopicSentimentResponseSchema = type(TopicSentimentOutputSchema).array()

export type TopicSentimentResponse = typeof TopicSentimentResponseSchema.infer

export const ValidationErrorSchema = type({ loc: 'string[]', msg: 'string', type: 'string' })

export type ValidationError = typeof ValidationErrorSchema.infer

export const ValidationErrorsSchema = type({ 'detail?': type(ValidationErrorSchema).array() })

export type ValidationErrors = typeof ValidationErrorsSchema.infer

export const ApiKeyHeaderSecurityScheme = { in: 'header', name: 'x-api-key', type: 'apiKey' }

export const postCommunicationHandler = defineHandler({
  query: {
    '~standard': type({
      'all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': PostRequestSchema['~standard'] },
  response: { '~standard': PredictionResultsSchema['~standard'] },
})

export const postEkmanEmotionHandler = defineHandler({
  query: {
    '~standard': type({
      'all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': PostRequestSchema['~standard'] },
  response: { '~standard': PredictionResultsSchema['~standard'] },
})

export const postEmotionHandler = defineHandler({
  query: {
    '~standard': type({
      'all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': PostRequestSchema['~standard'] },
  response: { '~standard': PredictionResultsSchema['~standard'] },
})

export const postLanguageDetectionHandler = defineHandler({
  json: { '~standard': LanguageDetectionRequestSchema['~standard'] },
  response: { '~standard': LanguageDetectionResponseSchema['~standard'] },
})

export const postPersonalityHandler = defineHandler({
  query: {
    '~standard': type({
      'all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': PostRequestSchema['~standard'] },
  response: { '~standard': PredictionResultsSchema['~standard'] },
})

export const postSentimentHandler = defineHandler({
  query: {
    '~standard': type({
      'all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': PostRequestSchema['~standard'] },
  response: { '~standard': PredictionResultsSchema['~standard'] },
})

export const postTopicSentimentHandler = defineHandler({
  query: {
    '~standard': type({ 'domain?': "'Ecom' | 'Employee' | 'Hotel' | 'Restaurant'" })['~standard'],
  },
  json: { '~standard': PostRequestSchema['~standard'] },
  response: { '~standard': TopicSentimentResponseSchema['~standard'] },
})
