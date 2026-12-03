import { Elysia } from 'elysia'
import {
  CreateVerificationRequestCallSchema,
  CreateVerificationRequestFlashcallSchema,
  CreateVerificationRequestPSD2Schema,
  CreateVerificationRequestSMSSchema,
  CreateVerificationRequestWhatsappSchema,
  CreateVerificationResponseSchema,
  CurrenciesSchema,
  ErrorSchema,
  ErrorsSchema,
  ListVerificationsResponseSchema,
  MetaSchema,
  RetrieveVerificationResponseSchema,
  VerificationSchema,
  VerificationRecordTypeSchema,
  VerificationStatusSchema,
  VerificationTypeSchema,
  VerifyVerificationCodeRequestSchema,
  VerifyVerificationCodeResponseSchema,
} from '../../components/schemas'
import { VerificationsModel } from './model'

export const verifications = new Elysia()
  .model({
    CreateVerificationRequestCall: CreateVerificationRequestCallSchema,
    CreateVerificationRequestFlashcall: CreateVerificationRequestFlashcallSchema,
    CreateVerificationRequestPSD2: CreateVerificationRequestPSD2Schema,
    CreateVerificationRequestSMS: CreateVerificationRequestSMSSchema,
    CreateVerificationRequestWhatsapp: CreateVerificationRequestWhatsappSchema,
    CreateVerificationResponse: CreateVerificationResponseSchema,
    Currencies: CurrenciesSchema,
    Error: ErrorSchema,
    Errors: ErrorsSchema,
    ListVerificationsResponse: ListVerificationsResponseSchema,
    Meta: MetaSchema,
    RetrieveVerificationResponse: RetrieveVerificationResponseSchema,
    Verification: VerificationSchema,
    VerificationRecordType: VerificationRecordTypeSchema,
    VerificationStatus: VerificationStatusSchema,
    VerificationType: VerificationTypeSchema,
    VerifyVerificationCodeRequest: VerifyVerificationCodeRequestSchema,
    VerifyVerificationCodeResponse: VerifyVerificationCodeResponseSchema,
  })
  .get('/verifications/by_phone_number/:phone_number', ({ params }) => { throw new Error('Not implemented') }, {
    params: VerificationsModel.listVerificationsParams,
    response: { 200: 'ListVerificationsResponse', 400: 'Errors' },
    detail: {
      tags: ['Verify'],
      summary: 'List verifications by phone number',
      operationId: 'listVerifications',
    },
  })
  .post('/verifications/by_phone_number/:phone_number/actions/verify', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: VerificationsModel.verifyVerificationCodeParams,
    body: 'VerifyVerificationCodeRequest',
    response: { 200: 'VerifyVerificationCodeResponse', 400: 'Errors' },
    detail: {
      tags: ['Verify'],
      summary: 'Submit a verification code',
      operationId: 'verifyVerificationCode',
    },
  })
  .post('/verifications/call', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateVerificationRequestCall',
    response: { 200: 'CreateVerificationResponse', 400: 'Errors' },
    detail: {
      tags: ['Verify'],
      summary: 'Trigger a Call verification',
      operationId: 'createVerificationCall',
    },
  })
  .post('/verifications/flashcall', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateVerificationRequestFlashcall',
    response: { 200: 'CreateVerificationResponse', 400: 'Errors' },
    detail: {
      tags: ['Verify'],
      summary: 'Trigger a Flash call verification',
      operationId: 'createVerificationFlashcall',
    },
  })
  .post('/verifications/psd2', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateVerificationRequestPSD2',
    response: { 200: 'CreateVerificationResponse', 400: 'Errors' },
    detail: {
      tags: ['Verify'],
      summary: 'Trigger a PSD2 verification',
      operationId: 'createVerificationPSD2',
    },
  })
  .post('/verifications/sms', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateVerificationRequestSMS',
    response: { 200: 'CreateVerificationResponse', 400: 'Errors' },
    detail: {
      tags: ['Verify'],
      summary: 'Trigger a SMS verification',
      operationId: 'createVerificationSMS',
    },
  })
  .post('/verifications/whatsapp', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateVerificationRequestWhatsapp',
    response: { 200: 'CreateVerificationResponse', 400: 'Errors' },
    detail: {
      tags: ['Verify'],
      summary: 'Trigger a Whatsapp verification',
      operationId: 'createVerificationWhatsapp',
    },
  })
  .get('/verifications/:verification_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: VerificationsModel.retrieveVerificationParams,
    response: { 200: 'RetrieveVerificationResponse', 400: 'Errors' },
    detail: {
      tags: ['Verify'],
      summary: 'Retrieve a verification',
      operationId: 'retrieveVerification',
    },
  })
