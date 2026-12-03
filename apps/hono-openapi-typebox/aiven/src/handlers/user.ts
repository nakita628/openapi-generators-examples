import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CheckPasswordStrengthNewUserRequestBodySchema,
  CheckPasswordStrengthNewUserResponseSchema,
  UserPasswordResetRequestBodySchema,
  UserPasswordResetResponseSchema,
  UserPasswordResetRequestRequestBodySchema,
  UserPasswordResetRequestResponseSchema,
  UserVerifyEmailResponseSchema,
  ValidateCreditCodeResponseSchema,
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

export const userHandler = new Hono()
  .post(
    '/user/password_strength',
    describeRoute({
      summary: 'Check password strength for a new user',
      tags: ['Users'],
      operationId: 'CheckPasswordStrengthNewUser',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CheckPasswordStrengthNewUserResponseSchema)),
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(CheckPasswordStrengthNewUserRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:user_id',
    describeRoute({
      summary: 'Delete user account',
      tags: ['Users'],
      operationId: 'UserAccountDelete',
      responses: {
        '204': { description: 'Delete user account', content: {} },
        '400': {
          description: 'Invalid request parameters',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    message: Type.Optional(Type.String()),
                    errors: Type.Optional(
                      Type.Array(
                        Type.Object({
                          message: Type.Optional(Type.String()),
                          error_code: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('cannot_delete_active_managed_users'),
                                Type.Literal('cannot_delete_users_with_organizations_memberships'),
                              ],
                              {
                                description:
                                  'cannot_delete_active_managed_users: Managed users must be deactivated before deletion. Please deactivate the user first.. cannot_delete_users_with_organizations_memberships: To delete your user account, you have to first leave all organizations.',
                              },
                            ),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Operation not allowed',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    message: Type.Optional(Type.String()),
                    errors: Type.Optional(
                      Type.Array(
                        Type.Object({
                          message: Type.Optional(Type.String()),
                          error_code: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('action_forbidden_for_managed_users'),
                                Type.Literal('action_forbidden_on_application_users'),
                                Type.Literal('action_forbidden_on_unmanaged_users'),
                                Type.Literal('user_not_organization_admin'),
                              ],
                              {
                                description:
                                  'action_forbidden_for_managed_users: Requested action not allowed for managed users. action_forbidden_on_application_users: Requested action not allowed on application users. action_forbidden_on_unmanaged_users: Requested action not allowed on unmanaged users. user_not_organization_admin: User is not organization administrator.',
                              },
                            ),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['user:write', 'authentication:write'] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ user_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/password_reset/:verification_code',
    describeRoute({
      summary: 'Confirm user password reset',
      tags: ['Users'],
      operationId: 'UserPasswordReset',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UserPasswordResetResponseSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ verification_code: Type.String() }))),
    validator('json', toStandardSchemaV1(UserPasswordResetRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/password_reset_request',
    describeRoute({
      summary: 'Request user password reset',
      tags: ['Users'],
      operationId: 'UserPasswordResetRequest',
      description: "<p>Request a password reset code to be sent to the user's email address.</p>",
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UserPasswordResetRequestResponseSchema)),
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(UserPasswordResetRequestRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/verify_email/:verification_code',
    describeRoute({
      summary: 'Confirm user email address',
      tags: ['Users'],
      operationId: 'UserVerifyEmail',
      description:
        '<p>Confirm user email address after user has received the confirm code via email.</p>',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UserVerifyEmailResponseSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ verification_code: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/credit_code/:credit_code',
    describeRoute({
      summary: 'Validate campaign credit code',
      tags: ['Users'],
      operationId: 'ValidateCreditCode',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ValidateCreditCodeResponseSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ credit_code: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
