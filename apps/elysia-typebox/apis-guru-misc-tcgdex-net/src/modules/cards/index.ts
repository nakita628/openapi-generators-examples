import { Elysia, t } from 'elysia'
import {
  CardSchema,
  CardResumeSchema,
  SetResumeSchema,
  WeakResSchema,
} from '../../components/schemas'
import { CardsModel } from './model'

export const cards = new Elysia()
  .model({
    Card: CardSchema,
    CardResume: CardResumeSchema,
    SetResume: SetResumeSchema,
    WeakRes: WeakResSchema,
  })
  .get('/cards', () => { throw new Error('Not implemented') }, {
    response: { 200: CardsModel.cardsResponse200 },
    detail: {
      tags: ['cards'],
      summary: 'fetch the list of cards',
      description: 'desc',
      operationId: 'cards',
    },
  })
  .get('/cards/:cardId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CardsModel.findPetsByTagsParams,
    response: { 200: 'Card', 404: t.Void() },
    detail: {
      tags: ['cards'],
      summary: 'Finds Card by Global ID',
      description: 'Find a defined card thatusing its global id',
      operationId: 'findPetsByTags',
    },
  })
