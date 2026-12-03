import { Elysia } from 'elysia'
import { ControlErrorResponseSchema, ControlResponseSchema } from '../../components/schemas'
import { ControlModel } from './model'

export const control = new Elysia()
  .model({
    ControlErrorResponse: ControlErrorResponseSchema,
    ControlResponse: ControlResponseSchema,
  })
  .post('/control/:format', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ControlModel.verifyControlParams,
    body: ControlModel.verifyControlBody,
    response: { 200: ControlModel.verifyControlResponse200 },
    detail: {
      tags: [],
      summary: 'Verify Control',
      description:
        'Control the progress of your Verify requests. To cancel an existing Verify request, or to trigger the next verification event:\n\n\n1. Send a Verify control request with the appropriate command (`cmd`) for what you want to achieve.\n\n2. Check the `status` in the response.\n\n\n*Note that this endpoint is available by `GET` request as well as `POST`.*',
      operationId: 'verifyControl',
    },
  })
