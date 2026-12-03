import { Elysia, t } from 'elysia'
import { ActionModifycapacityreservationfleetModel } from './model'

export const actionModifycapacityreservationfleet = new Elysia()
  .get('/#Action=ModifyCapacityReservationFleet', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifycapacityreservationfleetModel.GET_ModifyCapacityReservationFleetQuery,
    headers: ActionModifycapacityreservationfleetModel.GET_ModifyCapacityReservationFleetHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Modifies a Capacity Reservation Fleet.</p> <p>When you modify the total target capacity of a Capacity Reservation Fleet, the Fleet automatically creates new Capacity Reservations, or modifies or cancels existing Capacity Reservations in the Fleet to meet the new total target capacity. When you modify the end date for the Fleet, the end dates for all of the individual Capacity Reservations in the Fleet are updated accordingly.</p>',
      operationId: 'GET_ModifyCapacityReservationFleet',
    },
  })
  .post('/#Action=ModifyCapacityReservationFleet', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifycapacityreservationfleetModel.POST_ModifyCapacityReservationFleetQuery,
    headers: ActionModifycapacityreservationfleetModel.POST_ModifyCapacityReservationFleetHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Modifies a Capacity Reservation Fleet.</p> <p>When you modify the total target capacity of a Capacity Reservation Fleet, the Fleet automatically creates new Capacity Reservations, or modifies or cancels existing Capacity Reservations in the Fleet to meet the new total target capacity. When you modify the end date for the Fleet, the end dates for all of the individual Capacity Reservations in the Fleet are updated accordingly.</p>',
      operationId: 'POST_ModifyCapacityReservationFleet',
    },
  })
