import { t, type UnwrapSchema } from 'elysia'

export const _10Model = {
  AdultContentDetectionBody: t.Object({
    api_key: t.String({ description: 'Your API Key' }),
    text: t.Optional(
      t.String({
        description: 'The text that you want to analyze. It should not contain HTML tags.',
      }),
    ),
  }),
  CommercialDetectionBody: t.Object({
    api_key: t.String({ description: 'Your API Key' }),
    text: t.Optional(
      t.String({
        description: 'The text that you want to analyze. It should not contain HTML tags.',
      }),
    ),
  }),
  DocumentSimilarityBody: t.Object({
    api_key: t.String({ description: 'Your API Key' }),
    copy: t.Optional(
      t.String({ description: 'The second text. It should not contain HTML tags.' }),
    ),
    original: t.Optional(
      t.String({ description: 'The first text. It should not contain HTML tags.' }),
    ),
  }),
  EducationalDetectionBody: t.Object({
    api_key: t.String({ description: 'Your API Key' }),
    text: t.Optional(
      t.String({
        description: 'The text that you want to analyze. It should not contain HTML tags.',
      }),
    ),
  }),
  GenderDetectionBody: t.Object({
    api_key: t.String({ description: 'Your API Key' }),
    text: t.Optional(
      t.String({
        description: 'The text that you want to analyze. It should not contain HTML tags.',
      }),
    ),
  }),
  KeywordExtractionBody: t.Object({
    api_key: t.String({ description: 'Your API Key' }),
    n: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 5,
        description: 'The number of keyword combinations (n-grams) that you wish to extract.',
      }),
    ),
    text: t.Optional(
      t.String({
        description: 'The text that you want to analyze. It should not contain HTML tags.',
      }),
    ),
  }),
  LanguageDetectionBody: t.Object({
    api_key: t.String({ description: 'Your API Key' }),
    text: t.Optional(
      t.String({
        description: 'The text that you want to analyze. It should not contain HTML tags.',
      }),
    ),
  }),
  ReadabilityAssessmentBody: t.Object({
    api_key: t.String({ description: 'Your API Key' }),
    text: t.Optional(
      t.String({
        description: 'The text that you want to analyze. It should not contain HTML tags.',
      }),
    ),
  }),
  SentimentAnalysisBody: t.Object({
    api_key: t.String({ description: 'Your API Key' }),
    text: t.Optional(
      t.String({
        description: 'The text that you want to analyze. It should not contain HTML tags.',
      }),
    ),
  }),
  SpamDetectionBody: t.Object({
    api_key: t.String({ description: 'Your API Key' }),
    text: t.Optional(
      t.String({
        description: 'The text that you want to analyze. It should not contain HTML tags.',
      }),
    ),
  }),
  SubjectivityAnalysisBody: t.Object({
    api_key: t.String({ description: 'Your API Key' }),
    text: t.Optional(
      t.String({
        description: 'The text that you want to analyze. It should not contain HTML tags.',
      }),
    ),
  }),
  TextExtractionBody: t.Object({
    api_key: t.String({ description: 'Your API Key' }),
    text: t.Optional(t.String({ description: 'The HTML source of the webpage.' })),
  }),
  TopicClassificationBody: t.Object({
    api_key: t.String({ description: 'Your API Key' }),
    text: t.Optional(
      t.String({
        description: 'The text that you want to analyze. It should not contain HTML tags.',
      }),
    ),
  }),
  TwitterSentimentAnalysisBody: t.Object({
    api_key: t.String({ description: 'Your API Key' }),
    text: t.Optional(t.String({ description: 'The text of the tweet that we evaluate.' })),
  }),
} as const

export type _10Model = { [k in keyof typeof _10Model]: UnwrapSchema<(typeof _10Model)[k]> }
