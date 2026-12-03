import { t, type UnwrapSchema } from 'elysia'

export const CspsModel = {
  getCspsFindQuery: t.Object({ id: t.Optional(t.String()), slug: t.Optional(t.String()) }),
  getCspsByIdParams: t.Object({ id: t.String() }),
} as const

export type CspsModel = { [k in keyof typeof CspsModel]: UnwrapSchema<(typeof CspsModel)[k]> }
