import { Elysia } from 'elysia'
import {
  DemoAuthResponseSchema,
  DemoAuthVerifyResponseSchema,
  Response10Schema,
  Response11Schema,
  Response12Schema,
  Response7Schema,
  Response8Schema,
  Response9Schema,
} from '../../components/schemas'
import { SignupModel } from './model'

export const signup = new Elysia()
  .model({
    DemoAuthResponse: DemoAuthResponseSchema,
    DemoAuthVerifyResponse: DemoAuthVerifyResponseSchema,
    Response10: Response10Schema,
    Response11: Response11Schema,
    Response12: Response12Schema,
    Response7: Response7Schema,
    Response8: Response8Schema,
    Response9: Response9Schema,
  })
  .post('/signup/1/demoauthverify', ({ body }) => { throw new Error('Not implemented') }, {
    body: SignupModel.VerifyOTPIdBody,
    response: {
      200: 'DemoAuthVerifyResponse',
      400: SignupModel.VerifyOTPIdResponse400,
      401: SignupModel.VerifyOTPIdResponse401,
      500: SignupModel.VerifyOTPIdResponse500,
    },
    detail: {
      tags: ['DigiLocker Sign up APIs'],
      summary: 'Verify OTP',
      description:
        'This API is used to verify the OTP sent by DigiLocker during the sign up API call above.',
      operationId: 'Verify OTP id',
      security: [{ oauthsecurity: [] }],
    },
  })
  .post('/signup/2/demoauth', ({ body }) => { throw new Error('Not implemented') }, {
    body: SignupModel.SIGNUPIdBody,
    response: {
      200: 'DemoAuthResponse',
      400: SignupModel.SIGNUPIdResponse400,
      401: SignupModel.SIGNUPIdResponse401,
      500: SignupModel.SIGNUPIdResponse500,
    },
    detail: {
      tags: ['DigiLocker Sign up APIs'],
      summary: 'SIGN UP',
      description:
        'This API is used to validate Aadhaar details and verify the mobile number by generating an OTP. This API call, if successful, will be followed by verify OTP call by the partner application if the user is online or available to perform OTP validation as indicated in verification parameter',
      operationId: 'SIGN UP id',
      security: [{ oauthsecurity: [] }],
    },
  })
