import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const DetectionsSchema = v.array(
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
)

export type Detections = v.InferOutput<typeof DetectionsSchema>

export const ErrorResponseSchema = v.partial(
  v.object({ error: v.pipe(v.string(), v.description('Error message')) }),
)

export type ErrorResponse = v.InferOutput<typeof ErrorResponseSchema>

export const ErrorSlowDownSchema = v.partial(
  v.object({ error: v.pipe(v.string(), v.description('Reason for slow down')) }),
)

export type ErrorSlowDown = v.InferOutput<typeof ErrorSlowDownSchema>

export const FrontendSettingsSchema = v.partial(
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
)

export type FrontendSettings = v.InferOutput<typeof FrontendSettingsSchema>

export const LanguagesSchema = v.array(
  v.partial(
    v.object({
      code: v.pipe(v.string(), v.description('Language code')),
      name: v.pipe(v.string(), v.description('Human-readable language name (in English)')),
      targets: v.pipe(v.array(v.string()), v.description('Supported target language codes')),
    }),
  ),
)

export type Languages = v.InferOutput<typeof LanguagesSchema>

export const SuggestResponseSchema = v.partial(
  v.object({ success: v.pipe(v.boolean(), v.description('Whether submission was successful')) }),
)

export type SuggestResponse = v.InferOutput<typeof SuggestResponseSchema>

export const TranslateSchema = v.partial(
  v.object({
    translatedText: v.pipe(
      v.union([v.string(), v.array(v.any())]),
      v.description('Translated text(s)'),
    ),
  }),
)

export type Translate = v.InferOutput<typeof TranslateSchema>

export const TranslateFileSchema = v.partial(
  v.object({ translatedFileUrl: v.pipe(v.string(), v.description('Translated file url')) }),
)

export type TranslateFile = v.InferOutput<typeof TranslateFileSchema>

export const PostDetectRequestBody = {
  content: {
    'application/x-www-form-urlencoded': {
      schema: v.pipe(
        v.string(),
        v.metadata({ examples: ['xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx'] }),
      ),
    },
  },
}

export const postDetectHandler = defineHandler({
  form: v.pipe(v.string(), v.metadata({ examples: ['xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx'] })),
})

export const getFrontendSettingsHandler = defineHandler({})

export const getLanguagesHandler = defineHandler({})

export const postSuggestHandler = defineHandler({
  form: v.pipe(v.string(), v.metadata({ examples: ['es'] })),
})

export const postTranslateHandler = defineHandler({
  form: v.pipe(v.string(), v.metadata({ examples: ['xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx'] })),
})

export const postTranslateFileHandler = defineHandler({
  form: v.pipe(v.string(), v.metadata({ examples: ['xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx'] })),
})
