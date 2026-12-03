import { t, type UnwrapSchema } from 'elysia'

export const ClicksModel = {
  GetClicksQuery: t.Object({
    continueFrom: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 1000 })),
  }),
} as const

export type ClicksModel = { [k in keyof typeof ClicksModel]: UnwrapSchema<(typeof ClicksModel)[k]> }
