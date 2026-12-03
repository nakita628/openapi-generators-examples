import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ClerkErrorsResponse,
  AuthenticationInvalidResponse,
  UnprocessableEntityResponse,
  ResourceNotFoundResponse,
  EmailAddressResponse,
  AuthorizationInvalidResponse,
  ConflictResponse,
  DeletedObjectResponse,
  VerificationResponseResponse,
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

export const emailAddressesHandler = new Hono()
  .post(
    '/email_addresses',
    describeRoute({
      operationId: 'CreateEmailAddress',
      tags: ['Email Addresses'],
      summary: 'Create an email address',
      description: 'Create a new email address',
      responses: {
        '200': EmailAddressResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '409': ConflictResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          user_id: Type.String({ description: 'The ID representing the user' }),
          email_address: Type.String({
            description:
              'The new email address. Must adhere to the RFC 5322 specification for email address format.',
          }),
          verified: Type.Optional(
            Type.Union([
              Type.Boolean({
                description: 'When created, the email address will be marked as verified.',
              }),
              Type.Null(),
            ]),
          ),
          primary: Type.Optional(
            Type.Union([
              Type.Boolean({
                description:
                  'Create this email address as the primary email address for the user.\nDefault: false, unless it is the first email address.',
              }),
              Type.Null(),
            ]),
          ),
          notify_primary_email_address_changed: Type.Optional(
            Type.Union([
              Type.Boolean({
                description:
                  "If set to `true` and the email address is created as the user's new primary,\nthe previous primary email address is notified of the change.\nBy default, no notification is sent.",
                default: false,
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
    '/email_addresses/:email_address_id',
    describeRoute({
      operationId: 'GetEmailAddress',
      tags: ['Email Addresses'],
      summary: 'Retrieve an email address',
      description: 'Returns the details of an email address.',
      responses: {
        '200': EmailAddressResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ email_address_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/email_addresses/:email_address_id',
    describeRoute({
      operationId: 'DeleteEmailAddress',
      tags: ['Email Addresses'],
      summary: 'Delete an email address',
      description: 'Delete the email address with the given ID',
      responses: {
        '200': DeletedObjectResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '409': ConflictResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ email_address_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/email_addresses/:email_address_id',
    describeRoute({
      operationId: 'UpdateEmailAddress',
      tags: ['Email Addresses'],
      summary: 'Update an email address',
      description: 'Updates an email address.',
      responses: {
        '200': EmailAddressResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '409': ConflictResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ email_address_id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          verified: Type.Optional(
            Type.Union([
              Type.Boolean({ description: 'The email address will be marked as verified.' }),
              Type.Null(),
            ]),
          ),
          primary: Type.Optional(
            Type.Union([
              Type.Boolean({
                description: 'Set this email address as the primary email address for the user.',
              }),
              Type.Null(),
            ]),
          ),
          notify_primary_email_address_changed: Type.Optional(
            Type.Union([
              Type.Boolean({
                description:
                  "If set to `true` and this update makes the email address the user's new primary,\nthe previous primary email address is notified of the change.\nBy default, no notification is sent.",
                default: false,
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
    '/email_addresses/:email_address_id/prepare_verification',
    describeRoute({
      operationId: 'PrepareEmailAddressVerification',
      summary: 'Send a verification code to an email address',
      description:
        'Sends a one-time code to the given email address so that a backend can\nverify the user controls it (for example, in a custom, backend-driven\nsign-in flow). The code is tracked on its own verification; confirm it\nwith attempt_verification.',
      tags: ['Email Addresses'],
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
    validator('param', toStandardSchemaV1(Type.Object({ email_address_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/email_addresses/:email_address_id/attempt_verification',
    describeRoute({
      operationId: 'AttemptEmailAddressVerification',
      summary: 'Verify a code sent to an email address',
      description:
        'Checks a one-time code against the verification identified by\nverification_id, and returns the verification with its updated status\n(`verified`, `unverified`, `expired`, or `failed`) and attempt count, so a\nbackend driving its own frontend can react on every attempt — an incorrect\nor expired code is reported through the status, not as an error. Resubmitting\na verification whose code was already accepted is rejected with a\n`verification_already_verified` error. If the code\nis correct and the email address is not already verified, it is also marked\nas verified as a side effect (just as it would be in a frontend verification\nflow); an already verified email address is left unchanged. It never creates\na session; to sign the user in afterwards, mint a sign-in token.',
      tags: ['Email Addresses'],
      responses: {
        '200': VerificationResponseResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '500': ClerkErrorsResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ email_address_id: Type.String() }))),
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
              description: 'The verification code that was sent to the email address',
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
