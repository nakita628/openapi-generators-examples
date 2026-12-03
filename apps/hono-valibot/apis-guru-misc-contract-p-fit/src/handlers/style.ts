import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const styleHandler = new Hono()
  .get('/style/custom.css', (c) => { throw new Error('Not implemented') })
  .post(
    '/style/custom.css',
    sValidator('form', v.object({ file: v.pipe(v.file(), v.description('File to handle')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/style/logo.png', (c) => { throw new Error('Not implemented') })
  .post(
    '/style/logo.png',
    sValidator('form', v.object({ file: v.pipe(v.file(), v.description('File to handle')) })),
    (c) => { throw new Error('Not implemented') },
  )
