import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ChangePasswordSchemaSchema,
  EmailSchemaSchema,
  LoginSchemaSchema,
  TokenUserSchemaSchema,
  UserSchemaSchema,
  ValidatePasswordSchemaSchema,
} from '../components'

export const authHandler = new Hono()
  .post(
    '/auth/simple/login',
    describeRoute({
      tags: ['Auth'],
      summary: 'Log in',
      description: 'Logs in the user and creates an active session',
      operationId: 'login',
      responses: {
        '200': {
          description: 'userSchema',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserSchemaSchema)) },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The ID of the error instance',
                        jsonSchemaExamples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The name of the error kind',
                        jsonSchemaExamples: ['AuthenticationRequired'],
                      }),
                    ),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A description of what went wrong.',
                        jsonSchemaExamples: [
                          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(LoginSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/reset/validate',
    describeRoute({
      summary: 'Validates a token',
      description: 'If the token is valid returns the user that owns the token',
      tags: ['Auth'],
      operationId: 'validateToken',
      responses: {
        '200': {
          description: 'tokenUserSchema',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TokenUserSchemaSchema)),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The ID of the error instance',
                        jsonSchemaExamples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The name of the error kind',
                        jsonSchemaExamples: ['AuthenticationRequired'],
                      }),
                    ),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A description of what went wrong.',
                        jsonSchemaExamples: [
                          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '415': {
          description:
            'The operation does not support request payloads of the provided type. Please ensure that you\'re using one of the listed payload types and that you have specified the right content type in the "content-type" header.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The ID of the error instance',
                        jsonSchemaExamples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The name of the error kind',
                        jsonSchemaExamples: ['ContentTypeerror'],
                      }),
                    ),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A description of what went wrong.',
                        jsonSchemaExamples: [
                          'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/reset/password',
    describeRoute({
      tags: ['Auth'],
      summary: 'Changes a user password',
      description:
        'Allows users with a valid reset token to reset their password without remembering their old password',
      operationId: 'changePassword',
      responses: {
        '200': { description: 'This response has no body.' },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The ID of the error instance',
                        jsonSchemaExamples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The name of the error kind',
                        jsonSchemaExamples: ['AuthenticationRequired'],
                      }),
                    ),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A description of what went wrong.',
                        jsonSchemaExamples: [
                          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The ID of the error instance',
                        jsonSchemaExamples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The name of the error kind',
                        jsonSchemaExamples: ['NoAccessError'],
                      }),
                    ),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A description of what went wrong.',
                        jsonSchemaExamples: [
                          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '415': {
          description:
            'The operation does not support request payloads of the provided type. Please ensure that you\'re using one of the listed payload types and that you have specified the right content type in the "content-type" header.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The ID of the error instance',
                        jsonSchemaExamples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The name of the error kind',
                        jsonSchemaExamples: ['ContentTypeerror'],
                      }),
                    ),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A description of what went wrong.',
                        jsonSchemaExamples: [
                          'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ChangePasswordSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/reset/validate-password',
    describeRoute({
      tags: ['Auth'],
      summary: 'Validates password',
      description:
        'Verifies that the password adheres to the [Unleash password guidelines](https://docs.getunleash.io/using-unleash/deploy/configuring-unleash#securing-unleash)',
      operationId: 'validatePassword',
      responses: {
        '200': { description: 'This response has no body.' },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The ID of the error instance',
                        jsonSchemaExamples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The name of the error kind',
                        jsonSchemaExamples: ['ValidationError'],
                      }),
                    ),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A description of what went wrong.',
                        jsonSchemaExamples: [
                          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '415': {
          description:
            'The operation does not support request payloads of the provided type. Please ensure that you\'re using one of the listed payload types and that you have specified the right content type in the "content-type" header.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The ID of the error instance',
                        jsonSchemaExamples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The name of the error kind',
                        jsonSchemaExamples: ['ContentTypeerror'],
                      }),
                    ),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A description of what went wrong.',
                        jsonSchemaExamples: [
                          'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ValidatePasswordSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/reset/password-email',
    describeRoute({
      tags: ['Auth'],
      summary: 'Reset password',
      description:
        'Requests a password reset email for the user. This email can be used to reset the password for a user that has forgotten their password',
      operationId: 'sendResetPasswordEmail',
      responses: {
        '200': { description: 'This response has no body.' },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The ID of the error instance',
                        jsonSchemaExamples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The name of the error kind',
                        jsonSchemaExamples: ['AuthenticationRequired'],
                      }),
                    ),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A description of what went wrong.',
                        jsonSchemaExamples: [
                          'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The ID of the error instance',
                        jsonSchemaExamples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The name of the error kind',
                        jsonSchemaExamples: ['NotFoundError'],
                      }),
                    ),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A description of what went wrong.',
                        jsonSchemaExamples: ['Could not find the addon with ID "12345".'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '415': {
          description:
            'The operation does not support request payloads of the provided type. Please ensure that you\'re using one of the listed payload types and that you have specified the right content type in the "content-type" header.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The ID of the error instance',
                        jsonSchemaExamples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The name of the error kind',
                        jsonSchemaExamples: ['ContentTypeerror'],
                      }),
                    ),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A description of what went wrong.',
                        jsonSchemaExamples: [
                          'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(EmailSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
