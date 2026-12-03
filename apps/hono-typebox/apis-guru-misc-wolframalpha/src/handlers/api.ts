import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const apiHandler = new Hono()
  .get(
    '/api/v1/cloud-plugin',
    tbValidator('query', Type.Object({ input: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/llm-api', tbValidator('query', Type.Object({ input: Type.String() })), (c) => { throw new Error('Not implemented') })
