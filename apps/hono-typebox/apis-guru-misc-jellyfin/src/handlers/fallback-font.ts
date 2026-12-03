import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const fallbackFontHandler = new Hono()
  .get('/FallbackFont/Fonts', (c) => { throw new Error('Not implemented') })
  .get(
    '/FallbackFont/Fonts/:name',
    tbValidator(
      'param',
      Type.Object({
        name: Type.String({ description: 'The name of the fallback font file to get.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
