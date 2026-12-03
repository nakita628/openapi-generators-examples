import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { UpdateAppRequestSchema } from '../components'

export const appHandler = new Hono()
  .get('/app', (c) => { throw new Error('Not implemented') })
  .patch('/app', tbValidator('json', UpdateAppRequestSchema), (c) => { throw new Error('Not implemented') })
