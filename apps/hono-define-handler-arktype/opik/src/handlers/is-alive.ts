import { Hono } from 'hono'
import { getIsAlivePingHandler, getIsAliveVerHandler } from '../routes'

export const isAliveHandler = new Hono()
  .get(
    '/is-alive/ping',
    getIsAlivePingHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/is-alive/ver',
    getIsAliveVerHandler(async (c) => { throw new Error('Not implemented') }),
  )
