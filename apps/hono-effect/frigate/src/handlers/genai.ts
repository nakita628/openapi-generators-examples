import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { GenAIProbeBodySchema } from '../components'

export const genaiHandler = new Hono()
  .get('/genai/models', (c) => { throw new Error('Not implemented') })
  .get('/genai/roles', (c) => { throw new Error('Not implemented') })
  .post(
    '/genai/probe',
    sValidator('json', Schema.toStandardSchemaV1(GenAIProbeBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
