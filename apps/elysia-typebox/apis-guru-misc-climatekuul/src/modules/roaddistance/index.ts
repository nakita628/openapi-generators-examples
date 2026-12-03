import { Elysia, t } from 'elysia'
import { RoaddistanceModel } from './model'

export const roaddistance = new Elysia()
  .post('/roadDistance', ({ body }) => { throw new Error('Not implemented') }, {
    body: RoaddistanceModel.roadDistanceBody,
    response: { 200: t.Void() },
    detail: { tags: ['RoadDistance'], summary: 'RoadDistance', operationId: 'roadDistance' },
  })
  .patch('/roadDistance/confirmCarbonOffset', ({ body }) => { throw new Error('Not implemented') }, {
    body: RoaddistanceModel.confirmCarbonOffset5Body,
    response: { 200: t.Void() },
    detail: {
      tags: ['RoadDistance'],
      summary: 'confirmCarbonOffset',
      operationId: 'confirmCarbonOffset5',
    },
  })
  .patch('/roadDistance/confirmPayment', ({ body }) => { throw new Error('Not implemented') }, {
    body: RoaddistanceModel.confirmPayment5Body,
    response: { 200: t.Void() },
    detail: { tags: ['RoadDistance'], summary: 'confirmPayment', operationId: 'confirmPayment5' },
  })
  .patch('/roadDistance/confirmPlanting', ({ body }) => { throw new Error('Not implemented') }, {
    body: RoaddistanceModel.confirmsPlanting5Body,
    response: { 200: t.Void() },
    detail: {
      tags: ['RoadDistance'],
      summary: 'confirmPlanting',
      operationId: 'confirmsPlanting5',
    },
  })
  .patch('/roadDistance/confirmTransaction', ({ body }) => { throw new Error('Not implemented') }, {
    body: RoaddistanceModel.confirmPaymentOfTransaction5Body,
    response: { 200: t.Void() },
    detail: {
      tags: ['RoadDistance'],
      summary: 'confirmTransaction',
      operationId: 'confirmPaymentOfTransaction5',
    },
  })
