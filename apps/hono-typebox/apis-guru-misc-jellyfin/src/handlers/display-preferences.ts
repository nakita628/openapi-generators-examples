import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { DisplayPreferencesDtoSchema } from '../components'

export const displayPreferencesHandler = new Hono()
  .get(
    '/DisplayPreferences/:displayPreferencesId',
    tbValidator(
      'param',
      Type.Object({
        displayPreferencesId: Type.String({ description: 'Display preferences id.' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        userId: Type.String({ format: 'uuid', description: 'User id.' }),
        client: Type.String({ description: 'Client.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/DisplayPreferences/:displayPreferencesId',
    tbValidator(
      'param',
      Type.Object({
        displayPreferencesId: Type.String({ description: 'Display preferences id.' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        userId: Type.String({ format: 'uuid', description: 'User Id.' }),
        client: Type.String({ description: 'Client.' }),
      }),
    ),
    tbValidator('json', DisplayPreferencesDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
