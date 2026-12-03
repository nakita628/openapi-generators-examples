import { Elysia, t } from 'elysia'
import { CardResumeSchema } from '../../components/schemas'
import { DexIdsModel } from './model'

export const dexIds = new Elysia()
  .model({ CardResume: CardResumeSchema })
  .get('/dex-ids', () => { throw new Error('Not implemented') }, {
    response: { 200: DexIdsModel.getDexIdsResponse200 },
    detail: { tags: ['filters'], operationId: 'getDexIds' },
  })
  .get('/dex-ids/:dexId', ({ params }) => { throw new Error('Not implemented') }, {
    params: DexIdsModel.getDexIdsByDexIdParams,
    response: { 200: DexIdsModel.getDexIdsByDexIdResponse200, 404: t.Void() },
    detail: { tags: ['filters'], operationId: 'getDexIdsByDexId' },
  })
