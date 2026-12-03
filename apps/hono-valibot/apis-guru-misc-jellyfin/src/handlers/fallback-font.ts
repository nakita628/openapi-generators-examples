import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const fallbackFontHandler = new Hono()
  .get('/FallbackFont/Fonts', (c) => { throw new Error('Not implemented') })
  .get(
    '/FallbackFont/Fonts/:name',
    sValidator(
      'param',
      v.object({
        name: v.pipe(v.string(), v.description('The name of the fallback font file to get.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
