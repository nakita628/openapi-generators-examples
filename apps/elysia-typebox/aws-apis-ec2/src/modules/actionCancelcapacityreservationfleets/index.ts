import { Elysia, t } from 'elysia'
import { ActionCancelcapacityreservationfleetsModel } from './model'

export const actionCancelcapacityreservationfleets = new Elysia()
  .get('/#Action=CancelCapacityReservationFleets', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCancelcapacityreservationfleetsModel.GET_CancelCapacityReservationFleetsQuery,
    headers: ActionCancelcapacityreservationfleetsModel.GET_CancelCapacityReservationFleetsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Cancels one or more Capacity Reservation Fleets. When you cancel a Capacity Reservation Fleet, the following happens:</p> <ul> <li> <p>The Capacity Reservation Fleet's status changes to <code>cancelled</code>.</p> </li> <li> <p>The individual Capacity Reservations in the Fleet are cancelled. Instances running in the Capacity Reservations at the time of cancelling the Fleet continue to run in shared capacity.</p> </li> <li> <p>The Fleet stops creating new Capacity Reservations.</p> </li> </ul>",
      operationId: 'GET_CancelCapacityReservationFleets',
    },
  })
  .post('/#Action=CancelCapacityReservationFleets', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCancelcapacityreservationfleetsModel.POST_CancelCapacityReservationFleetsQuery,
    headers: ActionCancelcapacityreservationfleetsModel.POST_CancelCapacityReservationFleetsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Cancels one or more Capacity Reservation Fleets. When you cancel a Capacity Reservation Fleet, the following happens:</p> <ul> <li> <p>The Capacity Reservation Fleet's status changes to <code>cancelled</code>.</p> </li> <li> <p>The individual Capacity Reservations in the Fleet are cancelled. Instances running in the Capacity Reservations at the time of cancelling the Fleet continue to run in shared capacity.</p> </li> <li> <p>The Fleet stops creating new Capacity Reservations.</p> </li> </ul>",
      operationId: 'POST_CancelCapacityReservationFleets',
    },
  })
