import { Elysia } from 'elysia'
import {
  ArnSchema,
  ConcurrentModificationExceptionSchema,
  DeleteProfileRequestSchema,
  DeleteProfileResponseSchema,
  NotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessDeleteprofileModel } from './model'

export const xAmzTargetAlexaforbusinessDeleteprofile = new Elysia()
  .model({
    Arn: ArnSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DeleteProfileRequest: DeleteProfileRequestSchema,
    DeleteProfileResponse: DeleteProfileResponseSchema,
    NotFoundException: NotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.DeleteProfile', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAlexaforbusinessDeleteprofileModel.DeleteProfileHeaders,
    body: 'DeleteProfileRequest',
    response: {
      200: 'DeleteProfileResponse',
      480: 'NotFoundException',
      481: 'ConcurrentModificationException',
    },
    detail: {
      tags: [],
      description: 'Deletes a room profile by the profile ARN.',
      operationId: 'DeleteProfile',
    },
  })
