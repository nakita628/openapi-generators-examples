import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { AccountDetailsUpdateSchema } from '../components'

export const accountHandler = new Hono()
  .get('/account', (c) => { throw new Error('Not implemented') })
  .patch(
    '/account',
    sValidator('json', Schema.toStandardSchemaV1(AccountDetailsUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
