import { Elysia, t } from 'elysia'
import { DraftPickSchema, DraftPositionSchema, DraftTeamSchema } from '../../components/schemas'
import { DraftModel } from './model'

export const draft = new Elysia()
  .model({
    DraftPick: DraftPickSchema,
    DraftPosition: DraftPositionSchema,
    DraftTeam: DraftTeamSchema,
  })
  .get('/draft/picks', ({ query }) => { throw new Error('Not implemented') }, {
    query: DraftModel.getDraftPicksQuery,
    response: { 200: DraftModel.getDraftPicksResponse200, 400: t.Void() },
    detail: {
      tags: ['draft'],
      summary: 'List of NFL Draft picks',
      description: 'List of NFL Draft picks',
      operationId: 'getDraftPicks',
    },
  })
  .get('/draft/positions', () => { throw new Error('Not implemented') }, {
    response: { 200: DraftModel.getNFLPositionsResponse200, 400: t.Void() },
    detail: {
      tags: ['draft'],
      summary: 'List of NFL positions',
      description: 'List of NFL positions',
      operationId: 'getNFLPositions',
    },
  })
  .get('/draft/teams', () => { throw new Error('Not implemented') }, {
    response: { 200: DraftModel.getNFLTeamsResponse200, 400: t.Void() },
    detail: {
      tags: ['draft'],
      summary: 'List of NFL teams',
      description: 'List of NFL teams',
      operationId: 'getNFLTeams',
    },
  })
