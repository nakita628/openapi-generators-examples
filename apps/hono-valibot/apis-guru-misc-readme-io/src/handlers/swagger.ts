import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const swaggerHandler = new Hono()
  .post(
    '/swagger',
    sValidator(
      'form',
      v.partial(v.object({ swagger: v.pipe(v.file(), v.description('Swagger file')) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/swagger/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'form',
      v.partial(v.object({ swagger: v.pipe(v.file(), v.description('Swagger file')) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/swagger/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
