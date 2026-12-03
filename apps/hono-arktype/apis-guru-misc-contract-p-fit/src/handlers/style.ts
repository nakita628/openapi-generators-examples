import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const styleHandler = new Hono()
  .get('/style/custom.css', (c) => { throw new Error('Not implemented') })
  .post(
    '/style/custom.css',
    sValidator('form', type({ file: type('File').describe('File to handle') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/style/logo.png', (c) => { throw new Error('Not implemented') })
  .post(
    '/style/logo.png',
    sValidator('form', type({ file: type('File').describe('File to handle') })),
    (c) => { throw new Error('Not implemented') },
  )
