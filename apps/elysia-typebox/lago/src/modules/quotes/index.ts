import { Elysia } from 'elysia'
import {
  ApiErrorForbiddenSchema,
  ApiErrorNotFoundSchema,
  ApiErrorUnauthorizedSchema,
  ApiErrorUnprocessableEntitySchema,
  CurrencyOrNullSchema,
  PaginationMetaSchema,
  QuoteSchema,
  QuoteBaseObjectSchema,
  QuoteObjectSchema,
  QuoteObjectExtendedSchema,
  QuoteOrderTypeEnumSchema,
  QuoteOwnerObjectSchema,
  QuoteVersionObjectSchema,
  QuoteVersionStatusEnumSchema,
  QuoteVersionVoidReasonEnumSchema,
  QuoteVersionsPaginatedSchema,
  QuotesPaginatedSchema,
} from '../../components/schemas'
import { QuotesModel } from './model'

export const quotes = new Elysia()
  .model({
    ApiErrorForbidden: ApiErrorForbiddenSchema,
    ApiErrorNotFound: ApiErrorNotFoundSchema,
    ApiErrorUnauthorized: ApiErrorUnauthorizedSchema,
    ApiErrorUnprocessableEntity: ApiErrorUnprocessableEntitySchema,
    CurrencyOrNull: CurrencyOrNullSchema,
    PaginationMeta: PaginationMetaSchema,
    Quote: QuoteSchema,
    QuoteBaseObject: QuoteBaseObjectSchema,
    QuoteObject: QuoteObjectSchema,
    QuoteObjectExtended: QuoteObjectExtendedSchema,
    QuoteOrderTypeEnum: QuoteOrderTypeEnumSchema,
    QuoteOwnerObject: QuoteOwnerObjectSchema,
    QuoteVersionObject: QuoteVersionObjectSchema,
    QuoteVersionStatusEnum: QuoteVersionStatusEnumSchema,
    QuoteVersionVoidReasonEnum: QuoteVersionVoidReasonEnumSchema,
    QuoteVersionsPaginated: QuoteVersionsPaginatedSchema,
    QuotesPaginated: QuotesPaginatedSchema,
  })
  .get('/quotes', ({ query }) => { throw new Error('Not implemented') }, {
    query: QuotesModel.findAllQuotesQuery,
    response: {
      200: 'QuotesPaginated',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['quotes'],
      summary: 'List all quotes',
      description:
        'This endpoint is used to list all existing quotes.\nQuotes are ordered by creation date, from the most recent to the oldest.\nThis is a premium feature.',
      operationId: 'findAllQuotes',
    },
  })
  .get('/quotes/:lago_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: QuotesModel.findQuoteParams,
    response: {
      200: 'Quote',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['quotes'],
      summary: 'Retrieve a quote',
      description:
        'This endpoint retrieves a specific quote, along with its owners and its current version.\nThis is a premium feature.',
      operationId: 'findQuote',
    },
  })
  .get('/quotes/:lago_id/versions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: QuotesModel.findAllQuoteVersionsParams,
    query: QuotesModel.findAllQuoteVersionsQuery,
    response: {
      200: 'QuoteVersionsPaginated',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['quotes'],
      summary: 'List all versions of a quote',
      description:
        'This endpoint is used to list all the versions of a specific quote, from the most recent to the oldest.\nThe `content` and `billing_items` of each version are omitted; retrieve a version to get them.\nThis is a premium feature.',
      operationId: 'findAllQuoteVersions',
    },
  })
