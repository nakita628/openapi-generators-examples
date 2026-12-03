import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const quickConnectHandler = new Hono()
  .post(
    '/QuickConnect/Authorize',
    sValidator('query', z.object({ code: z.string(), userId: z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/QuickConnect/Connect', sValidator('query', z.object({ secret: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/QuickConnect/Enabled', (c) => { throw new Error('Not implemented') })
  .post('/QuickConnect/Initiate', (c) => { throw new Error('Not implemented') })
