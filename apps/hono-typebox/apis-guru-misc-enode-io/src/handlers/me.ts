import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const meHandler = new Hono()
  .get('/me', (c) => { throw new Error('Not implemented') })
  .delete(
    '/me/vendors/:vendor',
    tbValidator(
      'param',
      Type.Object({
        vendor: Type.Union(
          [
            Type.Literal('TESLA'),
            Type.Literal('BMW'),
            Type.Literal('AUDI'),
            Type.Literal('VOLKSWAGEN'),
            Type.Literal('HYUNDAI'),
            Type.Literal('PEUGEOT'),
            Type.Literal('NISSAN'),
          ],
          { description: 'Vendor ID', examples: ['TESLA'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
