import { Elysia, t } from 'elysia'
import { PortingModel } from './model'

export const porting = new Elysia().get('/porting', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: { tags: ['porting'], summary: 'List ported numbers', operationId: 'getPorting' },
})
