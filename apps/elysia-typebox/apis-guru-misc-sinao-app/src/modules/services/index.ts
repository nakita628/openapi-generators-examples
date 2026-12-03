import { Elysia, t } from 'elysia'
import { ServicesModel } from './model'

export const services = new Elysia()
  .post('/services/collector', ({ query }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.adminPurchaseCollectorPushQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Push to purchase collector',
      operationId: 'admin.purchaseCollector.push',
    },
  })
  .get('/services/vies/:siren', ({ params }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.servicesViesGetParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['hidden'],
      summary: 'Get VIES database informations from SIREN',
      operationId: 'services.vies.get',
    },
  })
