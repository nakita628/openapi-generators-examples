import { Elysia } from 'elysia'
import { SuccessStatusSchema } from '../../components/schemas'
import { ConfigModel } from './model'

export const config = new Elysia()
  .model({ SuccessStatus: SuccessStatusSchema })
  .post('/config', ({ body }) => { throw new Error('Not implemented') }, {
    body: ConfigModel.toggleSlowRequestLogBody,
    response: { 200: 'SuccessStatus' },
    detail: {
      tags: ['operations'],
      summary: 'Toggle Slow Request Log',
      description:
        'Enable logging of requests that take over a defined threshold of time. Default is `-1` which disables slow request logging. Slow requests are logged to the primary log file, with the prefix SLOW REQUEST.',
      operationId: 'toggleSlowRequestLog',
    },
  })
