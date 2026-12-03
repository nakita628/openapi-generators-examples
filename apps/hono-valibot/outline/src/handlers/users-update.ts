import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const usersUpdateHandler = new Hono().post(
  '/users.update',
  sValidator(
    'json',
    v.partial(
      v.object({
        name: v.pipe(v.string(), v.maxCodePoints(255)),
        language: v.string(),
        avatarUrl: v.pipe(v.string(), v.url()),
        preferences: v.pipe(
          v.partial(
            v.object({
              sidebarSectionOrder: v.pipe(
                v.array(v.picklist(['starred', 'shared', 'collections'])),
                v.description(
                  'The order in which the top-level sections appear in the sidebar of the app UI.',
                ),
              ),
            }),
          ),
          v.description(
            'User-level preference flags. Only the fields supplied are updated; existing values for other preferences are preserved.',
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
