import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PasswordResetBodySchema } from '../components'

export const meHandler = new Hono()
  .get(
    '/me',
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/me/password',
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    sValidator('json', PasswordResetBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
