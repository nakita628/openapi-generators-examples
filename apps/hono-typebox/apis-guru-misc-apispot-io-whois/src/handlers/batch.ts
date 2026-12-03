import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const batchHandler = new Hono()
  .get('/batch', (c) => { throw new Error('Not implemented') })
  .post(
    '/batch',
    tbValidator(
      'json',
      Type.Object({
        domains: Type.Array(Type.String(), { examples: [['foo.com', 'foo.net', 'foo.io']] }),
        operation: Type.Union([Type.Literal('whois'), Type.Literal('check')]),
        options: Type.Optional(
          Type.Object({
            format: Type.Optional(
              Type.Union([Type.Literal('raw'), Type.Literal('formatted'), Type.Literal('json')]),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/batch/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .delete('/batch/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
