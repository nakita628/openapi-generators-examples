import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const swaggerHandler = new Hono()
  .post(
    '/swagger',
    sValidator(
      'form',
      z.object({ swagger: z.file().meta({ description: 'Swagger file' }).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/swagger/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'form',
      z.object({ swagger: z.file().meta({ description: 'Swagger file' }).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/swagger/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
