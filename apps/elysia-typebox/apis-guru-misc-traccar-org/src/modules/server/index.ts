import { Elysia } from 'elysia'
import { ServerSchema } from '../../components/schemas'
import { ServerModel } from './model'

export const server = new Elysia()
  .model({ Server: ServerSchema })
  .get('/server', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Server' },
    detail: { tags: ['Server'], summary: 'Fetch Server information', operationId: 'getServer' },
  })
  .put('/server', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Server',
    response: { 200: 'Server' },
    detail: { tags: ['Server'], summary: 'Update Server information', operationId: 'putServer' },
  })
