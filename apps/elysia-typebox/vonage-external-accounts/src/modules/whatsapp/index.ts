import { Elysia, t } from 'elysia'
import { _401ResponseSchema, WAAccountResponseSchema } from '../../components/schemas'
import { WhatsappModel } from './model'

export const whatsapp = new Elysia()
  .model({ _401Response: _401ResponseSchema, WAAccountResponse: WAAccountResponseSchema })
  .get('/whatsapp/:external_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WhatsappModel.GetWAAccountParams,
    response: { 200: 'WAAccountResponse', 401: '_401Response', 404: t.Void() },
    detail: {
      tags: ['WhatsApp'],
      summary: 'Retrieve a Whatsapp account',
      operationId: 'GetWAAccount',
      security: [{ bearerAuth: [] }, { basicAuth: [] }],
    },
  })
