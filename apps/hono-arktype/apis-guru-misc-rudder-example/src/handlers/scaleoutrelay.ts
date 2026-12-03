import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const scaleoutrelayHandler = new Hono()
  .post('/scaleoutrelay/demote/:nodeId', sValidator('param', type({ nodeId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/scaleoutrelay/promote/:nodeId',
    sValidator('param', type({ nodeId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
