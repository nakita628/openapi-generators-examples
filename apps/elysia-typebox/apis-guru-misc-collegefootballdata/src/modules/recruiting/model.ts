import { t, type UnwrapSchema } from 'elysia'
import {
  PositionGroupRecruitingRatingSchema,
  RecruitSchema,
  TeamRecruitingRankSchema,
} from '../../components/schemas'

export const RecruitingModel = {
  getRecruitingGroupsQuery: t.Object({
    startYear: t.Optional(t.Integer({ minimum: 2000, maximum: 9007199254740991 })),
    endYear: t.Optional(t.Integer({ minimum: 2000, maximum: 9007199254740991 })),
    team: t.Optional(t.String()),
    conference: t.Optional(t.String()),
  }),
  getRecruitingGroupsResponse200: t.Array(PositionGroupRecruitingRatingSchema),
  getRecruitingPlayersQuery: t.Object({
    year: t.Optional(t.Integer({ minimum: 2000, maximum: 9007199254740991 })),
    classification: t.Optional(t.String({ default: 'HighSchool' })),
    position: t.Optional(t.String()),
    state: t.Optional(t.String()),
    team: t.Optional(t.String()),
  }),
  getRecruitingPlayersResponse200: t.Array(RecruitSchema),
  getRecruitingTeamsQuery: t.Object({
    year: t.Optional(t.Integer({ minimum: 2000, maximum: 9007199254740991 })),
    team: t.Optional(t.String()),
  }),
  getRecruitingTeamsResponse200: t.Array(TeamRecruitingRankSchema),
} as const

export type RecruitingModel = {
  [k in keyof typeof RecruitingModel]: UnwrapSchema<(typeof RecruitingModel)[k]>
}
