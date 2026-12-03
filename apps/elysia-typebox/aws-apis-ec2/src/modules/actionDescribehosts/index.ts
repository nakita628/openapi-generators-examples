import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribehostsModel } from './model'

export const actionDescribehosts = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeHosts', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribehostsModel.GET_DescribeHostsQuery,
    headers: ActionDescribehostsModel.GET_DescribeHostsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Describes the specified Dedicated Hosts or all your Dedicated Hosts.</p> <p>The results describe only the Dedicated Hosts in the Region you're currently using. All listed instances consume capacity on your Dedicated Host. Dedicated Hosts that have recently been released are listed with the state <code>released</code>.</p>",
      operationId: 'GET_DescribeHosts',
    },
  })
  .post('/#Action=DescribeHosts', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribehostsModel.POST_DescribeHostsQuery,
    headers: ActionDescribehostsModel.POST_DescribeHostsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Describes the specified Dedicated Hosts or all your Dedicated Hosts.</p> <p>The results describe only the Dedicated Hosts in the Region you're currently using. All listed instances consume capacity on your Dedicated Host. Dedicated Hosts that have recently been released are listed with the state <code>released</code>.</p>",
      operationId: 'POST_DescribeHosts',
    },
  })
