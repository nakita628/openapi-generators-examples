import { Elysia, t } from 'elysia'
import { ActionDescribespotfleetrequestsModel } from './model'

export const actionDescribespotfleetrequests = new Elysia()
  .get('/#Action=DescribeSpotFleetRequests', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribespotfleetrequestsModel.GET_DescribeSpotFleetRequestsQuery,
    headers: ActionDescribespotfleetrequestsModel.GET_DescribeSpotFleetRequestsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes your Spot Fleet requests.</p> <p>Spot Fleet requests are deleted 48 hours after they are canceled and their instances are terminated.</p>',
      operationId: 'GET_DescribeSpotFleetRequests',
    },
  })
  .post('/#Action=DescribeSpotFleetRequests', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribespotfleetrequestsModel.POST_DescribeSpotFleetRequestsQuery,
    headers: ActionDescribespotfleetrequestsModel.POST_DescribeSpotFleetRequestsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes your Spot Fleet requests.</p> <p>Spot Fleet requests are deleted 48 hours after they are canceled and their instances are terminated.</p>',
      operationId: 'POST_DescribeSpotFleetRequests',
    },
  })
