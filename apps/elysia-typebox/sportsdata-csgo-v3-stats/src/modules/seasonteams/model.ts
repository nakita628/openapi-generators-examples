import { t, type UnwrapSchema } from 'elysia'
import { SeasonTeamSchema } from '../../components/schemas'

export const SeasonteamsModel = {
  SeasonTeamsParams: t.Object({
    format: t.UnionEnum(['xml', 'json'], { default: 'xml' }),
    seasonid: t.String(),
  }),
  SeasonTeamsResponse200: t.Array(SeasonTeamSchema),
} as const

export type SeasonteamsModel = {
  [k in keyof typeof SeasonteamsModel]: UnwrapSchema<(typeof SeasonteamsModel)[k]>
}
