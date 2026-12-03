import { Elysia, t } from 'elysia'
import { ResultResponseSchema } from '../../components/schemas'
import { ResultsModel } from './model'

export const results = new Elysia()
  .model({ ResultResponse: ResultResponseSchema })
  .get('/results/:result_file_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ResultsModel.results_readParams,
    response: { 200: 'ResultResponse', 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['results'],
      summary: 'Get the result from image processing',
      description: 'This GET-Method returns the URL where the result can downloaded from.',
      operationId: 'results_read',
    },
  })
