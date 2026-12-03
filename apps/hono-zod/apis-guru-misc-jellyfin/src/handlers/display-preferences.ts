import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DisplayPreferencesDtoSchema } from '../components'

export const displayPreferencesHandler = new Hono()
  .get(
    '/DisplayPreferences/:displayPreferencesId',
    sValidator(
      'param',
      z.object({
        displayPreferencesId: z.string().meta({ description: 'Display preferences id.' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        userId: z.uuid().meta({ description: 'User id.' }),
        client: z.string().meta({ description: 'Client.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/DisplayPreferences/:displayPreferencesId',
    sValidator(
      'param',
      z.object({
        displayPreferencesId: z.string().meta({ description: 'Display preferences id.' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        userId: z.uuid().meta({ description: 'User Id.' }),
        client: z.string().meta({ description: 'Client.' }),
      }),
    ),
    sValidator('json', DisplayPreferencesDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
