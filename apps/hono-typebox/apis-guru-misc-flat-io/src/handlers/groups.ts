import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const groupsHandler = new Hono()
  .get('/groups/:group', tbValidator('param', Type.Object({ group: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/groups/:group/scores',
    tbValidator('param', Type.Object({ group: Type.String() })),
    tbValidator('query', Type.Object({ parent: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:group/users',
    tbValidator('param', Type.Object({ group: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        source: Type.Optional(
          Type.Union([
            Type.Literal('googleClassroom'),
            Type.Literal('microsoftGraph'),
            Type.Literal('clever'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
