import { Elysia } from 'elysia'
import { GetavailablelocalesModel } from './model'

export const getavailablelocales = new Elysia().get('/GetAvailableLocales', () => { throw new Error('Not implemented') }, {
  response: { 200: GetavailablelocalesModel.GetAvailableLocalesResponse200 },
  detail: {
    tags: [''],
    description: 'List of available localization cultures',
    operationId: '.GetAvailableLocales',
  },
})
