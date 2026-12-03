import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { ServerSchema } from '../components'

export const serverHandler = new Hono()
  .get('/server', (c) => { throw new Error('Not implemented') })
  .put('/server', tbValidator('json', ServerSchema), (c) => { throw new Error('Not implemented') })
