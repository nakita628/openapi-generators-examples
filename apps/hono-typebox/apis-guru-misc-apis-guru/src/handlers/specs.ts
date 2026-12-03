import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const specsHandler = new Hono()
  .get(
    '/specs/:provider/:api.json',
    tbValidator(
      'param',
      Type.Object({
        provider: Type.String({ minLength: 1, maxLength: 255, examples: ['apis.guru'] }),
        api: Type.String({ minLength: 1, maxLength: 255, examples: ['2.1.0'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/specs/:provider/:service/:api.json',
    tbValidator(
      'param',
      Type.Object({
        provider: Type.String({ minLength: 1, maxLength: 255, examples: ['apis.guru'] }),
        service: Type.String({ minLength: 1, maxLength: 255, examples: ['graph'] }),
        api: Type.String({ minLength: 1, maxLength: 255, examples: ['2.1.0'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
