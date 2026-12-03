import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const DetectionsSchema = v.pipe(
  v.array(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.pipe(
            v.number(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.minValue(0),
            v.maxValue(1),
          ),
          v.description('Confidence value'),
          v.metadata({ examples: [0.6] }),
        ),
        language: v.pipe(
          v.string(),
          v.description('Language code'),
          v.metadata({ examples: ['en'] }),
        ),
      }),
    ),
  ),
  v.metadata({ ref: 'detections' }),
)

export type Detections = v.InferOutput<typeof DetectionsSchema>

export const ErrorResponseSchema = v.pipe(
  v.partial(v.object({ error: v.pipe(v.string(), v.description('Error message')) })),
  v.metadata({ ref: 'error-response' }),
)

export type ErrorResponse = v.InferOutput<typeof ErrorResponseSchema>

export const ErrorSlowDownSchema = v.pipe(
  v.partial(v.object({ error: v.pipe(v.string(), v.description('Reason for slow down')) })),
  v.metadata({ ref: 'error-slow-down' }),
)

export type ErrorSlowDown = v.InferOutput<typeof ErrorSlowDownSchema>

export const FrontendSettingsSchema = v.pipe(
  v.partial(
    v.object({
      apiKeys: v.pipe(v.boolean(), v.description('Whether the API key database is enabled.')),
      charLimit: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Character input limit for this language (-1 indicates no limit)'),
      ),
      frontendTimeout: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Frontend translation timeout'),
      ),
      keyRequired: v.pipe(v.boolean(), v.description('Whether an API key is required.')),
      language: v.partial(
        v.object({
          source: v.partial(
            v.object({
              code: v.pipe(v.string(), v.description('Language code')),
              name: v.pipe(v.string(), v.description('Human-readable language name (in English)')),
            }),
          ),
          target: v.partial(
            v.object({
              code: v.pipe(v.string(), v.description('Language code')),
              name: v.pipe(v.string(), v.description('Human-readable language name (in English)')),
            }),
          ),
        }),
      ),
      suggestions: v.pipe(v.boolean(), v.description('Whether submitting suggestions is enabled.')),
      supportedFilesFormat: v.pipe(v.array(v.string()), v.description('Supported files format')),
    }),
  ),
  v.metadata({ ref: 'frontend-settings' }),
)

export type FrontendSettings = v.InferOutput<typeof FrontendSettingsSchema>

export const LanguagesSchema = v.pipe(
  v.array(
    v.partial(
      v.object({
        code: v.pipe(v.string(), v.description('Language code')),
        name: v.pipe(v.string(), v.description('Human-readable language name (in English)')),
        targets: v.pipe(v.array(v.string()), v.description('Supported target language codes')),
      }),
    ),
  ),
  v.metadata({ ref: 'languages' }),
)

export type Languages = v.InferOutput<typeof LanguagesSchema>

export const SuggestResponseSchema = v.pipe(
  v.partial(
    v.object({ success: v.pipe(v.boolean(), v.description('Whether submission was successful')) }),
  ),
  v.metadata({ ref: 'suggest-response' }),
)

export type SuggestResponse = v.InferOutput<typeof SuggestResponseSchema>

export const TranslateSchema = v.pipe(
  v.partial(
    v.object({
      translatedText: v.pipe(
        v.union([v.string(), v.array(v.any())]),
        v.description('Translated text(s)'),
      ),
    }),
  ),
  v.metadata({ ref: 'translate' }),
)

export type Translate = v.InferOutput<typeof TranslateSchema>

export const TranslateFileSchema = v.pipe(
  v.partial(
    v.object({ translatedFileUrl: v.pipe(v.string(), v.description('Translated file url')) }),
  ),
  v.metadata({ ref: 'translate-file' }),
)

export type TranslateFile = v.InferOutput<typeof TranslateFileSchema>

export const PostDetectRequestBody = {
  content: {
    'application/x-www-form-urlencoded': {
      schema: resolver(
        v.pipe(v.string(), v.metadata({ examples: ['xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx'] })),
      ),
    },
  },
}
