import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const apiHandler = new Hono()
  .post(
    '/api/v1/login',
    sValidator(
      'json',
      v.partial(
        v.object({
          user: v.pipe(
            v.string(),
            v.description('Your user name or email.'),
            v.metadata({ examples: ['myusername'] }),
          ),
          password: v.pipe(
            v.string(),
            v.description('Your pasword.'),
            v.metadata({ examples: ['my$up3erP@ssw0rd'] }),
          ),
          resume: v.pipe(
            v.string(),
            v.description('Your previously issued `authToken`.'),
            v.metadata({ examples: ['9HqLlyZOugoStsXCUfD_0YdwnNnunAJF8V47U3QHXSq'] }),
          ),
          code: v.pipe(
            v.string(),
            v.description(
              'The 2FA code. It is required if your account has two-factor authentication enabled .',
            ),
            v.metadata({ examples: ['2246d10'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/logout',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/loginCode.redeem',
    sValidator(
      'json',
      v.strictObject({
        code: v.pipe(
          v.pipe(v.string(), v.codePoints(64)),
          v.description('The one-time login code issued by the server-side OAuth flow.'),
          v.metadata({
            examples: ['4f1d2c3b4a5968778695a4b3c2d1e0f1123456789abcdef00fedcba987654321'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/me',
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.2fa.enableEmail',
    sValidator(
      'header',
      v.object({
        'x-auth-token': v.pipe(
          v.string(),
          v.metadata({ examples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'] }),
        ),
        'x-user-id': v.pipe(v.string(), v.metadata({ examples: ['rbAXPnMktTFbNpwtJ'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.2fa.sendEmailCode',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-auth-token': v.pipe(
            v.string(),
            v.metadata({ examples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'] }),
          ),
          'x-user-id': v.pipe(v.string(), v.metadata({ examples: ['rbAXPnMktTFbNpwtJ'] })),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        emailOrUsername: v.pipe(
          v.string(),
          v.description('Enter the email or username.'),
          v.metadata({ examples: ['test@email.com'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.2fa.disableEmail',
    sValidator(
      'header',
      v.object({
        'x-auth-token': v.pipe(
          v.string(),
          v.metadata({ examples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'] }),
        ),
        'x-user-id': v.pipe(v.string(), v.metadata({ examples: ['rbAXPnMktTFbNpwtJ'] })),
        'x-2fa-code': v.string(),
        'x-2fa-method': v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.enableTotp',
    sValidator(
      'header',
      v.object({
        'x-auth-token': v.pipe(
          v.string(),
          v.metadata({ examples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'] }),
        ),
        'x-user-id': v.pipe(v.string(), v.metadata({ examples: ['rbAXPnMktTFbNpwtJ'] })),
        'x-2fa-code': v.string(),
        'x-2fa-method': v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.validateTotp',
    sValidator(
      'header',
      v.object({
        'x-auth-token': v.pipe(
          v.string(),
          v.metadata({ examples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'] }),
        ),
        'x-user-id': v.pipe(v.string(), v.metadata({ examples: ['rbAXPnMktTFbNpwtJ'] })),
        'x-2fa-code': v.string(),
        'x-2fa-method': v.string(),
      }),
    ),
    sValidator(
      'json',
      v.strictObject({
        code: v.pipe(
          v.string(),
          v.description('The code shown by the authenticator app for the account.'),
          v.metadata({ examples: ['482913'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.disableTotp',
    sValidator(
      'header',
      v.object({
        'x-auth-token': v.pipe(
          v.string(),
          v.metadata({ examples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'] }),
        ),
        'x-user-id': v.pipe(v.string(), v.metadata({ examples: ['rbAXPnMktTFbNpwtJ'] })),
      }),
    ),
    sValidator(
      'json',
      v.strictObject({
        code: v.pipe(
          v.string(),
          v.description('The code shown by the authenticator app for the account.'),
          v.metadata({ examples: ['482913'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.regenerateTotpCodes',
    sValidator(
      'header',
      v.object({
        'x-auth-token': v.pipe(
          v.string(),
          v.metadata({ examples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'] }),
        ),
        'x-user-id': v.pipe(v.string(), v.metadata({ examples: ['rbAXPnMktTFbNpwtJ'] })),
      }),
    ),
    sValidator(
      'json',
      v.strictObject({
        code: v.pipe(
          v.string(),
          v.description('The code shown by the authenticator app for the account.'),
          v.metadata({ examples: ['482913'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users.totpCodesRemaining',
    sValidator(
      'header',
      v.object({
        'x-auth-token': v.pipe(
          v.string(),
          v.metadata({ examples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'] }),
        ),
        'x-user-id': v.pipe(v.string(), v.metadata({ examples: ['rbAXPnMktTFbNpwtJ'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/twoFactorChallenges.sendEmailCode',
    sValidator(
      'json',
      v.strictObject({
        challengeId: v.pipe(
          v.string(),
          v.description('The ID of the pending two-factor challenge returned by the login flow.'),
          v.metadata({ examples: ['8f4c2d1e9a7b6c5d3e2f1a0b'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/twoFactorChallenges.verifyChallenge',
    sValidator(
      'json',
      v.strictObject({
        challengeId: v.pipe(
          v.string(),
          v.description('The ID of the pending two-factor challenge returned by the login flow.'),
          v.metadata({ examples: ['8f4c2d1e9a7b6c5d3e2f1a0b'] }),
        ),
        code: v.pipe(
          v.string(),
          v.description('The two-factor code provided by the user for the challenge.'),
          v.metadata({ examples: ['482913'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
