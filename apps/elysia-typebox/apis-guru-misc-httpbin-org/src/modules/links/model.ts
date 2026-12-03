import { t, type UnwrapSchema } from 'elysia'

export const LinksModel = {
  getLinksByNByOffsetParams: t.Object({
    n: t.Integer({ maximum: 9007199254740991 }),
    offset: t.Integer({ maximum: 9007199254740991 }),
  }),
} as const

export type LinksModel = { [k in keyof typeof LinksModel]: UnwrapSchema<(typeof LinksModel)[k]> }
