import { t, type UnwrapSchema } from 'elysia'

export const EventlogsModel = {
  get_event_logsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 100 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    order_by: t.Optional(t.String()),
  }),
  get_event_logParams: t.Object({ event_log_id: t.Integer({ maximum: 9007199254740991 }) }),
} as const

export type EventlogsModel = {
  [k in keyof typeof EventlogsModel]: UnwrapSchema<(typeof EventlogsModel)[k]>
}
