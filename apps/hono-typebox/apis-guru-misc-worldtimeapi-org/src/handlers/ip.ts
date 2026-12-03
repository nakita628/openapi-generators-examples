import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const ipHandler = new Hono()
  .get('/ip', (c) => { throw new Error('Not implemented') })
  .get('/ip/:ipv4', tbValidator('param', Type.Object({ ipv4: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get('/ip/:ipv4.txt', tbValidator('param', Type.Object({ ipv4: Type.String() })), (c) => { throw new Error('Not implemented') })
