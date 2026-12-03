import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { ServerSchema } from '../components'

export const serverHandler = new Hono()
  .get('/server', (c) => { throw new Error('Not implemented') })
  .put('/server', sValidator('json', ServerSchema), (c) => { throw new Error('Not implemented') })
