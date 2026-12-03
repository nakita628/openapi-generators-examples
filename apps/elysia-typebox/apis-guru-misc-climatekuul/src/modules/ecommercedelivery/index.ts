import { Elysia, t } from 'elysia'
import { EcommercedeliveryModel } from './model'

export const ecommercedelivery = new Elysia()
  .post('/ecommerceDelivery', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: EcommercedeliveryModel.ecommerceDeliveryHeaders,
    body: EcommercedeliveryModel.ecommerceDeliveryBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['EcommerceDelivery'],
      summary: 'ecommerceDelivery',
      operationId: 'ecommerceDelivery',
    },
  })
  .patch('/ecommerceDelivery/confirmCarbonOffset', ({ body }) => { throw new Error('Not implemented') }, {
    body: EcommercedeliveryModel.confirmCarbonOffset1Body,
    response: { 200: t.Void() },
    detail: {
      tags: ['EcommerceDelivery'],
      summary: 'confirmCarbonOffset',
      operationId: 'confirmCarbonOffset1',
    },
  })
  .patch('/ecommerceDelivery/confirmPayment', ({ body }) => { throw new Error('Not implemented') }, {
    body: EcommercedeliveryModel.confirmPayment1Body,
    response: { 200: t.Void() },
    detail: {
      tags: ['EcommerceDelivery'],
      summary: 'confirmPayment',
      operationId: 'confirmPayment1',
    },
  })
  .patch('/ecommerceDelivery/confirmPlanting', ({ body }) => { throw new Error('Not implemented') }, {
    body: EcommercedeliveryModel.confirmsPlanting2Body,
    response: { 200: t.Void() },
    detail: {
      tags: ['EcommerceDelivery'],
      summary: 'confirmPlanting',
      operationId: 'confirmsPlanting2',
    },
  })
  .patch('/ecommerceDelivery/confirmTransaction', ({ body }) => { throw new Error('Not implemented') }, {
    body: EcommercedeliveryModel.confirmPaymentOfTransaction1Body,
    response: { 200: t.Void() },
    detail: {
      tags: ['EcommerceDelivery'],
      summary: 'confirmTransaction',
      operationId: 'confirmPaymentOfTransaction1',
    },
  })
