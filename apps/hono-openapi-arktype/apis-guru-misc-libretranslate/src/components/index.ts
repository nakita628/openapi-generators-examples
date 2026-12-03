import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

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
)
  .array()
  .configure({ ref: 'detections' })

export type Detections = typeof DetectionsSchema.infer

export const ErrorResponseSchema = type({
  'error?': type('string').describe('Error message'),
}).configure({ ref: 'error-response' })

export type ErrorResponse = typeof ErrorResponseSchema.infer

export const ErrorSlowDownSchema = type({
  'error?': type('string').describe('Reason for slow down'),
}).configure({ ref: 'error-slow-down' })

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
}).configure({ ref: 'frontend-settings' })

export type FrontendSettings = typeof FrontendSettingsSchema.infer

export const LanguagesSchema = type(
  type({
    'code?': type('string').describe('Language code'),
    'name?': type('string').describe('Human-readable language name (in English)'),
    'targets?': type('string[]').describe('Supported target language codes'),
  }),
)
  .array()
  .configure({ ref: 'languages' })

export type Languages = typeof LanguagesSchema.infer

export const SuggestResponseSchema = type({
  'success?': type('boolean').describe('Whether submission was successful'),
}).configure({ ref: 'suggest-response' })

export type SuggestResponse = typeof SuggestResponseSchema.infer

export const TranslateSchema = type({
  'translatedText?': type('string | unknown[]').describe('Translated text(s)'),
}).configure({ ref: 'translate' })

export type Translate = typeof TranslateSchema.infer

export const TranslateFileSchema = type({
  'translatedFileUrl?': type('string').describe('Translated file url'),
}).configure({ ref: 'translate-file' })

export type TranslateFile = typeof TranslateFileSchema.infer

export const PostDetectRequestBody = {
  content: { 'application/x-www-form-urlencoded': { schema: resolver(type('string')) } },
}
