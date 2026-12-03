import { Hono } from 'hono'
import { getFallbackFontFontsHandler, getFallbackFontFontsNameHandler } from '../routes'

export const fallbackFontHandler = new Hono()
  .get(
    '/FallbackFont/Fonts',
    getFallbackFontFontsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/FallbackFont/Fonts/:name',
    getFallbackFontFontsNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
