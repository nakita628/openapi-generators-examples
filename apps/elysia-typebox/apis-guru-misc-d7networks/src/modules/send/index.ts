import { Elysia, t } from 'elysia'
import { SendSMSRequestSchema } from '../../components/schemas'
import { SendModel } from './model'

export const send = new Elysia()
  .model({ SendSMSRequest: SendSMSRequestSchema })
  .post('/send', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: SendModel.SendPostHeaders,
    body: 'SendSMSRequest',
    response: { 200: t.Void(), 500: SendModel.SendPostResponse500 },
    detail: {
      tags: [],
      summary: 'SendSMS',
      description: 'Send SMS  to recipients using D7 SMS Gateway',
      operationId: 'SendPost',
    },
  })
