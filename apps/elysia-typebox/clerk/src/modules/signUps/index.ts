import { Elysia } from 'elysia'
import {
  ClerkErrorSchema,
  ClerkErrorsSchema,
  SignUpSchema,
  SignUpVerificationSchema,
  SignUpVerificationsSchema,
} from '../../components/schemas'
import { SignUpsModel } from './model'

export const signUps = new Elysia()
  .model({
    ClerkError: ClerkErrorSchema,
    ClerkErrors: ClerkErrorsSchema,
    SignUp: SignUpSchema,
    SignUpVerification: SignUpVerificationSchema,
    SignUpVerifications: SignUpVerificationsSchema,
  })
  .get('/sign_ups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SignUpsModel.GetSignUpParams,
    response: { 200: 'SignUp', 403: 'ClerkErrors' },
    detail: {
      tags: ['Sign Ups'],
      summary: 'Retrieve a sign-up by ID',
      description: 'Retrieve the details of the sign-up with the given ID',
      operationId: 'GetSignUp',
    },
  })
  .patch('/sign_ups/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SignUpsModel.UpdateSignUpParams,
    body: SignUpsModel.UpdateSignUpBody,
    response: { 200: 'SignUp', 403: 'ClerkErrors' },
    detail: {
      tags: ['Sign Ups'],
      summary: 'Update a sign-up',
      description: 'Update the sign-up with the given ID',
      operationId: 'UpdateSignUp',
    },
  })
