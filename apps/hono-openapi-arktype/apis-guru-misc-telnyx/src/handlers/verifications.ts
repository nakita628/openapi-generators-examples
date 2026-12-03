import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CreateVerificationRequestCallSchema,
  CreateVerificationRequestFlashcallSchema,
  CreateVerificationRequestPSD2Schema,
  CreateVerificationRequestSMSSchema,
  CreateVerificationRequestWhatsappSchema,
  CreateVerificationResponseSchema,
  ListVerificationsResponseSchema,
  RetrieveVerificationResponseSchema,
  VerifyVerificationCodeRequestSchema,
  VerifyVerificationCodeResponseSchema,
  GenericErrorResponseResponse,
} from '../components'

export const verificationsHandler = new Hono()
  .get(
    '/verifications/by_phone_number/:phone_number',
    describeRoute({
      operationId: 'listVerifications',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListVerificationsResponseSchema) } },
          description: 'Expected verifications response to a valid request.',
        },
        '400': GenericErrorResponseResponse,
      },
      summary: 'List verifications by phone number',
      tags: ['Verify'],
    }),
    validator(
      'param',
      type({ phone_number: type('string').describe('+E164 formatted phone number.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/verifications/by_phone_number/:phone_number/actions/verify',
    describeRoute({
      operationId: 'verifyVerificationCode',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(VerifyVerificationCodeResponseSchema) },
          },
          description: 'Expected verify response to a valid request.',
        },
        '400': GenericErrorResponseResponse,
      },
      summary: 'Submit a verification code',
      tags: ['Verify'],
    }),
    validator(
      'param',
      type({ phone_number: type('string').describe('+E164 formatted phone number.') }),
    ),
    validator('json', VerifyVerificationCodeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/verifications/call',
    describeRoute({
      operationId: 'createVerificationCall',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CreateVerificationResponseSchema) } },
          description: 'Expected verifications response to a valid request.',
        },
        '400': GenericErrorResponseResponse,
      },
      summary: 'Trigger a Call verification',
      tags: ['Verify'],
    }),
    validator('json', CreateVerificationRequestCallSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/verifications/flashcall',
    describeRoute({
      operationId: 'createVerificationFlashcall',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CreateVerificationResponseSchema) } },
          description: 'Expected verifications response to a valid request.',
        },
        '400': GenericErrorResponseResponse,
      },
      summary: 'Trigger a Flash call verification',
      tags: ['Verify'],
    }),
    validator('json', CreateVerificationRequestFlashcallSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/verifications/psd2',
    describeRoute({
      operationId: 'createVerificationPSD2',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CreateVerificationResponseSchema) } },
          description: 'Expected verifications response to a valid request.',
        },
        '400': GenericErrorResponseResponse,
      },
      summary: 'Trigger a PSD2 verification',
      tags: ['Verify'],
    }),
    validator('json', CreateVerificationRequestPSD2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/verifications/sms',
    describeRoute({
      operationId: 'createVerificationSMS',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CreateVerificationResponseSchema) } },
          description: 'Expected verifications response to a valid request.',
        },
        '400': GenericErrorResponseResponse,
      },
      summary: 'Trigger a SMS verification',
      tags: ['Verify'],
    }),
    validator('json', CreateVerificationRequestSMSSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/verifications/whatsapp',
    describeRoute({
      operationId: 'createVerificationWhatsapp',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CreateVerificationResponseSchema) } },
          description: 'Expected verifications response to a valid request.',
        },
        '400': GenericErrorResponseResponse,
      },
      summary: 'Trigger a Whatsapp verification',
      tags: ['Verify'],
    }),
    validator('json', CreateVerificationRequestWhatsappSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/verifications/:verification_id',
    describeRoute({
      operationId: 'retrieveVerification',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RetrieveVerificationResponseSchema) } },
          description: 'Expected verifications response to a valid request.',
        },
        '400': GenericErrorResponseResponse,
      },
      summary: 'Retrieve a verification',
      tags: ['Verify'],
    }),
    validator('param', type({ verification_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
