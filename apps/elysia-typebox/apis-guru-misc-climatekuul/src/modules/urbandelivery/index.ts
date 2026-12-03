import { Elysia, t } from 'elysia'
import { UrbandeliveryModel } from './model'

export const urbandelivery = new Elysia()
  .post('/urbanDelivery', ({ body }) => { throw new Error('Not implemented') }, {
    body: UrbandeliveryModel.urbanDeliveryBody,
    response: { 200: t.Void() },
    detail: { tags: ['UrbanDelivery'], summary: 'urbanDelivery', operationId: 'urbanDelivery' },
  })
  .patch('/urbanDelivery/confirmCarbonOffset', ({ body }) => { throw new Error('Not implemented') }, {
    body: UrbandeliveryModel.confirmCarbonOffsetBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['UrbanDelivery'],
      summary: 'confirmCarbonOffset',
      operationId: 'confirmCarbonOffset',
    },
  })
  .patch('/urbanDelivery/confirmPayment', ({ body }) => { throw new Error('Not implemented') }, {
    body: UrbandeliveryModel.confirmPaymentBody,
    response: { 200: t.Void() },
    detail: { tags: ['UrbanDelivery'], summary: 'confirmPayment', operationId: 'confirmPayment' },
  })
  .patch('/urbanDelivery/confirmPlanting', ({ body }) => { throw new Error('Not implemented') }, {
    body: UrbandeliveryModel.confirmsPlantingBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['UrbanDelivery'],
      summary: 'confirmPlanting',
      operationId: 'confirmsPlanting',
    },
  })
  .patch('/urbanDelivery/confirmTransaction', ({ body }) => { throw new Error('Not implemented') }, {
    body: UrbandeliveryModel.confirmPaymentOfTransactionBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['UrbanDelivery'],
      summary: 'confirmTransaction',
      operationId: 'confirmPaymentOfTransaction',
    },
  })
