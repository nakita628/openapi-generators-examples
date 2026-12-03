import { Elysia, t } from 'elysia'
import { V1OutputFormatModel } from './model'

export const v1OutputFormat = new Elysia().get('/v1.:output_format', ({ params, query }) => { throw new Error('Not implemented') }, {
  params: V1OutputFormatModel.transportation_incentives_laws_allParams,
  query: V1OutputFormatModel.transportation_incentives_laws_allQuery,
  response: { 200: t.Void() },
  detail: {
    tags: [],
    summary: 'Return a full list of laws and incentives that match your query.',
    operationId: 'transportation_incentives_laws_all',
  },
})
