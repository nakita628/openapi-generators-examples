import { Elysia, t } from 'elysia'
import { ActionDescribespotfleetinstancesModel } from './model'

export const actionDescribespotfleetinstances = new Elysia()
  .get('/#Action=DescribeSpotFleetInstances', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribespotfleetinstancesModel.GET_DescribeSpotFleetInstancesQuery,
    headers: ActionDescribespotfleetinstancesModel.GET_DescribeSpotFleetInstancesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes the running instances for the specified Spot Fleet.',
      operationId: 'GET_DescribeSpotFleetInstances',
    },
  })
  .post('/#Action=DescribeSpotFleetInstances', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribespotfleetinstancesModel.POST_DescribeSpotFleetInstancesQuery,
    headers: ActionDescribespotfleetinstancesModel.POST_DescribeSpotFleetInstancesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes the running instances for the specified Spot Fleet.',
      operationId: 'POST_DescribeSpotFleetInstances',
    },
  })
