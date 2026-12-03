import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateAllowedOriginRequestSchema } from '../components'

export const meHandler = new Hono()
  .get('/me', (c) => { throw new Error('Not implemented') })
  .get('/me/allowedOrigins', (c) => { throw new Error('Not implemented') })
  .post('/me/allowedOrigins', sValidator('json', CreateAllowedOriginRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/me/allowedOrigins/:originId',
    sValidator('param', z.object({ originId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/me/allowedOrigins/:originId',
    sValidator('param', z.object({ originId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/me/generateClientKey', (c) => { throw new Error('Not implemented') })
