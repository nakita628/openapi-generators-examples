import { t, type UnwrapSchema } from 'elysia'

export const ZebraModel = {
  zebraGETQuery: t.Object({
    format: t.String(),
    value: t.String(),
    showlabel: t.Optional(t.Boolean()),
    height: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    width: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
} as const

export type ZebraModel = { [k in keyof typeof ZebraModel]: UnwrapSchema<(typeof ZebraModel)[k]> }
