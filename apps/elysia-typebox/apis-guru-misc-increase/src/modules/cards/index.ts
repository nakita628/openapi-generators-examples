import { Elysia } from 'elysia'
import {
  CardSchema,
  CardDetailsSchema,
  CardListSchema,
  CreateACardParametersSchema,
  ErrorSchema,
  UpdateACardParametersSchema,
} from '../../components/schemas'
import { CardsModel } from './model'

export const cards = new Elysia()
  .model({
    Card: CardSchema,
    CardDetails: CardDetailsSchema,
    CardList: CardListSchema,
    CreateACardParameters: CreateACardParametersSchema,
    Error: ErrorSchema,
    UpdateACardParameters: UpdateACardParametersSchema,
  })
  .get('/cards', ({ query }) => { throw new Error('Not implemented') }, {
    query: CardsModel.list_cardsQuery,
    response: { 200: 'CardList', default: 'Error' },
    detail: { tags: [], summary: 'List Cards', operationId: 'list_cards' },
  })
  .post('/cards', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateACardParameters',
    response: { 200: 'Card', default: 'Error' },
    detail: { tags: [], summary: 'Create a Card', operationId: 'create_a_card' },
  })
  .get('/cards/:card_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CardsModel.retrieve_a_cardParams,
    response: { 200: 'Card', default: 'Error' },
    detail: { tags: [], summary: 'Retrieve a Card', operationId: 'retrieve_a_card' },
  })
  .patch('/cards/:card_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CardsModel.update_a_cardParams,
    body: 'UpdateACardParameters',
    response: { 200: 'Card', default: 'Error' },
    detail: { tags: [], summary: 'Update a Card', operationId: 'update_a_card' },
  })
  .get('/cards/:card_id/details', ({ params }) => { throw new Error('Not implemented') }, {
    params: CardsModel.retrieve_sensitive_details_for_a_cardParams,
    response: { 200: 'CardDetails', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Retrieve sensitive details for a Card',
      operationId: 'retrieve_sensitive_details_for_a_card',
    },
  })
