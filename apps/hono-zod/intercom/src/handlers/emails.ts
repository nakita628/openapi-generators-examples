import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { IntercomVersionSchema } from '../components'

export const emailsHandler = new Hono()
  .get(
    '/emails',
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/emails/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
