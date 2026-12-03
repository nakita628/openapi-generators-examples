import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  ObtainTokenRequestSchema,
  RenewTokenRequestSchema,
  RevokeTokenRequestSchema,
} from '../components'

export const oauth2Handler = new Hono()
  .post(
    '/oauth2/clients/:client_id/access-token/renew',
    tbValidator('param', Type.Object({ client_id: Type.String() })),
    tbValidator('json', RenewTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/oauth2/revoke', tbValidator('json', RevokeTokenRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/oauth2/token', tbValidator('json', ObtainTokenRequestSchema), (c) => { throw new Error('Not implemented') })
