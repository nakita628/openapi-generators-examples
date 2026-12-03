import { Elysia } from 'elysia'
import { NewsSchema } from '../../components/schemas'
import { RotoballerpremiumnewsModel } from './model'

export const rotoballerpremiumnews = new Elysia()
  .model({ News: NewsSchema })
  .get('/:format/RotoBallerPremiumNews', ({ params }) => { throw new Error('Not implemented') }, {
    params: RotoballerpremiumnewsModel.PremiumNewsParams,
    response: { 200: RotoballerpremiumnewsModel.PremiumNewsResponse200 },
    detail: { tags: [], summary: 'Premium News', operationId: 'PremiumNews' },
  })
