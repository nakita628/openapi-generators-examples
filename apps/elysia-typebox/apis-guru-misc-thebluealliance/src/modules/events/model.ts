import { t, type UnwrapSchema } from 'elysia'
import { EventSchema, EventSimpleSchema } from '../../components/schemas'

export const EventsModel = {
  getEventsByYearParams: t.Object({ year: t.Integer({ maximum: 9007199254740991 }) }),
  getEventsByYearHeaders: t.Object({ 'if-none-match': t.Optional(t.String()) }),
  getEventsByYearResponse200: t.Array(EventSchema),
  getEventsByYearKeysParams: t.Object({ year: t.Integer({ maximum: 9007199254740991 }) }),
  getEventsByYearKeysHeaders: t.Object({ 'if-none-match': t.Optional(t.String()) }),
  getEventsByYearKeysResponse200: t.Array(t.String(), { description: 'Array of Event Keys' }),
  getEventsByYearSimpleParams: t.Object({ year: t.Integer({ maximum: 9007199254740991 }) }),
  getEventsByYearSimpleHeaders: t.Object({ 'if-none-match': t.Optional(t.String()) }),
  getEventsByYearSimpleResponse200: t.Array(EventSimpleSchema),
} as const

export type EventsModel = { [k in keyof typeof EventsModel]: UnwrapSchema<(typeof EventsModel)[k]> }
