import { t, type UnwrapSchema } from 'elysia'
import { DfsSlateSchema } from '../../components/schemas'

export const UpcomingdfsslatesbycompetitionModel = {
  UpcomingDfsSlatesByCompetitionParams: t.Object({
    format: t.UnionEnum(['json', 'xml'], { default: undefined }),
    competitionId: t.String(),
  }),
  UpcomingDfsSlatesByCompetitionResponse200: t.Array(DfsSlateSchema),
} as const

export type UpcomingdfsslatesbycompetitionModel = {
  [k in keyof typeof UpcomingdfsslatesbycompetitionModel]: UnwrapSchema<
    (typeof UpcomingdfsslatesbycompetitionModel)[k]
  >
}
