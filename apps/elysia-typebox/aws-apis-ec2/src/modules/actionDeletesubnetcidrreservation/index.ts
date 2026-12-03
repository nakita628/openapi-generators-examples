import { Elysia, t } from 'elysia'
import { ActionDeletesubnetcidrreservationModel } from './model'

export const actionDeletesubnetcidrreservation = new Elysia()
  .get('/#Action=DeleteSubnetCidrReservation', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletesubnetcidrreservationModel.GET_DeleteSubnetCidrReservationQuery,
    headers: ActionDeletesubnetcidrreservationModel.GET_DeleteSubnetCidrReservationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes a subnet CIDR reservation.',
      operationId: 'GET_DeleteSubnetCidrReservation',
    },
  })
  .post('/#Action=DeleteSubnetCidrReservation', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletesubnetcidrreservationModel.POST_DeleteSubnetCidrReservationQuery,
    headers: ActionDeletesubnetcidrreservationModel.POST_DeleteSubnetCidrReservationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes a subnet CIDR reservation.',
      operationId: 'POST_DeleteSubnetCidrReservation',
    },
  })
