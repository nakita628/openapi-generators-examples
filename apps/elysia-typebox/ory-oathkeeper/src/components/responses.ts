import { t } from 'elysia'
import { RuleSchema } from './schemas'

export const EmptyResponseResponseSchema = t.Void()

export const RuleResponseSchema = RuleSchema

export const RulesResponseSchema = t.Array(RuleSchema)
