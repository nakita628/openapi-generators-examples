import { t, type UnwrapSchema } from 'elysia'
import { PlayerInfoSchema } from '../../components/schemas'

export const AllstarsModel = {
  AllStarsParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
  }),
  AllStarsResponse200: t.Array(PlayerInfoSchema),
} as const

export type AllstarsModel = {
  [k in keyof typeof AllstarsModel]: UnwrapSchema<(typeof AllstarsModel)[k]>
}
