import { Hono } from 'hono'
import { getSessionCreateNameHandler, getSessionGetNameHandler } from '../routes'

export const sessionHandler = new Hono()
  .get(
    '/session/create/:name',
    getSessionCreateNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/session/get/:name',
    getSessionGetNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
