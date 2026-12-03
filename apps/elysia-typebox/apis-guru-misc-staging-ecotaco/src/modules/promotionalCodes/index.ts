import { Elysia, t } from 'elysia'
import { PromotionalCodesModel } from './model'

export const promotionalCodes = new Elysia()
  .get('/promotional_codes', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: PromotionalCodesModel.GetAllPromotionalCodesForUserHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Promotional Codes'],
      summary: 'Get all promotional codes for user',
      operationId: 'Get all promotional codes for user',
    },
  })
  .post('/promotional_codes', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: PromotionalCodesModel.AddAPromotionalCodeHeaders,
    response: { 201: t.Void() },
    detail: {
      tags: ['Promotional Codes'],
      summary: 'Add a promotional code',
      operationId: 'Add a promotional code',
    },
  })
