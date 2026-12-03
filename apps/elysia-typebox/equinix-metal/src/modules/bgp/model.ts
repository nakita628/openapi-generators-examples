import { t, type UnwrapSchema } from 'elysia'

export const BgpModel = {
  findBgpSessionByIdParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  findBgpSessionByIdQuery: t.Object({ include: t.Optional(t.Array(t.String())) }),
  updateBgpSessionParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  updateBgpSessionBody: t.Boolean(),
  deleteBgpSessionParams: t.Object({ id: t.String({ format: 'uuid' }) }),
} as const

export type BgpModel = { [k in keyof typeof BgpModel]: UnwrapSchema<(typeof BgpModel)[k]> }
