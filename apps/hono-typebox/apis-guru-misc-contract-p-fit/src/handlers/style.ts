import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const styleHandler = new Hono()
  .get('/style/custom.css', (c) => { throw new Error('Not implemented') })
  .post(
    '/style/custom.css',
    tbValidator('form', Type.Object({ file: Type.String({ description: 'File to handle' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/style/logo.png', (c) => { throw new Error('Not implemented') })
  .post(
    '/style/logo.png',
    tbValidator('form', Type.Object({ file: Type.String({ description: 'File to handle' }) })),
    (c) => { throw new Error('Not implemented') },
  )
