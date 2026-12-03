import { Elysia } from 'elysia'
import {
  CardDisputeSchema,
  CardDisputeListSchema,
  CreateACardDisputeParametersSchema,
  ErrorSchema,
} from '../../components/schemas'
import { CardDisputesModel } from './model'

export const cardDisputes = new Elysia()
  .model({
    CardDispute: CardDisputeSchema,
    CardDisputeList: CardDisputeListSchema,
    CreateACardDisputeParameters: CreateACardDisputeParametersSchema,
    Error: ErrorSchema,
  })
  .get('/card_disputes', ({ query }) => { throw new Error('Not implemented') }, {
    query: CardDisputesModel.list_card_disputesQuery,
    response: { 200: 'CardDisputeList', default: 'Error' },
    detail: { tags: [], summary: 'List Card Disputes', operationId: 'list_card_disputes' },
  })
  .post('/card_disputes', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateACardDisputeParameters',
    response: { 200: 'CardDispute', default: 'Error' },
    detail: { tags: [], summary: 'Create a Card Dispute', operationId: 'create_a_card_dispute' },
  })
  .get('/card_disputes/:card_dispute_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CardDisputesModel.retrieve_a_card_disputeParams,
    response: { 200: 'CardDispute', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Retrieve a Card Dispute',
      operationId: 'retrieve_a_card_dispute',
    },
  })
