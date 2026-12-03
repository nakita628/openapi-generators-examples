import { t, type UnwrapSchema } from 'elysia'

export const HpModel = {
  getHpResponse200: t.Array(t.String()),
  getHpByHpParams: t.Object({ hp: t.String() }),
} as const

export type HpModel = { [k in keyof typeof HpModel]: UnwrapSchema<(typeof HpModel)[k]> }
