import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  ObtainTokenRequestSchema,
  RenewTokenRequestSchema,
  RevokeTokenRequestSchema,
} from '../components'

export const oauth2Handler = new Hono()
  .post(
    '/oauth2/clients/:client_id/access-token/renew',
    sValidator('param', type({ client_id: 'string' })),
    sValidator('json', RenewTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/oauth2/revoke', sValidator('json', RevokeTokenRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/oauth2/token', sValidator('json', ObtainTokenRequestSchema), (c) => { throw new Error('Not implemented') })
