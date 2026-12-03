import { t, type UnwrapSchema } from 'elysia'

export const PipsModel = {
  listPipsQuery: t.Object({
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    page_size: t.Optional(t.Integer({ maximum: 300, default: 10 })),
    q: t.Optional(t.String()),
  }),
} as const

export type PipsModel = { [k in keyof typeof PipsModel]: UnwrapSchema<(typeof PipsModel)[k]> }
