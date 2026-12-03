import { Elysia } from 'elysia'
import {
  ErrorSchema,
  ProductionRunUnitSchema,
  ResponsePageSchema,
  ResponseSortSchema,
  ResponseSortClauseSchema,
  ResponseSortDirectionSchema,
  TradingCardBaseSchema,
  TradingCardBaseResponseSchema,
  TradingCardDeckBaseSchema,
  TradingCardDeckHeaderSchema,
  TradingCardFullSchema,
  TradingCardFullResponseSchema,
  TradingCardSetBaseSchema,
  TradingCardSetHeaderSchema,
} from '../../components/schemas'
import { TradingcardModel } from './model'

export const tradingcard = new Elysia()
  .model({
    Error: ErrorSchema,
    ProductionRunUnit: ProductionRunUnitSchema,
    ResponsePage: ResponsePageSchema,
    ResponseSort: ResponseSortSchema,
    ResponseSortClause: ResponseSortClauseSchema,
    ResponseSortDirection: ResponseSortDirectionSchema,
    TradingCardBase: TradingCardBaseSchema,
    TradingCardBaseResponse: TradingCardBaseResponseSchema,
    TradingCardDeckBase: TradingCardDeckBaseSchema,
    TradingCardDeckHeader: TradingCardDeckHeaderSchema,
    TradingCardFull: TradingCardFullSchema,
    TradingCardFullResponse: TradingCardFullResponseSchema,
    TradingCardSetBase: TradingCardSetBaseSchema,
    TradingCardSetHeader: TradingCardSetHeaderSchema,
  })
  .get('/tradingCard', ({ query }) => { throw new Error('Not implemented') }, {
    query: TradingcardModel.getTradingCardQuery,
    response: { 200: 'TradingCardFullResponse', default: 'Error' },
    detail: {
      tags: ['TradingCard'],
      description: 'Retrival of a single trading card',
      operationId: 'getTradingCard',
    },
  })
  .get('/tradingCard/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: TradingcardModel.getTradingCardSearchQuery,
    response: { 200: 'TradingCardBaseResponse', default: 'Error' },
    detail: {
      tags: ['TradingCard'],
      description: 'Pagination over trading cards',
      operationId: 'getTradingCardSearch',
    },
  })
  .post('/tradingCard/search', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: TradingcardModel.postTradingCardSearchQuery,
    body: TradingcardModel.postTradingCardSearchBody,
    response: { 200: 'TradingCardBaseResponse' },
    detail: {
      tags: ['TradingCard'],
      description: 'Searching trading cards',
      operationId: 'postTradingCardSearch',
    },
  })
