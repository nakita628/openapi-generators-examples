import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribeinstancetypesModel } from './model'

export const actionDescribeinstancetypes = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeInstanceTypes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeinstancetypesModel.GET_DescribeInstanceTypesQuery,
    headers: ActionDescribeinstancetypesModel.GET_DescribeInstanceTypesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes the details of the instance types that are offered in a location. The results can be filtered by the attributes of the instance types.',
      operationId: 'GET_DescribeInstanceTypes',
    },
  })
  .post('/#Action=DescribeInstanceTypes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeinstancetypesModel.POST_DescribeInstanceTypesQuery,
    headers: ActionDescribeinstancetypesModel.POST_DescribeInstanceTypesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes the details of the instance types that are offered in a location. The results can be filtered by the attributes of the instance types.',
      operationId: 'POST_DescribeInstanceTypes',
    },
  })
