import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TaskRequestSchema } from '../components'

export const v1Handler = new Hono()
  .get('/v1/status/cluster', (c) => { throw new Error('Not implemented') })
  .get('/v1/health', (c) => { throw new Error('Not implemented') })
  .get('/v1/tasks', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/tasks',
    tbValidator(
      'query',
      Type.Object({
        run: Type.Optional(Type.Union([Type.Literal('now'), Type.Literal('inspect')])),
      }),
    ),
    tbValidator('json', TaskRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tasks/:name',
    tbValidator('param', Type.Object({ name: Type.String({ examples: ['taskA'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/tasks/:name',
    tbValidator('param', Type.Object({ name: Type.String({ examples: ['taskA'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
