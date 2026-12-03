import { Elysia, t } from 'elysia'
import { BulkSMSRequestSchema, MessageSchema } from '../../components/schemas'
import { SendbatchModel } from './model'

export const sendbatch = new Elysia()
  .model({ BulkSMSRequest: BulkSMSRequestSchema, Message: MessageSchema })
  .post('/sendbatch', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: SendbatchModel.SendbatchPostHeaders,
    body: 'BulkSMSRequest',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Bulk SMS',
      description: 'Send Bulk SMS  to multiple recipients using D7 SMS Gateway',
      operationId: 'SendbatchPost',
    },
  })
