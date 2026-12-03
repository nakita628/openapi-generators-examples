import { Elysia, t } from 'elysia'
import {
  CardSchema,
  CardResumeSchema,
  SetSchema,
  SetResumeSchema,
  WeakResSchema,
} from '../../components/schemas'
import { SetsModel } from './model'

export const sets = new Elysia()
  .model({
    Card: CardSchema,
    CardResume: CardResumeSchema,
    Set: SetSchema,
    SetResume: SetResumeSchema,
    WeakRes: WeakResSchema,
  })
  .get('/sets', () => { throw new Error('Not implemented') }, {
    response: { 200: SetsModel.getSetsResponse200 },
    detail: { tags: ['filters'], operationId: 'getSets' },
  })
  .get('/sets/:set', ({ params }) => { throw new Error('Not implemented') }, {
    params: SetsModel.getSetsBySetParams,
    response: { 200: 'Set', 404: t.Void() },
    detail: { tags: ['filters'], operationId: 'getSetsBySet' },
  })
  .get('/sets/:set/:cardLocalId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SetsModel.getSetsBySetByCardLocalIdParams,
    response: { 200: 'Card', 404: t.Void() },
    detail: { tags: ['cards'], operationId: 'getSetsBySetByCardLocalId' },
  })
