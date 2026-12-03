import { Hono } from 'hono'
import { getAttemptsHandler, getAttemptsIdHandler } from '../routes'

export const attemptsHandler = new Hono()
  .get(
    '/attempts',
    getAttemptsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/attempts/:id',
    getAttemptsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
