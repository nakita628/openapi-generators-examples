import { Elysia, t } from 'elysia'
import {
  AccountInfoSchema,
  DataAccountDeletionSchema,
  DataChangeEmailSchema,
  DataChangePasswordSchema,
  DataCreateAccountSchema,
  DataEditSessionSchema,
  DataLoginSchema,
  DataPasswordResetSchema,
  DataResendVerificationSchema,
  DataSendPasswordResetSchema,
  ErrorSchema,
  ISO8601TimestampSchema,
  MFAMethodSchema,
  MFAResponseSchema,
  MFATicketSchema,
  MultiFactorStatusSchema,
  ResponseLoginSchema,
  ResponseTotpSecretSchema,
  ResponseVerifySchema,
  SessionInfoSchema,
  WebPushSubscriptionSchema,
} from '../../components/schemas'
import { AuthModel } from './model'

export const auth = new Elysia()
  .model({
    AccountInfo: AccountInfoSchema,
    DataAccountDeletion: DataAccountDeletionSchema,
    DataChangeEmail: DataChangeEmailSchema,
    DataChangePassword: DataChangePasswordSchema,
    DataCreateAccount: DataCreateAccountSchema,
    DataEditSession: DataEditSessionSchema,
    DataLogin: DataLoginSchema,
    DataPasswordReset: DataPasswordResetSchema,
    DataResendVerification: DataResendVerificationSchema,
    DataSendPasswordReset: DataSendPasswordResetSchema,
    Error: ErrorSchema,
    ISO8601Timestamp: ISO8601TimestampSchema,
    MFAMethod: MFAMethodSchema,
    MFAResponse: MFAResponseSchema,
    MFATicket: MFATicketSchema,
    MultiFactorStatus: MultiFactorStatusSchema,
    ResponseLogin: ResponseLoginSchema,
    ResponseTotpSecret: ResponseTotpSecretSchema,
    ResponseVerify: ResponseVerifySchema,
    SessionInfo: SessionInfoSchema,
    WebPushSubscription: WebPushSubscriptionSchema,
  })
  .post('/auth/account/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DataCreateAccount',
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Account'],
      summary: 'Create Account',
      description: 'Create a new account.',
      operationId: 'create_account_create_account',
    },
  })
  .post('/auth/account/reverify', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DataResendVerification',
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Account'],
      summary: 'Resend Verification',
      description: 'Resend account creation verification email.',
      operationId: 'resend_verification_resend_verification',
    },
  })
  .put('/auth/account/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DataAccountDeletion',
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Account'],
      summary: 'Confirm Account Deletion',
      description: 'Schedule an account for deletion by confirming the received token.',
      operationId: 'confirm_deletion_confirm_deletion',
    },
  })
  .post('/auth/account/delete', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Account'],
      summary: 'Delete Account',
      description: 'Request to have an account deleted.',
      operationId: 'delete_account_delete_account',
      security: [{ 'Session Token': [] }, { 'Valid MFA Ticket': [] }],
    },
  })
  .get('/auth/account', () => { throw new Error('Not implemented') }, {
    response: { 200: 'AccountInfo', default: 'Error' },
    detail: {
      tags: ['Account'],
      summary: 'Fetch Account',
      description: 'Fetch account information from the current session.',
      operationId: 'fetch_account_fetch_account',
      security: [{ 'Session Token': [] }],
    },
  })
  .post('/auth/account/disable', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Account'],
      summary: 'Disable Account',
      description: 'Disable an account.',
      operationId: 'disable_account_disable_account',
      security: [{ 'Session Token': [] }, { 'Valid MFA Ticket': [] }],
    },
  })
  .patch('/auth/account/change/password', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DataChangePassword',
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Account'],
      summary: 'Change Password',
      description: 'Change the current account password.',
      operationId: 'change_password_change_password',
      security: [{ 'Session Token': [] }, { 'Valid MFA Ticket': [] }],
    },
  })
  .patch('/auth/account/change/email', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DataChangeEmail',
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Account'],
      summary: 'Change Email',
      description: 'Change the associated account email.',
      operationId: 'change_email_change_email',
      security: [{ 'Session Token': [] }, { 'Valid MFA Ticket': [] }],
    },
  })
  .post('/auth/account/verify/:code', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthModel.verify_email_verify_emailParams,
    response: { 200: 'ResponseVerify', default: 'Error' },
    detail: {
      tags: ['Account'],
      summary: 'Verify Email',
      description: 'Verify an email address.',
      operationId: 'verify_email_verify_email',
    },
  })
  .post('/auth/account/reset_password', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DataSendPasswordReset',
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Account'],
      summary: 'Send Password Reset',
      description: 'Send an email to reset account password.',
      operationId: 'send_password_reset_send_password_reset',
    },
  })
  .patch('/auth/account/reset_password', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DataPasswordReset',
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Account'],
      summary: 'Password Reset',
      description: 'Confirm password reset and change the password.',
      operationId: 'password_reset_password_reset',
    },
  })
  .post('/auth/session/login', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DataLogin',
    response: { 200: 'ResponseLogin', default: 'Error' },
    detail: {
      tags: ['Session'],
      summary: 'Login',
      description: 'Login to an account.',
      operationId: 'login_login',
    },
  })
  .post('/auth/session/logout', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Session'],
      summary: 'Logout',
      description: 'Delete current session.',
      operationId: 'logout_logout',
      security: [{ 'Session Token': [] }],
    },
  })
  .get('/auth/session/all', () => { throw new Error('Not implemented') }, {
    response: { 200: AuthModel.fetch_all_fetch_allResponse200, default: 'Error' },
    detail: {
      tags: ['Session'],
      summary: 'Fetch Sessions',
      description: 'Fetch all sessions associated with this account.',
      operationId: 'fetch_all_fetch_all',
      security: [{ 'Session Token': [] }],
    },
  })
  .delete('/auth/session/all', ({ query }) => { throw new Error('Not implemented') }, {
    query: AuthModel.revoke_all_revoke_allQuery,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Session'],
      summary: 'Delete All Sessions',
      description: 'Delete all active sessions, optionally including current one.',
      operationId: 'revoke_all_revoke_all',
      security: [{ 'Valid MFA Ticket': [] }, { 'Session Token': [] }, { 'Session Token': [] }],
    },
  })
  .delete('/auth/session/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthModel.revoke_revokeParams,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Session'],
      summary: 'Revoke Session',
      description: 'Delete a specific active session.',
      operationId: 'revoke_revoke',
      security: [{ 'Valid MFA Ticket': [] }, { 'Session Token': [] }],
    },
  })
  .patch('/auth/session/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AuthModel.edit_editParams,
    body: 'DataEditSession',
    response: { 200: 'SessionInfo', default: 'Error' },
    detail: {
      tags: ['Session'],
      summary: 'Edit Session',
      description: 'Edit current session information.',
      operationId: 'edit_edit',
      security: [{ 'Session Token': [] }],
    },
  })
  .put('/auth/mfa/ticket', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MFAResponse',
    response: { 200: 'MFATicket', default: 'Error' },
    detail: {
      tags: ['MFA'],
      summary: 'Create MFA ticket',
      description: 'Create a new MFA ticket or validate an existing one.',
      operationId: 'create_ticket_create_ticket',
      security: [{ 'Session Token': [] }, { 'Unvalidated MFA Ticket': [] }],
    },
  })
  .get('/auth/mfa', () => { throw new Error('Not implemented') }, {
    response: { 200: 'MultiFactorStatus', default: 'Error' },
    detail: {
      tags: ['MFA'],
      summary: 'MFA Status',
      description: 'Fetch MFA status of an account.',
      operationId: 'fetch_status_fetch_status',
      security: [{ 'Session Token': [] }],
    },
  })
  .post('/auth/mfa/recovery', () => { throw new Error('Not implemented') }, {
    response: { 200: AuthModel.fetch_recovery_fetch_recoveryResponse200, default: 'Error' },
    detail: {
      tags: ['MFA'],
      summary: 'Fetch Recovery Codes',
      description: 'Fetch recovery codes for an account.',
      operationId: 'fetch_recovery_fetch_recovery',
      security: [{ 'Valid MFA Ticket': [] }, { 'Session Token': [] }],
    },
  })
  .patch('/auth/mfa/recovery', () => { throw new Error('Not implemented') }, {
    response: { 200: AuthModel.generate_recovery_generate_recoveryResponse200, default: 'Error' },
    detail: {
      tags: ['MFA'],
      summary: 'Generate Recovery Codes',
      description: 'Re-generate recovery codes for an account.',
      operationId: 'generate_recovery_generate_recovery',
      security: [{ 'Valid MFA Ticket': [] }, { 'Session Token': [] }],
    },
  })
  .get('/auth/mfa/methods', () => { throw new Error('Not implemented') }, {
    response: { 200: AuthModel.get_mfa_methods_get_mfa_methodsResponse200 },
    detail: {
      tags: ['MFA'],
      summary: 'Get MFA Methods',
      description: 'Fetch available MFA methods.',
      operationId: 'get_mfa_methods_get_mfa_methods',
      security: [{ 'Session Token': [] }],
    },
  })
  .put('/auth/mfa/totp', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MFAResponse',
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['MFA'],
      summary: 'Enable TOTP 2FA',
      description: 'Generate a new secret for TOTP.',
      operationId: 'totp_enable_totp_enable',
      security: [{ 'Session Token': [] }],
    },
  })
  .post('/auth/mfa/totp', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ResponseTotpSecret', default: 'Error' },
    detail: {
      tags: ['MFA'],
      summary: 'Generate TOTP Secret',
      description: 'Generate a new secret for TOTP.',
      operationId: 'totp_generate_secret_totp_generate_secret',
      security: [{ 'Valid MFA Ticket': [] }, { 'Session Token': [] }],
    },
  })
  .delete('/auth/mfa/totp', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['MFA'],
      summary: 'Disable TOTP 2FA',
      description: 'Disable TOTP 2FA for an account.',
      operationId: 'totp_disable_totp_disable',
      security: [{ 'Valid MFA Ticket': [] }, { 'Session Token': [] }],
    },
  })
