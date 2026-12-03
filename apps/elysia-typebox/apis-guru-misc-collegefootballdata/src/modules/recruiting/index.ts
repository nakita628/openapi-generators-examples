import { Elysia, t } from 'elysia'
import {
  PositionGroupRecruitingRatingSchema,
  RecruitSchema,
  TeamRecruitingRankSchema,
} from '../../components/schemas'
import { RecruitingModel } from './model'

export const recruiting = new Elysia()
  .model({
    PositionGroupRecruitingRating: PositionGroupRecruitingRatingSchema,
    Recruit: RecruitSchema,
    TeamRecruitingRank: TeamRecruitingRankSchema,
  })
  .get('/recruiting/groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: RecruitingModel.getRecruitingGroupsQuery,
    response: { 200: RecruitingModel.getRecruitingGroupsResponse200, 400: t.Void() },
    detail: {
      tags: ['recruiting'],
      summary: 'Recruit position group ratings',
      description: 'Gets a list of aggregated statistics by team and position grouping',
      operationId: 'getRecruitingGroups',
    },
  })
  .get('/recruiting/players', ({ query }) => { throw new Error('Not implemented') }, {
    query: RecruitingModel.getRecruitingPlayersQuery,
    response: { 200: RecruitingModel.getRecruitingPlayersResponse200, 400: t.Void() },
    detail: {
      tags: ['recruiting'],
      summary: 'Player recruiting ratings and rankings',
      description:
        'Get player recruiting rankings and data. Requires either a year or team to be specified.',
      operationId: 'getRecruitingPlayers',
    },
  })
  .get('/recruiting/teams', ({ query }) => { throw new Error('Not implemented') }, {
    query: RecruitingModel.getRecruitingTeamsQuery,
    response: { 200: RecruitingModel.getRecruitingTeamsResponse200, 400: t.Void() },
    detail: {
      tags: ['recruiting'],
      summary: 'Team recruiting rankings and ratings',
      description: 'Team recruiting rankings',
      operationId: 'getRecruitingTeams',
    },
  })
