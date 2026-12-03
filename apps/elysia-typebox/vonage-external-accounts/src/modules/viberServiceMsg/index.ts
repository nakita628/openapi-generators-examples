import { Elysia, t } from 'elysia'
import { _401ResponseSchema, VSMAccountResponseSchema } from '../../components/schemas'
import { ViberServiceMsgModel } from './model'

export const viberServiceMsg = new Elysia()
  .model({ _401Response: _401ResponseSchema, VSMAccountResponse: VSMAccountResponseSchema })
  .get('/viber_service_msg/:external_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ViberServiceMsgModel.GetVSMAccountParams,
    response: { 200: 'VSMAccountResponse', 401: '_401Response', 404: t.Void() },
    detail: {
      tags: ['Viber Service Message'],
      summary: 'Retrieve a Viber Service Message account',
      operationId: 'GetVSMAccount',
      security: [{ bearerAuth: [] }, { basicAuth: [] }],
    },
  })
