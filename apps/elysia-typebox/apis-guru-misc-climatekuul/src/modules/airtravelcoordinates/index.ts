import { Elysia, t } from 'elysia'
import { AirtravelcoordinatesModel } from './model'

export const airtravelcoordinates = new Elysia()
  .post('/airtravelCoordinates', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AirtravelcoordinatesModel.airtravelCoordinatesHeaders,
    body: AirtravelcoordinatesModel.airtravelCoordinatesBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['AirtravelCoordinates'],
      summary: 'airtravelCoordinates',
      operationId: 'airtravelCoordinates',
    },
  })
  .patch('/airtravelCoordinates/confirmCarbonOffset', ({ body }) => { throw new Error('Not implemented') }, {
    body: AirtravelcoordinatesModel.confirmCarbonOffset4Body,
    response: { 200: t.Void() },
    detail: {
      tags: ['AirtravelCoordinates'],
      summary: 'confirmCarbonOffset',
      operationId: 'confirmCarbonOffset4',
    },
  })
  .patch('/airtravelCoordinates/confirmPayment', ({ body }) => { throw new Error('Not implemented') }, {
    body: AirtravelcoordinatesModel.confirmPayment4Body,
    response: { 200: t.Void() },
    detail: {
      tags: ['AirtravelCoordinates'],
      summary: 'confirmPayment',
      operationId: 'confirmPayment4',
    },
  })
  .patch('/airtravelCoordinates/confirmPlanting', ({ body }) => { throw new Error('Not implemented') }, {
    body: AirtravelcoordinatesModel.confirmsPlanting4Body,
    response: { 200: t.Void() },
    detail: {
      tags: ['AirtravelCoordinates'],
      summary: 'confirmPlanting',
      operationId: 'confirmsPlanting4',
    },
  })
  .patch('/airtravelCoordinates/confirmTransaction', ({ body }) => { throw new Error('Not implemented') }, {
    body: AirtravelcoordinatesModel.confirmPaymentOfTransaction4Body,
    response: { 200: t.Void() },
    detail: {
      tags: ['AirtravelCoordinates'],
      summary: 'confirmTransaction',
      operationId: 'confirmPaymentOfTransaction4',
    },
  })
