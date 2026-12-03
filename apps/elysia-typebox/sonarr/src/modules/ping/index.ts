import { Elysia } from 'elysia'
import { PingResourceSchema } from '../../components/schemas'
import { PingModel } from './model'

export const ping = new Elysia()
  .model({ PingResource: PingResourceSchema })
  .get('/ping', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PingResource', 500: 'PingResource' },
    detail: { tags: ['Ping'], operationId: 'getPing' },
  })
  .head('/ping', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PingResource', 500: 'PingResource' },
    detail: { tags: ['Ping'], operationId: 'headPing' },
  })
