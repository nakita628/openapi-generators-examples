import { Elysia, t } from 'elysia'
import { ActionCancelspotfleetrequestsModel } from './model'

export const actionCancelspotfleetrequests = new Elysia()
  .get('/#Action=CancelSpotFleetRequests', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCancelspotfleetrequestsModel.GET_CancelSpotFleetRequestsQuery,
    headers: ActionCancelspotfleetrequestsModel.GET_CancelSpotFleetRequestsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Cancels the specified Spot Fleet requests.</p> <p>After you cancel a Spot Fleet request, the Spot Fleet launches no new instances.</p> <p>You must also specify whether a canceled Spot Fleet request should terminate its instances. If you choose to terminate the instances, the Spot Fleet request enters the <code>cancelled_terminating</code> state. Otherwise, the Spot Fleet request enters the <code>cancelled_running</code> state and the instances continue to run until they are interrupted or you terminate them manually.</p>',
      operationId: 'GET_CancelSpotFleetRequests',
    },
  })
  .post('/#Action=CancelSpotFleetRequests', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCancelspotfleetrequestsModel.POST_CancelSpotFleetRequestsQuery,
    headers: ActionCancelspotfleetrequestsModel.POST_CancelSpotFleetRequestsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Cancels the specified Spot Fleet requests.</p> <p>After you cancel a Spot Fleet request, the Spot Fleet launches no new instances.</p> <p>You must also specify whether a canceled Spot Fleet request should terminate its instances. If you choose to terminate the instances, the Spot Fleet request enters the <code>cancelled_terminating</code> state. Otherwise, the Spot Fleet request enters the <code>cancelled_running</code> state and the instances continue to run until they are interrupted or you terminate them manually.</p>',
      operationId: 'POST_CancelSpotFleetRequests',
    },
  })
