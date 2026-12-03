import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { CreateCommandRequestSchema, UpdateCommandRequestSchema } from '../components'

export const commandsHandler = new Hono()
  .get('/commands', (c) => { throw new Error('Not implemented') })
  .post('/commands', sValidator('json', CreateCommandRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/commands/:name', (c) => { throw new Error('Not implemented') })
  .put('/commands/:name', sValidator('json', UpdateCommandRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete('/commands/:name', (c) => { throw new Error('Not implemented') })
