import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { CreateChannelTypeRequestSchema, UpdateChannelTypeRequestSchema } from '../components'

export const channeltypesHandler = new Hono()
  .get('/channeltypes', (c) => { throw new Error('Not implemented') })
  .post('/channeltypes', sValidator('json', CreateChannelTypeRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/channeltypes/:name', (c) => { throw new Error('Not implemented') })
  .put('/channeltypes/:name', sValidator('json', UpdateChannelTypeRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete('/channeltypes/:name', (c) => { throw new Error('Not implemented') })
