import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { CreateCommandRequestSchema, UpdateCommandRequestSchema } from '../components'

export const commandsHandler = new Hono()
  .get('/commands', (c) => { throw new Error('Not implemented') })
  .post('/commands', tbValidator('json', CreateCommandRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/commands/:name', (c) => { throw new Error('Not implemented') })
  .put('/commands/:name', tbValidator('json', UpdateCommandRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete('/commands/:name', (c) => { throw new Error('Not implemented') })
