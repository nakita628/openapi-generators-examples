import { Elysia, t } from 'elysia'
import { InputCompanySchema, SimilarCompanySchema } from '../../components/schemas'
import { SimilarModel } from './model'

export const similar = new Elysia()
  .model({ InputCompany: InputCompanySchema, SimilarCompany: SimilarCompanySchema })
  .get('/similar', ({ query }) => { throw new Error('Not implemented') }, {
    query: SimilarModel.getSimilarQuery,
    response: {
      200: SimilarModel.getSimilarResponse200,
      400: t.Void(),
      403: t.Void(),
      501: t.Void(),
    },
    detail: {
      tags: ['similar'],
      summary: 'Send a company website to receive a list of companies related to them.',
      operationId: 'getSimilar',
    },
  })
