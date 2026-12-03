import { Hono } from 'hono'
import { getLanguagesTypeHandler } from '../routes'

export const languagesHandler = new Hono().get(
  '/languages/:type',
  getLanguagesTypeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
)
