import { t, type UnwrapSchema } from 'elysia'

export const BoxscoreModel = {
  BoxScoreParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    gameid: t.String(),
  }),
} as const

export type BoxscoreModel = {
  [k in keyof typeof BoxscoreModel]: UnwrapSchema<(typeof BoxscoreModel)[k]>
}
