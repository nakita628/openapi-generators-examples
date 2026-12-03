import { t, type UnwrapSchema } from 'elysia'

export const WantsModel = {
  putWantsByIdParams: t.Object({ id: t.String() }),
  deleteWantsByIdParams: t.Object({ id: t.String() }),
} as const

export type WantsModel = { [k in keyof typeof WantsModel]: UnwrapSchema<(typeof WantsModel)[k]> }
