import { Elysia, t } from 'elysia'
import { NewQuoteSchema, QuoteSchema, QuoteResponseSchema } from '../../components/schemas'
import { QodModel } from './model'

export const qod = new Elysia()
  .model({ NewQuote: NewQuoteSchema, Quote: QuoteSchema, QuoteResponse: QuoteResponseSchema })
  .get('/qod', ({ query }) => { throw new Error('Not implemented') }, {
    query: QodModel.getQodQuery,
    response: { 200: 'QuoteResponse', 400: t.Void() },
    detail: {
      tags: ['Quote of the day'],
      description:
        'Gets `Quote of the Day`. Optional `category` param determines the category of returned quote of the day\n',
      operationId: 'getQod',
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
    },
  })
  .get('/qod/categories', ({ query }) => { throw new Error('Not implemented') }, {
    query: QodModel.getQodCategoriesQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Quote of the day'],
      description: 'Gets a list of `Quote of the Day` Categories.\n',
      operationId: 'getQodCategories',
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
    },
  })
  .get('/qod/languages', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Quote of the day'],
      description: 'Gets a list of supported languages for `Quote of the Day`. \n',
      operationId: 'getQodLanguages',
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
    },
  })
