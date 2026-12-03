import { Elysia } from 'elysia'
import { RequestErrorResponseSchema, RequestResponseSchema } from '../../components/schemas'
import { Psd2Model } from './model'

export const psd2 = new Elysia()
  .model({
    RequestErrorResponse: RequestErrorResponseSchema,
    RequestResponse: RequestResponseSchema,
  })
  .post('/psd2/:format', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: Psd2Model.verifyRequestWithPSD2Params,
    body: Psd2Model.verifyRequestWithPSD2Body,
    response: { 200: Psd2Model.verifyRequestWithPSD2Response200 },
    detail: {
      tags: [],
      summary: 'PSD2 (Payment Services Directive 2) Request',
      description:
        'Use Verify request to generate and send a PIN to your user to authorize a payment:\n1. Create a request to send a verification code to your user.\n2. Check the `status` field in the response to ensure that your request was successful (zero is success).\n3. Use the `request_id` field in the response for the Verify check.\n(Please note that XML format is not supported for the Payment Services Directive endpoint at this time.)',
      operationId: 'verifyRequestWithPSD2',
    },
  })
