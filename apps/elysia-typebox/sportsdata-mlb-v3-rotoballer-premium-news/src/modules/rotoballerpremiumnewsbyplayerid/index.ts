import { Elysia } from 'elysia'
import { NewsSchema } from '../../components/schemas'
import { RotoballerpremiumnewsbyplayeridModel } from './model'

export const rotoballerpremiumnewsbyplayerid = new Elysia()
  .model({ News: NewsSchema })
  .get('/:format/RotoBallerPremiumNewsByPlayerID/:playerid', ({ params }) => { throw new Error('Not implemented') }, {
    params: RotoballerpremiumnewsbyplayeridModel.PremiumNewsByPlayerParams,
    response: { 200: RotoballerpremiumnewsbyplayeridModel.PremiumNewsByPlayerResponse200 },
    detail: { tags: [], summary: 'Premium News by Player', operationId: 'PremiumNewsByPlayer' },
  })
