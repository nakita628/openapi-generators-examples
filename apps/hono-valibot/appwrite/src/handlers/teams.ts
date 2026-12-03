import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const teamsHandler = new Hono()
  .get(
    '/teams',
    sValidator(
      'query',
      v.object({
        queries: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          [],
        ),
        search: v.optional(v.string(), ''),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teams',
    sValidator(
      'json',
      v.object({
        teamId: v.pipe(
          v.string(),
          v.description(
            "Team ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        name: v.pipe(v.string(), v.description('Team name. Max length: 128 chars.')),
        roles: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Array of strings. Use this param to set the roles in the team for the user who created it. The default role is **owner**. A role can be any string. Learn more about [roles and permissions](https://appwrite.io/docs/permissions). Maximum of 100 roles are allowed, each 32 characters long.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/teams/:teamId', sValidator('param', v.object({ teamId: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/teams/:teamId',
    sValidator('param', v.object({ teamId: v.string() })),
    sValidator(
      'json',
      v.object({
        name: v.pipe(v.string(), v.description('New team name. Max length: 128 chars.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/teams/:teamId', sValidator('param', v.object({ teamId: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/teams/:teamId/memberships',
    sValidator('param', v.object({ teamId: v.string() })),
    sValidator(
      'query',
      v.object({
        queries: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          [],
        ),
        search: v.optional(v.string(), ''),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teams/:teamId/memberships',
    sValidator('param', v.object({ teamId: v.string() })),
    sValidator(
      'json',
      v.object({
        email: v.optional(v.pipe(v.string(), v.description('Email of the new team member.'))),
        userId: v.optional(
          v.pipe(v.string(), v.description('ID of the user to be added to a team.')),
        ),
        phone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
            ),
          ),
        ),
        roles: v.pipe(
          v.array(v.string()),
          v.description(
            'Array of strings. Use this param to set the user roles in the team. A role can be any string. Learn more about [roles and permissions](https://appwrite.io/docs/permissions). Maximum of 100 roles are allowed, each 32 characters long.',
          ),
        ),
        url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'URL to redirect the user back to your app from the invitation email. This parameter is not required when an API key is supplied. Only URLs from hostnames in your project platform list are allowed. This requirement helps to prevent an [open redirect](https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html) attack against your project API.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('Name of the new team member. Max length: 128 chars.')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:teamId/memberships/:membershipId',
    sValidator('param', v.object({ teamId: v.string(), membershipId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/teams/:teamId/memberships/:membershipId',
    sValidator('param', v.object({ teamId: v.string(), membershipId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/teams/:teamId/memberships/:membershipId',
    sValidator('param', v.object({ teamId: v.string(), membershipId: v.string() })),
    sValidator(
      'json',
      v.object({
        roles: v.pipe(
          v.array(v.string()),
          v.description(
            "An array of strings. Use this param to set the user's roles in the team. A role can be any string. Learn more about [roles and permissions](https://appwrite.io/docs/permissions). Maximum of 100 roles are allowed, each 32 characters long.",
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/teams/:teamId/memberships/:membershipId/status',
    sValidator('param', v.object({ teamId: v.string(), membershipId: v.string() })),
    sValidator(
      'json',
      v.object({
        userId: v.pipe(v.string(), v.description('User ID.')),
        secret: v.pipe(v.string(), v.description('Secret key.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/teams/:teamId/prefs', sValidator('param', v.object({ teamId: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/teams/:teamId/prefs',
    sValidator('param', v.object({ teamId: v.string() })),
    sValidator(
      'json',
      v.object({ prefs: v.pipe(v.object({}), v.description('Prefs key-value JSON object.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
