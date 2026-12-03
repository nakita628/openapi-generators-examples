import { Elysia } from 'elysia'
import {
  ActivationIdSchema,
  DeleteActivationRequestSchema,
  DeleteActivationResultSchema,
  InternalServerErrorSchema,
  InvalidActivationSchema,
  InvalidActivationIdSchema,
  TooManyUpdatesSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmDeleteactivationModel } from './model'

export const xAmzTargetAmazonssmDeleteactivation = new Elysia()
  .model({
    ActivationId: ActivationIdSchema,
    DeleteActivationRequest: DeleteActivationRequestSchema,
    DeleteActivationResult: DeleteActivationResultSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidActivation: InvalidActivationSchema,
    InvalidActivationId: InvalidActivationIdSchema,
    TooManyUpdates: TooManyUpdatesSchema,
  })
  .post('/#X-Amz-Target=AmazonSSM.DeleteActivation', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonssmDeleteactivationModel.DeleteActivationHeaders,
    body: 'DeleteActivationRequest',
    response: {
      200: 'DeleteActivationResult',
      480: 'InvalidActivationId',
      481: 'InvalidActivation',
      482: 'InternalServerError',
      483: 'TooManyUpdates',
    },
    detail: {
      tags: [],
      description:
        "Deletes an activation. You aren't required to delete an activation. If you delete an activation, you can no longer use it to register additional managed nodes. Deleting an activation doesn't de-register managed nodes. You must manually de-register managed nodes.",
      operationId: 'DeleteActivation',
    },
  })
