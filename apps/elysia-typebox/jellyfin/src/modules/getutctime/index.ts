import { Elysia, t } from 'elysia'
import { UtcTimeResponseSchema } from '../../components/schemas'
import { GetutctimeModel } from './model'

export const getutctime = new Elysia()
  .model({ UtcTimeResponse: UtcTimeResponseSchema })
  .get('/GetUtcTime', () => { throw new Error('Not implemented') }, {
    response: { 200: 'UtcTimeResponse', 503: t.Void() },
    detail: { tags: ['System'], summary: 'Gets the current UTC time.', operationId: 'GetUtcTime' },
  })
