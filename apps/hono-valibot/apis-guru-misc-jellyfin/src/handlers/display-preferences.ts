import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DisplayPreferencesDtoSchema } from '../components'

export const displayPreferencesHandler = new Hono()
  .get(
    '/DisplayPreferences/:displayPreferencesId',
    sValidator(
      'param',
      v.object({
        displayPreferencesId: v.pipe(v.string(), v.description('Display preferences id.')),
      }),
    ),
    sValidator(
      'query',
      v.object({
        userId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('User id.'),
        ),
        client: v.pipe(v.string(), v.description('Client.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/DisplayPreferences/:displayPreferencesId',
    sValidator(
      'param',
      v.object({
        displayPreferencesId: v.pipe(v.string(), v.description('Display preferences id.')),
      }),
    ),
    sValidator(
      'query',
      v.object({
        userId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('User Id.'),
        ),
        client: v.pipe(v.string(), v.description('Client.')),
      }),
    ),
    sValidator('json', DisplayPreferencesDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
