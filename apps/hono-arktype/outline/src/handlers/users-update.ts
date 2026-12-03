import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const usersUpdateHandler = new Hono().post(
  '/users.update',
  sValidator(
    'json',
    type({
      'name?': type('string').narrow(
        (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
      ),
      'language?': 'string',
      'avatarUrl?': 'string.url',
      'preferences?': type({
        'sidebarSectionOrder?': type("'starred' | 'shared' | 'collections'")
          .array()
          .describe(
            'The order in which the top-level sections appear in the sidebar of the app UI.',
          ),
      }).describe(
        'User-level preference flags. Only the fields supplied are updated; existing values for other preferences are preserved.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
