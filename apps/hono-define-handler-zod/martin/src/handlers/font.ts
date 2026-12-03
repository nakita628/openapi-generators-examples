import { Hono } from 'hono'
import { getFontFontstackStartEndHandler } from '../routes'

export const fontHandler = new Hono().get(
  '/font/:fontstack/:start-:end',
  getFontFontstackStartEndHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
