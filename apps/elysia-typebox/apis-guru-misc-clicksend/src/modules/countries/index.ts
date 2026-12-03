import { Elysia, t } from 'elysia'
import { CountriesModel } from './model'

export const countries = new Elysia().get('/countries', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: { tags: ['Countries'], summary: 'Get all Countries', operationId: 'Get all Countries' },
})
