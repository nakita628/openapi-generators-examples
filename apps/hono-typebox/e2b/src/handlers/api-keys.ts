import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { NewTeamAPIKeySchema, UpdateTeamAPIKeySchema } from '../components'

export const apiKeysHandler = new Hono()
  .get('/api-keys', (c) => { throw new Error('Not implemented') })
  .post('/api-keys', tbValidator('json', NewTeamAPIKeySchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api-keys/:apiKeyID',
    tbValidator('param', Type.Object({ apiKeyID: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api-keys/:apiKeyID',
    tbValidator('param', Type.Object({ apiKeyID: Type.String() })),
    tbValidator('json', UpdateTeamAPIKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
