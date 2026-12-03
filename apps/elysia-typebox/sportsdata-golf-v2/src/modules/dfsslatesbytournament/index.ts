import { Elysia } from 'elysia'
import {
  DfsSlateSchema,
  DfsSlatePlayerSchema,
  DfsSlateTournamentSchema,
  RoundSchema,
  TournamentSchema,
} from '../../components/schemas'
import { DfsslatesbytournamentModel } from './model'

export const dfsslatesbytournament = new Elysia()
  .model({
    DfsSlate: DfsSlateSchema,
    DfsSlatePlayer: DfsSlatePlayerSchema,
    DfsSlateTournament: DfsSlateTournamentSchema,
    Round: RoundSchema,
    Tournament: TournamentSchema,
  })
  .get('/:format/DfsSlatesByTournament/:tournamentid', ({ params }) => { throw new Error('Not implemented') }, {
    params: DfsslatesbytournamentModel.DfsSlatesParams,
    response: { 200: DfsslatesbytournamentModel.DfsSlatesResponse200 },
    detail: { tags: [], summary: 'DFS Slates', operationId: 'DfsSlates' },
  })
