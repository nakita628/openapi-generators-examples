import { Elysia } from 'elysia'
import {
  ArnSchema,
  DeleteConferenceProviderRequestSchema,
  DeleteConferenceProviderResponseSchema,
  NotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessDeleteconferenceproviderModel } from './model'

export const xAmzTargetAlexaforbusinessDeleteconferenceprovider = new Elysia()
  .model({
    Arn: ArnSchema,
    DeleteConferenceProviderRequest: DeleteConferenceProviderRequestSchema,
    DeleteConferenceProviderResponse: DeleteConferenceProviderResponseSchema,
    NotFoundException: NotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.DeleteConferenceProvider', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAlexaforbusinessDeleteconferenceproviderModel.DeleteConferenceProviderHeaders,
    body: 'DeleteConferenceProviderRequest',
    response: { 200: 'DeleteConferenceProviderResponse', 480: 'NotFoundException' },
    detail: {
      tags: [],
      description: 'Deletes a conference provider.',
      operationId: 'DeleteConferenceProvider',
    },
  })
