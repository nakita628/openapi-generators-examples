import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const sellerStandardsProfileHandler = new Hono()
  .get('/seller_standards_profile', (c) => { throw new Error('Not implemented') })
  .get(
    '/seller_standards_profile/:program/:cycle',
    sValidator('param', v.object({ cycle: v.string(), program: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
