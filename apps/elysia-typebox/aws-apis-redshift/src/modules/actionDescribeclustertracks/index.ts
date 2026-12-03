import { Elysia, t } from 'elysia'
import { ActionDescribeclustertracksModel } from './model'

export const actionDescribeclustertracks = new Elysia()
  .get('/#Action=DescribeClusterTracks', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeclustertracksModel.GET_DescribeClusterTracksQuery,
    headers: ActionDescribeclustertracksModel.GET_DescribeClusterTracksHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Returns a list of all the available maintenance tracks.',
      operationId: 'GET_DescribeClusterTracks',
    },
  })
  .post('/#Action=DescribeClusterTracks', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeclustertracksModel.POST_DescribeClusterTracksQuery,
    headers: ActionDescribeclustertracksModel.POST_DescribeClusterTracksHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Returns a list of all the available maintenance tracks.',
      operationId: 'POST_DescribeClusterTracks',
    },
  })
