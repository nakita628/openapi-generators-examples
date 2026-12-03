import { Elysia, t } from 'elysia'
import { FilterSchema, FilterValueListSchema, StringSchema } from '../../components/schemas'
import { ActionDescribedbproxytargetsModel } from './model'

export const actionDescribedbproxytargets = new Elysia()
  .model({ Filter: FilterSchema, FilterValueList: FilterValueListSchema, String: StringSchema })
  .get('/#Action=DescribeDBProxyTargets', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribedbproxytargetsModel.GET_DescribeDBProxyTargetsQuery,
    headers: ActionDescribedbproxytargetsModel.GET_DescribeDBProxyTargetsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns information about <code>DBProxyTarget</code> objects. This API supports pagination.',
      operationId: 'GET_DescribeDBProxyTargets',
    },
  })
  .post('/#Action=DescribeDBProxyTargets', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribedbproxytargetsModel.POST_DescribeDBProxyTargetsQuery,
    headers: ActionDescribedbproxytargetsModel.POST_DescribeDBProxyTargetsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns information about <code>DBProxyTarget</code> objects. This API supports pagination.',
      operationId: 'POST_DescribeDBProxyTargets',
    },
  })
