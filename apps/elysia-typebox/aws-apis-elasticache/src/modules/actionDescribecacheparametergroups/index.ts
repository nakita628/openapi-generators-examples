import { Elysia, t } from 'elysia'
import { ActionDescribecacheparametergroupsModel } from './model'

export const actionDescribecacheparametergroups = new Elysia()
  .get('/#Action=DescribeCacheParameterGroups', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribecacheparametergroupsModel.GET_DescribeCacheParameterGroupsQuery,
    headers: ActionDescribecacheparametergroupsModel.GET_DescribeCacheParameterGroupsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns a list of cache parameter group descriptions. If a cache parameter group name is specified, the list contains only the descriptions for that group.',
      operationId: 'GET_DescribeCacheParameterGroups',
    },
  })
  .post('/#Action=DescribeCacheParameterGroups', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribecacheparametergroupsModel.POST_DescribeCacheParameterGroupsQuery,
    headers: ActionDescribecacheparametergroupsModel.POST_DescribeCacheParameterGroupsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns a list of cache parameter group descriptions. If a cache parameter group name is specified, the list contains only the descriptions for that group.',
      operationId: 'POST_DescribeCacheParameterGroups',
    },
  })
