import { Elysia, t } from 'elysia'
import { PassportsModel } from './model'

export const passports = new Elysia()
  .get('/passports/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PassportsModel.getPassportsByIdParams,
    response: { 200: t.Void() },
    detail: { tags: [], operationId: 'getPassportsById' },
  })
  .post('/passports/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PassportsModel.postPassportsByIdParams,
    body: PassportsModel.postPassportsByIdBody,
    response: { 200: t.Void() },
    detail: { tags: [], operationId: 'postPassportsById' },
  })
