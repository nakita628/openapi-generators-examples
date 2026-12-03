import { t, type UnwrapSchema } from 'elysia'

export const RulesModel = {
  rulesQuery: t.Object({
    type: t.Optional(t.String()),
    'rule_name[]': t.Optional(t.Array(t.String())),
    'rule_group[]': t.Optional(t.Array(t.String())),
    'file[]': t.Optional(t.Array(t.String())),
    'match[]': t.Optional(t.Array(t.String())),
    exclude_alerts: t.Optional(t.String()),
    group_limit: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    group_next_token: t.Optional(t.String()),
  }),
} as const

export type RulesModel = { [k in keyof typeof RulesModel]: UnwrapSchema<(typeof RulesModel)[k]> }
