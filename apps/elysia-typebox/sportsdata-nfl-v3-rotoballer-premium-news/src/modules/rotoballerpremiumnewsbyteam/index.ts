import { Elysia } from 'elysia'
import { NewsSchema } from '../../components/schemas'
import { RotoballerpremiumnewsbyteamModel } from './model'

export const rotoballerpremiumnewsbyteam = new Elysia()
  .model({ News: NewsSchema })
  .get('/:format/RotoBallerPremiumNewsByTeam/:team', ({ params }) => { throw new Error('Not implemented') }, {
    params: RotoballerpremiumnewsbyteamModel.PremiumNewsByTeamParams,
    response: { 200: RotoballerpremiumnewsbyteamModel.PremiumNewsByTeamResponse200 },
    detail: { tags: [], summary: 'Premium News by Team', operationId: 'PremiumNewsByTeam' },
  })
