import { Elysia, t } from 'elysia'
import { ChargesModel } from './model'

export const charges = new Elysia()
  .get('/charges', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['charges'], summary: 'List charges', operationId: 'getCharges' },
  })
  .post('/charges', () => { throw new Error('Not implemented') }, {
    response: { 201: t.Void() },
    detail: {
      tags: ['charges'],
      summary: 'Create charges for invoices',
      operationId: 'postCharges',
    },
  })
