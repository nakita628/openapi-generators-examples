import { t, type UnwrapSchema } from 'elysia'

export const OfrepModel = {
  evaluateFlagParams: t.Object({ key: t.String() }),
  evaluateFlagsBulkQuery: t.Object({
    flagConfigEtag: t.Optional(t.String()),
    flagConfigLastModified: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Date()]),
    ),
  }),
  evaluateFlagsBulkHeaders: t.Object({ 'if-none-match': t.Optional(t.String()) }),
} as const

export type OfrepModel = { [k in keyof typeof OfrepModel]: UnwrapSchema<(typeof OfrepModel)[k]> }
