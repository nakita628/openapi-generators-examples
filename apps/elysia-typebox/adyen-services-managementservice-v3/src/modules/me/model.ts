import { t, type UnwrapSchema } from 'elysia'

export const MeModel = {
  getMeAllowedOriginsOriginIdParams: t.Object({ originId: t.String() }),
  deleteMeAllowedOriginsOriginIdParams: t.Object({ originId: t.String() }),
} as const

export type MeModel = { [k in keyof typeof MeModel]: UnwrapSchema<(typeof MeModel)[k]> }
