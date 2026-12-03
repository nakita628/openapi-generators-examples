import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const domainsHandler = new Hono()
  .get(
    '/domains/:domain/check',
    tbValidator('param', Type.Object({ domain: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/:domain/rank',
    tbValidator('param', Type.Object({ domain: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/:domain/whois',
    tbValidator('param', Type.Object({ domain: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('raw'), Type.Literal('formatted'), Type.Literal('json')]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
