import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const _20Handler = new Hono()
  .get(
    '/2.0/users/:username',
    tbValidator('param', Type.Object({ username: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2.0/repositories/:username',
    tbValidator('param', Type.Object({ username: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2.0/repositories/:username/:slug',
    tbValidator('param', Type.Object({ username: Type.String(), slug: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2.0/repositories/:username/:slug/pullrequests',
    tbValidator('param', Type.Object({ username: Type.String(), slug: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        state: Type.Optional(
          Type.Union([Type.Literal('open'), Type.Literal('merged'), Type.Literal('declined')]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2.0/repositories/:username/:slug/pullrequests/:pid',
    tbValidator(
      'param',
      Type.Object({ username: Type.String(), slug: Type.String(), pid: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2.0/repositories/:username/:slug/pullrequests/:pid/merge',
    tbValidator(
      'param',
      Type.Object({ username: Type.String(), slug: Type.String(), pid: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
