import { t, type UnwrapSchema } from 'elysia'

export const Boxscorebyscoreidv3Model = {
  BoxScoreByScoreidVParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    scoreid: t.String(),
  }),
} as const

export type Boxscorebyscoreidv3Model = {
  [k in keyof typeof Boxscorebyscoreidv3Model]: UnwrapSchema<(typeof Boxscorebyscoreidv3Model)[k]>
}
