import { t, type UnwrapSchema } from 'elysia'
import { CallEventSchema, PaginationMetaSchema } from '../../components/schemas'

export const CallEventsModel = {
  listCallEventsQuery: t.Object({
    'filter[call_leg_id]': t.Optional(t.String({ format: 'uuid' })),
    'filter[call_session_id]': t.Optional(t.String({ format: 'uuid' })),
    'filter[status]': t.Optional(
      t.UnionEnum(['delivered', 'failed'], { example: 'delivered', default: undefined }),
    ),
    'filter[type]': t.Optional(
      t.UnionEnum(['command', 'webhook'], { example: 'webhook', default: undefined }),
    ),
    'filter[event_timestamp][gt]': t.Optional(t.String({ example: '2019-03-29T11:10:00Z' })),
    'filter[event_timestamp][gte]': t.Optional(t.String({ example: '2019-03-29T11:10:00Z' })),
    'filter[event_timestamp][lt]': t.Optional(t.String({ example: '2019-03-29T11:10:00Z' })),
    'filter[event_timestamp][lte]': t.Optional(t.String({ example: '2019-03-29T11:10:00Z' })),
    'filter[event_timestamp][eq]': t.Optional(t.String({ example: '2019-03-29T11:10:00Z' })),
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 20 })),
  }),
  listCallEventsResponse200: t.Object(
    { data: t.Optional(t.Array(CallEventSchema)), meta: t.Optional(PaginationMetaSchema) },
    { title: 'List Call Events Response' },
  ),
} as const

export type CallEventsModel = {
  [k in keyof typeof CallEventsModel]: UnwrapSchema<(typeof CallEventsModel)[k]>
}
