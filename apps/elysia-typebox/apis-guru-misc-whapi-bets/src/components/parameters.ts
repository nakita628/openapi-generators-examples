import { t } from 'elysia'

export const ParamApiKeyParamsSchema = t.String({ pattern: '^[a-zA-Z0-9]{19,50}$' })

export const ParamApiSecretParamsSchema = t.String({ pattern: '^[a-zA-Z0-9]{19,50}$' })

export const ParamApiTicketParamsSchema = t.String({ pattern: '^[a-zA-Z][a-zA-Z0-9-]{39,100}$' })

export const ParamBetIdParamsSchema = t.String()

export const ParamExcludeParamsSchema = t.Array(t.String())

export const ParamExpandedParamsSchema = t.String()

export const ParamFieldsParamsSchema = t.Array(t.String())

export const ParamFromDateTimeParamsSchema = t.String({
  pattern: '^(\\\\d{4})-(\\\\d{2})-(\\\\d{2})T(\\\\d{2}):(\\\\d{2}):(\\\\d{2})$',
})

export const ParamIncludeParamsSchema = t.Array(t.String())

export const ParamPageParamsSchema = t.Number({ default: 1 })

export const ParamPageSizeParamsSchema = t.Number({ default: 100 })

export const ParamSortParamsSchema = t.String({ default: 'transDateTime,asc' })

export const ParamToDateTimeParamsSchema = t.String({
  pattern: '^(\\\\d{4})-(\\\\d{2})-(\\\\d{2})T(\\\\d{2}):(\\\\d{2}):(\\\\d{2})$',
})
