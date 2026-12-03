import { t } from 'elysia'

export const CurrentPageParamsSchema = t.Integer({ maximum: 9007199254740991, default: 1 })

export const PageSizeParamsSchema = t.Integer({ maximum: 9007199254740991, default: 25 })
