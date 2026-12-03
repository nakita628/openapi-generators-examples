import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const dnsHandler = new Hono()
  .get('/dns/blocking', (c) => { throw new Error('Not implemented') })
  .post(
    '/dns/blocking',
    tbValidator(
      'json',
      Type.Intersect([
        Type.Object({
          blocking: Type.Optional(
            Type.Boolean({ description: 'Blocking status', examples: [true], default: true }),
          ),
        }),
        Type.Object({
          timer: Type.Optional(
            Type.Union([
              Type.Number({
                description: 'Remaining seconds until blocking mode is automatically changed',
                examples: [15],
              }),
              Type.Null(),
            ]),
          ),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
