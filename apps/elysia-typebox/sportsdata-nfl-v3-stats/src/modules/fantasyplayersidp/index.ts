import { Elysia } from 'elysia'
import { FantasyPlayerSchema } from '../../components/schemas'
import { FantasyplayersidpModel } from './model'

export const fantasyplayersidp = new Elysia()
  .model({ FantasyPlayer: FantasyPlayerSchema })
  .get('/:format/FantasyPlayersIDP', ({ params }) => { throw new Error('Not implemented') }, {
    params: FantasyplayersidpModel.IdpFantasyPlayersWithAdpParams,
    response: { 200: FantasyplayersidpModel.IdpFantasyPlayersWithAdpResponse200 },
    detail: {
      tags: [],
      summary: 'IDP Fantasy Players with ADP',
      description:
        'This method returns the top 300+ IDP Fantasy Players for the current or upcoming season, ordered by AverageDraftPositionIDP.',
      operationId: 'IdpFantasyPlayersWithAdp',
    },
  })
