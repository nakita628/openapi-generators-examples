import { t, type UnwrapSchema } from 'elysia'

export const EventsModel = {
  getEventsEventOccurrences202609EventsEventOccurrences202603Query: t.Object({
    after: t.Optional(t.String({ example: null })),
    before: t.Optional(t.String({ example: null })),
    eventType: t.Optional(t.String({ example: null })),
    id: t.Optional(t.Array(t.String({ example: null }), { example: null })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
    objectId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: null })),
    'objectProperty.{propname}': t.Optional(t.ObjectString({}, { example: null })),
    objectType: t.Optional(t.String({ example: null })),
    occurredAfter: t.Optional(t.Date({ example: null })),
    occurredBefore: t.Optional(t.Date({ example: null })),
    properties: t.Optional(t.Array(t.String({ example: null }), { example: null })),
    'property.{propname}': t.Optional(t.ObjectString({}, { example: null })),
    sort: t.Optional(t.Array(t.String({ example: null }), { example: null })),
  }),
} as const

export type EventsModel = { [k in keyof typeof EventsModel]: UnwrapSchema<(typeof EventsModel)[k]> }
