import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const buildsHandler = new Hono()
  .get(
    '/builds/:build_id',
    tbValidator('param', Type.Object({ build_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/builds/:build_id/log',
    tbValidator('param', Type.Object({ build_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/builds/:build_id/start',
    tbValidator('param', Type.Object({ build_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        buildbot_version: Type.Optional(Type.String()),
        build_version: Type.Optional(Type.String()),
        task_id: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
