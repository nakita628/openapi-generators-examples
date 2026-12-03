import { Elysia } from 'elysia'
import { MotdMotdSchema } from '../../components/schemas'
import { MotdModel } from './model'

export const motd = new Elysia()
  .model({ MotdMotd: MotdMotdSchema })
  .get('/motd', () => { throw new Error('Not implemented') }, {
    response: { 200: 'MotdMotd' },
    detail: {
      tags: ['motd'],
      summary: 'fetches the message of the day',
      description: '**Access policy**: restricted',
      operationId: 'MOTD',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
