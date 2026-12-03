import { Hono } from 'hono'
import { getArrHandler } from '../routes'

export const arrHandler = new Hono().get(
  '/arr',
  getArrHandler(async (c) => { throw new Error('Not implemented') }),
)
