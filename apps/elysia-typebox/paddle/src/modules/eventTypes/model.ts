import { t, type UnwrapSchema } from 'elysia'
import { EventTypeSchema, MetaSchema } from '../../components/schemas'

export const EventTypesModel = {
  listEventTypesResponse200: t.Object({ data: t.Array(EventTypeSchema), meta: MetaSchema }),
} as const

export type EventTypesModel = {
  [k in keyof typeof EventTypesModel]: UnwrapSchema<(typeof EventTypesModel)[k]>
}
