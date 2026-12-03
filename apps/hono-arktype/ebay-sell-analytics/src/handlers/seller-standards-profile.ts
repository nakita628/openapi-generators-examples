import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const sellerStandardsProfileHandler = new Hono()
  .get('/seller_standards_profile', (c) => { throw new Error('Not implemented') })
  .get(
    '/seller_standards_profile/:program/:cycle',
    sValidator('param', type({ cycle: 'string', program: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
