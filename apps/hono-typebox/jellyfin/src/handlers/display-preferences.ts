import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { DisplayPreferencesDtoSchema } from '../components'

export const displayPreferencesHandler = new Hono()
  .get(
    '/DisplayPreferences/:displayPreferencesId',
    tbValidator('param', Type.Object({ displayPreferencesId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        userId: Type.Optional(Type.String({ format: 'uuid' })),
        client: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/DisplayPreferences/:displayPreferencesId',
    tbValidator('param', Type.Object({ displayPreferencesId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        userId: Type.Optional(Type.String({ format: 'uuid' })),
        client: Type.String(),
      }),
    ),
    tbValidator('json', DisplayPreferencesDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
