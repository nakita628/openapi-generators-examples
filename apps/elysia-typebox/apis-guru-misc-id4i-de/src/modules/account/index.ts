import { Elysia, t } from 'elysia'
import {
  ApiErrorSchema,
  CompleteUserRegistrationRequestSchema,
  PasswordResetRequestSchema,
  PasswordResetVerificationRequestSchema,
  RegistrationVerificationTokenPresentationSchema,
  SimpleMessageResponseSchema,
  UserRegistrationRequestSchema,
  UserRegistrationResponseSchema,
} from '../../components/schemas'
import { AccountModel } from './model'

export const account = new Elysia()
  .model({
    ApiError: ApiErrorSchema,
    CompleteUserRegistrationRequest: CompleteUserRegistrationRequestSchema,
    PasswordResetRequest: PasswordResetRequestSchema,
    PasswordResetVerificationRequest: PasswordResetVerificationRequestSchema,
    RegistrationVerificationTokenPresentation: RegistrationVerificationTokenPresentationSchema,
    SimpleMessageResponse: SimpleMessageResponseSchema,
    UserRegistrationRequest: UserRegistrationRequestSchema,
    UserRegistrationResponse: UserRegistrationResponseSchema,
  })
  .put('/account/password', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PasswordResetVerificationRequest',
    response: {
      200: 'SimpleMessageResponse',
      202: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      405: 'ApiError',
      406: 'ApiError',
      409: 'ApiError',
      415: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Accounts'],
      summary: 'Verify password reset',
      description: 'Setting a new password and verifying the request to set the password.',
      operationId: 'verifyPasswordReset',
    },
  })
  .post('/account/password', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PasswordResetRequest',
    response: {
      200: 'SimpleMessageResponse',
      201: t.Void(),
      202: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      405: 'ApiError',
      406: 'ApiError',
      409: 'ApiError',
      415: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Accounts'],
      summary: 'Request password reset',
      description: 'Requesting a reset for a new password. ',
      operationId: 'requestPasswordReset',
    },
  })
  .put('/account/registration', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CompleteUserRegistrationRequest',
    response: {
      200: t.Void(),
      202: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      405: 'ApiError',
      406: 'ApiError',
      409: 'ApiError',
      415: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Accounts'],
      summary: 'Complete registration',
      description:
        'Completing a registration e.g. for invited users. Finish registration with a username and a password.',
      operationId: 'completeRegistration',
    },
  })
  .post('/account/registration', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserRegistrationRequest',
    response: {
      200: 'UserRegistrationResponse',
      201: t.Void(),
      202: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      405: 'ApiError',
      406: 'ApiError',
      409: 'ApiError',
      415: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Accounts'],
      summary: 'Register user',
      description: 'Registering a new user.',
      operationId: 'registerUser',
    },
  })
  .post('/account/verification', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RegistrationVerificationTokenPresentation',
    response: {
      200: t.Void(),
      201: t.Void(),
      202: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      405: 'ApiError',
      406: 'ApiError',
      409: 'ApiError',
      415: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Accounts'],
      summary: 'Verify registration',
      description: 'Verifies a new user registration.',
      operationId: 'verifyUserRegistration',
    },
  })
