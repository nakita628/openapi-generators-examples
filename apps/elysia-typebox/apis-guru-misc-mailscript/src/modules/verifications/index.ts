import { Elysia, t } from 'elysia'
import {
  AddEmailVerificationRequestSchema,
  AddSmsVerificationRequestSchema,
  AddVerificationResponseSchema,
  ErrorResponseSchema,
  GetAllVerificationsResponseSchema,
  VerificationEmailSchema,
  VerificationSmsSchema,
  VerifyEmailRequestSchema,
  VerifySmsRequestSchema,
} from '../../components/schemas'
import { VerificationsModel } from './model'

export const verifications = new Elysia()
  .model({
    AddEmailVerificationRequest: AddEmailVerificationRequestSchema,
    AddSmsVerificationRequest: AddSmsVerificationRequestSchema,
    AddVerificationResponse: AddVerificationResponseSchema,
    ErrorResponse: ErrorResponseSchema,
    GetAllVerificationsResponse: GetAllVerificationsResponseSchema,
    VerificationEmail: VerificationEmailSchema,
    VerificationSms: VerificationSmsSchema,
    VerifyEmailRequest: VerifyEmailRequestSchema,
    VerifySmsRequest: VerifySmsRequestSchema,
  })
  .get('/verifications', () => { throw new Error('Not implemented') }, {
    response: { 200: 'GetAllVerificationsResponse', 403: 'ErrorResponse' },
    detail: {
      tags: ['verifications'],
      summary: 'Get all verificats for the user',
      operationId: 'getAllVerifications',
    },
  })
  .post('/verifications', ({ body }) => { throw new Error('Not implemented') }, {
    body: VerificationsModel.addVerificationBody,
    response: { 201: 'AddVerificationResponse', 400: 'ErrorResponse', 403: 'ErrorResponse' },
    detail: {
      tags: ['verifications'],
      summary: 'Start verification process for external email address or sms number',
      operationId: 'addVerification',
    },
  })
  .post('/verifications/:verification/verify', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: VerificationsModel.verifyParams,
    body: VerificationsModel.verifyBody,
    response: { 200: t.Void(), 400: 'ErrorResponse', 403: 'ErrorResponse', 404: 'ErrorResponse' },
    detail: {
      tags: ['verifications'],
      summary: 'Verify an email address or sms number with a code',
      operationId: 'verify',
    },
  })
