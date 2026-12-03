import { t, type UnwrapSchema } from 'elysia'

export const HypetrainModel = {
  getHypeTrainStatusQuery: t.Object({ broadcaster_id: t.String() }),
} as const

export type HypetrainModel = {
  [k in keyof typeof HypetrainModel]: UnwrapSchema<(typeof HypetrainModel)[k]>
}
