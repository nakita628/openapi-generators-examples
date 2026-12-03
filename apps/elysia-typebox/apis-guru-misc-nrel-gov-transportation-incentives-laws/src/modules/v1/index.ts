import { Elysia, t } from 'elysia'
import { V1Model } from './model'

export const v1 = new Elysia()
  .get('/v1/category-list.:output_format', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.transportation_incentives_laws_categoriesParams,
    query: V1Model.transportation_incentives_laws_categoriesQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Return the law categories for a given category type.',
      operationId: 'transportation_incentives_laws_categories',
    },
  })
  .get('/v1/pocs.:output_format', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.transportation_incentives_laws_pocsParams,
    query: V1Model.transportation_incentives_laws_pocsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Get the points of contact for a given jurisdiction.',
      operationId: 'transportation_incentives_laws_pocs',
    },
  })
