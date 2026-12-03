import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const LanguageDetectionSchema = z.object({
  id: z.string().meta({ description: 'id of the text.' }).exactOptional(),
  text: z.string().meta({ description: 'the text itself.' }),
})

export type LanguageDetection = z.infer<typeof LanguageDetectionSchema>

export const LanguageDetectionRequestSchema = z.array(LanguageDetectionSchema).min(1).max(64)

export type LanguageDetectionRequest = z.infer<typeof LanguageDetectionRequestSchema>

export const LanguagePredictedSchema = z.object({
  detected_language: z
    .string()
    .meta({ description: 'the detected language_code corresponding to the input text.' }),
  id: z.string().meta({ description: 'id of the post.' }).exactOptional(),
})

export type LanguagePredicted = z.infer<typeof LanguagePredictedSchema>

export const LanguageDetectionResponseSchema = z.array(LanguagePredictedSchema)

export type LanguageDetectionResponse = z.infer<typeof LanguageDetectionResponseSchema>

export const PostSchema = z.object({
  id: z
    .string()
    .meta({ description: 'id of the post.', examples: ['1'] })
    .exactOptional(),
  language: z.string().meta({ description: 'language_code of the text.', examples: ['en'] }),
  text: z
    .string()
    .meta({ description: 'the text to be analysed.', examples: ['I love the service'] }),
})

export type Post = z.infer<typeof PostSchema>

export const PredictionSchema = z.object({
  prediction: z.string().meta({ description: 'the predicted label.' }),
  probability: z.number().meta({ description: 'the probability of the predicted label.' }),
})

export type Prediction = z.infer<typeof PredictionSchema>

export const PostPredictedSchema = z.object({
  id: z.string().meta({ description: 'id of the post.' }).exactOptional(),
  predictions: z.array(PredictionSchema).meta({ description: 'the list of predictions.' }),
})

export type PostPredicted = z.infer<typeof PostPredictedSchema>

export const PostRequestSchema = z.array(PostSchema).min(1).max(32)

export type PostRequest = z.infer<typeof PostRequestSchema>

export const PredictionResultsSchema = z.array(PostPredictedSchema)

export type PredictionResults = z.infer<typeof PredictionResultsSchema>

export const SentimentSchema = z.object({
  category: z.string().exactOptional(),
  end: z.int32().exactOptional(),
  negationTerm: z.string().exactOptional(),
  parentCategory: z.string().exactOptional(),
  positive: z.boolean().exactOptional(),
  scale: z.number().exactOptional(),
  start: z.int32().exactOptional(),
  text: z.string().exactOptional(),
})

export type Sentiment = z.infer<typeof SentimentSchema>

export const TopicSchema = z.object({
  category: z.string().exactOptional(),
  end: z.int32().exactOptional(),
  polarity: z.number().exactOptional(),
  start: z.int32().exactOptional(),
  text: z.string().exactOptional(),
  topic: z.string().exactOptional(),
})

export type Topic = z.infer<typeof TopicSchema>

export const TopicSentimentSchema = z.object({
  sentence: z.string().exactOptional(),
  sentiment: SentimentSchema.exactOptional(),
  topic: TopicSchema.exactOptional(),
})

export type TopicSentiment = z.infer<typeof TopicSentimentSchema>

export const TopicSentimentOutputSchema = z.object({
  id: z.string().exactOptional(),
  language: z.string().exactOptional(),
  sentiments: z.array(SentimentSchema).exactOptional(),
  text: z.string().exactOptional(),
  topicSentiments: z.array(TopicSentimentSchema).exactOptional(),
  topics: z.array(TopicSchema).exactOptional(),
})

export type TopicSentimentOutput = z.infer<typeof TopicSentimentOutputSchema>

export const TopicSentimentResponseSchema = z.array(TopicSentimentOutputSchema)

export type TopicSentimentResponse = z.infer<typeof TopicSentimentResponseSchema>

export const ValidationErrorSchema = z.object({
  loc: z.array(z.string()),
  msg: z.string(),
  type: z.string(),
})

export type ValidationError = z.infer<typeof ValidationErrorSchema>

export const ValidationErrorsSchema = z.object({
  detail: z.array(ValidationErrorSchema).exactOptional(),
})

export type ValidationErrors = z.infer<typeof ValidationErrorsSchema>

export const ApiKeyHeaderSecurityScheme = { in: 'header', name: 'x-api-key', type: 'apiKey' }

export const postCommunicationHandler = defineHandler({
  query: z.object({ all: z.stringbool().default(false).exactOptional() }),
  json: PostRequestSchema,
  response: PredictionResultsSchema,
})

export const postEkmanEmotionHandler = defineHandler({
  query: z.object({ all: z.stringbool().default(false).exactOptional() }),
  json: PostRequestSchema,
  response: PredictionResultsSchema,
})

export const postEmotionHandler = defineHandler({
  query: z.object({ all: z.stringbool().default(false).exactOptional() }),
  json: PostRequestSchema,
  response: PredictionResultsSchema,
})

export const postLanguageDetectionHandler = defineHandler({
  json: LanguageDetectionRequestSchema,
  response: LanguageDetectionResponseSchema,
})

export const postPersonalityHandler = defineHandler({
  query: z.object({ all: z.stringbool().default(false).exactOptional() }),
  json: PostRequestSchema,
  response: PredictionResultsSchema,
})

export const postSentimentHandler = defineHandler({
  query: z.object({ all: z.stringbool().default(false).exactOptional() }),
  json: PostRequestSchema,
  response: PredictionResultsSchema,
})

export const postTopicSentimentHandler = defineHandler({
  query: z.object({ domain: z.enum(['Ecom', 'Employee', 'Hotel', 'Restaurant']).exactOptional() }),
  json: PostRequestSchema,
  response: TopicSentimentResponseSchema,
})
