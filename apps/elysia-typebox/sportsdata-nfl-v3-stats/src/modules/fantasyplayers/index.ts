import { Elysia } from 'elysia'
import { FantasyPlayerSchema } from '../../components/schemas'
import { FantasyplayersModel } from './model'

export const fantasyplayers = new Elysia()
  .model({ FantasyPlayer: FantasyPlayerSchema })
  .get('/:format/FantasyPlayers', ({ params }) => { throw new Error('Not implemented') }, {
    params: FantasyplayersModel.FantasyPlayersWithAdpParams,
    response: { 200: FantasyplayersModel.FantasyPlayersWithAdpResponse200 },
    detail: {
      tags: [],
      summary: 'Fantasy Players with ADP',
      description:
        'This method returns a comprehensive list of draftable fantasy football players, including QB, RB, WR, TE, K and DEF.  Players are sorted by ADP (AverageDraftPosition).',
      operationId: 'FantasyPlayersWithAdp',
    },
  })
