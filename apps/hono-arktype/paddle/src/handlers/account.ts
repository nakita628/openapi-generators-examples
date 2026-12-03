import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { AccountDetailsUpdateSchema } from '../components'

export const accountHandler = new Hono()
  .get('/account', (c) => { throw new Error('Not implemented') })
  .patch('/account', sValidator('json', AccountDetailsUpdateSchema), (c) => { throw new Error('Not implemented') })
