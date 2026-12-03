import { t, type UnwrapSchema } from 'elysia'
import {
  EventSchema,
  PaginationCountSchema,
  PaginationLengthSchema,
  PaginationPageSchema,
  PaginationPageTotalSchema,
} from '../../components/schemas'

export const EventsModel = {
  getEventsResponse200: t.Object({
    count: t.Optional(PaginationCountSchema),
    length: t.Optional(PaginationLengthSchema),
    page: t.Optional(PaginationPageSchema),
    page_total: t.Optional(PaginationPageTotalSchema),
    results: t.Optional(t.Array(EventSchema, { description: 'Event objects' })),
  }),
  getEventsResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  getEventsResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  getEventsByIdParams: t.Object({
    id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  getEventsByIdResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  getEventsByIdResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  getEventsByIdResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
} as const

export type EventsModel = { [k in keyof typeof EventsModel]: UnwrapSchema<(typeof EventsModel)[k]> }
