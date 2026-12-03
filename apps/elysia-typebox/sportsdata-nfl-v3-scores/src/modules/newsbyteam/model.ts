import { t, type UnwrapSchema } from 'elysia'
import { NewsSchema } from '../../components/schemas'

export const NewsbyteamModel = {
  NewsByTeamParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    team: t.String(),
  }),
  NewsByTeamResponse200: t.Array(NewsSchema),
} as const

export type NewsbyteamModel = {
  [k in keyof typeof NewsbyteamModel]: UnwrapSchema<(typeof NewsbyteamModel)[k]>
}
