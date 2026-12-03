import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribecapacityreservationfleetsModel } from './model'

export const actionDescribecapacityreservationfleets = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeCapacityReservationFleets', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribecapacityreservationfleetsModel.GET_DescribeCapacityReservationFleetsQuery,
    headers:
      ActionDescribecapacityreservationfleetsModel.GET_DescribeCapacityReservationFleetsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes one or more Capacity Reservation Fleets.',
      operationId: 'GET_DescribeCapacityReservationFleets',
    },
  })
  .post('/#Action=DescribeCapacityReservationFleets', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribecapacityreservationfleetsModel.POST_DescribeCapacityReservationFleetsQuery,
    headers:
      ActionDescribecapacityreservationfleetsModel.POST_DescribeCapacityReservationFleetsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes one or more Capacity Reservation Fleets.',
      operationId: 'POST_DescribeCapacityReservationFleets',
    },
  })
