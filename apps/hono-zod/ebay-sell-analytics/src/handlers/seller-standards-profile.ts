import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const sellerStandardsProfileHandler = new Hono()
  .get('/seller_standards_profile', (c) => { throw new Error('Not implemented') })
  .get(
    '/seller_standards_profile/:program/:cycle',
    sValidator('param', z.object({ cycle: z.string(), program: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
