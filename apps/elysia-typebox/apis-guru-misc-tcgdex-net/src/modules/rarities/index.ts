import { Elysia, t } from 'elysia'
import { CardResumeSchema, StringEndpointSchema } from '../../components/schemas'
import { RaritiesModel } from './model'

export const rarities = new Elysia()
  .model({ CardResume: CardResumeSchema, StringEndpoint: StringEndpointSchema })
  .get('/rarities', () => { throw new Error('Not implemented') }, {
    response: { 200: RaritiesModel.getRaritiesResponse200 },
    detail: { tags: ['filters'], operationId: 'getRarities' },
  })
  .get('/rarities/:rarity', ({ params }) => { throw new Error('Not implemented') }, {
    params: RaritiesModel.getRaritiesByRarityParams,
    response: { 200: 'StringEndpoint', 404: t.Void() },
    detail: { tags: ['filters'], operationId: 'getRaritiesByRarity' },
  })
