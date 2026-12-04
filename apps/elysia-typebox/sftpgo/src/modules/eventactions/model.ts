import { t, type UnwrapSchema } from 'elysia'
import { BaseEventActionSchema } from '../../components/schemas'

export const EventactionsModel = {
  get_event_actonsQuery: t.Object({
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    order: t.Optional(t.UnionEnum(['ASC', 'DESC'], { example: 'ASC', default: undefined })),
  }),
  get_event_actonsResponse200: t.Array(BaseEventActionSchema),
  add_event_actionQuery: t.Object({
    confidential_data: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  get_event_action_by_nameParams: t.Object({ name: t.String() }),
  get_event_action_by_nameQuery: t.Object({
    confidential_data: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  update_event_actionParams: t.Object({ name: t.String() }),
  delete_event_actionParams: t.Object({ name: t.String() }),
} as const

export type EventactionsModel = {
  [k in keyof typeof EventactionsModel]: UnwrapSchema<(typeof EventactionsModel)[k]>
}
