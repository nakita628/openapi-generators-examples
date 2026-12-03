import { t, type UnwrapSchema } from 'elysia'

export const SmsModel = {
  messagesAllQuery: t.Object({
    raw: t.Optional(t.Boolean({ default: false })),
    cursor: t.Optional(t.Union([t.String(), t.Null()])),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 200, default: 20 })),
    fields: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  messagesAllHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.Optional(t.String()),
  }),
  messagesAddQuery: t.Object({ raw: t.Optional(t.Boolean({ default: false })) }),
  messagesAddHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.Optional(t.String()),
  }),
  messagesOneParams: t.Object({ id: t.String() }),
  messagesOneQuery: t.Object({
    raw: t.Optional(t.Boolean({ default: false })),
    fields: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  messagesOneHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.Optional(t.String()),
  }),
  messagesDeleteParams: t.Object({ id: t.String() }),
  messagesDeleteQuery: t.Object({ raw: t.Optional(t.Boolean({ default: false })) }),
  messagesDeleteHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.Optional(t.String()),
  }),
  messagesUpdateParams: t.Object({ id: t.String() }),
  messagesUpdateQuery: t.Object({ raw: t.Optional(t.Boolean({ default: false })) }),
  messagesUpdateHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.Optional(t.String()),
  }),
} as const

export type SmsModel = { [k in keyof typeof SmsModel]: UnwrapSchema<(typeof SmsModel)[k]> }
