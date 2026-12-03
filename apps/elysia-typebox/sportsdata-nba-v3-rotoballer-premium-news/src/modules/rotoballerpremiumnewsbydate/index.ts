import { Elysia } from 'elysia'
import { NewsSchema } from '../../components/schemas'
import { RotoballerpremiumnewsbydateModel } from './model'

export const rotoballerpremiumnewsbydate = new Elysia()
  .model({ News: NewsSchema })
  .get('/:format/RotoBallerPremiumNewsByDate/:date', ({ params }) => { throw new Error('Not implemented') }, {
    params: RotoballerpremiumnewsbydateModel.PremiumNewsByDateParams,
    response: { 200: RotoballerpremiumnewsbydateModel.PremiumNewsByDateResponse200 },
    detail: { tags: [], summary: 'Premium News by Date', operationId: 'PremiumNewsByDate' },
  })
