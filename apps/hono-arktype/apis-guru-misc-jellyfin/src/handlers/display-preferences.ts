import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DisplayPreferencesDtoSchema } from '../components'

export const displayPreferencesHandler = new Hono()
  .get(
    '/DisplayPreferences/:displayPreferencesId',
    sValidator(
      'param',
      type({ displayPreferencesId: type('string').describe('Display preferences id.') }),
    ),
    sValidator(
      'query',
      type({
        userId: type('string.uuid').describe('User id.'),
        client: type('string').describe('Client.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/DisplayPreferences/:displayPreferencesId',
    sValidator(
      'param',
      type({ displayPreferencesId: type('string').describe('Display preferences id.') }),
    ),
    sValidator(
      'query',
      type({
        userId: type('string.uuid').describe('User Id.'),
        client: type('string').describe('Client.'),
      }),
    ),
    sValidator('json', DisplayPreferencesDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
