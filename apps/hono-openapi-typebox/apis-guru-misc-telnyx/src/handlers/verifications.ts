import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const verificationsHandler = new Hono()
  .get(
    '/verifications/by_phone_number/:phone_number',
    describeRoute({
      operationId: 'listVerifications',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListVerificationsResponseSchema)),
            },
          },
          description: 'Expected verifications response to a valid request.',
        },
        '400': GenericErrorResponseResponse,
      },
      summary: 'List verifications by phone number',
      tags: ['Verify'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          phone_number: Type.String({
            description: '+E164 formatted phone number.',
            examples: ['+13035551234'],
          }),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(VerifyVerificationCodeResponseSchema)),
            },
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
      toStandardSchemaV1(
        Type.Object({
          phone_number: Type.String({
            description: '+E164 formatted phone number.',
            examples: ['+13035551234'],
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(VerifyVerificationCodeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/verifications/call',
    describeRoute({
      operationId: 'createVerificationCall',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateVerificationResponseSchema)),
            },
          },
          description: 'Expected verifications response to a valid request.',
        },
        '400': GenericErrorResponseResponse,
      },
      summary: 'Trigger a Call verification',
      tags: ['Verify'],
    }),
    validator('json', toStandardSchemaV1(CreateVerificationRequestCallSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/verifications/flashcall',
    describeRoute({
      operationId: 'createVerificationFlashcall',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateVerificationResponseSchema)),
            },
          },
          description: 'Expected verifications response to a valid request.',
        },
        '400': GenericErrorResponseResponse,
      },
      summary: 'Trigger a Flash call verification',
      tags: ['Verify'],
    }),
    validator('json', toStandardSchemaV1(CreateVerificationRequestFlashcallSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/verifications/psd2',
    describeRoute({
      operationId: 'createVerificationPSD2',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateVerificationResponseSchema)),
            },
          },
          description: 'Expected verifications response to a valid request.',
        },
        '400': GenericErrorResponseResponse,
      },
      summary: 'Trigger a PSD2 verification',
      tags: ['Verify'],
    }),
    validator('json', toStandardSchemaV1(CreateVerificationRequestPSD2Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/verifications/sms',
    describeRoute({
      operationId: 'createVerificationSMS',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateVerificationResponseSchema)),
            },
          },
          description: 'Expected verifications response to a valid request.',
        },
        '400': GenericErrorResponseResponse,
      },
      summary: 'Trigger a SMS verification',
      tags: ['Verify'],
    }),
    validator('json', toStandardSchemaV1(CreateVerificationRequestSMSSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/verifications/whatsapp',
    describeRoute({
      operationId: 'createVerificationWhatsapp',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateVerificationResponseSchema)),
            },
          },
          description: 'Expected verifications response to a valid request.',
        },
        '400': GenericErrorResponseResponse,
      },
      summary: 'Trigger a Whatsapp verification',
      tags: ['Verify'],
    }),
    validator('json', toStandardSchemaV1(CreateVerificationRequestWhatsappSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/verifications/:verification_id',
    describeRoute({
      operationId: 'retrieveVerification',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetrieveVerificationResponseSchema)),
            },
          },
          description: 'Expected verifications response to a valid request.',
        },
        '400': GenericErrorResponseResponse,
      },
      summary: 'Retrieve a verification',
      tags: ['Verify'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          verification_id: Type.String({
            format: 'uuid',
            examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
