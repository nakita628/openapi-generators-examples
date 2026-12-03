import { Elysia, t } from 'elysia'
import { PatchModel } from './model'

export const patch = new Elysia().patch('/patch', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['HTTP Methods'],
    summary: "The request's PATCH parameters.",
    operationId: 'patchPatch',
  },
})
