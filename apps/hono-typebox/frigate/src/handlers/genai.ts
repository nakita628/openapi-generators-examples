import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { GenAIProbeBodySchema } from '../components'

export const genaiHandler = new Hono()
  .get('/genai/models', (c) => { throw new Error('Not implemented') })
  .get('/genai/roles', (c) => { throw new Error('Not implemented') })
  .post('/genai/probe', tbValidator('json', GenAIProbeBodySchema), (c) => { throw new Error('Not implemented') })
