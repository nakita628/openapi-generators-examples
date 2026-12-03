import { Elysia } from 'elysia'
import { ReferencesModel } from './model'

export const references = new Elysia().get(
  '/references/seatdetails/:aircraftCode/:cabinCode',
  ({ params, query, headers }) => { throw new Error('Not implemented') },
  {
    params: ReferencesModel.SeatDetailsParams,
    query: ReferencesModel.SeatDetailsQuery,
    headers: ReferencesModel.SeatDetailsHeaders,
    response: { 200: ReferencesModel.SeatDetailsResponse200 },
    detail: {
      tags: ['Reference Data'],
      summary: 'Seat Details',
      description:
        'A description of all available seat details by aircraft type. You can retrieve the full set or details for a particular aircraft type.',
      operationId: 'Seat Details',
      security: [{ auth: [] }],
    },
  },
)
