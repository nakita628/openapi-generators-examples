import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { CreateBlockListRequestSchema, UpdateBlockListRequestSchema } from '../components'

export const blocklistsHandler = new Hono()
  .get('/blocklists', (c) => { throw new Error('Not implemented') })
  .post('/blocklists', tbValidator('json', CreateBlockListRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/blocklists/:name', (c) => { throw new Error('Not implemented') })
  .put('/blocklists/:name', tbValidator('json', UpdateBlockListRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete('/blocklists/:name', (c) => { throw new Error('Not implemented') })
