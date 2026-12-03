import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { QuickConnectStateSchema } from '../components'

export const quickConnectHandler = new Hono()
  .post('/QuickConnect/Activate', (c) => { throw new Error('Not implemented') })
  .post(
    '/QuickConnect/Authorize',
    sValidator(
      'query',
      z.object({ code: z.string().meta({ description: 'Quick connect code to authorize.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/QuickConnect/Available',
    sValidator('query', z.object({ status: QuickConnectStateSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/QuickConnect/Connect',
    sValidator(
      'query',
      z.object({
        secret: z
          .string()
          .meta({ description: 'Secret previously returned from the Initiate endpoint.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/QuickConnect/Deauthorize', (c) => { throw new Error('Not implemented') })
  .get('/QuickConnect/Initiate', (c) => { throw new Error('Not implemented') })
  .get('/QuickConnect/Status', (c) => { throw new Error('Not implemented') })
