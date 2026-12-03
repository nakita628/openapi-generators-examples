import { Elysia } from 'elysia'
import {
  InternalServerErrorExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  SignOutUserResponseSchema,
  TooManyRequestsExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { SignoutuserModel } from './model'

export const signoutuser = new Elysia()
  .model({
    InternalServerErrorException: InternalServerErrorExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SignOutUserResponse: SignOutUserResponseSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .post('/signOutUser', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: SignoutuserModel.SignOutUserHeaders,
    body: SignoutuserModel.SignOutUserBody,
    response: {
      200: 'SignOutUserResponse',
      480: 'UnauthorizedException',
      481: 'InternalServerErrorException',
      482: 'InvalidRequestException',
      483: 'ResourceNotFoundException',
      484: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        'Signs the user out from all of their devices. The user can sign in again if they have valid credentials.',
      operationId: 'SignOutUser',
    },
  })
