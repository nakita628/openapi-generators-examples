import { Hono } from 'hono'
import { getLangLangHandler } from '../routes'

export const langHandler = new Hono().get(
  '/lang/:lang',
  getLangLangHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
