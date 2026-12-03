import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const fallbackFontHandler = new Hono()
  .get('/FallbackFont/Fonts', (c) => { throw new Error('Not implemented') })
  .get('/FallbackFont/Fonts/:name', sValidator('param', z.object({ name: z.string() })), (c) => { throw new Error('Not implemented') })
