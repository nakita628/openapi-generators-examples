import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  ObtainTokenRequestSchema,
  RenewTokenRequestSchema,
  RevokeTokenRequestSchema,
} from '../components'

export const oauth2Handler = new Hono()
  .post(
    '/oauth2/clients/:client_id/access-token/renew',
    sValidator('param', v.object({ client_id: v.string() })),
    sValidator('json', RenewTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/oauth2/revoke', sValidator('json', RevokeTokenRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/oauth2/token', sValidator('json', ObtainTokenRequestSchema), (c) => { throw new Error('Not implemented') })
