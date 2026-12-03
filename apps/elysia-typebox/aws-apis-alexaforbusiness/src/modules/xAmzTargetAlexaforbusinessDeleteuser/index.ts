import { Elysia } from 'elysia'
import {
  ArnSchema,
  ConcurrentModificationExceptionSchema,
  DeleteUserRequestSchema,
  DeleteUserResponseSchema,
  EnrollmentIdSchema,
  NotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessDeleteuserModel } from './model'

export const xAmzTargetAlexaforbusinessDeleteuser = new Elysia()
  .model({
    Arn: ArnSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DeleteUserRequest: DeleteUserRequestSchema,
    DeleteUserResponse: DeleteUserResponseSchema,
    EnrollmentId: EnrollmentIdSchema,
    NotFoundException: NotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.DeleteUser', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAlexaforbusinessDeleteuserModel.DeleteUserHeaders,
    body: 'DeleteUserRequest',
    response: {
      200: 'DeleteUserResponse',
      480: 'NotFoundException',
      481: 'ConcurrentModificationException',
    },
    detail: {
      tags: [],
      description: 'Deletes a specified user by user ARN and enrollment ARN.',
      operationId: 'DeleteUser',
    },
  })
