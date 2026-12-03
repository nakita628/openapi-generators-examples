import { Elysia, t } from 'elysia'
import { Leg1Schema, AirtravelMultilegRequestSchema } from '../../components/schemas'
import { AirtravelmultilegModel } from './model'

export const airtravelmultileg = new Elysia()
  .model({ Leg1: Leg1Schema, AirtravelMultilegRequest: AirtravelMultilegRequestSchema })
  .post('/airtravelMultileg', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AirtravelMultilegRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['airtravelMultileg'],
      summary: 'airtravelMultileg',
      operationId: 'airtravelMultileg',
    },
  })
  .patch('/airtravelMultileg/confirmCarbonOffset', ({ body }) => { throw new Error('Not implemented') }, {
    body: AirtravelmultilegModel.confirmCarbonOffset3Body,
    response: { 200: t.Void() },
    detail: {
      tags: ['airtravelMultileg'],
      summary: 'confirmCarbonOffset',
      operationId: 'confirmCarbonOffset3',
    },
  })
  .patch('/airtravelMultileg/confirmPayment', ({ body }) => { throw new Error('Not implemented') }, {
    body: AirtravelmultilegModel.confirmPayment3Body,
    response: { 200: t.Void() },
    detail: {
      tags: ['airtravelMultileg'],
      summary: 'confirmPayment',
      operationId: 'confirmPayment3',
    },
  })
  .patch('/airtravelMultileg/confirmPlanting', ({ body }) => { throw new Error('Not implemented') }, {
    body: AirtravelmultilegModel.confirmsPlanting3Body,
    response: { 200: t.Void() },
    detail: {
      tags: ['airtravelMultileg'],
      summary: 'confirmPlanting',
      operationId: 'confirmsPlanting3',
    },
  })
  .patch('/airtravelMultileg/confirmTransaction', ({ body }) => { throw new Error('Not implemented') }, {
    body: AirtravelmultilegModel.confirmPaymentOfTransaction3Body,
    response: { 200: t.Void() },
    detail: {
      tags: ['airtravelMultileg'],
      summary: 'confirmTransaction',
      operationId: 'confirmPaymentOfTransaction3',
    },
  })
