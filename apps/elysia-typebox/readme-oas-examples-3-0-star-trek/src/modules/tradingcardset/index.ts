import { Elysia } from 'elysia'
import {
  CompanyBaseSchema,
  CountrySchema,
  ErrorSchema,
  ProductionRunUnitSchema,
  ResponsePageSchema,
  ResponseSortSchema,
  ResponseSortClauseSchema,
  ResponseSortDirectionSchema,
  TradingCardBaseSchema,
  TradingCardDeckBaseSchema,
  TradingCardDeckHeaderSchema,
  TradingCardSetBaseSchema,
  TradingCardSetBaseResponseSchema,
  TradingCardSetFullSchema,
  TradingCardSetFullResponseSchema,
  TradingCardSetHeaderSchema,
} from '../../components/schemas'
import { TradingcardsetModel } from './model'

export const tradingcardset = new Elysia()
  .model({
    CompanyBase: CompanyBaseSchema,
    Country: CountrySchema,
    Error: ErrorSchema,
    ProductionRunUnit: ProductionRunUnitSchema,
    ResponsePage: ResponsePageSchema,
    ResponseSort: ResponseSortSchema,
    ResponseSortClause: ResponseSortClauseSchema,
    ResponseSortDirection: ResponseSortDirectionSchema,
    TradingCardBase: TradingCardBaseSchema,
    TradingCardDeckBase: TradingCardDeckBaseSchema,
    TradingCardDeckHeader: TradingCardDeckHeaderSchema,
    TradingCardSetBase: TradingCardSetBaseSchema,
    TradingCardSetBaseResponse: TradingCardSetBaseResponseSchema,
    TradingCardSetFull: TradingCardSetFullSchema,
    TradingCardSetFullResponse: TradingCardSetFullResponseSchema,
    TradingCardSetHeader: TradingCardSetHeaderSchema,
  })
  .get('/tradingCardSet', ({ query }) => { throw new Error('Not implemented') }, {
    query: TradingcardsetModel.getTradingCardSetQuery,
    response: { 200: 'TradingCardSetFullResponse', default: 'Error' },
    detail: {
      tags: ['TradingCardSet'],
      description: 'Retrival of a single trading card set',
      operationId: 'getTradingCardSet',
    },
  })
  .get('/tradingCardSet/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: TradingcardsetModel.getTradingCardSetSearchQuery,
    response: { 200: 'TradingCardSetBaseResponse', default: 'Error' },
    detail: {
      tags: ['TradingCardSet'],
      description: 'Pagination over trading card sets',
      operationId: 'getTradingCardSetSearch',
    },
  })
  .post('/tradingCardSet/search', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: TradingcardsetModel.postTradingCardSetSearchQuery,
    body: TradingcardsetModel.postTradingCardSetSearchBody,
    response: { 200: 'TradingCardSetBaseResponse' },
    detail: {
      tags: ['TradingCardSet'],
      description: 'Searching trading card sets',
      operationId: 'postTradingCardSetSearch',
    },
  })
