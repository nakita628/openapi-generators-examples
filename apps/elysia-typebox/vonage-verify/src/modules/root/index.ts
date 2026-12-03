import { Elysia } from 'elysia'
import { RequestErrorResponseSchema, RequestResponseSchema } from '../../components/schemas'
import { RootModel } from './model'

export const root = new Elysia()
  .model({
    RequestErrorResponse: RequestErrorResponseSchema,
    RequestResponse: RequestResponseSchema,
  })
  .post('/:format', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RootModel.verifyRequestParams,
    body: RootModel.verifyRequestBody,
    response: { 200: RootModel.verifyRequestResponse200 },
    detail: {
      tags: ['Requests'],
      summary: 'Request a Verification',
      description:
        'Use Verify request to generate and send a PIN to your user:\n\n1. Create a request to send a verification code to your user.\n\n2. Check the `status` field in the response to ensure that your request was successful (zero is success).\n\n3. Use the `request_id` field in the response for the Verify check.\n\n*Note that this endpoint is available by `GET` request as well as `POST`.*',
      operationId: 'verifyRequest',
    },
  })
