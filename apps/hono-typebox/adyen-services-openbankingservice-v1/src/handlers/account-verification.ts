import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { AccountVerificationRoutesRequestSchema } from '../components'

export const accountVerificationHandler = new Hono()
  .get(
    '/accountVerification/reports/:code',
    tbValidator('param', Type.Object({ code: Type.String({ minLength: 1 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accountVerification/routes',
    tbValidator('json', AccountVerificationRoutesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
