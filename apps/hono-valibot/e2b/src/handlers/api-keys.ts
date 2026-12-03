import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { NewTeamAPIKeySchema, UpdateTeamAPIKeySchema } from '../components'

export const apiKeysHandler = new Hono()
  .get('/api-keys', (c) => { throw new Error('Not implemented') })
  .post('/api-keys', sValidator('json', NewTeamAPIKeySchema), (c) => { throw new Error('Not implemented') })
  .delete('/api-keys/:apiKeyID', sValidator('param', v.object({ apiKeyID: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api-keys/:apiKeyID',
    sValidator('param', v.object({ apiKeyID: v.string() })),
    sValidator('json', UpdateTeamAPIKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
