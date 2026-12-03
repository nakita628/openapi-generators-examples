import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribevpcsModel } from './model'

export const actionDescribevpcs = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeVpcs', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribevpcsModel.GET_DescribeVpcsQuery,
    headers: ActionDescribevpcsModel.GET_DescribeVpcsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes one or more of your VPCs.',
      operationId: 'GET_DescribeVpcs',
    },
  })
  .post('/#Action=DescribeVpcs', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribevpcsModel.POST_DescribeVpcsQuery,
    headers: ActionDescribevpcsModel.POST_DescribeVpcsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes one or more of your VPCs.',
      operationId: 'POST_DescribeVpcs',
    },
  })
