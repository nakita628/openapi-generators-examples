import { Elysia, t } from 'elysia'
import { SummariesSchema, SummariesArraySchema, SummaryBillSchema } from '../../components/schemas'
import { SummariesModel } from './model'

export const summaries = new Elysia()
  .model({
    Summaries: SummariesSchema,
    SummariesArray: SummariesArraySchema,
    SummaryBill: SummaryBillSchema,
  })
  .get('/summaries', ({ query }) => { throw new Error('Not implemented') }, {
    query: SummariesModel.getSummariesQuery,
    response: { 200: 'Summaries', 400: t.Void() },
    detail: {
      tags: ['summaries'],
      summary: 'Returns a list of summaries sorted by date of last update.',
      description: 'Returns a list of summaries sorted by date of last update.',
      operationId: 'getSummaries',
    },
  })
  .get('/summaries/:congress', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SummariesModel.getSummariesByCongressParams,
    query: SummariesModel.getSummariesByCongressQuery,
    response: { 200: 'Summaries', 400: t.Void() },
    detail: {
      tags: ['summaries'],
      summary: 'Returns a list of summaries filtered by congress, sorted by date of last update.',
      description:
        'Returns a list of summaries filtered by congress, sorted by date of last update.',
      operationId: 'getSummariesByCongress',
    },
  })
  .get('/summaries/:congress/:billType', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SummariesModel.getSummariesByCongressAndBillTypeParams,
    query: SummariesModel.getSummariesByCongressAndBillTypeQuery,
    response: { 200: 'Summaries', 400: t.Void() },
    detail: {
      tags: ['summaries'],
      summary:
        'Returns a list of summaries filtered by congress and by bill type, sorted by date of last update.',
      description:
        'Returns a list of summaries filtered by congress and by bill type, sorted by date of last update.',
      operationId: 'getSummariesByCongressAndBillType',
    },
  })
