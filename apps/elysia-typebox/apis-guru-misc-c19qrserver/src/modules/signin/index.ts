import { Elysia, t } from 'elysia'
import {
  InvalidTokenSchema,
  KeyFailureSchema,
  SigninSchema,
  SigninResponseSchema,
  UserRecordSchema,
} from '../../components/schemas'
import { SigninModel } from './model'

export const signin = new Elysia()
  .model({
    InvalidToken: InvalidTokenSchema,
    KeyFailure: KeyFailureSchema,
    Signin: SigninSchema,
    SigninResponse: SigninResponseSchema,
    UserRecord: UserRecordSchema,
  })
  .post('/signin', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Signin',
    response: { 200: 'SigninResponse', 401: 'InvalidToken', 503: 'KeyFailure' },
    detail: {
      tags: ['Attendees signins'],
      description: 'Create a new signin record',
      operationId: 'postSignin',
    },
  })
  .get('/signin/:signinId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SigninModel.getSigninBySigninIdParams,
    response: { 200: 'Signin', 401: 'InvalidToken' },
    detail: {
      tags: ['Attendees signins'],
      summary: 'Retrieve the information associated with a signin record',
      description: 'Retrieve the information associated with a signin record\n',
      operationId: 'getSigninBySigninId',
    },
  })
  .put('/signin/:signinId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SigninModel.putSigninBySigninIdParams,
    body: 'Signin',
    response: { 200: 'UserRecord', 401: 'InvalidToken' },
    detail: {
      tags: ['Attendees signins'],
      summary: 'Update a signin record',
      description: 'Update a signin record\n',
      operationId: 'putSigninBySigninId',
    },
  })
  .delete('/signin/:signinId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SigninModel.deleteSigninBySigninIdParams,
    response: { 200: t.Void(), 401: 'InvalidToken' },
    detail: {
      tags: ['Attendees signins'],
      summary: 'Delete a signin record',
      description: 'Delete a signin record      \n',
      operationId: 'deleteSigninBySigninId',
    },
  })
