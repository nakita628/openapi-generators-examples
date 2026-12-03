import { t } from 'elysia'

export const CallbackParamsSchema = t.String()

export const CnamParamsSchema = t.Boolean({ default: false })

export const CountryParamsSchema = t.String({ pattern: '[A-Z]{2}' })

export const FormatParamsSchema = t.UnionEnum(['json', 'xml'], { default: undefined })

export const IpParamsSchema = t.String()

export const NumberParamsSchema = t.String({ pattern: '^[0-9-+\\(\\)\\s]*$' })

export const RealTimeDataParamsSchema = t.Boolean()
