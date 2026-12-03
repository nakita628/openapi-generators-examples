import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const apiHandler = new Hono()
  .post(
    '/api/v1/login',
    sValidator(
      'json',
      z.object({
        user: z
          .string()
          .meta({ description: 'Your user name or email.', examples: ['myusername'] })
          .exactOptional(),
        password: z
          .string()
          .meta({ description: 'Your pasword.', examples: ['my$up3erP@ssw0rd'] })
          .exactOptional(),
        resume: z
          .string()
          .meta({
            description: 'Your previously issued `authToken`.',
            examples: ['9HqLlyZOugoStsXCUfD_0YdwnNnunAJF8V47U3QHXSq'],
          })
          .exactOptional(),
        code: z
          .string()
          .meta({
            description:
              'The 2FA code. It is required if your account has two-factor authentication enabled .',
            examples: ['2246d10'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/logout',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/loginCode.redeem',
    sValidator(
      'json',
      z.strictObject({
        code: z
          .string()
          .length(64)
          .meta({
            description: 'The one-time login code issued by the server-side OAuth flow.',
            examples: ['4f1d2c3b4a5968778695a4b3c2d1e0f1123456789abcdef00fedcba987654321'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/me',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.2fa.enableEmail',
    sValidator(
      'header',
      z.object({
        'x-auth-token': z
          .string()
          .meta({ examples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'] }),
        'x-user-id': z.string().meta({ examples: ['rbAXPnMktTFbNpwtJ'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.2fa.sendEmailCode',
    sValidator(
      'header',
      z.object({
        'x-auth-token': z
          .string()
          .meta({ examples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'] })
          .exactOptional(),
        'x-user-id': z
          .string()
          .meta({ examples: ['rbAXPnMktTFbNpwtJ'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        emailOrUsername: z
          .string()
          .meta({ description: 'Enter the email or username.', examples: ['test@email.com'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.2fa.disableEmail',
    sValidator(
      'header',
      z.object({
        'x-auth-token': z
          .string()
          .meta({ examples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'] }),
        'x-user-id': z.string().meta({ examples: ['rbAXPnMktTFbNpwtJ'] }),
        'x-2fa-code': z.string(),
        'x-2fa-method': z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.enableTotp',
    sValidator(
      'header',
      z.object({
        'x-auth-token': z
          .string()
          .meta({ examples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'] }),
        'x-user-id': z.string().meta({ examples: ['rbAXPnMktTFbNpwtJ'] }),
        'x-2fa-code': z.string(),
        'x-2fa-method': z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.validateTotp',
    sValidator(
      'header',
      z.object({
        'x-auth-token': z
          .string()
          .meta({ examples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'] }),
        'x-user-id': z.string().meta({ examples: ['rbAXPnMktTFbNpwtJ'] }),
        'x-2fa-code': z.string(),
        'x-2fa-method': z.string(),
      }),
    ),
    sValidator(
      'json',
      z.strictObject({
        code: z
          .string()
          .meta({
            description: 'The code shown by the authenticator app for the account.',
            examples: ['482913'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.disableTotp',
    sValidator(
      'header',
      z.object({
        'x-auth-token': z
          .string()
          .meta({ examples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'] }),
        'x-user-id': z.string().meta({ examples: ['rbAXPnMktTFbNpwtJ'] }),
      }),
    ),
    sValidator(
      'json',
      z.strictObject({
        code: z
          .string()
          .meta({
            description: 'The code shown by the authenticator app for the account.',
            examples: ['482913'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.regenerateTotpCodes',
    sValidator(
      'header',
      z.object({
        'x-auth-token': z
          .string()
          .meta({ examples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'] }),
        'x-user-id': z.string().meta({ examples: ['rbAXPnMktTFbNpwtJ'] }),
      }),
    ),
    sValidator(
      'json',
      z.strictObject({
        code: z
          .string()
          .meta({
            description: 'The code shown by the authenticator app for the account.',
            examples: ['482913'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users.totpCodesRemaining',
    sValidator(
      'header',
      z.object({
        'x-auth-token': z
          .string()
          .meta({ examples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'] }),
        'x-user-id': z.string().meta({ examples: ['rbAXPnMktTFbNpwtJ'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/twoFactorChallenges.sendEmailCode',
    sValidator(
      'json',
      z.strictObject({
        challengeId: z
          .string()
          .meta({
            description: 'The ID of the pending two-factor challenge returned by the login flow.',
            examples: ['8f4c2d1e9a7b6c5d3e2f1a0b'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/twoFactorChallenges.verifyChallenge',
    sValidator(
      'json',
      z.strictObject({
        challengeId: z
          .string()
          .meta({
            description: 'The ID of the pending two-factor challenge returned by the login flow.',
            examples: ['8f4c2d1e9a7b6c5d3e2f1a0b'],
          }),
        code: z
          .string()
          .meta({
            description: 'The two-factor code provided by the user for the challenge.',
            examples: ['482913'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
