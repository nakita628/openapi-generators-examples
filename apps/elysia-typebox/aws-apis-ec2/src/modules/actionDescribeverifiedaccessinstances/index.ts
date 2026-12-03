import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribeverifiedaccessinstancesModel } from './model'

export const actionDescribeverifiedaccessinstances = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeVerifiedAccessInstances', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeverifiedaccessinstancesModel.GET_DescribeVerifiedAccessInstancesQuery,
    headers: ActionDescribeverifiedaccessinstancesModel.GET_DescribeVerifiedAccessInstancesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describe Verified Access instances.',
      operationId: 'GET_DescribeVerifiedAccessInstances',
    },
  })
  .post('/#Action=DescribeVerifiedAccessInstances', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeverifiedaccessinstancesModel.POST_DescribeVerifiedAccessInstancesQuery,
    headers: ActionDescribeverifiedaccessinstancesModel.POST_DescribeVerifiedAccessInstancesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describe Verified Access instances.',
      operationId: 'POST_DescribeVerifiedAccessInstances',
    },
  })
