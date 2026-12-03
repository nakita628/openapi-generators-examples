import { Elysia, t } from 'elysia'
import { ActionGetcapacityreservationusageModel } from './model'

export const actionGetcapacityreservationusage = new Elysia()
  .get('/#Action=GetCapacityReservationUsage', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetcapacityreservationusageModel.GET_GetCapacityReservationUsageQuery,
    headers: ActionGetcapacityreservationusageModel.GET_GetCapacityReservationUsageHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        "Gets usage information about a Capacity Reservation. If the Capacity Reservation is shared, it shows usage information for the Capacity Reservation owner and each Amazon Web Services account that is currently using the shared capacity. If the Capacity Reservation is not shared, it shows only the Capacity Reservation owner's usage.",
      operationId: 'GET_GetCapacityReservationUsage',
    },
  })
  .post('/#Action=GetCapacityReservationUsage', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetcapacityreservationusageModel.POST_GetCapacityReservationUsageQuery,
    headers: ActionGetcapacityreservationusageModel.POST_GetCapacityReservationUsageHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        "Gets usage information about a Capacity Reservation. If the Capacity Reservation is shared, it shows usage information for the Capacity Reservation owner and each Amazon Web Services account that is currently using the shared capacity. If the Capacity Reservation is not shared, it shows only the Capacity Reservation owner's usage.",
      operationId: 'POST_GetCapacityReservationUsage',
    },
  })
