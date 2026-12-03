import { Elysia, t } from 'elysia'
import { AreacodesModel } from './model'

export const areacodes = new Elysia().get('/areacodes', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: { tags: ['areacodes'], summary: 'List areacodes', operationId: 'getAreacodes' },
})
