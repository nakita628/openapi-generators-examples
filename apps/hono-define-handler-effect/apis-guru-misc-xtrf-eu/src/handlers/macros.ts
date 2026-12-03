import { Hono } from 'hono'
import { postMacrosMacroIdRunHandler } from '../routes'

export const macrosHandler = new Hono().post(
  '/macros/:macroId/run',
  postMacrosMacroIdRunHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
