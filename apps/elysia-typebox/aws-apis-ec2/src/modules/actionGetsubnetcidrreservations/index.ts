import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionGetsubnetcidrreservationsModel } from './model'

export const actionGetsubnetcidrreservations = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=GetSubnetCidrReservations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetsubnetcidrreservationsModel.GET_GetSubnetCidrReservationsQuery,
    headers: ActionGetsubnetcidrreservationsModel.GET_GetSubnetCidrReservationsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Gets information about the subnet CIDR reservations.',
      operationId: 'GET_GetSubnetCidrReservations',
    },
  })
  .post('/#Action=GetSubnetCidrReservations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetsubnetcidrreservationsModel.POST_GetSubnetCidrReservationsQuery,
    headers: ActionGetsubnetcidrreservationsModel.POST_GetSubnetCidrReservationsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Gets information about the subnet CIDR reservations.',
      operationId: 'POST_GetSubnetCidrReservations',
    },
  })
