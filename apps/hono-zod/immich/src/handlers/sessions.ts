import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SessionCreateDtoSchema, SessionUpdateDtoSchema } from '../components'

export const sessionsHandler = new Hono()
  .get('/sessions', (c) => { throw new Error('Not implemented') })
  .post('/sessions', sValidator('json', SessionCreateDtoSchema), (c) => { throw new Error('Not implemented') })
  .delete('/sessions', (c) => { throw new Error('Not implemented') })
  .put(
    '/sessions/:id',
    sValidator(
      'param',
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
      }),
    ),
    sValidator('json', SessionUpdateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sessions/:id',
    sValidator(
      'param',
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sessions/:id/lock',
    sValidator(
      'param',
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
