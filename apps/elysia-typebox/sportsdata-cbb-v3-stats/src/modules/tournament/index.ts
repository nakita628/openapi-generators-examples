import { Elysia } from 'elysia'
import { GameSchema, PeriodSchema, StadiumSchema, TournamentSchema } from '../../components/schemas'
import { TournamentModel } from './model'

export const tournament = new Elysia()
  .model({
    Game: GameSchema,
    Period: PeriodSchema,
    Stadium: StadiumSchema,
    Tournament: TournamentSchema,
  })
  .get('/:format/Tournament/:season', ({ params }) => { throw new Error('Not implemented') }, {
    params: TournamentModel.TournamentHierarchyParams,
    response: { 200: 'Tournament' },
    detail: { tags: [], summary: 'Tournament Hierarchy', operationId: 'TournamentHierarchy' },
  })
