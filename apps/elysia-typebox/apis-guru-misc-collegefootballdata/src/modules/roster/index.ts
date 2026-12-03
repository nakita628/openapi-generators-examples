import { Elysia, t } from 'elysia'
import { PlayerSchema } from '../../components/schemas'
import { RosterModel } from './model'

export const roster = new Elysia()
  .model({ Player: PlayerSchema })
  .get('/roster', ({ query }) => { throw new Error('Not implemented') }, {
    query: RosterModel.getRosterQuery,
    response: { 200: RosterModel.getRosterResponse200, 400: t.Void() },
    detail: {
      tags: ['teams'],
      summary: 'Team rosters',
      description: 'Roster data',
      operationId: 'getRoster',
    },
  })
