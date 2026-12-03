import { Elysia, t } from 'elysia'
import { PostModel } from './model'

export const post = new Elysia().post('/post', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['HTTP Methods'],
    summary: "The request's POST parameters.",
    operationId: 'postPost',
  },
})
