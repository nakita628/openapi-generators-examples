import { Elysia } from 'elysia'
import { NamesModel } from './model'

export const names = new Elysia().get('/names', () => { throw new Error('Not implemented') }, {
  response: { 200: NamesModel.getNamesResponse200 },
  detail: { tags: [], operationId: 'getNames' },
})
