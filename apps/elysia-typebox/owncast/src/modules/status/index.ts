import { Elysia } from 'elysia'
import { StatusSchema } from '../../components/schemas'
import { StatusModel } from './model'

export const status = new Elysia()
  .model({ Status: StatusSchema })
  .get('/status', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Status' },
    detail: {
      tags: ['Internal'],
      summary: 'Get the status of the server',
      operationId: 'GetStatus',
    },
  })
