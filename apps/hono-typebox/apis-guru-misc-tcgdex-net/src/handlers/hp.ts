import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const hpHandler = new Hono()
  .get('/hp', (c) => { throw new Error('Not implemented') })
  .get('/hp/:hp', tbValidator('param', Type.Object({ hp: Type.String() })), (c) => { throw new Error('Not implemented') })
