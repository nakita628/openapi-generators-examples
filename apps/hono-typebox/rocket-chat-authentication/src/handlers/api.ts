import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const apiHandler = new Hono()
  .post(
    '/api/v1/login',
    tbValidator(
      'json',
      Type.Object({
        user: Type.Optional(
          Type.String({ description: 'Your user name or email.', examples: ['myusername'] }),
        ),
        password: Type.Optional(
          Type.String({ description: 'Your pasword.', examples: ['my$up3erP@ssw0rd'] }),
        ),
        resume: Type.Optional(
          Type.String({
            description: 'Your previously issued `authToken`.',
            examples: ['9HqLlyZOugoStsXCUfD_0YdwnNnunAJF8V47U3QHXSq'],
          }),
        ),
        code: Type.Optional(
          Type.String({
            description:
              'The 2FA code. It is required if your account has two-factor authentication enabled .',
            examples: ['2246d10'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/logout',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/loginCode.redeem',
    tbValidator(
      'json',
      Type.Object(
        {
          code: Type.String({
            minLength: 64,
            maxLength: 64,
            description: 'The one-time login code issued by the server-side OAuth flow.',
            examples: ['4f1d2c3b4a5968778695a4b3c2d1e0f1123456789abcdef00fedcba987654321'],
          }),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/me',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.2fa.enableEmail',
    tbValidator(
      'header',
      Type.Object({
        'x-auth-token': Type.String({ examples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'] }),
        'x-user-id': Type.String({ examples: ['rbAXPnMktTFbNpwtJ'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.2fa.sendEmailCode',
    tbValidator(
      'header',
      Type.Object({
        'x-auth-token': Type.Optional(
          Type.String({ examples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'] }),
        ),
        'x-user-id': Type.Optional(Type.String({ examples: ['rbAXPnMktTFbNpwtJ'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        emailOrUsername: Type.String({
          description: 'Enter the email or username.',
          examples: ['test@email.com'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.2fa.disableEmail',
    tbValidator(
      'header',
      Type.Object({
        'x-auth-token': Type.String({ examples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'] }),
        'x-user-id': Type.String({ examples: ['rbAXPnMktTFbNpwtJ'] }),
        'x-2fa-code': Type.String(),
        'x-2fa-method': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.enableTotp',
    tbValidator(
      'header',
      Type.Object({
        'x-auth-token': Type.String({ examples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'] }),
        'x-user-id': Type.String({ examples: ['rbAXPnMktTFbNpwtJ'] }),
        'x-2fa-code': Type.String(),
        'x-2fa-method': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.validateTotp',
    tbValidator(
      'header',
      Type.Object({
        'x-auth-token': Type.String({ examples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'] }),
        'x-user-id': Type.String({ examples: ['rbAXPnMktTFbNpwtJ'] }),
        'x-2fa-code': Type.String(),
        'x-2fa-method': Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          code: Type.String({
            description: 'The code shown by the authenticator app for the account.',
            examples: ['482913'],
          }),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.disableTotp',
    tbValidator(
      'header',
      Type.Object({
        'x-auth-token': Type.String({ examples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'] }),
        'x-user-id': Type.String({ examples: ['rbAXPnMktTFbNpwtJ'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          code: Type.String({
            description: 'The code shown by the authenticator app for the account.',
            examples: ['482913'],
          }),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.regenerateTotpCodes',
    tbValidator(
      'header',
      Type.Object({
        'x-auth-token': Type.String({ examples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'] }),
        'x-user-id': Type.String({ examples: ['rbAXPnMktTFbNpwtJ'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          code: Type.String({
            description: 'The code shown by the authenticator app for the account.',
            examples: ['482913'],
          }),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users.totpCodesRemaining',
    tbValidator(
      'header',
      Type.Object({
        'x-auth-token': Type.String({ examples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'] }),
        'x-user-id': Type.String({ examples: ['rbAXPnMktTFbNpwtJ'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/twoFactorChallenges.sendEmailCode',
    tbValidator(
      'json',
      Type.Object(
        {
          challengeId: Type.String({
            description: 'The ID of the pending two-factor challenge returned by the login flow.',
            examples: ['8f4c2d1e9a7b6c5d3e2f1a0b'],
          }),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/twoFactorChallenges.verifyChallenge',
    tbValidator(
      'json',
      Type.Object(
        {
          challengeId: Type.String({
            description: 'The ID of the pending two-factor challenge returned by the login flow.',
            examples: ['8f4c2d1e9a7b6c5d3e2f1a0b'],
          }),
          code: Type.String({
            description: 'The two-factor code provided by the user for the challenge.',
            examples: ['482913'],
          }),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
