import { t, type UnwrapSchema } from 'elysia'

export const CancelbabelModel = {
  ergoPayCreateBabelBox_1Params: t.Object({ boxId: t.String() }),
} as const

export type CancelbabelModel = {
  [k in keyof typeof CancelbabelModel]: UnwrapSchema<(typeof CancelbabelModel)[k]>
}
