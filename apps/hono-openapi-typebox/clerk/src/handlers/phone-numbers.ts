import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ClerkErrorsResponse,
  AuthenticationInvalidResponse,
  UnprocessableEntityResponse,
  ResourceNotFoundResponse,
  AuthorizationInvalidResponse,
  DeletedObjectResponse,
  VerificationResponseResponse,
  PhoneNumberResponse,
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

export const phoneNumbersHandler = new Hono()
  .post(
    '/phone_numbers',
    describeRoute({
      operationId: 'CreatePhoneNumber',
      tags: ['Phone Numbers'],
      summary: 'Create a phone number',
      description: 'Create a new phone number',
      responses: {
        '200': PhoneNumberResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          user_id: Type.String({ description: 'The ID representing the user' }),
          phone_number: Type.String({
            description:
              'The new phone number. Must adhere to the E.164 standard for phone number format.',
          }),
          verified: Type.Optional(
            Type.Union([
              Type.Boolean({
                description: 'When created, the phone number will be marked as verified.',
              }),
              Type.Null(),
            ]),
          ),
          primary: Type.Optional(
            Type.Union([
              Type.Boolean({
                description:
                  'Create this phone number as the primary phone number for the user. Default: false, unless it is the first phone number.',
              }),
              Type.Null(),
            ]),
          ),
          reserved_for_second_factor: Type.Optional(
            Type.Union([
              Type.Boolean({
                description:
                  'Create this phone number as reserved for multi-factor authentication. The phone number must also be verified.\nIf there are no other reserved second factors, the phone number will be set as the default second factor.',
              }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone_numbers/:phone_number_id',
    describeRoute({
      operationId: 'GetPhoneNumber',
      tags: ['Phone Numbers'],
      summary: 'Retrieve a phone number',
      description: 'Returns the details of a phone number',
      responses: {
        '200': PhoneNumberResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ phone_number_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone_numbers/:phone_number_id',
    describeRoute({
      operationId: 'DeletePhoneNumber',
      tags: ['Phone Numbers'],
      summary: 'Delete a phone number',
      description: 'Delete the phone number with the given ID',
      responses: {
        '200': DeletedObjectResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ phone_number_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone_numbers/:phone_number_id',
    describeRoute({
      operationId: 'UpdatePhoneNumber',
      tags: ['Phone Numbers'],
      summary: 'Update a phone number',
      description: 'Updates a phone number',
      responses: {
        '200': PhoneNumberResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ phone_number_id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          verified: Type.Optional(
            Type.Union([
              Type.Boolean({ description: 'The phone number will be marked as verified.' }),
              Type.Null(),
            ]),
          ),
          primary: Type.Optional(
            Type.Union([
              Type.Boolean({
                description: 'Set this phone number as the primary phone number for the user.',
              }),
              Type.Null(),
            ]),
          ),
          reserved_for_second_factor: Type.Optional(
            Type.Union([
              Type.Boolean({
                description:
                  'Set this phone number as reserved for multi-factor authentication.\nThe phone number must also be verified.\nIf there are no other reserved second factors, the phone number will be set as the default second factor.',
              }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone_numbers/:phone_number_id/prepare_verification',
    describeRoute({
      operationId: 'PreparePhoneNumberVerification',
      summary: 'Send a verification code to a phone number',
      description:
        'Sends a one-time code to the given phone number so that a backend can\nverify the user controls it (for example, in a custom, backend-driven\nsign-in flow). The code is tracked on its own verification; confirm it\nwith attempt_verification.',
      tags: ['Phone Numbers'],
      responses: {
        '200': VerificationResponseResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '429': ClerkErrorsResponse,
        '500': ClerkErrorsResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ phone_number_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone_numbers/:phone_number_id/attempt_verification',
    describeRoute({
      operationId: 'AttemptPhoneNumberVerification',
      summary: 'Verify a code sent to a phone number',
      description:
        'Checks a one-time code against the verification identified by\nverification_id, and returns the verification with its updated status\n(`verified`, `unverified`, `expired`, or `failed`) and attempt count, so a\nbackend driving its own frontend can react on every attempt — an incorrect\nor expired code is reported through the status, not as an error. Resubmitting\na verification whose code was already accepted is rejected with a\n`verification_already_verified` error. If the code for this verification\ncould not be sent (the SMS provider refused or failed the send after\nprepare_verification had returned), the attempt is rejected with a\n`verification_code_not_sent` error and no attempt is counted; call\nprepare_verification again to send a new code. If too many codes have been\nchecked for this phone number recently, the attempt is rejected with a\n`verification_code_too_many_attempts` error and no attempt is counted; the\nlimit is per phone number, so wait for the `Retry-After` period rather than\nsending a new code. If the code\nis correct and the phone number is not already verified, it is also marked\nas verified as a side effect (just as it would be in a frontend verification\nflow); an already verified phone number is left unchanged. It never creates\na session; to sign the user in afterwards, mint a sign-in token.',
      tags: ['Phone Numbers'],
      responses: {
        '200': VerificationResponseResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '422': ClerkErrorsResponse,
        '429': ClerkErrorsResponse,
        '500': ClerkErrorsResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ phone_number_id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            verification_id: Type.String({
              description:
                'The ID of the verification to check, such as one returned by prepare_verification',
            }),
            code: Type.String({
              description: 'The verification code that was sent to the phone number',
            }),
            honor_lockout: Type.Optional(
              Type.Boolean({
                description:
                  "When `true`, a wrong code counts toward the user's lockout, and a locked user is rejected with a `user_locked` error before the code is checked.\nHas no effect on instances with user lockout disabled.\nTo enforce lockout across a password check and a sign-in token, set this parameter on both requests.",
                default: false,
              }),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
