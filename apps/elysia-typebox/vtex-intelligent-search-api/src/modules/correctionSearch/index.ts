import { Elysia } from 'elysia'
import { CorrectionSchema } from '../../components/schemas'
import { CorrectionSearchModel } from './model'

export const correctionSearch = new Elysia()
  .model({ Correction: CorrectionSchema })
  .get('/correction_search', ({ query }) => { throw new Error('Not implemented') }, {
    query: CorrectionSearchModel.getCorrection_searchQuery,
    response: { 200: 'Correction' },
    detail: {
      tags: ['Product List Page'],
      summary: 'Get attempt of correction of a misspelled term',
      description: 'Tries to correct a misspelled term from the search.',
      operationId: 'getCorrection_search',
    },
  })
