import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const DetectionsSchema = Type.Array(
  Type.Object({
    confidence: Type.Optional(
      Type.Number({ minimum: 0, maximum: 1, description: 'Confidence value', examples: [0.6] }),
    ),
    language: Type.Optional(Type.String({ description: 'Language code', examples: ['en'] })),
  }),
  { ref: 'detections' },
)

export type Detections = Static<typeof DetectionsSchema>

export const ErrorResponseSchema = Type.Object(
  { error: Type.Optional(Type.String({ description: 'Error message' })) },
  { ref: 'error-response' },
)

export type ErrorResponse = Static<typeof ErrorResponseSchema>

export const ErrorSlowDownSchema = Type.Object(
  { error: Type.Optional(Type.String({ description: 'Reason for slow down' })) },
  { ref: 'error-slow-down' },
)

export type ErrorSlowDown = Static<typeof ErrorSlowDownSchema>

export const FrontendSettingsSchema = Type.Object(
  {
    apiKeys: Type.Optional(
      Type.Boolean({ description: 'Whether the API key database is enabled.' }),
    ),
    charLimit: Type.Optional(
      Type.Integer({
        description: 'Character input limit for this language (-1 indicates no limit)',
      }),
    ),
    frontendTimeout: Type.Optional(Type.Integer({ description: 'Frontend translation timeout' })),
    keyRequired: Type.Optional(Type.Boolean({ description: 'Whether an API key is required.' })),
    language: Type.Optional(
      Type.Object({
        source: Type.Optional(
          Type.Object({
            code: Type.Optional(Type.String({ description: 'Language code' })),
            name: Type.Optional(
              Type.String({ description: 'Human-readable language name (in English)' }),
            ),
          }),
        ),
        target: Type.Optional(
          Type.Object({
            code: Type.Optional(Type.String({ description: 'Language code' })),
            name: Type.Optional(
              Type.String({ description: 'Human-readable language name (in English)' }),
            ),
          }),
        ),
      }),
    ),
    suggestions: Type.Optional(
      Type.Boolean({ description: 'Whether submitting suggestions is enabled.' }),
    ),
    supportedFilesFormat: Type.Optional(
      Type.Array(Type.String(), { description: 'Supported files format' }),
    ),
  },
  { ref: 'frontend-settings' },
)

export type FrontendSettings = Static<typeof FrontendSettingsSchema>

export const LanguagesSchema = Type.Array(
  Type.Object({
    code: Type.Optional(Type.String({ description: 'Language code' })),
    name: Type.Optional(Type.String({ description: 'Human-readable language name (in English)' })),
    targets: Type.Optional(
      Type.Array(Type.String(), { description: 'Supported target language codes' }),
    ),
  }),
  { ref: 'languages' },
)

export type Languages = Static<typeof LanguagesSchema>

export const SuggestResponseSchema = Type.Object(
  { success: Type.Optional(Type.Boolean({ description: 'Whether submission was successful' })) },
  { ref: 'suggest-response' },
)

export type SuggestResponse = Static<typeof SuggestResponseSchema>

export const TranslateSchema = Type.Object(
  {
    translatedText: Type.Optional(
      Type.Union([Type.String(), Type.Array(Type.Any())], { description: 'Translated text(s)' }),
    ),
  },
  { ref: 'translate' },
)

export type Translate = Static<typeof TranslateSchema>

export const TranslateFileSchema = Type.Object(
  { translatedFileUrl: Type.Optional(Type.String({ description: 'Translated file url' })) },
  { ref: 'translate-file' },
)

export type TranslateFile = Static<typeof TranslateFileSchema>

export const PostDetectRequestBody = {
  content: {
    'application/x-www-form-urlencoded': {
      schema: resolver(
        toStandardSchemaV1(Type.String({ examples: ['xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx'] })),
      ),
    },
  },
}
