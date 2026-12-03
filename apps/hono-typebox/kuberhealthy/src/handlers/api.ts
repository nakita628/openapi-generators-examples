import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const apiHandler = new Hono()
  .get(
    '/api/events',
    tbValidator('query', Type.Object({ namespace: Type.String(), healthcheck: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logs',
    tbValidator(
      'query',
      Type.Object({
        namespace: Type.String(),
        healthcheck: Type.String(),
        pod: Type.String(),
        format: Type.Literal('text'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logs/stream',
    tbValidator(
      'query',
      Type.Object({ namespace: Type.String(), healthcheck: Type.String(), pod: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/run',
    tbValidator('query', Type.Object({ namespace: Type.String(), healthcheck: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
