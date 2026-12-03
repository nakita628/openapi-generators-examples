import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const apiHandler = new Hono()
  .post(
    '/api/v1/login',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Your user name or email.',
              jsonSchemaExamples: ['myusername'],
            }),
          ),
          password: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Your pasword.',
              jsonSchemaExamples: ['my$up3erP@ssw0rd'],
            }),
          ),
          resume: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Your previously issued `authToken`.',
              jsonSchemaExamples: ['9HqLlyZOugoStsXCUfD_0YdwnNnunAJF8V47U3QHXSq'],
            }),
          ),
          code: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The 2FA code. It is required if your account has two-factor authentication enabled .',
              jsonSchemaExamples: ['2246d10'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/logout',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/loginCode.redeem',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            code: Schema.String.check(
              Schema.makeFilter((input) => [...input].length === 64, {
                expected: 'a string of 64 characters',
              }),
            ).annotate({
              description: 'The one-time login code issued by the server-side OAuth flow.',
              jsonSchemaExamples: [
                '4f1d2c3b4a5968778695a4b3c2d1e0f1123456789abcdef00fedcba987654321',
              ],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['code'].includes(key))),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/me',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.2fa.enableEmail',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-token': Schema.String.annotate({
            jsonSchemaExamples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'],
          }),
          'x-user-id': Schema.String.annotate({ jsonSchemaExamples: ['rbAXPnMktTFbNpwtJ'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.2fa.sendEmailCode',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-token': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'],
            }),
          ),
          'x-user-id': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['rbAXPnMktTFbNpwtJ'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          emailOrUsername: Schema.String.annotate({
            description: 'Enter the email or username.',
            jsonSchemaExamples: ['test@email.com'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.2fa.disableEmail',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-token': Schema.String.annotate({
            jsonSchemaExamples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'],
          }),
          'x-user-id': Schema.String.annotate({ jsonSchemaExamples: ['rbAXPnMktTFbNpwtJ'] }),
          'x-2fa-code': Schema.String,
          'x-2fa-method': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.enableTotp',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-token': Schema.String.annotate({
            jsonSchemaExamples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'],
          }),
          'x-user-id': Schema.String.annotate({ jsonSchemaExamples: ['rbAXPnMktTFbNpwtJ'] }),
          'x-2fa-code': Schema.String,
          'x-2fa-method': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.validateTotp',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-token': Schema.String.annotate({
            jsonSchemaExamples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'],
          }),
          'x-user-id': Schema.String.annotate({ jsonSchemaExamples: ['rbAXPnMktTFbNpwtJ'] }),
          'x-2fa-code': Schema.String,
          'x-2fa-method': Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            code: Schema.String.annotate({
              description: 'The code shown by the authenticator app for the account.',
              jsonSchemaExamples: ['482913'],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['code'].includes(key))),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.disableTotp',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-token': Schema.String.annotate({
            jsonSchemaExamples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'],
          }),
          'x-user-id': Schema.String.annotate({ jsonSchemaExamples: ['rbAXPnMktTFbNpwtJ'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            code: Schema.String.annotate({
              description: 'The code shown by the authenticator app for the account.',
              jsonSchemaExamples: ['482913'],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['code'].includes(key))),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.regenerateTotpCodes',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-token': Schema.String.annotate({
            jsonSchemaExamples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'],
          }),
          'x-user-id': Schema.String.annotate({ jsonSchemaExamples: ['rbAXPnMktTFbNpwtJ'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            code: Schema.String.annotate({
              description: 'The code shown by the authenticator app for the account.',
              jsonSchemaExamples: ['482913'],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['code'].includes(key))),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users.totpCodesRemaining',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-token': Schema.String.annotate({
            jsonSchemaExamples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'],
          }),
          'x-user-id': Schema.String.annotate({ jsonSchemaExamples: ['rbAXPnMktTFbNpwtJ'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/twoFactorChallenges.sendEmailCode',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            challengeId: Schema.String.annotate({
              description: 'The ID of the pending two-factor challenge returned by the login flow.',
              jsonSchemaExamples: ['8f4c2d1e9a7b6c5d3e2f1a0b'],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['challengeId'].includes(key)),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/twoFactorChallenges.verifyChallenge',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            challengeId: Schema.String.annotate({
              description: 'The ID of the pending two-factor challenge returned by the login flow.',
              jsonSchemaExamples: ['8f4c2d1e9a7b6c5d3e2f1a0b'],
            }),
            code: Schema.String.annotate({
              description: 'The two-factor code provided by the user for the challenge.',
              jsonSchemaExamples: ['482913'],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['challengeId', 'code'].includes(key)),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
