import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const fallbackFontHandler = new Hono()
  .get('/FallbackFont/Fonts', (c) => { throw new Error('Not implemented') })
  .get(
    '/FallbackFont/Fonts/:name',
    sValidator(
      'param',
      type({ name: type('string').describe('The name of the fallback font file to get.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
