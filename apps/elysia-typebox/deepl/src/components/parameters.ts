import { t } from 'elysia'
import { SourceLanguageSchema, TargetLanguageSchema } from './schemas'

export const CustomReportingTagParamsSchema = t.String({ maxLength: 100 })

export const DocumentIDParamsSchema = t.String()

export const VoiceTranslateJobIdParamParamsSchema = t.String({
  format: 'uuid',
  example: 'a74d88fb-ed2a-4943-a664-a4512398b994',
})

export const VoiceTranslateJobIncludeParamParamsSchema = t.Array(t.Literal('signed_url'))

export const GlossaryIDParamsSchema = t.String()

export const SpokenTermsIDParamsSchema = t.String()

export const SourceLanguageParamsSchema = SourceLanguageSchema

export const TargetLanguageParamsSchema = TargetLanguageSchema
