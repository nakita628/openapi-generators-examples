import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const blockchainHandler = new Hono()
  .get('/blockchain', (c) => { throw new Error('Not implemented') })
  .options('/blockchain', (c) => { throw new Error('Not implemented') })
  .get('/blockchain/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .options('/blockchain/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
