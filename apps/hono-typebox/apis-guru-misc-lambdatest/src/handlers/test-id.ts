import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const testIdHandler = new Hono()
  .get('/:test_id', tbValidator('param', Type.Object({ test_id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get('/:test_id/zip', tbValidator('param', Type.Object({ test_id: Type.String() })), (c) => { throw new Error('Not implemented') })
