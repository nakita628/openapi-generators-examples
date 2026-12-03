import { Elysia, t } from 'elysia'
import { SubmitModel } from './model'

export const submit = new Elysia().post('/submit', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: { tags: [], operationId: 'postSubmit' },
})
