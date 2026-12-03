import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
              schema: resolver(
                Schema.toStandardSchemaV1(CheckPasswordStrengthNewUserResponseSchema),
              ),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CheckPasswordStrengthNewUserRequestBodySchema)),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literals([
                              'cannot_delete_active_managed_users',
                              'cannot_delete_users_with_organizations_memberships',
                            ]).annotate({
                              description:
                                'cannot_delete_active_managed_users: Managed users must be deactivated before deletion. Please deactivate the user first.. cannot_delete_users_with_organizations_memberships: To delete your user account, you have to first leave all organizations.',
                            }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literals([
                              'action_forbidden_for_managed_users',
                              'action_forbidden_on_application_users',
                              'action_forbidden_on_unmanaged_users',
                              'user_not_organization_admin',
                            ]).annotate({
                              description:
                                'action_forbidden_for_managed_users: Requested action not allowed for managed users. action_forbidden_on_application_users: Requested action not allowed on application users. action_forbidden_on_unmanaged_users: Requested action not allowed on unmanaged users. user_not_organization_admin: User is not organization administrator.',
                            }),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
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
              schema: resolver(Schema.toStandardSchemaV1(UserPasswordResetResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ verification_code: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(UserPasswordResetRequestBodySchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(UserPasswordResetRequestResponseSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(UserPasswordResetRequestRequestBodySchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(UserVerifyEmailResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ verification_code: Schema.String })),
    ),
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
              schema: resolver(Schema.toStandardSchemaV1(ValidateCreditCodeResponseSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ credit_code: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
