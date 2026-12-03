import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DisplayPreferencesDtoSchema } from '../components'

export const displayPreferencesHandler = new Hono()
  .get(
    '/DisplayPreferences/:displayPreferencesId',
    sValidator('param', v.object({ displayPreferencesId: v.string() })),
    sValidator(
      'query',
      v.object({
        userId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        client: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/DisplayPreferences/:displayPreferencesId',
    sValidator('param', v.object({ displayPreferencesId: v.string() })),
    sValidator(
      'query',
      v.object({
        userId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        client: v.string(),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        DisplayPreferencesDtoSchema,
        v.description(
          'Defines the display preferences for any item that supports them (usually Folders).',
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
