import { Elysia, t } from 'elysia'
import { OpinionsModel } from './model'

export const opinions = new Elysia().post('/opinions', ({ body }) => { throw new Error('Not implemented') }, {
  body: OpinionsModel.postOpinionsBody,
  response: { 200: t.Void() },
  detail: { tags: [], operationId: 'postOpinions' },
})
