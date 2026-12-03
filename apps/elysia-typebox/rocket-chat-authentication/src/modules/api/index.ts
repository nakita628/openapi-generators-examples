import { Elysia } from 'elysia'
import { ApiModel } from './model'

export const api = new Elysia()
  .post('/api/v1/login', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiV1LoginBody,
    response: { 200: ApiModel.postApiV1LoginResponse200 },
    detail: {
      tags: ['Authentication'],
      summary: 'Login with Username and Password',
      description:
        "-  Although none of the body parameters are required, it's mandatory to include  either the `user` AND `password`  or only the `resume` parameter.\n\n- To authenticate a request, you need to pass the `userId` and `authToken` values from this JSON response object as headers in the request. The `authToken` is passed as `X-Auth-Token` header, while the `userId` as `X-User-Id` header.\n\n-  If LDAP authentication is enabled, you must maintain the login in the same way as you normally do. Similarly, if 2FA is enabled for an LDAP user, everything stays the same.\n  \n### Changelog\n| Version      | Description | \n | ---------------- | ------------|\n |1.0.0            | Added `avatarUrl` property to response       |\n |0.64.0            | Added `me` property.      |\n |0.60.0            | Added      |",
      operationId: 'post-api-v1-login',
    },
  })
  .post('/api/v1/logout', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1LogoutHeaders,
    response: { 200: ApiModel.postApiV1LogoutResponse200 },
    detail: {
      tags: ['Authentication'],
      summary: 'Logout',
      description: 'Invalidate your REST API authentication token.',
      operationId: 'post-api-v1-logout',
    },
  })
  .post('/api/v1/loginCode.redeem', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiV1LoginCodeRedeemBody,
    response: {
      200: ApiModel.postApiV1LoginCodeRedeemResponse200,
      400: ApiModel.postApiV1LoginCodeRedeemResponse400,
      401: ApiModel.postApiV1LoginCodeRedeemResponse401,
    },
    detail: {
      tags: ['Authentication'],
      summary: 'Redeem Login Code',
      description:
        'Redeems a one-time OAuth login code and returns the `loginToken` and `userId`. Use these values as the `X-Auth-Token` and `X-User-Id` headers in authenticated requests.\n\nThis endpoint does not require authentication. Each code is single-use, expires after 60 seconds, and is limited to 10 redemption requests per minute per caller.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.7.0   | Added       |',
      operationId: 'post-api-v1-loginCode.redeem',
    },
  })
  .get('/api/v1/me', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getApiV1MeHeaders,
    response: { 200: ApiModel.getApiV1MeResponse200 },
    detail: {
      tags: ['Authentication'],
      summary: 'Get Profile Information',
      description:
        'Quick information about the authenticated user.\n### Changelog\n | Version      | Description | \n | ---------------- | ------------|\n |1.0.0            | Added `avatarUrl` property to response       |\n |0.68.0            | Added `customFields` property.      |\n |0.48.0            | Added      |',
      operationId: 'get-api-v1-me',
    },
  })
  .post('/api/v1/users.2fa.enableEmail', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1Users2faEnableEmailHeaders,
    response: {
      200: ApiModel.postApiV1Users2faEnableEmailResponse200,
      401: ApiModel.postApiV1Users2faEnableEmailResponse401,
    },
    detail: {
      tags: ['Two-Factor Authentication'],
      summary: 'Enable 2FA via Email',
      description:
        'Enable email two-factor authentication for your account. This endpoint only works if the user has at least one verified email. ',
      operationId: 'post-api-v1-users.2fa.enableEmail',
    },
  })
  .post('/api/v1/users.2fa.sendEmailCode', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1Users2faSendEmailCodeHeaders,
    body: ApiModel.postApiV1Users2faSendEmailCodeBody,
    response: {
      200: ApiModel.postApiV1Users2faSendEmailCodeResponse200,
      400: ApiModel.postApiV1Users2faSendEmailCodeResponse400,
      401: ApiModel.postApiV1Users2faSendEmailCodeResponse401,
    },
    detail: {
      tags: ['Two-Factor Authentication'],
      summary: 'Send 2FA Email Code',
      operationId: 'post-api-v1-users.2fa.sendEmailCode',
    },
  })
  .post('/api/v1/users.2fa.disableEmail', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1Users2faDisableEmailHeaders,
    response: {
      200: ApiModel.postApiV1Users2faDisableEmailResponse200,
      400: ApiModel.postApiV1Users2faDisableEmailResponse400,
    },
    detail: {
      tags: ['Two-Factor Authentication'],
      summary: 'Disable 2FA via Email',
      description: 'Disable two-factor authentication via email. The 2FA code is required.',
      operationId: 'post-api-v1-users.2fa.disableEmail',
    },
  })
  .post('/api/v1/users.enableTotp', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1UsersEnableTotpHeaders,
    response: {
      200: ApiModel.postApiV1UsersEnableTotpResponse200,
      400: ApiModel.postApiV1UsersEnableTotpResponse400,
      401: ApiModel.postApiV1UsersEnableTotpResponse401,
    },
    detail: {
      tags: ['Two-Factor Authentication'],
      summary: 'Enable TOTP 2FA',
      description:
        'Starts the TOTP enrollment for your own account and returns the shared `secret` and the `url` to render as a QR code in an authenticator app. Call `users.validateTotp` with a code from the app to finish the enrollment.\n\nThis endpoint requires two-factor verification, so the account owner confirms their identity with an existing second factor before a new authenticator is registered. Requests are limited to five per minute.\n\nThis endpoint replaces the `2fa:enable` real-time method, which was removed in 9.0.0.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.8.0   | Added       |',
      operationId: 'post-api-v1-users.enableTotp',
    },
  })
  .post('/api/v1/users.validateTotp', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1UsersValidateTotpHeaders,
    body: ApiModel.postApiV1UsersValidateTotpBody,
    response: {
      200: ApiModel.postApiV1UsersValidateTotpResponse200,
      400: ApiModel.postApiV1UsersValidateTotpResponse400,
      401: ApiModel.postApiV1UsersValidateTotpResponse401,
    },
    detail: {
      tags: ['Two-Factor Authentication'],
      summary: 'Validate TOTP Code',
      description:
        'Finishes the TOTP enrollment started with `users.enableTotp` by validating a code from the authenticator app, and returns the backup `codes` for the account. The other login tokens of the account are rotated, except personal access tokens.\n\nThis endpoint requires two-factor verification. Requests are limited to five per minute.\n\nThis endpoint replaces the `2fa:validateTempToken` real-time method, which was removed in 9.0.0.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.8.0   | Added       |',
      operationId: 'post-api-v1-users.validateTotp',
    },
  })
  .post('/api/v1/users.disableTotp', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1UsersDisableTotpHeaders,
    body: ApiModel.postApiV1UsersDisableTotpBody,
    response: {
      200: ApiModel.postApiV1UsersDisableTotpResponse200,
      400: ApiModel.postApiV1UsersDisableTotpResponse400,
      401: ApiModel.postApiV1UsersDisableTotpResponse401,
    },
    detail: {
      tags: ['Two-Factor Authentication'],
      summary: 'Disable TOTP 2FA',
      description:
        'Disables the authenticator app (TOTP) two-factor authentication of your own account. The code from the authenticator app is required in the body. Requests are limited to five per minute.\n\nThis endpoint replaces the `2fa:disable` real-time method, which was removed in 9.0.0.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.8.0   | Added       |',
      operationId: 'post-api-v1-users.disableTotp',
    },
  })
  .post('/api/v1/users.regenerateTotpCodes', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1UsersRegenerateTotpCodesHeaders,
    body: ApiModel.postApiV1UsersRegenerateTotpCodesBody,
    response: {
      200: ApiModel.postApiV1UsersRegenerateTotpCodesResponse200,
      400: ApiModel.postApiV1UsersRegenerateTotpCodesResponse400,
      401: ApiModel.postApiV1UsersRegenerateTotpCodesResponse401,
    },
    detail: {
      tags: ['Two-Factor Authentication'],
      summary: 'Regenerate TOTP Backup Codes',
      description:
        'Generates a new set of backup codes for the authenticator app (TOTP) two-factor authentication of your own account and returns them. The previous backup codes stop working. The code from the authenticator app is required in the body. Requests are limited to five per minute.\n\nThis endpoint replaces the `2fa:regenerateCodes` real-time method, which was removed in 9.0.0.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.8.0   | Added       |',
      operationId: 'post-api-v1-users.regenerateTotpCodes',
    },
  })
  .get('/api/v1/users.totpCodesRemaining', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getApiV1UsersTotpCodesRemainingHeaders,
    response: {
      200: ApiModel.getApiV1UsersTotpCodesRemainingResponse200,
      400: ApiModel.getApiV1UsersTotpCodesRemainingResponse400,
      401: ApiModel.getApiV1UsersTotpCodesRemainingResponse401,
    },
    detail: {
      tags: ['Two-Factor Authentication'],
      summary: 'Get Remaining TOTP Codes',
      description:
        'Returns how many backup codes are left for the authenticator app (TOTP) two-factor authentication of your own account. Requests are limited to five per minute.\n\nThis endpoint replaces the `2fa:checkCodesRemaining` real-time method, which was removed in 9.0.0.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.8.0   | Added       |',
      operationId: 'get-api-v1-users.totpCodesRemaining',
    },
  })
  .post('/api/v1/twoFactorChallenges.sendEmailCode', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiV1TwoFactorChallengesSendEmailCodeBody,
    response: {
      200: ApiModel.postApiV1TwoFactorChallengesSendEmailCodeResponse200,
      400: ApiModel.postApiV1TwoFactorChallengesSendEmailCodeResponse400,
    },
    detail: {
      tags: ['Two-Factor Authentication'],
      summary: 'Send Two-Factor Challenge Email Code',
      description:
        'Sends a new email code for an OAuth two-factor authentication challenge.\n\nThis endpoint does not require authentication. The challenge must exist, must not be expired, and must use the `email` method. Requests are limited to 5 per minute per caller.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.7.0   | Added       |',
      operationId: 'post-api-v1-twoFactorChallenges.sendEmailCode',
    },
  })
  .post('/api/v1/twoFactorChallenges.verifyChallenge', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiV1TwoFactorChallengesVerifyChallengeBody,
    response: {
      200: ApiModel.postApiV1TwoFactorChallengesVerifyChallengeResponse200,
      400: ApiModel.postApiV1TwoFactorChallengesVerifyChallengeResponse400,
    },
    detail: {
      tags: ['Two-Factor Authentication'],
      summary: 'Verify Two-Factor Challenge',
      description:
        'Verifies the email or TOTP code for an OAuth two-factor authentication challenge and returns the `loginToken` and `userId`.\n\nThis endpoint does not require authentication. Requests are limited to 5 per minute per caller. The challenge is removed when the maximum number of failed attempts is reached.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.7.0   | Added       |',
      operationId: 'post-api-v1-twoFactorChallenges.verifyChallenge',
    },
  })
