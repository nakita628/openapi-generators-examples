import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribecapacityreservationsModel } from './model'

export const actionDescribecapacityreservations = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeCapacityReservations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribecapacityreservationsModel.GET_DescribeCapacityReservationsQuery,
    headers: ActionDescribecapacityreservationsModel.GET_DescribeCapacityReservationsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        "Describes one or more of your Capacity Reservations. The results describe only the Capacity Reservations in the Amazon Web Services Region that you're currently using.",
      operationId: 'GET_DescribeCapacityReservations',
    },
  })
  .post('/#Action=DescribeCapacityReservations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribecapacityreservationsModel.POST_DescribeCapacityReservationsQuery,
    headers: ActionDescribecapacityreservationsModel.POST_DescribeCapacityReservationsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        "Describes one or more of your Capacity Reservations. The results describe only the Capacity Reservations in the Amazon Web Services Region that you're currently using.",
      operationId: 'POST_DescribeCapacityReservations',
    },
  })
