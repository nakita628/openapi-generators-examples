import { Elysia, t } from 'elysia'
import { ActionModifycapacityreservationModel } from './model'

export const actionModifycapacityreservation = new Elysia()
  .get('/#Action=ModifyCapacityReservation', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifycapacityreservationModel.GET_ModifyCapacityReservationQuery,
    headers: ActionModifycapacityreservationModel.GET_ModifyCapacityReservationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        "Modifies a Capacity Reservation's capacity and the conditions under which it is to be released. You cannot change a Capacity Reservation's instance type, EBS optimization, instance store settings, platform, Availability Zone, or instance eligibility. If you need to modify any of these attributes, we recommend that you cancel the Capacity Reservation, and then create a new one with the required attributes.",
      operationId: 'GET_ModifyCapacityReservation',
    },
  })
  .post('/#Action=ModifyCapacityReservation', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifycapacityreservationModel.POST_ModifyCapacityReservationQuery,
    headers: ActionModifycapacityreservationModel.POST_ModifyCapacityReservationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        "Modifies a Capacity Reservation's capacity and the conditions under which it is to be released. You cannot change a Capacity Reservation's instance type, EBS optimization, instance store settings, platform, Availability Zone, or instance eligibility. If you need to modify any of these attributes, we recommend that you cancel the Capacity Reservation, and then create a new one with the required attributes.",
      operationId: 'POST_ModifyCapacityReservation',
    },
  })
