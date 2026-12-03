import { Elysia, t } from 'elysia'
import { ActionGetgroupsforcapacityreservationModel } from './model'

export const actionGetgroupsforcapacityreservation = new Elysia()
  .get('/#Action=GetGroupsForCapacityReservation', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetgroupsforcapacityreservationModel.GET_GetGroupsForCapacityReservationQuery,
    headers: ActionGetgroupsforcapacityreservationModel.GET_GetGroupsForCapacityReservationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Lists the resource groups to which a Capacity Reservation has been added.',
      operationId: 'GET_GetGroupsForCapacityReservation',
    },
  })
  .post('/#Action=GetGroupsForCapacityReservation', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetgroupsforcapacityreservationModel.POST_GetGroupsForCapacityReservationQuery,
    headers: ActionGetgroupsforcapacityreservationModel.POST_GetGroupsForCapacityReservationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Lists the resource groups to which a Capacity Reservation has been added.',
      operationId: 'POST_GetGroupsForCapacityReservation',
    },
  })
