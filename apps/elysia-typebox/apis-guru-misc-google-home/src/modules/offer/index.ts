import { Elysia } from 'elysia'
import { Example12Schema } from '../../components/schemas'
import { OfferModel } from './model'

export const offer = new Elysia()
  .model({ Example12: Example12Schema })
  .get('/offer', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Example12' },
    detail: {
      tags: ['Device Info'],
      summary: 'Offer',
      description:
        'This gives a token which is used by the Home app to get offers. The offers themselves are not stored on the device.  \nA new token is generated for every request.',
      operationId: 'Offer',
    },
  })
