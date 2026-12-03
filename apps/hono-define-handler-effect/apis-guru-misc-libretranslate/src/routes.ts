import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const DetectionsSchema = Schema.Array(
  Schema.Struct({
    confidence: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(1),
      ).annotate({ description: 'Confidence value', jsonSchemaExamples: [0.6] }),
    ),
    language: Schema.optionalKey(
      Schema.String.annotate({ description: 'Language code', jsonSchemaExamples: ['en'] }),
    ),
  }),
)

export type Detections = Schema.Schema.Type<typeof DetectionsSchema>

export const ErrorResponseSchema = Schema.Struct({
  error: Schema.optionalKey(Schema.String.annotate({ description: 'Error message' })),
})

export type ErrorResponse = Schema.Schema.Type<typeof ErrorResponseSchema>

export const ErrorSlowDownSchema = Schema.Struct({
  error: Schema.optionalKey(Schema.String.annotate({ description: 'Reason for slow down' })),
})

export type ErrorSlowDown = Schema.Schema.Type<typeof ErrorSlowDownSchema>

export const FrontendSettingsSchema = Schema.Struct({
  apiKeys: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the API key database is enabled.' }),
  ),
  charLimit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Character input limit for this language (-1 indicates no limit)',
    }),
  ),
  frontendTimeout: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Frontend translation timeout' }),
  ),
  keyRequired: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether an API key is required.' }),
  ),
  language: Schema.optionalKey(
    Schema.Struct({
      source: Schema.optionalKey(
        Schema.Struct({
          code: Schema.optionalKey(Schema.String.annotate({ description: 'Language code' })),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Human-readable language name (in English)' }),
          ),
        }),
      ),
      target: Schema.optionalKey(
        Schema.Struct({
          code: Schema.optionalKey(Schema.String.annotate({ description: 'Language code' })),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Human-readable language name (in English)' }),
          ),
        }),
      ),
    }),
  ),
  suggestions: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether submitting suggestions is enabled.' }),
  ),
  supportedFilesFormat: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Supported files format' }),
  ),
})

export type FrontendSettings = Schema.Schema.Type<typeof FrontendSettingsSchema>

export const LanguagesSchema = Schema.Array(
  Schema.Struct({
    code: Schema.optionalKey(Schema.String.annotate({ description: 'Language code' })),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'Human-readable language name (in English)' }),
    ),
    targets: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ description: 'Supported target language codes' }),
    ),
  }),
)

export type Languages = Schema.Schema.Type<typeof LanguagesSchema>

export const SuggestResponseSchema = Schema.Struct({
  success: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether submission was successful' }),
  ),
})

export type SuggestResponse = Schema.Schema.Type<typeof SuggestResponseSchema>

export const TranslateSchema = Schema.Struct({
  translatedText: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Array(Schema.Unknown)]).annotate({
      description: 'Translated text(s)',
    }),
  ),
})

export type Translate = Schema.Schema.Type<typeof TranslateSchema>

export const TranslateFileSchema = Schema.Struct({
  translatedFileUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'Translated file url' }),
  ),
})

export type TranslateFile = Schema.Schema.Type<typeof TranslateFileSchema>

export const PostDetectRequestBody = {
  content: {
    'application/x-www-form-urlencoded': {
      schema: Schema.String.annotate({
        jsonSchemaExamples: ['xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx'],
      }),
    },
  },
}

export const postDetectHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.String.annotate({ jsonSchemaExamples: ['xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx'] }),
  ),
})

export const getFrontendSettingsHandler = defineHandler({})

export const getLanguagesHandler = defineHandler({})

export const postSuggestHandler = defineHandler({
  form: Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['es'] })),
})

export const postTranslateHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.String.annotate({ jsonSchemaExamples: ['xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx'] }),
  ),
})

export const postTranslateFileHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.String.annotate({ jsonSchemaExamples: ['xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx'] }),
  ),
})
