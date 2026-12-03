import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ItvAssignBtTokenRequestSchema } from '../components'

export const btHandler = new Hono()
  .get(
    '/bt/plan/:token',
    tbValidator('param', Type.Object({ token: Type.String() })),
    tbValidator('query', Type.Object({ lang: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bt/plans',
    tbValidator('query', Type.Object({ lang: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bt/token/assign',
    tbValidator('query', Type.Object({ lang: Type.Optional(Type.String()) })),
    tbValidator('json', ItvAssignBtTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bt/token/validate',
    tbValidator(
      'query',
      Type.Object({
        id: Type.String(),
        ff: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('idp'),
              Type.Literal('ldp'),
              Type.Literal('hb'),
              Type.Literal('rpt'),
              Type.Literal('cas'),
              Type.Literal('lrl'),
              Type.Literal('cd'),
            ]),
          ),
        ),
        lang: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
