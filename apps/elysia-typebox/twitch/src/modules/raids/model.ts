import { t, type UnwrapSchema } from 'elysia'

export const RaidsModel = {
  startARaidQuery: t.Object({
    from_broadcaster_id: t.Optional(t.String()),
    to_broadcaster_id: t.Optional(t.String()),
  }),
  cancelARaidQuery: t.Object({ broadcaster_id: t.String() }),
} as const

export type RaidsModel = { [k in keyof typeof RaidsModel]: UnwrapSchema<(typeof RaidsModel)[k]> }
