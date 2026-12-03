import { Elysia, t } from 'elysia'
import { FilterSchema, FilterValueListSchema, StringSchema } from '../../components/schemas'
import { ActionDescribeoptiongroupoptionsModel } from './model'

export const actionDescribeoptiongroupoptions = new Elysia()
  .model({ Filter: FilterSchema, FilterValueList: FilterValueListSchema, String: StringSchema })
  .get('/#Action=DescribeOptionGroupOptions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeoptiongroupoptionsModel.GET_DescribeOptionGroupOptionsQuery,
    headers: ActionDescribeoptiongroupoptionsModel.GET_DescribeOptionGroupOptionsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes all available options.',
      operationId: 'GET_DescribeOptionGroupOptions',
    },
  })
  .post('/#Action=DescribeOptionGroupOptions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeoptiongroupoptionsModel.POST_DescribeOptionGroupOptionsQuery,
    headers: ActionDescribeoptiongroupoptionsModel.POST_DescribeOptionGroupOptionsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes all available options.',
      operationId: 'POST_DescribeOptionGroupOptions',
    },
  })
