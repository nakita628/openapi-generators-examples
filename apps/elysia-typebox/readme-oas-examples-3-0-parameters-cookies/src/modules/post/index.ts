import { Elysia, t } from 'elysia'
import { PostModel } from './model'

export const post = new Elysia().post('/post', ({ cookie }) => { throw new Error('Not implemented') }, {
  cookie: PostModel.postPostCookie,
  response: { 200: t.Void() },
  detail: { tags: [], operationId: 'postPost' },
})
