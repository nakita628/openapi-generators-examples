import { Elysia } from 'elysia'
import { RootModel } from './model'

export const root = new Elysia().get('/:address', ({ params }) => { throw new Error('Not implemented') }, {
  params: RootModel.getByAddressParams,
  response: { 200: RootModel.getByAddressResponse200 },
  detail: { tags: [], operationId: 'getByAddress' },
})
