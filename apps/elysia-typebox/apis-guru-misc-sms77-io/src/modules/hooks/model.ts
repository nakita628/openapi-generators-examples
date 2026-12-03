import { t, type UnwrapSchema } from 'elysia'

export const HooksModel = {
  HooksGetQuery: t.Object({ action: t.Literal('read') }),
  HooksGetResponse200: t.Object({
    hooks: t.Optional(
      t.Array(
        t.Object({
          created: t.Optional(t.String()),
          event_type: t.Optional(t.String()),
          id: t.Optional(t.String()),
          request_method: t.Optional(t.String()),
          target_url: t.Optional(t.String()),
        }),
      ),
    ),
    success: t.Optional(t.Boolean()),
  }),
  HooksPOSTQuery: t.Object({
    action: t.UnionEnum(['subscribe', 'unsubscribe'], { default: undefined }),
    id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    target_url: t.Optional(t.String()),
    event_type: t.Optional(
      t.UnionEnum(['all', 'sms_mo', 'dlr', 'voice_status'], { default: undefined }),
    ),
    request_method: t.Optional(t.UnionEnum(['POST', 'JSON', 'GET'], { default: 'POST' })),
  }),
  HooksPOSTResponse200: t.Object({
    id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
} as const

export type HooksModel = { [k in keyof typeof HooksModel]: UnwrapSchema<(typeof HooksModel)[k]> }
