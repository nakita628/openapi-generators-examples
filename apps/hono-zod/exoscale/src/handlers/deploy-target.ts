import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const deployTargetHandler = new Hono()
  .get('/deploy-target', (c) => { throw new Error('Not implemented') })
  .get('/deploy-target/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
