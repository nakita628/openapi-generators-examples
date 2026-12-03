import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        phone_number: v.pipe(
          v.string(),
          v.description('+E164 formatted phone number.'),
          v.metadata({ examples: ['+13035551234'] }),
        ),
      }),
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
      v.object({
        phone_number: v.pipe(
          v.string(),
          v.description('+E164 formatted phone number.'),
          v.metadata({ examples: ['+13035551234'] }),
        ),
      }),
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
    validator(
      'param',
      v.object({
        verification_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
