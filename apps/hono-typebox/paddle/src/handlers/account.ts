import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { AccountDetailsUpdateSchema } from '../components'

export const accountHandler = new Hono()
  .get('/account', (c) => { throw new Error('Not implemented') })
  .patch('/account', tbValidator('json', AccountDetailsUpdateSchema), (c) => { throw new Error('Not implemented') })
