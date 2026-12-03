import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ErrorSchema,
  DataCreateAccountSchema,
  DataResendVerificationSchema,
  DataAccountDeletionSchema,
  AccountInfoSchema,
  DataChangePasswordSchema,
  DataChangeEmailSchema,
  ResponseVerifySchema,
  MFATicketSchema,
  DataPasswordResetSchema,
  DataSendPasswordResetSchema,
  ResponseLoginSchema,
  MFAMethodSchema,
  DataLoginSchema,
  MFAResponseSchema,
  SessionInfoSchema,
  DataEditSessionSchema,
  MultiFactorStatusSchema,
  ResponseTotpSecretSchema,
} from '../components'

export const authHandler = new Hono()
  .post(
    '/auth/account/create',
    describeRoute({
      tags: ['Account'],
      summary: 'Create Account',
      description: 'Create a new account.',
      operationId: 'create_account_create_account',
      responses: {
        '204': { description: 'Success' },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('json', DataCreateAccountSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/account/reverify',
    describeRoute({
      tags: ['Account'],
      summary: 'Resend Verification',
      description: 'Resend account creation verification email.',
      operationId: 'resend_verification_resend_verification',
      responses: {
        '204': { description: 'Success' },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('json', DataResendVerificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/auth/account/delete',
    describeRoute({
      tags: ['Account'],
      summary: 'Confirm Account Deletion',
      description: 'Schedule an account for deletion by confirming the received token.',
      operationId: 'confirm_deletion_confirm_deletion',
      responses: {
        '204': { description: 'Success' },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('json', DataAccountDeletionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/account/delete',
    describeRoute({
      tags: ['Account'],
      summary: 'Delete Account',
      description: 'Request to have an account deleted.',
      operationId: 'delete_account_delete_account',
      responses: {
        '204': { description: 'Success' },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      security: [{ 'Session Token': [] }, { 'Valid MFA Ticket': [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/account/',
    describeRoute({
      tags: ['Account'],
      summary: 'Fetch Account',
      description: 'Fetch account information from the current session.',
      operationId: 'fetch_account_fetch_account',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(AccountInfoSchema) } },
        },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/account/disable',
    describeRoute({
      tags: ['Account'],
      summary: 'Disable Account',
      description: 'Disable an account.',
      operationId: 'disable_account_disable_account',
      responses: {
        '204': { description: 'Success' },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      security: [{ 'Session Token': [] }, { 'Valid MFA Ticket': [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/auth/account/change/password',
    describeRoute({
      tags: ['Account'],
      summary: 'Change Password',
      description: 'Change the current account password.',
      operationId: 'change_password_change_password',
      responses: {
        '204': { description: 'Success' },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      security: [{ 'Session Token': [] }, { 'Valid MFA Ticket': [] }],
    }),
    validator('json', DataChangePasswordSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/auth/account/change/email',
    describeRoute({
      tags: ['Account'],
      summary: 'Change Email',
      description: 'Change the associated account email.',
      operationId: 'change_email_change_email',
      responses: {
        '204': { description: 'Success' },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      security: [{ 'Session Token': [] }, { 'Valid MFA Ticket': [] }],
    }),
    validator('json', DataChangeEmailSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/account/verify/:code',
    describeRoute({
      tags: ['Account'],
      summary: 'Verify Email',
      description: 'Verify an email address.',
      operationId: 'verify_email_verify_email',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(ResponseVerifySchema) } },
        },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ code: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/account/reset_password',
    describeRoute({
      tags: ['Account'],
      summary: 'Send Password Reset',
      description: 'Send an email to reset account password.',
      operationId: 'send_password_reset_send_password_reset',
      responses: {
        '204': { description: 'Success' },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('json', DataSendPasswordResetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/auth/account/reset_password',
    describeRoute({
      tags: ['Account'],
      summary: 'Password Reset',
      description: 'Confirm password reset and change the password.',
      operationId: 'password_reset_password_reset',
      responses: {
        '204': { description: 'Success' },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('json', DataPasswordResetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/session/login',
    describeRoute({
      tags: ['Session'],
      summary: 'Login',
      description: 'Login to an account.',
      operationId: 'login_login',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(ResponseLoginSchema) } },
        },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('json', DataLoginSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/session/logout',
    describeRoute({
      tags: ['Session'],
      summary: 'Logout',
      description: 'Delete current session.',
      operationId: 'logout_logout',
      responses: {
        '204': { description: 'Success' },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/session/all',
    describeRoute({
      tags: ['Session'],
      summary: 'Fetch Sessions',
      description: 'Fetch all sessions associated with this account.',
      operationId: 'fetch_all_fetch_all',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(v.array(SessionInfoSchema)) } },
        },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth/session/all',
    describeRoute({
      tags: ['Session'],
      summary: 'Delete All Sessions',
      description: 'Delete all active sessions, optionally including current one.',
      operationId: 'revoke_all_revoke_all',
      responses: {
        '204': { description: 'Success' },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      security: [{ 'Valid MFA Ticket': [] }, { 'Session Token': [] }, { 'Session Token': [] }],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          revoke_self: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth/session/:id',
    describeRoute({
      tags: ['Session'],
      summary: 'Revoke Session',
      description: 'Delete a specific active session.',
      operationId: 'revoke_revoke',
      responses: {
        '204': { description: 'Success' },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      security: [{ 'Valid MFA Ticket': [] }, { 'Session Token': [] }],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/auth/session/:id',
    describeRoute({
      tags: ['Session'],
      summary: 'Edit Session',
      description: 'Edit current session information.',
      operationId: 'edit_edit',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(SessionInfoSchema) } },
        },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', DataEditSessionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/auth/mfa/ticket',
    describeRoute({
      tags: ['MFA'],
      summary: 'Create MFA ticket',
      description: 'Create a new MFA ticket or validate an existing one.',
      operationId: 'create_ticket_create_ticket',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(MFATicketSchema) } },
        },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      security: [{ 'Session Token': [] }, { 'Unvalidated MFA Ticket': [] }],
    }),
    validator('json', MFAResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/mfa/',
    describeRoute({
      tags: ['MFA'],
      summary: 'MFA Status',
      description: 'Fetch MFA status of an account.',
      operationId: 'fetch_status_fetch_status',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(MultiFactorStatusSchema) } },
        },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/mfa/recovery',
    describeRoute({
      tags: ['MFA'],
      summary: 'Fetch Recovery Codes',
      description: 'Fetch recovery codes for an account.',
      operationId: 'fetch_recovery_fetch_recovery',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(v.array(v.string())) } },
        },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      security: [{ 'Valid MFA Ticket': [] }, { 'Session Token': [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/auth/mfa/recovery',
    describeRoute({
      tags: ['MFA'],
      summary: 'Generate Recovery Codes',
      description: 'Re-generate recovery codes for an account.',
      operationId: 'generate_recovery_generate_recovery',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(v.array(v.string())) } },
        },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      security: [{ 'Valid MFA Ticket': [] }, { 'Session Token': [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/mfa/methods',
    describeRoute({
      tags: ['MFA'],
      summary: 'Get MFA Methods',
      description: 'Fetch available MFA methods.',
      operationId: 'get_mfa_methods_get_mfa_methods',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(v.array(MFAMethodSchema)) } },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/auth/mfa/totp',
    describeRoute({
      tags: ['MFA'],
      summary: 'Enable TOTP 2FA',
      description: 'Generate a new secret for TOTP.',
      operationId: 'totp_enable_totp_enable',
      responses: {
        '204': { description: 'Success' },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('json', MFAResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/mfa/totp',
    describeRoute({
      tags: ['MFA'],
      summary: 'Generate TOTP Secret',
      description: 'Generate a new secret for TOTP.',
      operationId: 'totp_generate_secret_totp_generate_secret',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(ResponseTotpSecretSchema) } },
        },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      security: [{ 'Valid MFA Ticket': [] }, { 'Session Token': [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth/mfa/totp',
    describeRoute({
      tags: ['MFA'],
      summary: 'Disable TOTP 2FA',
      description: 'Disable TOTP 2FA for an account.',
      operationId: 'totp_disable_totp_disable',
      responses: {
        '204': { description: 'Success' },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      security: [{ 'Valid MFA Ticket': [] }, { 'Session Token': [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
