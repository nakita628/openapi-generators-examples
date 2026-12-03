import { Elysia, t } from 'elysia'
import { ActionCancelspotinstancerequestsModel } from './model'

export const actionCancelspotinstancerequests = new Elysia()
  .get('/#Action=CancelSpotInstanceRequests', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCancelspotinstancerequestsModel.GET_CancelSpotInstanceRequestsQuery,
    headers: ActionCancelspotinstancerequestsModel.GET_CancelSpotInstanceRequestsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Cancels one or more Spot Instance requests.</p> <important> <p>Canceling a Spot Instance request does not terminate running Spot Instances associated with the request.</p> </important>',
      operationId: 'GET_CancelSpotInstanceRequests',
    },
  })
  .post('/#Action=CancelSpotInstanceRequests', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCancelspotinstancerequestsModel.POST_CancelSpotInstanceRequestsQuery,
    headers: ActionCancelspotinstancerequestsModel.POST_CancelSpotInstanceRequestsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Cancels one or more Spot Instance requests.</p> <important> <p>Canceling a Spot Instance request does not terminate running Spot Instances associated with the request.</p> </important>',
      operationId: 'POST_CancelSpotInstanceRequests',
    },
  })
