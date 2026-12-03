import { Elysia, t } from 'elysia'
import { V1Model } from './model'

export const v1 = new Elysia()
  .get('/v1/verification/result', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getV1VerificationResultQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Verify that an OTP sent by the Send SMS Verification API is valid.',
      operationId: 'getV1VerificationResult',
    },
  })
  .post('/v1/verification/send', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.postV1VerificationSendQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Send an SMS with verification code and a custom message for authentication purpose.',
      operationId: 'postV1VerificationSend',
    },
  })
