import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const styleHandler = new Hono()
  .get('/style/custom.css', (c) => { throw new Error('Not implemented') })
  .post(
    '/style/custom.css',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.instanceOf(File).annotate({ description: 'File to handle' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/style/logo.png', (c) => { throw new Error('Not implemented') })
  .post(
    '/style/logo.png',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.instanceOf(File).annotate({ description: 'File to handle' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
