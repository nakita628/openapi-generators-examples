import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const fallbackFontHandler = new Hono()
  .get('/FallbackFont/Fonts', (c) => { throw new Error('Not implemented') })
  .get(
    '/FallbackFont/Fonts/:name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            description: 'The name of the fallback font file to get.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
