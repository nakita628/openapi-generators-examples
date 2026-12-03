import { Elysia, t } from 'elysia'
import { IsAliveModel } from './model'

export const isAlive = new Elysia()
  .get('/is-alive/ping', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: { tags: [], operationId: 'isAlive' },
  })
  .get('/is-alive/ver', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: { tags: [], operationId: 'version' },
  })
