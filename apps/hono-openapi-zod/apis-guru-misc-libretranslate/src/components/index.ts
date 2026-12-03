import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const DetectionsSchema = z
  .array(
    z.object({
      confidence: z
        .float32()
        .min(0)
        .max(1)
        .meta({ description: 'Confidence value', examples: [0.6] })
        .exactOptional(),
      language: z
        .string()
        .meta({ description: 'Language code', examples: ['en'] })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'detections' })

export type Detections = z.infer<typeof DetectionsSchema>

export const ErrorResponseSchema = z
  .object({ error: z.string().meta({ description: 'Error message' }).exactOptional() })
  .meta({ ref: 'error-response' })

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>

export const ErrorSlowDownSchema = z
  .object({ error: z.string().meta({ description: 'Reason for slow down' }).exactOptional() })
  .meta({ ref: 'error-slow-down' })

export type ErrorSlowDown = z.infer<typeof ErrorSlowDownSchema>

export const FrontendSettingsSchema = z
  .object({
    apiKeys: z
      .boolean()
      .meta({ description: 'Whether the API key database is enabled.' })
      .exactOptional(),
    charLimit: z
      .int()
      .meta({ description: 'Character input limit for this language (-1 indicates no limit)' })
      .exactOptional(),
    frontendTimeout: z.int().meta({ description: 'Frontend translation timeout' }).exactOptional(),
    keyRequired: z
      .boolean()
      .meta({ description: 'Whether an API key is required.' })
      .exactOptional(),
    language: z
      .object({
        source: z
          .object({
            code: z.string().meta({ description: 'Language code' }).exactOptional(),
            name: z
              .string()
              .meta({ description: 'Human-readable language name (in English)' })
              .exactOptional(),
          })
          .exactOptional(),
        target: z
          .object({
            code: z.string().meta({ description: 'Language code' }).exactOptional(),
            name: z
              .string()
              .meta({ description: 'Human-readable language name (in English)' })
              .exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    suggestions: z
      .boolean()
      .meta({ description: 'Whether submitting suggestions is enabled.' })
      .exactOptional(),
    supportedFilesFormat: z
      .array(z.string())
      .meta({ description: 'Supported files format' })
      .exactOptional(),
  })
  .meta({ ref: 'frontend-settings' })

export type FrontendSettings = z.infer<typeof FrontendSettingsSchema>

export const LanguagesSchema = z
  .array(
    z.object({
      code: z.string().meta({ description: 'Language code' }).exactOptional(),
      name: z
        .string()
        .meta({ description: 'Human-readable language name (in English)' })
        .exactOptional(),
      targets: z
        .array(z.string())
        .meta({ description: 'Supported target language codes' })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'languages' })

export type Languages = z.infer<typeof LanguagesSchema>

export const SuggestResponseSchema = z
  .object({
    success: z.boolean().meta({ description: 'Whether submission was successful' }).exactOptional(),
  })
  .meta({ ref: 'suggest-response' })

export type SuggestResponse = z.infer<typeof SuggestResponseSchema>

export const TranslateSchema = z
  .object({
    translatedText: z
      .xor([z.string(), z.array(z.any())])
      .meta({ description: 'Translated text(s)' })
      .exactOptional(),
  })
  .meta({ ref: 'translate' })

export type Translate = z.infer<typeof TranslateSchema>

export const TranslateFileSchema = z
  .object({
    translatedFileUrl: z.string().meta({ description: 'Translated file url' }).exactOptional(),
  })
  .meta({ ref: 'translate-file' })

export type TranslateFile = z.infer<typeof TranslateFileSchema>

export const PostDetectRequestBody = {
  content: {
    'application/x-www-form-urlencoded': {
      schema: resolver(z.string().meta({ examples: ['xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx'] })),
    },
  },
}
