import { Elysia, t } from 'elysia'
import { NotificationStatusSchema } from '../../components/schemas'
import { StatusModel } from './model'

export const status = new Elysia()
  .model({ NotificationStatus: NotificationStatusSchema })
  .get('/status', () => { throw new Error('Not implemented') }, {
    response: { 200: 'NotificationStatus', default: t.Void() },
    detail: {
      tags: [],
      description: 'Get the unread/read counts for the current user.',
      operationId: 'GetStatus',
      security: [{}, { JWT: [] }],
    },
  })
