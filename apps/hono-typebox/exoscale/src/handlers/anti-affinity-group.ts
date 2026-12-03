import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const antiAffinityGroupHandler = new Hono()
  .get('/anti-affinity-group', (c) => { throw new Error('Not implemented') })
  .post(
    '/anti-affinity-group',
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({
          minLength: 1,
          maxLength: 255,
          description: 'Anti-affinity Group name',
        }),
        description: Type.Optional(
          Type.String({ maxLength: 255, description: 'Anti-affinity Group description' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anti-affinity-group/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/anti-affinity-group/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
