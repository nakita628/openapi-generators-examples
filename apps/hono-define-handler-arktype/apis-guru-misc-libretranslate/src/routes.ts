import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const DetectionsSchema = type(
  type({
    'confidence?': type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .atLeast(0)
      .atMost(1)
      .describe('Confidence value'),
    'language?': type('string').describe('Language code'),
  }),
).array()

export type Detections = typeof DetectionsSchema.infer

export const ErrorResponseSchema = type({ 'error?': type('string').describe('Error message') })

export type ErrorResponse = typeof ErrorResponseSchema.infer

export const ErrorSlowDownSchema = type({
  'error?': type('string').describe('Reason for slow down'),
})

export type ErrorSlowDown = typeof ErrorSlowDownSchema.infer

export const FrontendSettingsSchema = type({
  'apiKeys?': type('boolean').describe('Whether the API key database is enabled.'),
  'charLimit?': type('number.integer').describe(
    'Character input limit for this language (-1 indicates no limit)',
  ),
  'frontendTimeout?': type('number.integer').describe('Frontend translation timeout'),
  'keyRequired?': type('boolean').describe('Whether an API key is required.'),
  'language?': type({
    'source?': type({
      'code?': type('string').describe('Language code'),
      'name?': type('string').describe('Human-readable language name (in English)'),
    }),
    'target?': type({
      'code?': type('string').describe('Language code'),
      'name?': type('string').describe('Human-readable language name (in English)'),
    }),
  }),
  'suggestions?': type('boolean').describe('Whether submitting suggestions is enabled.'),
  'supportedFilesFormat?': type('string[]').describe('Supported files format'),
})

export type FrontendSettings = typeof FrontendSettingsSchema.infer

export const LanguagesSchema = type(
  type({
    'code?': type('string').describe('Language code'),
    'name?': type('string').describe('Human-readable language name (in English)'),
    'targets?': type('string[]').describe('Supported target language codes'),
  }),
).array()

export type Languages = typeof LanguagesSchema.infer

export const SuggestResponseSchema = type({
  'success?': type('boolean').describe('Whether submission was successful'),
})

export type SuggestResponse = typeof SuggestResponseSchema.infer

export const TranslateSchema = type({
  'translatedText?': type('string | unknown[]').describe('Translated text(s)'),
})

export type Translate = typeof TranslateSchema.infer

export const TranslateFileSchema = type({
  'translatedFileUrl?': type('string').describe('Translated file url'),
})

export type TranslateFile = typeof TranslateFileSchema.infer

export const PostDetectRequestBody = {
  content: { 'application/x-www-form-urlencoded': { schema: type('string') } },
}

export const postDetectHandler = defineHandler({
  form: { '~standard': type('string')['~standard'] },
})

export const getFrontendSettingsHandler = defineHandler({})

export const getLanguagesHandler = defineHandler({})

export const postSuggestHandler = defineHandler({
  form: { '~standard': type('string')['~standard'] },
})

export const postTranslateHandler = defineHandler({
  form: { '~standard': type('string')['~standard'] },
})

export const postTranslateFileHandler = defineHandler({
  form: { '~standard': type('string')['~standard'] },
})
