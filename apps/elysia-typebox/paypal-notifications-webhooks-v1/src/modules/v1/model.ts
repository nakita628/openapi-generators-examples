import { t, type UnwrapSchema } from 'elysia'

export const V1Model = {
  webhooksListQuery: t.Object({
    anchor_type: t.Optional(t.UnionEnum(['APPLICATION', 'ACCOUNT'], { default: 'APPLICATION' })),
  }),
  webhooksGetParams: t.Object({ webhook_id: t.String() }),
  webhooksDeleteParams: t.Object({ webhook_id: t.String() }),
  webhooksUpdateParams: t.Object({ webhook_id: t.String() }),
  eventTypesListParams: t.Object({ webhook_id: t.String() }),
  webhooksLookupGetParams: t.Object({ webhook_lookup_id: t.String() }),
  webhooksLookupDeleteParams: t.Object({ webhook_lookup_id: t.String() }),
  webhooksEventsListQuery: t.Object({
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
    start_time: t.Optional(t.String()),
    end_time: t.Optional(t.String()),
    transaction_id: t.Optional(t.String()),
    event_type: t.Optional(t.String()),
  }),
  webhooksEventsGetParams: t.Object({
    event_id: t.String({ pattern: '^[a-zA-Z0-9]+$', maxLength: 50 }),
  }),
  webhooksEventsResendParams: t.Object({
    event_id: t.String({ pattern: '^[a-zA-Z0-9]+$', maxLength: 50 }),
  }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
