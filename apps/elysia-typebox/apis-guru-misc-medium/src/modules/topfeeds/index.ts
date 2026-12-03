import { Elysia } from 'elysia'
import { TopfeedsModel } from './model'

export const topfeeds = new Elysia().get('/topfeeds/:tag/:mode', ({ params, query }) => { throw new Error('Not implemented') }, {
  params: TopfeedsModel.getTopfeedsByTagByModeParams,
  query: TopfeedsModel.getTopfeedsByTagByModeQuery,
  response: { 200: TopfeedsModel.getTopfeedsByTagByModeResponse200 },
  detail: {
    tags: ['Misc'],
    summary: 'Get Topfeeds',
    description: 'Returns a list of `article_ids` (length: 25) for the given `tag` and `mode`.\n',
    operationId: 'getTopfeedsByTagByMode',
  },
})
