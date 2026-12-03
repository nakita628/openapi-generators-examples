import { Elysia, t } from 'elysia'
import { PairModel } from './model'

export const pair = new Elysia().get('/pair/sim/jaccard/:id1/:id2', ({ params, query }) => { throw new Error('Not implemented') }, {
  params: PairModel.get_pair_sim_jaccard_resourceParams,
  query: PairModel.get_pair_sim_jaccard_resourceQuery,
  response: { 200: t.Void() },
  detail: {
    tags: ['pair/sim'],
    summary: 'Get pairwise similarity',
    operationId: 'get_pair_sim_jaccard_resource',
  },
})
