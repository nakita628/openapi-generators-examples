import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const sellerStandardsProfileHandler = new Hono()
  .get('/seller_standards_profile', (c) => { throw new Error('Not implemented') })
  .get(
    '/seller_standards_profile/:program/:cycle',
    tbValidator('param', Type.Object({ cycle: Type.String(), program: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
