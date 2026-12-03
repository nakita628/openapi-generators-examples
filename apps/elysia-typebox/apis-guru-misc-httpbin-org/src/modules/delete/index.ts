import { Elysia, t } from 'elysia'
import { DeleteModel } from './model'

export const deleteModule = new Elysia().delete('/delete', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['HTTP Methods'],
    summary: "The request's DELETE parameters.",
    operationId: 'deleteDelete',
  },
})
