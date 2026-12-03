import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CreateAllowedOriginRequestSchema } from '../components'

export const meHandler = new Hono()
  .get('/me', (c) => { throw new Error('Not implemented') })
  .get('/me/allowedOrigins', (c) => { throw new Error('Not implemented') })
  .post('/me/allowedOrigins', tbValidator('json', CreateAllowedOriginRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/me/allowedOrigins/:originId',
    tbValidator('param', Type.Object({ originId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/me/allowedOrigins/:originId',
    tbValidator('param', Type.Object({ originId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/me/generateClientKey', (c) => { throw new Error('Not implemented') })
