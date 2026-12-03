import { Hono } from 'hono'
import { getCodeCodeHandler } from '../routes'

export const codeHandler = new Hono().get(
  '/code/:code',
  getCodeCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
