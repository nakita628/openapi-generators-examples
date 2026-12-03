import { t, type UnwrapSchema } from 'elysia'
import { EventResponseSchema } from '../../components/schemas'

export const EventIdsModel = {
  event_ids_event_ids_getQuery: t.Object({ ids: t.String({ title: 'Ids' }) }),
  event_ids_event_ids_getResponse200: t.Array(EventResponseSchema, {
    title: 'Response Event Ids Event Ids Get',
  }),
} as const

export type EventIdsModel = {
  [k in keyof typeof EventIdsModel]: UnwrapSchema<(typeof EventIdsModel)[k]>
}
