import { t, type UnwrapSchema } from 'elysia'
import { EventRuleSchema } from '../../components/schemas'

export const EventrulesModel = {
  get_event_rulesQuery: t.Object({
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    order: t.Optional(t.UnionEnum(['ASC', 'DESC'], { example: 'ASC', default: undefined })),
  }),
  get_event_rulesResponse200: t.Array(EventRuleSchema),
  add_event_ruleQuery: t.Object({
    confidential_data: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  get_event_rile_by_nameParams: t.Object({ name: t.String() }),
  get_event_rile_by_nameQuery: t.Object({
    confidential_data: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  update_event_ruleParams: t.Object({ name: t.String() }),
  delete_event_ruleParams: t.Object({ name: t.String() }),
  run_event_ruleParams: t.Object({ name: t.String() }),
} as const

export type EventrulesModel = {
  [k in keyof typeof EventrulesModel]: UnwrapSchema<(typeof EventrulesModel)[k]>
}
