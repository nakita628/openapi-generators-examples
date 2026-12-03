import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribehostreservationsModel } from './model'

export const actionDescribehostreservations = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeHostReservations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribehostreservationsModel.GET_DescribeHostReservationsQuery,
    headers: ActionDescribehostreservationsModel.GET_DescribeHostReservationsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes reservations that are associated with Dedicated Hosts in your account.',
      operationId: 'GET_DescribeHostReservations',
    },
  })
  .post('/#Action=DescribeHostReservations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribehostreservationsModel.POST_DescribeHostReservationsQuery,
    headers: ActionDescribehostreservationsModel.POST_DescribeHostReservationsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes reservations that are associated with Dedicated Hosts in your account.',
      operationId: 'POST_DescribeHostReservations',
    },
  })
