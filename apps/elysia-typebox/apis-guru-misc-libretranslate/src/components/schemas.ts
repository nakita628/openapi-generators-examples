import { t } from 'elysia'

export const DetectionsSchema = t.Array(
  t.Object({
    confidence: t.Optional(
      t.Number({
        format: 'float',
        minimum: 0,
        maximum: 1,
        example: 0.6,
        description: 'Confidence value',
      }),
    ),
    language: t.Optional(t.String({ example: 'en', description: 'Language code' })),
  }),
)

export const ErrorResponseSchema = t.Object({
  error: t.Optional(t.String({ description: 'Error message' })),
})

export const ErrorSlowDownSchema = t.Object({
  error: t.Optional(t.String({ description: 'Reason for slow down' })),
})

export const FrontendSettingsSchema = t.Object({
  apiKeys: t.Optional(t.Boolean({ description: 'Whether the API key database is enabled.' })),
  charLimit: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Character input limit for this language (-1 indicates no limit)',
    }),
  ),
  frontendTimeout: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Frontend translation timeout' }),
  ),
  keyRequired: t.Optional(t.Boolean({ description: 'Whether an API key is required.' })),
  language: t.Optional(
    t.Object({
      source: t.Optional(
        t.Object({
          code: t.Optional(t.String({ description: 'Language code' })),
          name: t.Optional(t.String({ description: 'Human-readable language name (in English)' })),
        }),
      ),
      target: t.Optional(
        t.Object({
          code: t.Optional(t.String({ description: 'Language code' })),
          name: t.Optional(t.String({ description: 'Human-readable language name (in English)' })),
        }),
      ),
    }),
  ),
  suggestions: t.Optional(t.Boolean({ description: 'Whether submitting suggestions is enabled.' })),
  supportedFilesFormat: t.Optional(t.Array(t.String(), { description: 'Supported files format' })),
})

export const LanguagesSchema = t.Array(
  t.Object({
    code: t.Optional(t.String({ description: 'Language code' })),
    name: t.Optional(t.String({ description: 'Human-readable language name (in English)' })),
    targets: t.Optional(t.Array(t.String(), { description: 'Supported target language codes' })),
  }),
)

export const SuggestResponseSchema = t.Object({
  success: t.Optional(t.Boolean({ description: 'Whether submission was successful' })),
})

export const TranslateSchema = t.Object({
  translatedText: t.Optional(
    t.Union([t.String(), t.Array(t.Unknown())], { description: 'Translated text(s)' }),
  ),
})

export const TranslateFileSchema = t.Object({
  translatedFileUrl: t.Optional(t.String({ description: 'Translated file url' })),
})
