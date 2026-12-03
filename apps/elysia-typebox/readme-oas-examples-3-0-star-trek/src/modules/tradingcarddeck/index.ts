import { Elysia } from 'elysia'
import {
  ErrorSchema,
  ResponsePageSchema,
  ResponseSortSchema,
  ResponseSortClauseSchema,
  ResponseSortDirectionSchema,
  TradingCardBaseSchema,
  TradingCardDeckBaseSchema,
  TradingCardDeckBaseResponseSchema,
  TradingCardDeckFullSchema,
  TradingCardDeckFullResponseSchema,
  TradingCardDeckHeaderSchema,
  TradingCardSetHeaderSchema,
} from '../../components/schemas'
import { TradingcarddeckModel } from './model'

export const tradingcarddeck = new Elysia()
  .model({
    Error: ErrorSchema,
    ResponsePage: ResponsePageSchema,
    ResponseSort: ResponseSortSchema,
    ResponseSortClause: ResponseSortClauseSchema,
    ResponseSortDirection: ResponseSortDirectionSchema,
    TradingCardBase: TradingCardBaseSchema,
    TradingCardDeckBase: TradingCardDeckBaseSchema,
    TradingCardDeckBaseResponse: TradingCardDeckBaseResponseSchema,
    TradingCardDeckFull: TradingCardDeckFullSchema,
    TradingCardDeckFullResponse: TradingCardDeckFullResponseSchema,
    TradingCardDeckHeader: TradingCardDeckHeaderSchema,
    TradingCardSetHeader: TradingCardSetHeaderSchema,
  })
  .get('/tradingCardDeck', ({ query }) => { throw new Error('Not implemented') }, {
    query: TradingcarddeckModel.getTradingCardDeckQuery,
    response: { 200: 'TradingCardDeckFullResponse', default: 'Error' },
    detail: {
      tags: ['TradingCardDeck'],
      description: 'Retrival of a single trading card deck',
      operationId: 'getTradingCardDeck',
    },
  })
  .get('/tradingCardDeck/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: TradingcarddeckModel.getTradingCardDeckSearchQuery,
    response: { 200: 'TradingCardDeckBaseResponse', default: 'Error' },
    detail: {
      tags: ['TradingCardDeck'],
      description: 'Pagination over trading card decks',
      operationId: 'getTradingCardDeckSearch',
    },
  })
  .post('/tradingCardDeck/search', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: TradingcarddeckModel.postTradingCardDeckSearchQuery,
    body: TradingcarddeckModel.postTradingCardDeckSearchBody,
    response: { 200: 'TradingCardDeckBaseResponse' },
    detail: {
      tags: ['TradingCardDeck'],
      description: 'Searching trading card decks',
      operationId: 'postTradingCardDeckSearch',
    },
  })
