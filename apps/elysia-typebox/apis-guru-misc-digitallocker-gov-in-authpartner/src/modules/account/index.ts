import { Elysia } from 'elysia'
import { VerifyAccountResponseSchema } from '../../components/schemas'
import { AccountModel } from './model'

export const account = new Elysia()
  .model({ VerifyAccountResponse: VerifyAccountResponseSchema })
  .post('/account/1/pushuri', ({ body }) => { throw new Error('Not implemented') }, {
    body: AccountModel.PushURIToAccountIdBody,
    response: {
      200: AccountModel.PushURIToAccountIdResponse200,
      400: AccountModel.PushURIToAccountIdResponse400,
      401: AccountModel.PushURIToAccountIdResponse401,
      404: AccountModel.PushURIToAccountIdResponse404,
      500: AccountModel.PushURIToAccountIdResponse500,
    },
    detail: {
      tags: ['DigiLocker Meta APIs'],
      summary: 'Push URI to Account',
      description:
        'The API can use to push or delete a single URI into Digital Locker using DigiLocker Id acquired using Get User Details API. This API can be used to push the certificate details to Digital Locker as and when a certificate is generated in the issuer system. The issuing departments must register on DigiLocker as a registered Issuer and implement the requisite Issuer APIs as mentioned in Digital Locker Issuer API Specification document prior to pushing certificates using this API.',
      operationId: 'Push URI to Account id',
      security: [{ oauthsecurity: [] }],
    },
  })
  .post('/account/2/verify', ({ body }) => { throw new Error('Not implemented') }, {
    body: AccountModel.VerifyAccountIdBody,
    response: {
      200: 'VerifyAccountResponse',
      400: AccountModel.VerifyAccountIdResponse400,
      401: AccountModel.VerifyAccountIdResponse401,
      500: AccountModel.VerifyAccountIdResponse500,
    },
    detail: {
      tags: ['DigiLocker Meta APIs'],
      summary: 'Verify Account',
      description:
        'This API can be used to verify whether a mobile number or Aadhaar number is already registered with DigiLocker.',
      operationId: 'Verify Account id',
      security: [{ oauthsecurity: [] }],
    },
  })
