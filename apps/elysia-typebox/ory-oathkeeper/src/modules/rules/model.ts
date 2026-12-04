import { t, type UnwrapSchema } from 'elysia'
import { RuleSchema } from '../../components/schemas'

export const RulesModel = {
  listRulesQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  listRulesResponse200: t.Array(RuleSchema),
  getRuleParams: t.Object({ id: t.String() }),
} as const

export type RulesModel = { [k in keyof typeof RulesModel]: UnwrapSchema<(typeof RulesModel)[k]> }
