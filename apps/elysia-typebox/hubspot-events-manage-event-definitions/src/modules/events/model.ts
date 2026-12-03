import { t, type UnwrapSchema } from 'elysia'

export const EventsModel = {
  getEvents202609EventDefinitionsQuery: t.Object({
    after: t.Optional(t.String({ example: null })),
    includeProperties: t.Optional(t.Boolean({ example: null })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
    searchString: t.Optional(t.String({ example: null })),
    sortOrder: t.Optional(t.String({ example: null })),
  }),
  getEvents202609EventDefinitionsEventNameParams: t.Object({
    eventName: t.String({ example: null }),
  }),
  deleteEvents202609EventDefinitionsEventNameParams: t.Object({
    eventName: t.String({ example: null }),
  }),
  patchEvents202609EventDefinitionsEventNameParams: t.Object({
    eventName: t.String({ example: null }),
  }),
  postEvents202609EventDefinitionsEventNamePropertyParams: t.Object({
    eventName: t.String({ example: null }),
  }),
  deleteEvents202609EventDefinitionsEventNamePropertyPropertyNameParams: t.Object({
    eventName: t.String({ example: null }),
    propertyName: t.String({ example: null }),
  }),
  patchEvents202609EventDefinitionsEventNamePropertyPropertyNameParams: t.Object({
    eventName: t.String({ example: null }),
    propertyName: t.String({ example: null }),
  }),
} as const

export type EventsModel = { [k in keyof typeof EventsModel]: UnwrapSchema<(typeof EventsModel)[k]> }
