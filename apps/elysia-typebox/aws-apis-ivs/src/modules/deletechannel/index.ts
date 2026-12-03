import { Elysia, t } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  PendingVerificationSchema,
  ResourceNotFoundExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { DeletechannelModel } from './model'

export const deletechannel = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    PendingVerification: PendingVerificationSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/DeleteChannel', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DeletechannelModel.DeleteChannelHeaders,
    body: DeletechannelModel.DeleteChannelBody,
    response: {
      204: t.Void(),
      480: 'ResourceNotFoundException',
      481: 'AccessDeniedException',
      482: 'ValidationException',
      483: 'PendingVerification',
      484: 'ConflictException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified channel and its associated stream keys.</p> <p>If you try to delete a live channel, you will get an error (409 ConflictException). To delete a channel that is live, call <a>StopStream</a>, wait for the Amazon EventBridge "Stream End" event (to verify that the stream\'s state is no longer Live), then call DeleteChannel. (See <a href="https://docs.aws.amazon.com/ivs/latest/userguide/eventbridge.html"> Using EventBridge with Amazon IVS</a>.) </p>',
      operationId: 'DeleteChannel',
    },
  })
