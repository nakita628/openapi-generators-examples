import { Elysia } from 'elysia'
import {
  CheckErrorResponseSchema,
  CheckResponseSchema,
  EstimatedPriceMessagesSentSchema,
} from '../../components/schemas'
import { CheckModel } from './model'

export const check = new Elysia()
  .model({
    CheckErrorResponse: CheckErrorResponseSchema,
    CheckResponse: CheckResponseSchema,
    EstimatedPriceMessagesSent: EstimatedPriceMessagesSentSchema,
  })
  .post('/check/:format', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CheckModel.verifyCheckParams,
    body: CheckModel.verifyCheckBody,
    response: { 200: CheckModel.verifyCheckResponse200 },
    detail: {
      tags: [],
      summary: 'Verify Check',
      description:
        'Use Verify check to confirm that the PIN you received from your user matches the one sent by Vonage in your Verify request.\n\n1. Send the verification `code` that your user supplied, with the corresponding `request_id` from the Verify request.\n2. Check the `status` of the response to determine if the code the user supplied matches the one sent by Vonage.\n\n*Note that this endpoint is available by `GET` request as well as `POST`.*',
      operationId: 'verifyCheck',
    },
  })
