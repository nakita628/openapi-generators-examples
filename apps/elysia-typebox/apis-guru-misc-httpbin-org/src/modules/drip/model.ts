import { t, type UnwrapSchema } from 'elysia'

export const DripModel = {
  getDripQuery: t.Object({
    duration: t.Optional(t.Number({ default: 2 })),
    numbytes: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
    code: t.Optional(t.Integer({ maximum: 9007199254740991, default: 200 })),
    delay: t.Optional(t.Number({ default: 2 })),
  }),
} as const

export type DripModel = { [k in keyof typeof DripModel]: UnwrapSchema<(typeof DripModel)[k]> }
