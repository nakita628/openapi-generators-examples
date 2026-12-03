import { Elysia } from 'elysia'
import { BaggageModel } from './model'

export const baggage = new Elysia().get(
  '/baggage/baggagetripandcontact/:searchID',
  ({ params, headers }) => { throw new Error('Not implemented') },
  {
    params: BaggageModel.BaggageTripAndContactParams,
    headers: BaggageModel.BaggageTripAndContactHeaders,
    response: { 200: BaggageModel.BaggageTripAndContactResponse200 },
    detail: {
      tags: ['Baggage'],
      summary: 'Baggage Trip and Contact',
      description:
        'Retrieve passenger trip, contact and baggage details. This service is only accessible for LH privileged partners',
      operationId: 'Baggage Trip and Contact',
      security: [{ auth: [] }],
    },
  },
)
