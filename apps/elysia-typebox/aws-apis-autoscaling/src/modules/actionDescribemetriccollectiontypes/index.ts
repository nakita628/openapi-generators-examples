import { Elysia, t } from 'elysia'
import { ActionDescribemetriccollectiontypesModel } from './model'

export const actionDescribemetriccollectiontypes = new Elysia()
  .get('/#Action=DescribeMetricCollectionTypes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribemetriccollectiontypesModel.GET_DescribeMetricCollectionTypesQuery,
    headers: ActionDescribemetriccollectiontypesModel.GET_DescribeMetricCollectionTypesHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description: 'Describes the available CloudWatch metrics for Amazon EC2 Auto Scaling.',
      operationId: 'GET_DescribeMetricCollectionTypes',
    },
  })
  .post('/#Action=DescribeMetricCollectionTypes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribemetriccollectiontypesModel.POST_DescribeMetricCollectionTypesQuery,
    headers: ActionDescribemetriccollectiontypesModel.POST_DescribeMetricCollectionTypesHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description: 'Describes the available CloudWatch metrics for Amazon EC2 Auto Scaling.',
      operationId: 'POST_DescribeMetricCollectionTypes',
    },
  })
