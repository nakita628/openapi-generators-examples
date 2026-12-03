import { Hono } from 'hono'
import { getAtmsHandler, headAtmsHandler } from '../routes'

export const atmsHandler = new Hono()
  .get(
    '/atms',
    getAtmsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/atms',
    headAtmsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
