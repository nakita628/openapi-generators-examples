import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { UpdateAppRequestSchema } from '../components'

export const appHandler = new Hono()
  .get('/app', (c) => { throw new Error('Not implemented') })
  .patch('/app', sValidator('json', UpdateAppRequestSchema), (c) => { throw new Error('Not implemented') })
