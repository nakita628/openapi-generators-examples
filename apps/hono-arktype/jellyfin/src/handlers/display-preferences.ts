import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DisplayPreferencesDtoSchema } from '../components'

export const displayPreferencesHandler = new Hono()
  .get(
    '/DisplayPreferences/:displayPreferencesId',
    sValidator('param', type({ displayPreferencesId: 'string' })),
    sValidator('query', type({ 'userId?': 'string.uuid', client: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/DisplayPreferences/:displayPreferencesId',
    sValidator('param', type({ displayPreferencesId: 'string' })),
    sValidator('query', type({ 'userId?': 'string.uuid', client: 'string' })),
    sValidator(
      'json',
      DisplayPreferencesDtoSchema.describe(
        'Defines the display preferences for any item that supports them (usually Folders).',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
