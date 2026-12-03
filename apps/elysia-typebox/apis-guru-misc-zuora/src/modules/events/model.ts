import { t, type UnwrapSchema } from 'elysia'

export const EventsModel = {
  GET_EventTriggersQuery: t.Object({
    baseObject: t.Optional(t.String()),
    eventTypeName: t.Optional(t.String()),
    active: t.Optional(t.String()),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 10 })),
  }),
  GET_EventTriggersHeaders: t.Object({
    authorization: t.String(),
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  POST_EventTriggerHeaders: t.Object({
    authorization: t.String(),
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  GET_EventTriggerParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  GET_EventTriggerHeaders: t.Object({
    authorization: t.String(),
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  PUT_EventTriggerParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  PUT_EventTriggerHeaders: t.Object({
    authorization: t.String(),
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  DELETE_EventTriggerParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  DELETE_EventTriggerHeaders: t.Object({
    authorization: t.String(),
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
} as const

export type EventsModel = { [k in keyof typeof EventsModel]: UnwrapSchema<(typeof EventsModel)[k]> }
