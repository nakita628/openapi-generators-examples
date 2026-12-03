import { t } from 'elysia'

export const InlineScriptTagIdParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const RecurringApplicationChargeIdParamsSchema = t.String()

export const ScriptTagIdParamsSchema = t.Integer({ maximum: 9007199254740991 })
