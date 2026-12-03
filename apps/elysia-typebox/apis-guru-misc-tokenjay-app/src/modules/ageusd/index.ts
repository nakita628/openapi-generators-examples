import { Elysia, t } from 'elysia'
import { AgeusdModel } from './model'

export const ageusd = new Elysia().get('/ageusd/info', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void(), 409: t.Void() },
  detail: {
    tags: ['ageUsd'],
    summary: 'Returns state of AgeUSD at this moment',
    operationId: 'getAgeUsdInfo',
  },
})
