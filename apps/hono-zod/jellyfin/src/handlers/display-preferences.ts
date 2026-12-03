import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DisplayPreferencesDtoSchema } from '../components'

export const displayPreferencesHandler = new Hono()
  .get(
    '/DisplayPreferences/:displayPreferencesId',
    sValidator('param', z.object({ displayPreferencesId: z.string() })),
    sValidator('query', z.object({ userId: z.uuid().exactOptional(), client: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/DisplayPreferences/:displayPreferencesId',
    sValidator('param', z.object({ displayPreferencesId: z.string() })),
    sValidator('query', z.object({ userId: z.uuid().exactOptional(), client: z.string() })),
    sValidator(
      'json',
      DisplayPreferencesDtoSchema.meta({
        description:
          'Defines the display preferences for any item that supports them (usually Folders).',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
