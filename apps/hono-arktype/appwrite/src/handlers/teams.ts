import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const teamsHandler = new Hono()
  .get(
    '/teams',
    sValidator(
      'query',
      type({
        'queries?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teams',
    sValidator(
      'json',
      type({
        teamId: type('string').describe(
          "Team ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
        name: type('string').describe('Team name. Max length: 128 chars.'),
        'roles?': type('string[]').describe(
          'Array of strings. Use this param to set the roles in the team for the user who created it. The default role is **owner**. A role can be any string. Learn more about [roles and permissions](https://appwrite.io/docs/permissions). Maximum of 100 roles are allowed, each 32 characters long.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/teams/:teamId', sValidator('param', type({ teamId: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/teams/:teamId',
    sValidator('param', type({ teamId: 'string' })),
    sValidator(
      'json',
      type({ name: type('string').describe('New team name. Max length: 128 chars.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/teams/:teamId', sValidator('param', type({ teamId: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/teams/:teamId/memberships',
    sValidator('param', type({ teamId: 'string' })),
    sValidator(
      'query',
      type({
        'queries?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teams/:teamId/memberships',
    sValidator('param', type({ teamId: 'string' })),
    sValidator(
      'json',
      type({
        'email?': type('string').describe('Email of the new team member.'),
        'userId?': type('string').describe('ID of the user to be added to a team.'),
        'phone?': type('string').describe(
          "Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
        ),
        roles: type('string[]').describe(
          'Array of strings. Use this param to set the user roles in the team. A role can be any string. Learn more about [roles and permissions](https://appwrite.io/docs/permissions). Maximum of 100 roles are allowed, each 32 characters long.',
        ),
        'url?': type('string').describe(
          'URL to redirect the user back to your app from the invitation email. This parameter is not required when an API key is supplied. Only URLs from hostnames in your project platform list are allowed. This requirement helps to prevent an [open redirect](https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html) attack against your project API.',
        ),
        'name?': type('string').describe('Name of the new team member. Max length: 128 chars.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:teamId/memberships/:membershipId',
    sValidator('param', type({ teamId: 'string', membershipId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/teams/:teamId/memberships/:membershipId',
    sValidator('param', type({ teamId: 'string', membershipId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/teams/:teamId/memberships/:membershipId',
    sValidator('param', type({ teamId: 'string', membershipId: 'string' })),
    sValidator(
      'json',
      type({
        roles: type('string[]').describe(
          "An array of strings. Use this param to set the user's roles in the team. A role can be any string. Learn more about [roles and permissions](https://appwrite.io/docs/permissions). Maximum of 100 roles are allowed, each 32 characters long.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/teams/:teamId/memberships/:membershipId/status',
    sValidator('param', type({ teamId: 'string', membershipId: 'string' })),
    sValidator(
      'json',
      type({
        userId: type('string').describe('User ID.'),
        secret: type('string').describe('Secret key.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/teams/:teamId/prefs', sValidator('param', type({ teamId: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/teams/:teamId/prefs',
    sValidator('param', type({ teamId: 'string' })),
    sValidator('json', type({ prefs: type({}).describe('Prefs key-value JSON object.') })),
    (c) => { throw new Error('Not implemented') },
  )
