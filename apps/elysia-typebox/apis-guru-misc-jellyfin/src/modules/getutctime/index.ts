import { Elysia } from 'elysia'
import { UtcTimeResponseSchema } from '../../components/schemas'
import { GetutctimeModel } from './model'

export const getutctime = new Elysia()
  .model({ UtcTimeResponse: UtcTimeResponseSchema })
  .get('/GetUtcTime', () => { throw new Error('Not implemented') }, {
    response: { 200: 'UtcTimeResponse' },
    detail: {
      tags: ['TimeSync'],
      summary: 'Gets the current UTC time.',
      operationId: 'GetUtcTime',
    },
  })
